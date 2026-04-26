import { Text, View } from 'react-native';
import { ScreenContainer } from '../../src/components/ScreenContainer';
import { Card } from '../../src/components/Card';
import { useTheme } from '../../src/theme/ThemeProvider';
import { t, SIMULADO_AMIB } from '@certifimx/shared';

const SIMULADOS_MOCK = [
  { id: 1, nome: 'Simulado 1', dificuldade: 'Fácil', status: 'no_iniciado' as const, premium: false },
  { id: 2, nome: 'Simulado 2', dificuldade: 'Intermedio', status: 'no_iniciado' as const, premium: true },
  { id: 3, nome: 'Simulado 3', dificuldade: 'Difícil', status: 'no_iniciado' as const, premium: true },
];

export default function Simulados() {
  const { c, type, spacing } = useTheme();
  return (
    <ScreenContainer>
      <Text style={[type.h1, { color: c.text }]}>{t('simulados.titulo')}</Text>
      <Text style={[type.caption, { color: c.textMuted }]}>
        {SIMULADO_AMIB.numeroQuestoes} preguntas · {SIMULADO_AMIB.tempoMinutos} min · aprobación {SIMULADO_AMIB.scoreAprovacao}/{SIMULADO_AMIB.scoreMax}
      </Text>

      <View style={{ gap: spacing.sm }}>
        {SIMULADOS_MOCK.map((s) => (
          <Card key={s.id}>
            <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
              <Text style={[type.h3, { color: c.text }]}>{s.nome}</Text>
              {s.premium && (
                <Text style={[type.micro, { color: c.warning }]}>PREMIUM</Text>
              )}
            </View>
            <Text style={[type.caption, { color: c.textMuted, marginTop: 4 }]}>
              {s.dificuldade} · {SIMULADO_AMIB.numeroQuestoes} preguntas
            </Text>
          </Card>
        ))}
      </View>
    </ScreenContainer>
  );
}
