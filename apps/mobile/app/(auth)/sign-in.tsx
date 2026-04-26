import { useState } from 'react';
import { Text, TextInput, View, StyleSheet, KeyboardAvoidingView, Platform } from 'react-native';
import { Link, router } from 'expo-router';
import { ScreenContainer } from '../../src/components/ScreenContainer';
import { Button } from '../../src/components/Button';
import { useTheme } from '../../src/theme/ThemeProvider';
import { useAuth } from '../../src/lib/auth';
import { t } from '@certifimx/shared';
import { track } from '../../src/lib/analytics';

export default function SignIn() {
  const { c, type, spacing, radius } = useTheme();
  const { signInWithEmail, signUpWithEmail } = useAuth();
  const [mode, setMode] = useState<'sign-in' | 'sign-up'>('sign-in');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [accepted, setAccepted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const isSignUp = mode === 'sign-up';

  async function onSubmit() {
    setError(null);
    if (!email || !password) {
      setError(t('errores.intentaDeNuevo'));
      return;
    }
    if (isSignUp && !accepted) {
      setError(t('auth.aceptoTerminos'));
      return;
    }
    setSubmitting(true);
    const result = isSignUp
      ? await signUpWithEmail(email, password)
      : await signInWithEmail(email, password);
    setSubmitting(false);
    if (result.error) {
      setError(result.error);
      return;
    }
    if (isSignUp) {
      track({ evento: 'sign_up_completed', propriedades: { metodo: 'email' } });
      router.replace('/(onboarding)/seletor-figura');
    } else {
      router.replace('/(tabs)/home');
    }
  }

  return (
    <KeyboardAvoidingView style={{ flex: 1 }} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
      <ScreenContainer>
        <View style={{ gap: spacing.xs, marginTop: spacing.xl }}>
          <Text style={[type.display, { color: c.text }]}>{t('common.appName')}</Text>
          <Text style={[type.body, { color: c.textMuted }]}>{t('common.tagline')}</Text>
        </View>

        <View style={{ gap: spacing.md, marginTop: spacing.lg }}>
          <View>
            <Text style={[type.caption, { color: c.textMuted, marginBottom: spacing.xs }]}>
              {t('auth.correoElectronico')}
            </Text>
            <TextInput
              style={[
                styles.input,
                { borderColor: c.border, color: c.text, borderRadius: radius.md, backgroundColor: c.surface },
              ]}
              autoCapitalize="none"
              keyboardType="email-address"
              autoComplete="email"
              value={email}
              onChangeText={setEmail}
              placeholder="tu@correo.com"
              placeholderTextColor={c.textMuted}
            />
          </View>

          <View>
            <Text style={[type.caption, { color: c.textMuted, marginBottom: spacing.xs }]}>
              {t('auth.contrasena')}
            </Text>
            <TextInput
              style={[
                styles.input,
                { borderColor: c.border, color: c.text, borderRadius: radius.md, backgroundColor: c.surface },
              ]}
              secureTextEntry
              value={password}
              onChangeText={setPassword}
              placeholder="••••••••"
              placeholderTextColor={c.textMuted}
            />
          </View>

          {isSignUp && (
            <Text
              onPress={() => setAccepted((v) => !v)}
              style={[type.caption, { color: accepted ? c.success : c.textMuted }]}
            >
              {accepted ? '✓ ' : '☐ '}
              {t('auth.aceptoTerminos')}
            </Text>
          )}

          {error && <Text style={[type.caption, { color: c.danger }]}>{error}</Text>}

          <Button
            label={isSignUp ? t('auth.crearCuenta') : t('auth.iniciarSesion')}
            onPress={onSubmit}
            loading={submitting}
            fullWidth
          />

          <Text
            onPress={() => setMode(isSignUp ? 'sign-in' : 'sign-up')}
            style={[type.caption, { color: c.primary, textAlign: 'center', marginTop: spacing.sm }]}
          >
            {isSignUp ? t('auth.yaHagoTengoCuenta') : t('auth.noTengoCuenta')}
          </Text>
        </View>
      </ScreenContainer>
    </KeyboardAvoidingView>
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
