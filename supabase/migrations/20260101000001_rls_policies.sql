-- Row Level Security policies
-- Strategy: catalog tables (figuras, modulos, questoes, simulados, conteudo) are read-only public.
-- User-owned tables enforce auth.uid() = user_id on all operations.

set search_path = public;

-- =====================================================================
-- ENABLE RLS
-- =====================================================================
alter table public.profiles            enable row level security;
alter table public.figuras             enable row level security;
alter table public.modulos             enable row level security;
alter table public.questoes            enable row level security;
alter table public.respostas_usuario   enable row level security;
alter table public.simulados           enable row level security;
alter table public.tentativas_simulado enable row level security;
alter table public.roadmaps            enable row level security;
alter table public.modulos_conteudo    enable row level security;
alter table public.assinaturas         enable row level security;
alter table public.uso_diario          enable row level security;
alter table public.eventos             enable row level security;

-- =====================================================================
-- CATALOG (read-only para qualquer authenticated)
-- =====================================================================
create policy "figuras readable by authenticated"
  on public.figuras for select to authenticated using (ativa = true);

create policy "modulos readable by authenticated"
  on public.modulos for select to authenticated using (true);

create policy "questoes readable by authenticated"
  on public.questoes for select to authenticated using (status = 'ativa');

create policy "simulados readable by authenticated"
  on public.simulados for select to authenticated using (true);

create policy "conteudo readable by authenticated"
  on public.modulos_conteudo for select to authenticated using (true);

-- =====================================================================
-- PROFILE (próprio usuário lê e edita)
-- =====================================================================
create policy "profile self select"
  on public.profiles for select to authenticated using (auth.uid() = id);

create policy "profile self update"
  on public.profiles for update to authenticated
  using (auth.uid() = id) with check (auth.uid() = id);

-- =====================================================================
-- RESPOSTAS USUARIO (próprio usuário)
-- =====================================================================
create policy "respostas self select"
  on public.respostas_usuario for select to authenticated using (auth.uid() = user_id);

create policy "respostas self insert"
  on public.respostas_usuario for insert to authenticated with check (auth.uid() = user_id);

create policy "respostas self update"
  on public.respostas_usuario for update to authenticated
  using (auth.uid() = user_id) with check (auth.uid() = user_id);

-- =====================================================================
-- TENTATIVAS SIMULADO
-- =====================================================================
create policy "tentativas self all"
  on public.tentativas_simulado for all to authenticated
  using (auth.uid() = user_id) with check (auth.uid() = user_id);

-- =====================================================================
-- ROADMAPS
-- =====================================================================
create policy "roadmaps self all"
  on public.roadmaps for all to authenticated
  using (auth.uid() = user_id) with check (auth.uid() = user_id);

-- =====================================================================
-- ASSINATURAS (próprio usuário lê; escrita apenas via service_role / Edge Function)
-- =====================================================================
create policy "assinaturas self select"
  on public.assinaturas for select to authenticated using (auth.uid() = user_id);

-- =====================================================================
-- USO DIARIO
-- =====================================================================
create policy "uso_diario self all"
  on public.uso_diario for all to authenticated
  using (auth.uid() = user_id) with check (auth.uid() = user_id);

-- =====================================================================
-- EVENTOS (insert do próprio user; leitura via service_role apenas)
-- =====================================================================
create policy "eventos self insert"
  on public.eventos for insert to authenticated
  with check (auth.uid() = user_id);
