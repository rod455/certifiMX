import { Text, View } from 'react-native';
import { router } from 'expo-router';
import { ScreenContainer } from '../../src/components/ScreenContainer';
import { Card } from '../../src/components/Card';
import { Button } from '../../src/components/Button';
import { Termometro } from '../../src/components/Termometro';
import { useTheme } from '../../src/theme/ThemeProvider';
import { t } from '@certifimx/shared';

function saudacao(): string {
  const h = new Date().getHours();
  if (h < 12) return t('home.saudacaoManha');
  if (h < 19) return t('home.saudacaoTarde');
  return t('home.saudacaoNoite');
}

export default function Home() {
  const { c, type, spacing } = useTheme();

  // Placeholders — substituir por queries reais a Supabase
  const metaQuestoesFeitas = 8;
  const metaQuestoesAlvo = 30;
  const streak = 5;
  const termometroScore = 58;
  const proximaAcao = 'Continúa el módulo de Marco Normativo';

  return (
    <ScreenContainer>
      <View style={{ gap: spacing.xs }}>
        <Text style={[type.caption, { color: c.textMuted }]}>{saudacao()}</Text>
        <Text style={[type.h1, { color: c.text }]}>{t('common.appName')}</Text>
      </View>

      <Card>
        <Text style={[type.caption, { color: c.textMuted }]}>{t('home.metaDiaria')}</Text>
        <Text style={[type.h2, { color: c.text, marginTop: 4 }]}>
          {metaQuestoesFeitas} / {metaQuestoesAlvo} preguntas
        </Text>
        <View
          style={{
            height: 8,
            backgroundColor: c.surfaceMuted,
            borderRadius: 999,
            marginTop: spacing.sm,
            overflow: 'hidden',
          }}
        >
          <View
            style={{
              width: `${Math.min(100, (metaQuestoesFeitas / metaQuestoesAlvo) * 100)}%`,
              height: '100%',
              backgroundColor: c.primary,
            }}
          />
        </View>
        <View style={{ marginTop: spacing.md }}>
          <Button
            label={t('home.continuarEstudio')}
            onPress={() => router.push('/(tabs)/praticar')}
            fullWidth
          />
        </View>
      </Card>

      <Card>
        <Text style={[type.caption, { color: c.textMuted }]}>🔥 {t('home.streakDias', { dias: streak })}</Text>
      </Card>

      <Card>
        <Termometro score={termometroScore} label={t('home.termometro')} />
      </Card>

      <Card>
        <Text style={[type.caption, { color: c.textMuted }]}>{t('home.proximaAcao')}</Text>
        <Text style={[type.h3, { color: c.text, marginTop: 4 }]}>{proximaAcao}</Text>
      </Card>
    </ScreenContainer>
  );
}
