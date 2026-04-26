import { View, Text } from 'react-native';
import { useTheme } from '../theme/ThemeProvider';
import { faixaPorScore } from '@certifimx/shared';

interface Props {
  score: number;
  label?: string;
  compact?: boolean;
}

export function Termometro({ score, label, compact }: Props) {
  const { c, radius, type, spacing } = useTheme();
  const faixa = faixaPorScore(score);
  const cor = faixa === 'verde' ? c.success : faixa === 'amarelo' ? c.warning : c.danger;

  return (
    <View style={{ gap: spacing.sm }}>
      {label && <Text style={[type.caption, { color: c.textMuted }]}>{label}</Text>}
      <View
        style={{
          height: compact ? 8 : 14,
          backgroundColor: c.surfaceMuted,
          borderRadius: radius.pill,
          overflow: 'hidden',
        }}
      >
        <View
          style={{
            width: `${Math.max(0, Math.min(100, score))}%`,
            height: '100%',
            backgroundColor: cor,
          }}
        />
      </View>
      <Text style={[type.h2, { color: cor }]}>{score.toFixed(0)}%</Text>
    </View>
  );
}
