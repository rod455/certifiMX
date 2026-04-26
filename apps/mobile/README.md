# @certifimx/mobile

Aplicativo mobile (iOS + Android) construído com **Expo Router** + **Supabase**.

## Comandos

```bash
pnpm install
pnpm --filter @certifimx/mobile start    # Expo dev server
pnpm --filter @certifimx/mobile ios
pnpm --filter @certifimx/mobile android
```

## Estrutura

```
app/                          # Rotas (expo-router)
├── _layout.tsx               # Root: providers globais
├── index.tsx                 # Splash / redirect
├── (auth)/                   # Sign-in / sign-up
├── (onboarding)/             # Seletor de figura, data, diagnóstico, resultado
├── (tabs)/                   # Bottom tabs: home, praticar, simulados, progresso, conta
└── paywall.tsx               # Modal de upgrade premium

src/
├── components/               # UI compartilhada (Button, Card, Termometro, ...)
├── lib/                      # supabase client, auth context, analytics
└── theme/                    # tokens + ThemeProvider
```

## Variáveis de ambiente

Copie `.env.example` da raiz para `.env` e preencha `EXPO_PUBLIC_SUPABASE_URL`
e `EXPO_PUBLIC_SUPABASE_ANON_KEY`.
