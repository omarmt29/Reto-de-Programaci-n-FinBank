import { Redirect, Stack } from 'expo-router';

import { BackgroundColors, Colors } from '@/constants/theme';
import { useAuth } from '@/contexts/auth-context';

export default function TransactionsStackLayout() {
  const { isAuthenticated, isReady } = useAuth();

  if (!isReady) {
    return null;
  }

  if (!isAuthenticated) {
    return <Redirect href="/login" />;
  }

  return (
    <Stack
      screenOptions={{
        headerShown: true,
        headerStyle: { backgroundColor: 'rgb(39, 38, 37)' },
        headerTintColor: Colors.primary,
        headerTitleStyle: { color: Colors.primary, fontWeight: '600' },
        headerShadowVisible: false,
        animation: 'slide_from_right',
        gestureEnabled: true,
        contentStyle: { backgroundColor: BackgroundColors.primary },
      }}
    />
  );
}
