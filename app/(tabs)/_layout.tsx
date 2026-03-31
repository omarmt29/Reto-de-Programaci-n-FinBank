import { Redirect, Tabs } from 'expo-router';

import {
  BackgroundColors,
  Colors,
  NavigationColors,
} from '@/constants/theme';
import { useAuth } from '@/contexts/auth-context';
import { BarChart, Home, HandCoins , User } from 'lucide-react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

export default function TabLayout() {
  const { isAuthenticated, isReady } = useAuth();
  const insets = useSafeAreaInsets();
  const tabBarBottomPad = insets.bottom + 12;

  if (!isReady) {
    return null;
  }

  if (!isAuthenticated) {
    return <Redirect href="/login" />;
  }

  return (
    <Tabs
      screenOptions={{
        tabBarActiveTintColor: NavigationColors.tabBarActive,
        tabBarInactiveTintColor: NavigationColors.tabBarInactive,
        headerShown: false,
        headerTitleAlign: 'center',
        tabBarShowLabel: true,
        /** Evita trabajo en pestañas ocultas al abrir pantallas apiladas (p. ej. detalle). */
        freezeOnBlur: true,
        sceneStyle: { backgroundColor: BackgroundColors.primary },
        tabBarStyle: {
          backgroundColor: 'rgb(39, 38, 37)',
          borderTopColor: Colors.primary,
          borderTopWidth: 1,
          paddingTop: 5,
          minHeight: 50 + tabBarBottomPad,
        },
        tabBarLabelStyle: {
          fontSize: 11,
          fontWeight: '500',
        },
      }}>
        
      <Tabs.Screen name="index" options={{ title: 'Inicio', headerShown: false, tabBarIcon: ({ color, size }) => <Home color={color} size={size} /> }}  />
      <Tabs.Screen name="perfil" options={{ title: 'Perfil', headerShown: false, tabBarIcon: ({ color, size }) => <User color={color} size={size} /> }}  />
      <Tabs.Screen name="analitics" options={{ title: 'Analíticas', headerShown: false, tabBarIcon: ({ color, size }) => <BarChart color={color} size={size} /> }}  />
      <Tabs.Screen name="transfer" options={{ title: 'Transferir', headerShown: false, tabBarIcon: ({ color, size }) => <HandCoins  color={color} size={size} /> }}  />
    </Tabs>
  );
}
