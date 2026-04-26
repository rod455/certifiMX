import { Text, View } from 'react-native';
import { ScreenContainer } from '../../src/components/ScreenContainer';
import { Card } from '../../src/components/Card';
import { Termometro } from '../../src/components/Termometro';
import { useTheme } from '../../src/theme/ThemeProvider';
import { t } from '@certifimx/shared';

export default function Progresso() {
  const { c, type, spacing } = useTheme();

  // Mocks — serão substituídos por queries reais
  const stats = {
    totalPreguntas: 247,
    tempoEstudoHoras: 12.5,
    streakAtual: 5,
    streakRecord: 14,
  };

  return (
    <ScreenContainer>
      <Text style={[type.h1, { color: c.text }]}>{t('progreso.titulo')}</Text>

      <Card>
        <Termometro score={58} label={t('home.termometro')} />
      </Card>

      <View style={{ flexDirection: 'row', gap: spacing.sm }}>
        <Card style={{ flex: 1 }}>
          <Text style={[type.caption, { color: c.textMuted }]}>{t('progreso.totalPreguntas')}</Text>
          <Text style={[type.h2, { color: c.text }]}>{stats.totalPreguntas}</Text>
        </Card>
        <Card style={{ flex: 1 }}>
          <Text style={[type.caption, { color: c.textMuted }]}>{t('progreso.tempoEstudo')}</Text>
          <Text style={[type.h2, { color: c.text }]}>{stats.tempoEstudoHoras}h</Text>
        </Card>
      </View>

      <View style={{ flexDirection: 'row', gap: spacing.sm }}>
        <Card style={{ flex: 1 }}>
          <Text style={[type.caption, { color: c.textMuted }]}>{t('progreso.streakAtual')}</Text>
          <Text style={[type.h2, { color: c.text }]}>🔥 {stats.streakAtual}</Text>
        </Card>
        <Card style={{ flex: 1 }}>
          <Text style={[type.caption, { color: c.textMuted }]}>{t('progreso.streakRecord')}</Text>
          <Text style={[type.h2, { color: c.text }]}>🏆 {stats.streakRecord}</Text>
        </Card>
      </View>
    </ScreenContainer>
  );
}
