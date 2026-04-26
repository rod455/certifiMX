# Assets

Substitua quando o branding final estiver pronto. Tamanhos padrão Expo:

| Arquivo              | Dimensões | Notas                                  |
|----------------------|-----------|----------------------------------------|
| `icon.png`           | 1024×1024 | Ícone do app (sem alpha)               |
| `adaptive-icon.png`  | 1024×1024 | Foreground Android                     |
| `splash.png`         | 1284×2778 | Splash (centralizado, fundo #0A0E27)   |
| `favicon.png`        | 48×48     | Favicon web                            |

Após adicionar, descomente as referências em `app.json`:

```json
"icon": "./assets/icon.png",
"splash": { "image": "./assets/splash.png", ... },
"android": { "adaptiveIcon": { "foregroundImage": "./assets/adaptive-icon.png", ... } },
"web": { "favicon": "./assets/favicon.png" }
```
