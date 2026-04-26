import { useEffect } from 'react';
import { ActivityIndicator, Text, View } from 'react-native';
import { Redirect } from 'expo-router';
import { useAuth } from '../src/lib/auth';
import { useTheme } from '../src/theme/ThemeProvider';
import { t } from '@certifimx/shared';
import { track } from '../src/lib/analytics';

export default function SplashRoute() {
  const { session, loading } = useAuth();
  const { c, type } = useTheme();

  useEffect(() => {
    track({ evento: 'app_opened', propriedades: { plataforma: 'ios' } });
  }, []);

  if (loading) {
    return (
      <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center', backgroundColor: c.bg, gap: 12 }}>
        <ActivityIndicator color={c.primary} size="large" />
        <Text style={[type.h1, { color: c.text }]}>{t('common.appName')}</Text>
        <Text style={[type.caption, { color: c.textMuted }]}>{t('common.tagline')}</Text>
      </View>
    );
  }

  return session ? <Redirect href="/(tabs)/home" /> : <Redirect href="/(auth)/sign-in" />;
}
