# Supabase

Backend de CertifiMX: PostgreSQL + Auth + Storage + Edge Functions.

## Migrações

```
migrations/
├── 20260101000000_init_schema.sql       # Tabelas, tipos, triggers
├── 20260101000001_rls_policies.sql      # Row-Level Security
└── 20260101000002_helper_functions.sql  # is_premium, pode_responder_questao, score_termometro
```

## Como rodar localmente

Pré-requisito: [Supabase CLI](https://supabase.com/docs/guides/cli).

```bash
# Iniciar instância local (Postgres, Auth, Studio em :54323)
supabase start

# Aplicar migrações
supabase migration up

# Carregar seed (5 figuras, módulos, questões de amostra)
psql "$(supabase status -o env | grep DB_URL | cut -d= -f2-)" < seed.sql
```

## Schema em alto nível

| Tabela                | Descrição                                                       |
|-----------------------|------------------------------------------------------------------|
| `profiles`            | Extensão de `auth.users` (figura ativa, data exame, locale)     |
| `figuras`             | 5 certificações AMIB (catálogo)                                  |
| `modulos`             | Módulos por figura, com `peso_exame`                             |
| `questoes`            | Banco de questões versionado (`status`: ativa/aposentada)        |
| `respostas_usuario`   | Histórico (índice `(user_id, modulo_id, created_at)`)            |
| `simulados`           | Templates 130-questões / 180min                                  |
| `tentativas_simulado` | Tentativas com `score_amib`, `breakdown_modulo` (JSONB)          |
| `roadmaps`            | Plano semanal versionado (regenerado, não atualizado)            |
| `modulos_conteudo`    | Resumos, glossário, vídeos HP17Bii+, armadilhas                  |
| `assinaturas`         | Estado RevenueCat / MercadoPago (1:1 com user)                   |
| `uso_diario`          | Enforcement de limites free (30 questões/dia, 1 simulado/sem.)   |
| `eventos`             | Espelho local de eventos analíticos                              |

## Lógica server-side (RPC)

- `is_premium(user_id)` — retorna `boolean`
- `pode_responder_questao(user_id)` — enforcement do limite free
- `score_termometro(user_id)` — termômetro de prontidão (0-100)
