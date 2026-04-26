import { Text, View, Pressable } from 'react-native';
import { router } from 'expo-router';
import { ScreenContainer } from '../../src/components/ScreenContainer';
import { Card } from '../../src/components/Card';
import { Button } from '../../src/components/Button';
import { useTheme } from '../../src/theme/ThemeProvider';
import { useAuth } from '../../src/lib/auth';
import { t } from '@certifimx/shared';

export default function Conta() {
  const { c, type, spacing } = useTheme();
  const { user, signOut } = useAuth();

  // Placeholder; integrar com tabela assinaturas
  const plano = 'free' as 'free' | 'trial' | 'premium';

  async function logout() {
    await signOut();
    router.replace('/(auth)/sign-in');
  }

  return (
    <ScreenContainer>
      <Text style={[type.h1, { color: c.text }]}>{t('conta.titulo')}</Text>

      <Card>
        <Text style={[type.caption, { color: c.textMuted }]}>{t('conta.perfil')}</Text>
        <Text style={[type.h3, { color: c.text, marginTop: 4 }]}>{user?.email ?? '—'}</Text>
      </Card>

      <Card>
        <Text style={[type.caption, { color: c.textMuted }]}>{t('conta.asinatura')}</Text>
        <Text style={[type.h3, { color: c.text, marginTop: 4 }]}>
          {plano === 'free' ? t('conta.free') : t('conta.premium')}
        </Text>
        {plano === 'free' && (
          <View style={{ marginTop: spacing.sm }}>
            <Button label={t('conta.actualizar')} onPress={() => router.push('/paywall')} fullWidth />
          </View>
        )}
      </Card>

      <Pressable>
        <Card>
          <Text style={[type.body, { color: c.text }]}>{t('conta.notificacoes')}</Text>
        </Card>
      </Pressable>

      <Pressable>
        <Card>
          <Text style={[type.body, { color: c.text }]}>{t('conta.preferencias')}</Text>
        </Card>
      </Pressable>

      <Pressable>
        <Card>
          <Text style={[type.body, { color: c.text }]}>{t('conta.suporte')}</Text>
        </Card>
      </Pressable>

      <Button label={t('conta.sair')} onPress={logout} variant="ghost" fullWidth />
    </ScreenContainer>
  );
}
