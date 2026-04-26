-- Server-side helpers exposed via PostgREST RPC
-- These centralize business logic for the diagnostic, roadmap and readiness thermometer.

set search_path = public;

-- =====================================================================
-- is_premium(user_id) — verifica se usuário tem acesso premium ativo
-- =====================================================================
create or replace function public.is_premium(p_user_id uuid)
returns boolean language sql stable security definer set search_path = public as $$
  select exists (
    select 1 from public.assinaturas
    where user_id = p_user_id
      and status = 'ativa'
      and plano in ('trial','mensal','trimestral','semestral')
      and (expira_em is null or expira_em > now())
  );
$$;

grant execute on function public.is_premium(uuid) to authenticated;

-- =====================================================================
-- pode_responder_questao(user_id) — enforcement de limite free (30/dia/figura)
-- =====================================================================
create or replace function public.pode_responder_questao(p_user_id uuid)
returns boolean language plpgsql stable security definer set search_path = public as $$
declare
  v_premium boolean;
  v_count integer;
begin
  select public.is_premium(p_user_id) into v_premium;
  if v_premium then return true; end if;

  select questoes_respondidas into v_count
    from public.uso_diario
    where user_id = p_user_id and data = current_date;

  return coalesce(v_count, 0) < 30;
end;
$$;

grant execute on function public.pode_responder_questao(uuid) to authenticated;

-- =====================================================================
-- score_termometro(user_id) — termômetro de prontidão (0-100)
--   Score base: média ponderada de acerto recente por módulo (últimas 100 questões/módulo)
--   Ajuste: simulado mais recente vale 2x
--   Penalidade: variância alta entre módulos remove até 10 pontos
-- =====================================================================
create or replace function public.score_termometro(p_user_id uuid)
returns numeric language plpgsql stable security definer set search_path = public as $$
declare
  v_figura_id smallint;
  v_score numeric;
  v_variance numeric;
  v_penalidade numeric;
  v_simulado_score numeric;
begin
  select figura_ativa_id into v_figura_id
    from public.profiles where id = p_user_id;

  if v_figura_id is null then return 0; end if;

  -- score por módulo, ponderado por peso_exame
  with recentes as (
    select r.modulo_id,
           r.correta,
           row_number() over (partition by r.modulo_id order by r.created_at desc) as rn
      from public.respostas_usuario r
      join public.modulos m on m.id = r.modulo_id
     where r.user_id = p_user_id and m.figura_id = v_figura_id
  ),
  por_modulo as (
    select modulo_id,
           avg(case when correta then 1 else 0 end)::numeric as taxa
      from recentes
     where rn <= 100
     group by modulo_id
  )
  select
    sum(pm.taxa * m.peso_exame) / nullif(sum(m.peso_exame), 0) * 100,
    coalesce(stddev_pop(pm.taxa) * 100, 0)
  into v_score, v_variance
  from por_modulo pm
  join public.modulos m on m.id = pm.modulo_id;

  if v_score is null then return 0; end if;

  -- ajuste: simulado mais recente
  select score_amib::numeric / 11.0  -- normaliza 200-1100 para 0-100 aprox
    into v_simulado_score
    from public.tentativas_simulado
   where user_id = p_user_id and status = 'concluido'
   order by finalizado_em desc
   limit 1;

  if v_simulado_score is not null then
    v_score := (v_score + v_simulado_score * 2) / 3.0;
  end if;

  -- penalidade por inconsistência (até 10 pontos)
  v_penalidade := least(v_variance / 5.0, 10);
  v_score := greatest(v_score - v_penalidade, 0);

  return round(v_score::numeric, 1);
end;
$$;

grant execute on function public.score_termometro(uuid) to authenticated;
