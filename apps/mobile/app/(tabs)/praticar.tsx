import { Text, View, Pressable } from 'react-native';
import { ScreenContainer } from '../../src/components/ScreenContainer';
import { Card } from '../../src/components/Card';
import { useTheme } from '../../src/theme/ThemeProvider';
import { t } from '@certifimx/shared';

const MODOS = [
  { key: 'libre', emoji: '🎯', i18n: 'praticar.modos.libre' as const, descr: 'Pregunta a pregunta con explicación' },
  { key: 'misErrores', emoji: '🔁', i18n: 'praticar.modos.misErrores' as const, descr: 'Refuerza lo que fallaste' },
  { key: 'favoritas', emoji: '⭐', i18n: 'praticar.modos.favoritas' as const, descr: 'Tus preguntas marcadas' },
  { key: 'aleatorio', emoji: '🎲', i18n: 'praticar.modos.aleatorio' as const, descr: '10 preguntas rápidas' },
  { key: 'porModulo', emoji: '📂', i18n: 'praticar.modos.porModulo' as const, descr: 'Filtra por módulo' },
];

export default function Praticar() {
  const { c, type, spacing } = useTheme();
  return (
    <ScreenContainer>
      <Text style={[type.h1, { color: c.text }]}>{t('praticar.titulo')}</Text>
      <View style={{ gap: spacing.sm }}>
        {MODOS.map((m) => (
          <Pressable key={m.key} onPress={() => { /* TODO: abrir tela de questão com filtro */ }}>
            <Card>
              <View style={{ flexDirection: 'row', alignItems: 'center', gap: spacing.md }}>
                <Text style={{ fontSize: 28 }}>{m.emoji}</Text>
                <View style={{ flex: 1 }}>
                  <Text style={[type.h3, { color: c.text }]}>{t(m.i18n)}</Text>
                  <Text style={[type.caption, { color: c.textMuted }]}>{m.descr}</Text>
                </View>
              </View>
            </Card>
          </Pressable>
        ))}
      </View>
    </ScreenContainer>
  );
}
