import { Tabs } from 'expo-router';
import { Text } from 'react-native';
import { useTheme } from '../../src/theme/ThemeProvider';
import { t } from '@certifimx/shared';

function TabIcon({ label, color }: { label: string; color: string }) {
  return <Text style={{ fontSize: 18, color }}>{label}</Text>;
}

export default function TabsLayout() {
  const { c } = useTheme();
  return (
    <Tabs
      screenOptions={{
        tabBarActiveTintColor: c.primary,
        tabBarInactiveTintColor: c.textMuted,
        tabBarStyle: { backgroundColor: c.surface, borderTopColor: c.border },
        headerStyle: { backgroundColor: c.bg },
        headerTitleStyle: { color: c.text },
        headerShadowVisible: false,
      }}
    >
      <Tabs.Screen
        name="home"
        options={{
          title: 'Home',
          headerShown: false,
          tabBarIcon: ({ color }) => <TabIcon label="🏠" color={color} />,
        }}
      />
      <Tabs.Screen
        name="praticar"
        options={{
          title: t('praticar.titulo'),
          tabBarIcon: ({ color }) => <TabIcon label="📚" color={color} />,
        }}
      />
      <Tabs.Screen
        name="simulados"
        options={{
          title: t('simulados.titulo'),
          tabBarIcon: ({ color }) => <TabIcon label="📝" color={color} />,
        }}
      />
      <Tabs.Screen
        name="progresso"
        options={{
          title: t('progreso.titulo'),
          tabBarIcon: ({ color }) => <TabIcon label="📈" color={color} />,
        }}
      />
      <Tabs.Screen
        name="conta"
        options={{
          title: t('conta.titulo'),
          tabBarIcon: ({ color }) => <TabIcon label="👤" color={color} />,
        }}
      />
    </Tabs>
  );
}
