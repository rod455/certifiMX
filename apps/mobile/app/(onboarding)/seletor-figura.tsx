import { useState } from 'react';
import { Text, View, Pressable, StyleSheet } from 'react-native';
import { router } from 'expo-router';
import { ScreenContainer } from '../../src/components/ScreenContainer';
import { Card } from '../../src/components/Card';
import { Button } from '../../src/components/Button';
import { useTheme } from '../../src/theme/ThemeProvider';
import { FIGURAS_AMIB, t, type FiguraId } from '@certifimx/shared';
import { track } from '../../src/lib/analytics';

export default function SeletorFigura() {
  const { c, type, spacing, radius } = useTheme();
  const [selecionada, setSelecionada] = useState<FiguraId | null>(null);

  function continuar() {
    if (!selecionada) return;
    track({ evento: 'onboarding_started', propriedades: { figuraId: selecionada } });
    router.push({ pathname: '/(onboarding)/data-exame', params: { figuraId: String(selecionada) } });
  }

  return (
    <ScreenContainer>
      <View style={{ gap: spacing.xs }}>
        <Text style={[type.h1, { color: c.text }]}>{t('onboarding.seletorFigura.titulo')}</Text>
        <Text style={[type.body, { color: c.textMuted }]}>{t('onboarding.seletorFigura.subtitulo')}</Text>
      </View>

      <View style={{ gap: spacing.sm }}>
        {FIGURAS_AMIB.map((f) => {
          const isSel = selecionada === f.id;
          return (
            <Pressable key={f.id} onPress={() => setSelecionada(f.id)}>
              <Card
                style={{
                  borderColor: isSel ? c.primary : c.border,
                  borderWidth: isSel ? 2 : StyleSheet.hairlineWidth,
                  backgroundColor: isSel ? c.surfaceMuted : c.surface,
                }}
              >
                <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
                  <Text style={[type.caption, { color: c.primary }]}>
                    {f.codigo} · {f.serie}
                  </Text>
                  <Text style={[type.caption, { color: c.textMuted }]}>
                    {'★'.repeat(f.dificuldade)}
                    {'☆'.repeat(5 - f.dificuldade)}
                  </Text>
                </View>
                <Text style={[type.h3, { color: c.text, marginTop: 4 }]}>{f.nome}</Text>
                <Text style={[type.caption, { color: c.textMuted, marginTop: 4 }]}>
                  {f.descricao}
                </Text>
              </Card>
            </Pressable>
          );
        })}
      </View>

      <View style={{ marginTop: spacing.md, gap: spacing.sm }}>
        <Button label={t('common.continuar')} onPress={continuar} disabled={!selecionada} fullWidth />
      </View>
    </ScreenContainer>
  );
}
