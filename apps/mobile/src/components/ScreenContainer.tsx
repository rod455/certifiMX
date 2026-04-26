import { ScrollView, View, StyleSheet, type ViewStyle } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useTheme } from '../theme/ThemeProvider';
import type { PropsWithChildren } from 'react';

interface Props {
  scrollable?: boolean;
  contentStyle?: ViewStyle;
}

export function ScreenContainer({ children, scrollable = true, contentStyle }: PropsWithChildren<Props>) {
  const { c, spacing } = useTheme();
  const inner = (
    <View style={[{ padding: spacing.md, gap: spacing.md, flexGrow: 1 }, contentStyle]}>
      {children}
    </View>
  );
  return (
    <SafeAreaView edges={['top']} style={[styles.flex, { backgroundColor: c.bg }]}>
      {scrollable ? (
        <ScrollView contentContainerStyle={{ flexGrow: 1 }}>{inner}</ScrollView>
      ) : (
        inner
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({ flex: { flex: 1 } });
