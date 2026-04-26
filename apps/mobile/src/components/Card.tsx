import { View, type ViewProps, StyleSheet } from 'react-native';
import { useTheme } from '../theme/ThemeProvider';
import type { PropsWithChildren } from 'react';

export function Card({ children, style, ...rest }: PropsWithChildren<ViewProps>) {
  const { c, radius, spacing } = useTheme();
  return (
    <View
      {...rest}
      style={[
        styles.base,
        {
          backgroundColor: c.surface,
          borderColor: c.border,
          borderRadius: radius.lg,
          padding: spacing.md,
        },
        style,
      ]}
    >
      {children}
    </View>
  );
}

const styles = StyleSheet.create({
  base: {
    borderWidth: StyleSheet.hairlineWidth,
  },
});
