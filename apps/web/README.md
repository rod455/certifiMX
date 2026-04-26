# @certifimx/web

Dashboard web premium de CertifiMX, construído com **Next.js 14 (App Router)** + **Supabase SSR**.

A web é **premium-only**: o gate é aplicado em `middleware.ts` (redireciona para `/login` ou `/upgrade`) e reforçado em `dashboard/layout.tsx`.

## Comandos

```bash
pnpm --filter @certifimx/web dev      # http://localhost:3000
pnpm --filter @certifimx/web build
pnpm --filter @certifimx/web start
```

## Variáveis de ambiente

Crie `.env.local` com:

```
NEXT_PUBLIC_SUPABASE_URL=...
NEXT_PUBLIC_SUPABASE_ANON_KEY=...
```

## Estrutura

```
src/app/
├── page.tsx               # Landing pública
├── login/                 # Sign-in
├── sign-up/               # Sign-up → /upgrade
├── upgrade/                # Paywall (auth obrigatório)
└── dashboard/             # Premium-only (middleware + layout gate)
    ├── layout.tsx
    └── page.tsx

src/lib/
├── supabase-server.ts     # SSR client
├── supabase-browser.ts    # Browser client
└── premium-gate.ts        # getSession() helper
middleware.ts              # Auth + premium gate
```
