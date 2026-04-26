# CertifiMX

Aplicativo de preparação para os exames de certificação **AMIB** (Asociación Mexicana
de Instituciones Bursátiles). Cobre as 5 figuras (Serie 100, 200, 210, 300, 400) com
diagnóstico adaptativo, plano de estudos personalizado, simulados e termômetro de
prontidão.

## Plataformas

| Plataforma | Stack             | Acesso                         |
|------------|-------------------|--------------------------------|
| iOS 14+    | Expo / RN         | Free (com ads) + Premium       |
| Android 8+ | Expo / RN         | Free (com ads) + Premium       |
| Web        | Next.js 14 (App)  | **Premium-only** (gate em middleware) |

## Estrutura do monorepo

```
certifimx/
├── apps/
│   ├── mobile/                   # Expo Router (iOS + Android)
│   │   ├── app/                  # Rotas: index, (auth), (onboarding), (tabs), paywall
│   │   └── src/                  # components, lib (supabase, auth, analytics), theme
│   └── web/                      # Next.js premium-only
│       ├── src/app/              # /, /login, /sign-up, /upgrade, /dashboard
│       ├── src/lib/              # supabase-server, supabase-browser, premium-gate
│       └── middleware.ts         # auth + premium gate
├── packages/
│   └── shared/                   # @certifimx/shared
│       └── src/
│           ├── types/            # Domain types + EventoAnalytics tipado
│           ├── i18n/             # es-MX (estrutura preparada para pt-BR, es-ES)
│           ├── constants.ts      # FIGURAS_AMIB, PRECOS_MXN, LIMITES_FREE, ...
│           └── logic/            # diagnostico, roadmap, termometro, simulado, limites
├── supabase/
│   ├── config.toml               # CLI local
│   ├── migrations/               # Schema, RLS, helper RPCs
│   └── seed.sql                  # 5 figuras + módulos + questões de amostra
├── package.json                  # pnpm workspaces
├── pnpm-workspace.yaml
├── tsconfig.base.json
└── .env.example
```

## Quickstart

### 1) Pré-requisitos
- Node.js 20+
- pnpm 9+
- Supabase CLI (para rodar Postgres local)
- Para mobile: Xcode (iOS) e/ou Android Studio + emulador

### 2) Instalar
```bash
pnpm install
```

### 3) Subir Supabase local
```bash
supabase start
supabase migration up
psql "$(supabase status -o env | grep DB_URL | cut -d= -f2-)" < supabase/seed.sql
```

### 4) Configurar variáveis
Copie `.env.example` para `.env.local` em cada app e preencha com a URL/anon key da
sua instância Supabase.

### 5) Rodar
```bash
pnpm dev:mobile   # Expo dev server
pnpm dev:web      # Next.js em :3000
```

## Modelo de monetização

Definido em `packages/shared/src/constants.ts`:

| Plano        | Preço MXN  | Por mês equivalente | Desconto |
|--------------|------------|---------------------|----------|
| Mensal       | $149       | $149                | —        |
| Trimestral   | $399       | ~$133               | -11%     |
| Semestral    | $699       | ~$117               | -22%     |

- Trial: 7 dias premium, ativável uma vez por usuário.
- Free: 30 questões/dia, 1 simulado/semana, com banner + intersticial AdMob.
- **Web é premium-only.** O gate é aplicado em `apps/web/middleware.ts` e reforçado
  em `apps/web/src/app/dashboard/layout.tsx`.

## Lógica de produto (resumo)

A camada `@certifimx/shared/logic/` expõe a lógica reutilizada por mobile e web:

- **Diagnóstico adaptativo** (`logic/diagnostico.ts`): seleção e progressão por
  dificuldade (1-5), score por módulo, classificação iniciante/intermediário/avançado.
- **Roadmap** (`logic/roadmap.ts`): geração de plano semanal a partir de déficit
  ponderado por peso_exame, com simulados intermediários a cada 4 semanas e
  revisão final nas últimas 2 semanas.
- **Termômetro de prontidão** (`logic/termometro.ts`): média ponderada por módulo +
  ajuste 2x por simulado mais recente − penalidade por inconsistência.
- **Simulado AMIB** (`logic/simulado.ts`): mapeamento taxa → escala oficial 200-1100
  (aprovação em 600), breakdown por módulo.
- **Limites & paywall** (`logic/limites.ts`): `isPremium`, `podeResponderQuestao`,
  `podeIniciarSimulado`, `podeAcessarWeb`.

Espelhada server-side via RPC PostgREST (`is_premium`, `pode_responder_questao`,
`score_termometro`) para enforcement seguro mesmo se o cliente for adulterado.

## Eventos analíticos

Tipados em `@certifimx/shared/types` como union `EventoAnalytics`. A função
`track()` em cada app valida em compile-time que o evento e suas propriedades
batem com a definição.

Eventos cobertos no MVP: `app_opened`, `sign_up_completed`, `onboarding_started`,
`onboarding_completed`, `question_answered`, `simulado_started`, `simulado_completed`,
`paywall_viewed`, `trial_activated`, `subscription_started`, `subscription_cancelled`,
`error_reported`.

## Compliance

- Material 100% original — não copiado de banca AMIB.
- Disclaimer em produção: "No afiliado a AMIB. Material no oficial."
- Conforme Ley Federal de Protección de Datos Personales (México). Estrutura de
  exclusão de dados pronta para LGPD (expansão Brasil).

## Roadmap de entrega

- **Fase 1 — MVP (atual):** todas as 5 figuras visíveis, profundidade completa em
  Figura 3, plano mensal, sem trial, sem IA tutor.
- **Fase 2 — V1.0:** trimestral + semestral, trial 7 dias, push notifications,
  resumo semanal por e-mail, tutorial HP17Bii+ completo.
- **Fase 3 — Pós-PMF:** IA tutor (Claude API), produto de recertificação, B2B
  corporativo, expansão BR (ANBIMA) e ES (EFPA).

## Licença

Proprietário. Todos os direitos reservados.
