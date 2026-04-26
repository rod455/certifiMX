import { Text, View } from 'react-native';
import { router, useLocalSearchParams } from 'expo-router';
import { ScreenContainer } from '../../src/components/ScreenContainer';
import { Card } from '../../src/components/Card';
import { Button } from '../../src/components/Button';
import { Termometro } from '../../src/components/Termometro';
import { useTheme } from '../../src/theme/ThemeProvider';
import { t } from '@certifimx/shared';

/**
 * Resultado do diagnóstico — placeholder com valores ilustrativos.
 * Após integração com Supabase, ler scores reais de respostas_usuario(contexto='diagnostico').
 */
export default function Resultado() {
  const { c, type, spacing } = useTheme();
  const params = useLocalSearchParams<{ figuraId: string; dataExame: string; horasDia: string }>();

  // Mock até integração: nível intermediário 58%
  const scoreGeral = 58;
  const probabilidade = 42;
  const semanas = 6;

  function gerarPlano() {
    router.replace({
      pathname: '/(tabs)/home',
      params,
    });
  }

  return (
    <ScreenContainer>
      <Text style={[type.h1, { color: c.text }]}>{t('onboarding.resultado.titulo')}</Text>

      <Card>
        <Text style={[type.caption, { color: c.textMuted }]}>{t('onboarding.resultado.tuNivel')}</Text>
        <Termometro score={scoreGeral} />
        <Text style={[type.h3, { color: c.text, marginTop: spacing.sm }]}>
          {scoreGeral < 40
            ? t('onboarding.resultado.iniciante')
            : scoreGeral < 70
              ? t('onboarding.resultado.intermediario')
              : t('onboarding.resultado.avancado')}
        </Text>
      </Card>

      <Card>
        <Text style={[type.caption, { color: c.textMuted }]}>
          {t('onboarding.resultado.probabilidadActual')}
        </Text>
        <Text style={[type.display, { color: c.primary, marginTop: 4 }]}>{probabilidade}%</Text>
      </Card>

      <Card>
        <Text style={[type.caption, { color: c.textMuted }]}>
          {t('onboarding.resultado.tiempoEstimado')}
        </Text>
        <Text style={[type.h2, { color: c.text, marginTop: 4 }]}>~{semanas} semanas</Text>
      </Card>

      <Button label={t('onboarding.resultado.gerarPlano')} onPress={gerarPlano} fullWidth />
    </ScreenContainer>
  );
}
