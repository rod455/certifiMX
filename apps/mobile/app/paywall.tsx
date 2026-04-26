import { Text, View } from 'react-native';
import { router } from 'expo-router';
import { ScreenContainer } from '../src/components/ScreenContainer';
import { Card } from '../src/components/Card';
import { Button } from '../src/components/Button';
import { useTheme } from '../src/theme/ThemeProvider';
import { t, PRECOS_MXN, TRIAL_DIAS } from '@certifimx/shared';
import { track } from '../src/lib/analytics';
import { useEffect } from 'react';

const BENEFICIOS = [
  'paywall.sinAds',
  'paywall.preguntasIlimitadas',
  'paywall.simuladosIlimitados',
  'paywall.roadmapCompleto',
  'paywall.offline',
  'paywall.soportePrioritario',
] as const;

export default function Paywall() {
  const { c, type, spacing } = useTheme();

  useEffect(() => {
    track({ evento: 'paywall_viewed', propriedades: { gatilho: 'manual' } });
  }, []);

  return (
    <ScreenContainer>
      <Text style={[type.display, { color: c.text }]}>{t('paywall.titulo')}</Text>

      <Card>
        {BENEFICIOS.map((b) => (
          <Text key={b} style={[type.body, { color: c.text, marginVertical: 4 }]}>
            ✓ {t(b)}
          </Text>
        ))}
      </Card>

      <View style={{ gap: spacing.sm }}>
        <Card style={{ borderColor: c.primary, borderWidth: 2 }}>
          <Text style={[type.caption, { color: c.textMuted }]}>Semestral · {t('paywall.ahorra', { pct: 22 })}</Text>
          <Text style={[type.h2, { color: c.text }]}>MXN${PRECOS_MXN.semestral}</Text>
          <Text style={[type.caption, { color: c.textMuted }]}>
            ~MXN${Math.round(PRECOS_MXN.semestral / 6)} {t('paywall.porMes')}
          </Text>
        </Card>

        <Card>
          <Text style={[type.caption, { color: c.textMuted }]}>Trimestral · {t('paywall.ahorra', { pct: 11 })}</Text>
          <Text style={[type.h2, { color: c.text }]}>MXN${PRECOS_MXN.trimestral}</Text>
        </Card>

        <Card>
          <Text style={[type.caption, { color: c.textMuted }]}>Mensual</Text>
          <Text style={[type.h2, { color: c.text }]}>MXN${PRECOS_MXN.mensal} {t('paywall.porMes')}</Text>
        </Card>
      </View>

      <Button
        label={t('paywall.activarTrial').replace('7', String(TRIAL_DIAS))}
        onPress={() => {
          track({ evento: 'trial_activated', propriedades: {} });
          router.back();
        }}
        fullWidth
      />
      <Button label={t('paywall.quizas')} variant="ghost" onPress={() => router.back()} fullWidth />
    </ScreenContainer>
  );
}
