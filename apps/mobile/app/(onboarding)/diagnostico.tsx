import { Text, View } from 'react-native';
import { router, useLocalSearchParams } from 'expo-router';
import { ScreenContainer } from '../../src/components/ScreenContainer';
import { Button } from '../../src/components/Button';
import { Card } from '../../src/components/Card';
import { useTheme } from '../../src/theme/ThemeProvider';
import { t } from '@certifimx/shared';

/**
 * Tela introdutória do diagnóstico.
 * O motor adaptativo (selecionarProximaQuestao / registrarResposta /
 * consolidarDiagnostico) já está em @certifimx/shared/logic/diagnostico.
 *
 * O loop de questões é renderizado pela tela de prática (compartilhada)
 * com `contexto=diagnostico`. Ao concluir, navega para resultado.
 */
export default function DiagnosticoIntro() {
  const params = useLocalSearchParams<{ figuraId: string; dataExame: string; horasDia: string }>();
  const { c, type, spacing } = useTheme();

  function comecar() {
    router.push({
      pathname: '/(onboarding)/resultado',
      params,
    });
  }

  return (
    <ScreenContainer>
      <View style={{ gap: spacing.xs, marginTop: spacing.lg }}>
        <Text style={[type.h1, { color: c.text }]}>{t('onboarding.diagnostico.titulo')}</Text>
        <Text style={[type.body, { color: c.textMuted }]}>
          {t('onboarding.diagnostico.subtitulo')}
        </Text>
      </View>

      <Card>
        <Text style={[type.h3, { color: c.text }]}>¿Cómo funciona?</Text>
        <Text style={[type.body, { color: c.textMuted, marginTop: 8 }]}>
          • 15 a 20 preguntas adaptativas{'\n'}
          • Cubre todos los módulos de tu figura{'\n'}
          • Calibramos tu nivel para crear tu plan{'\n'}
          • {t('onboarding.diagnostico.duracion')}
        </Text>
      </Card>

      <Button label={t('onboarding.diagnostico.comenzar')} onPress={comecar} fullWidth />
    </ScreenContainer>
  );
}
