import { createContext, useContext, useMemo, type PropsWithChildren } from 'react';
import { useColorScheme } from 'react-native';
import { colors, spacing, radius, typography, type ColorScheme, type ThemeColors } from './index';

interface ThemeContextValue {
  scheme: ColorScheme;
  c: ThemeColors;
  spacing: typeof spacing;
  radius: typeof radius;
  type: typeof typography;
}

const ThemeContext = createContext<ThemeContextValue | null>(null);

export function ThemeProvider({ children }: PropsWithChildren) {
  const system = useColorScheme();
  const scheme: ColorScheme = system === 'dark' ? 'dark' : 'light';

  const value = useMemo<ThemeContextValue>(
    () => ({ scheme, c: colors[scheme], spacing, radius, type: typography }),
    [scheme],
  );

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
}

export function useTheme(): ThemeContextValue {
  const ctx = useContext(ThemeContext);
  if (!ctx) throw new Error('useTheme must be used within ThemeProvider');
  return ctx;
}
