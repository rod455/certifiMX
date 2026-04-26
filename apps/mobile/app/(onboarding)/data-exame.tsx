import { useState } from 'react';
import { Text, View, TextInput, StyleSheet } from 'react-native';
import { router, useLocalSearchParams } from 'expo-router';
import { ScreenContainer } from '../../src/components/ScreenContainer';
import { Button } from '../../src/components/Button';
import { useTheme } from '../../src/theme/ThemeProvider';
import { t } from '@certifimx/shared';

export default function DataExame() {
  const { figuraId } = useLocalSearchParams<{ figuraId: string }>();
  const { c, type, spacing, radius } = useTheme();
  const [data, setData] = useState('');
  const [horas, setHoras] = useState('1.5');
  const [naoAgende, setNaoAgende] = useState(false);

  function continuar() {
    router.push({
      pathname: '/(onboarding)/diagnostico',
      params: {
        figuraId,
        dataExame: naoAgende ? '' : data,
        horasDia: horas,
      },
    });
  }

  return (
    <ScreenContainer>
      <View style={{ gap: spacing.xs }}>
        <Text style={[type.h1, { color: c.text }]}>{t('onboarding.dataExame.titulo')}</Text>
        <Text style={[type.body, { color: c.textMuted }]}>{t('onboarding.dataExame.subtitulo')}</Text>
      </View>

      <View style={{ gap: spacing.sm }}>
        <Text style={[type.caption, { color: c.textMuted }]}>
          {t('onboarding.dataExame.fechaExamen')}
        </Text>
        <TextInput
          style={[
            styles.input,
            { borderColor: c.border, color: c.text, borderRadius: radius.md, backgroundColor: c.surface },
          ]}
          placeholder="AAAA-MM-DD"
          placeholderTextColor={c.textMuted}
          value={data}
          onChangeText={setData}
          editable={!naoAgende}
        />
        <Text
          onPress={() => setNaoAgende((v) => !v)}
          style={[type.caption, { color: naoAgende ? c.success : c.primary }]}
        >
          {naoAgende ? '✓ ' : '☐ '}
          {t('onboarding.dataExame.noAgende')}
        </Text>
      </View>

      <View style={{ gap: spacing.sm }}>
        <Text style={[type.caption, { color: c.textMuted }]}>
          {t('onboarding.dataExame.horasDia')}
        </Text>
        <TextInput
          style={[
            styles.input,
            { borderColor: c.border, color: c.text, borderRadius: radius.md, backgroundColor: c.surface },
          ]}
          keyboardType="decimal-pad"
          value={horas}
          onChangeText={setHoras}
        />
      </View>

      <Button label={t('common.continuar')} onPress={continuar} fullWidth />
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  input: {
    minHeight: 48,
    borderWidth: StyleSheet.hairlineWidth,
    paddingHorizontal: 14,
    fontSize: 15,
  },
});
