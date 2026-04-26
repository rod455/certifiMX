import { Pressable, Text, StyleSheet, ActivityIndicator, type PressableProps } from 'react-native';
import { useTheme } from '../theme/ThemeProvider';

interface Props extends Omit<PressableProps, 'children'> {
  label: string;
  variant?: 'primary' | 'secondary' | 'ghost' | 'danger';
  loading?: boolean;
  fullWidth?: boolean;
}

export function Button({ label, variant = 'primary', loading, fullWidth, disabled, ...rest }: Props) {
  const { c, radius, type } = useTheme();

  const bg =
    variant === 'primary'
      ? c.primary
      : variant === 'secondary'
        ? c.surfaceMuted
        : variant === 'danger'
          ? c.danger
          : 'transparent';
  const fg = variant === 'secondary' || variant === 'ghost' ? c.text : '#FFFFFF';

  return (
    <Pressable
      {...rest}
      disabled={disabled || loading}
      style={({ pressed }) => [
        styles.base,
        {
          backgroundColor: bg,
          borderRadius: radius.md,
          opacity: disabled ? 0.5 : pressed ? 0.85 : 1,
          width: fullWidth ? '100%' : undefined,
        },
      ]}
    >
      {loading ? (
        <ActivityIndicator color={fg} />
      ) : (
        <Text style={[type.bodyBold, { color: fg }]}>{label}</Text>
      )}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  base: {
    minHeight: 48,
    paddingHorizontal: 20,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
