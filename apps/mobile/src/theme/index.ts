// CertifiMX design tokens. Inspirados em mercado financeiro mexicano (azul/verde).
// Mantenha pequeno: paleta + tipografia + espaçamento + raios.

export const colors = {
  light: {
    bg: '#F7F8FB',
    surface: '#FFFFFF',
    surfaceMuted: '#EEF1F6',
    border: '#DCE0E8',
    text: '#0A0E27',
    textMuted: '#5A6275',
    primary: '#0046AD',
    primaryMuted: '#3F6FCB',
    success: '#0E9F6E',
    warning: '#F0A000',
    danger: '#D9342B',
    accent: '#00B07C',
  },
  dark: {
    bg: '#0A0E27',
    surface: '#141A36',
    surfaceMuted: '#1C2347',
    border: '#2A3158',
    text: '#F4F6FB',
    textMuted: '#9BA4BD',
    primary: '#5B8DEF',
    primaryMuted: '#3F6FCB',
    success: '#34D399',
    warning: '#FACC15',
    danger: '#F87171',
    accent: '#34D399',
  },
} as const;

export type ColorScheme = keyof typeof colors;
export type ThemeColors = (typeof colors)[ColorScheme];

export const spacing = {
  xs: 4,
  sm: 8,
  md: 16,
  lg: 24,
  xl: 32,
  '2xl': 48,
} as const;

export const radius = {
  sm: 6,
  md: 12,
  lg: 20,
  xl: 28,
  pill: 999,
} as const;

export const typography = {
  display: { fontSize: 32, fontWeight: '700' as const, lineHeight: 38 },
  h1: { fontSize: 26, fontWeight: '700' as const, lineHeight: 32 },
  h2: { fontSize: 20, fontWeight: '600' as const, lineHeight: 26 },
  h3: { fontSize: 17, fontWeight: '600' as const, lineHeight: 22 },
  body: { fontSize: 15, fontWeight: '400' as const, lineHeight: 22 },
  bodyBold: { fontSize: 15, fontWeight: '600' as const, lineHeight: 22 },
  caption: { fontSize: 13, fontWeight: '400' as const, lineHeight: 18 },
  micro: { fontSize: 11, fontWeight: '500' as const, lineHeight: 14 },
} as const;
