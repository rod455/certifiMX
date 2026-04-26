-- CertifiMX initial schema
-- Covers: users profile, figuras AMIB, modulos, questoes, respostas, simulados, roadmaps, assinaturas

set search_path = public;

-- Supabase already provides pgcrypto; keep idempotent.
create extension if not exists "pgcrypto" with schema extensions;

-- =====================================================================
-- USERS (extends auth.users)
-- =====================================================================
create table public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  email text not null,
  full_name text,
  avatar_url text,
  figura_ativa_id smallint,
  data_exame date,
  horas_dia numeric(3,1) check (horas_dia >= 0 and horas_dia <= 12),
  onboarding_completed boolean not null default false,
  diagnostico_completed boolean not null default false,
  locale text not null default 'es-MX',
  theme text not null default 'system' check (theme in ('light','dark','system')),
  notifications_enabled boolean not null default true,
  daily_reminder_time time,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index profiles_email_idx on public.profiles(email);
create index profiles_figura_ativa_idx on public.profiles(figura_ativa_id);

-- =====================================================================
-- FIGURAS (5 certificações AMIB)
-- =====================================================================
create table public.figuras (
  id smallint primary key,
  codigo text not null unique,
  nome text not null,
  serie text,
  descricao text not null,
  perfil_profissional text,
  dificuldade smallint not null check (dificuldade between 1 and 5),
  ativa boolean not null default true,
  ordem smallint not null,
  created_at timestamptz not null default now()
);

-- =====================================================================
-- MODULOS (por figura, com peso oficial)
-- =====================================================================
create table public.modulos (
  id uuid primary key default gen_random_uuid(),
  figura_id smallint not null references public.figuras(id) on delete cascade,
  codigo text not null,
  nome text not null,
  descricao text,
  peso_exame numeric(5,2) not null check (peso_exame > 0 and peso_exame <= 100),
  ordem smallint not null,
  created_at timestamptz not null default now(),
  unique (figura_id, codigo)
);

create index modulos_figura_idx on public.modulos(figura_id);

-- =====================================================================
-- QUESTOES (banco de questões com versionamento)
-- =====================================================================
create type questao_status as enum ('ativa','rascunho','aposentada');

create table public.questoes (
  id uuid primary key default gen_random_uuid(),
  modulo_id uuid not null references public.modulos(id) on delete restrict,
  enunciado text not null,
  alternativas jsonb not null,
  resposta_correta smallint not null check (resposta_correta between 0 and 3),
  explicacao text,
  dificuldade smallint not null check (dificuldade between 1 and 5),
  tags text[] default '{}',
  versao integer not null default 1,
  status questao_status not null default 'ativa',
  reportes_count integer not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index questoes_modulo_idx on public.questoes(modulo_id);
create index questoes_status_idx on public.questoes(status);
create index questoes_dificuldade_idx on public.questoes(dificuldade);
create index questoes_tags_idx on public.questoes using gin(tags);

-- =====================================================================
-- RESPOSTAS USUARIO (histórico de cada questão respondida)
-- =====================================================================
create type contexto_resposta as enum ('diagnostico','pratica_livre','pratica_modulo','simulado','revisao_erros');

create table public.respostas_usuario (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  questao_id uuid not null references public.questoes(id) on delete restrict,
  modulo_id uuid not null references public.modulos(id) on delete restrict,
  alternativa_escolhida smallint not null check (alternativa_escolhida between 0 and 3),
  correta boolean not null,
  tempo_segundos integer,
  contexto contexto_resposta not null,
  tentativa_simulado_id uuid,
  marcada_revisao boolean not null default false,
  favorita boolean not null default false,
  created_at timestamptz not null default now()
);

create index respostas_user_modulo_data_idx on public.respostas_usuario(user_id, modulo_id, created_at desc);
create index respostas_user_data_idx on public.respostas_usuario(user_id, created_at desc);
create index respostas_questao_idx on public.respostas_usuario(questao_id);
create index respostas_simulado_idx on public.respostas_usuario(tentativa_simulado_id);

-- =====================================================================
-- SIMULADOS (templates de exames completos)
-- =====================================================================
create table public.simulados (
  id uuid primary key default gen_random_uuid(),
  figura_id smallint not null references public.figuras(id) on delete cascade,
  numero smallint not null,
  nome text not null,
  dificuldade text not null check (dificuldade in ('facil','intermediario','dificil')),
  num_questoes smallint not null,
  tempo_minutos integer not null,
  premium_only boolean not null default false,
  questoes_ids uuid[] not null,
  created_at timestamptz not null default now(),
  unique (figura_id, numero)
);

create index simulados_figura_idx on public.simulados(figura_id);

create table public.tentativas_simulado (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  simulado_id uuid not null references public.simulados(id) on delete restrict,
  iniciado_em timestamptz not null default now(),
  finalizado_em timestamptz,
  score_amib integer,
  acertos smallint,
  total_questoes smallint not null,
  tempo_total_segundos integer,
  aprovado boolean,
  breakdown_modulo jsonb,
  status text not null default 'em_andamento' check (status in ('em_andamento','concluido','abandonado')),
  created_at timestamptz not null default now()
);

create index tentativas_user_idx on public.tentativas_simulado(user_id, iniciado_em desc);
create index tentativas_simulado_idx on public.tentativas_simulado(simulado_id);

-- =====================================================================
-- ROADMAPS (plano de estudo personalizado)
-- =====================================================================
create table public.roadmaps (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  figura_id smallint not null references public.figuras(id),
  data_exame date not null,
  horas_dia numeric(3,1) not null,
  diagnostico_score_geral numeric(5,2),
  diagnostico_scores_modulo jsonb,
  meta_diaria_questoes integer,
  semanas jsonb not null,
  ativo boolean not null default true,
  versao integer not null default 1,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index roadmaps_user_ativo_idx on public.roadmaps(user_id) where ativo = true;
create index roadmaps_user_idx on public.roadmaps(user_id, created_at desc);

-- =====================================================================
-- CONTEÚDO TEÓRICO (resumos, glossário, vídeos HP17Bii+)
-- =====================================================================
create type tipo_conteudo as enum ('resumo','glossario','video_hp17bii','armadilha','formula');

create table public.modulos_conteudo (
  id uuid primary key default gen_random_uuid(),
  modulo_id uuid references public.modulos(id) on delete cascade,
  figura_id smallint references public.figuras(id) on delete cascade,
  tipo tipo_conteudo not null,
  titulo text not null,
  conteudo_md text,
  video_url text,
  ordem smallint not null default 0,
  premium_only boolean not null default false,
  created_at timestamptz not null default now()
);

create index conteudo_modulo_idx on public.modulos_conteudo(modulo_id);
create index conteudo_figura_tipo_idx on public.modulos_conteudo(figura_id, tipo);

-- =====================================================================
-- ASSINATURAS (estado, integração RevenueCat/MercadoPago)
-- =====================================================================
create type plano_tipo as enum ('free','trial','mensal','trimestral','semestral');
create type assinatura_status as enum ('ativa','cancelada','expirada','pausada','em_atraso');

create table public.assinaturas (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null unique references auth.users(id) on delete cascade,
  plano plano_tipo not null default 'free',
  status assinatura_status not null default 'ativa',
  trial_used boolean not null default false,
  iniciado_em timestamptz,
  expira_em timestamptz,
  cancelado_em timestamptz,
  proxima_cobranca timestamptz,
  revenuecat_user_id text,
  mercadopago_subscription_id text,
  preco_mxn numeric(10,2),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index assinaturas_status_idx on public.assinaturas(status);
create index assinaturas_plano_idx on public.assinaturas(plano);

-- =====================================================================
-- LIMITES DIÁRIOS FREE (para enforcement do paywall)
-- =====================================================================
create table public.uso_diario (
  user_id uuid not null references auth.users(id) on delete cascade,
  data date not null,
  questoes_respondidas integer not null default 0,
  simulados_iniciados smallint not null default 0,
  rewarded_ad_assistido boolean not null default false,
  primary key (user_id, data)
);

-- =====================================================================
-- EVENTOS ANALYTICS (espelho local; envio externo via job)
-- =====================================================================
create table public.eventos (
  id bigserial primary key,
  user_id uuid references auth.users(id) on delete set null,
  evento text not null,
  propriedades jsonb,
  plataforma text check (plataforma in ('ios','android','web')),
  app_version text,
  created_at timestamptz not null default now()
);

create index eventos_user_evento_idx on public.eventos(user_id, evento, created_at desc);
create index eventos_evento_data_idx on public.eventos(evento, created_at desc);

-- =====================================================================
-- TRIGGERS: updated_at automático
-- =====================================================================
create or replace function public.tg_set_updated_at()
returns trigger language plpgsql as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

create trigger profiles_set_updated_at before update on public.profiles
  for each row execute function public.tg_set_updated_at();
create trigger questoes_set_updated_at before update on public.questoes
  for each row execute function public.tg_set_updated_at();
create trigger roadmaps_set_updated_at before update on public.roadmaps
  for each row execute function public.tg_set_updated_at();
create trigger assinaturas_set_updated_at before update on public.assinaturas
  for each row execute function public.tg_set_updated_at();

-- =====================================================================
-- TRIGGER: cria profile + assinatura free ao registrar auth.user
-- =====================================================================
create or replace function public.tg_handle_new_user()
returns trigger language plpgsql security definer set search_path = public as $$
begin
  insert into public.profiles (id, email, full_name)
  values (new.id, new.email, coalesce(new.raw_user_meta_data->>'full_name', new.email));

  insert into public.assinaturas (user_id, plano, status)
  values (new.id, 'free', 'ativa');

  return new;
end;
$$;

create trigger on_auth_user_created
  after insert on auth.users
  for each row execute function public.tg_handle_new_user();
