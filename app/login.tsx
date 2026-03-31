import { Redirect, useRouter } from 'expo-router';
import { useState } from 'react';
import { Alert, KeyboardAvoidingView, Platform } from 'react-native';

import { ScreenContent } from '@/components/screen-content';
import { Box } from '@/components/ui/box';
import { Button, ButtonText } from '@/components/ui/button';
import { Input, InputField } from '@/components/ui/input';
import { Text } from '@/components/ui/text';
import { DEMO_LOGIN_EMAIL, DEMO_LOGIN_PASSWORD, useAuth } from '@/contexts/auth-context';

export default function LoginScreen() {
  const { login, isAuthenticated, isReady } = useAuth();
  const router = useRouter();
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');

  if (!isReady) {
    return null;
  }

  if (isAuthenticated) {
    return <Redirect href="/(tabs)" />;
  }

  const onSubmit = () => {
    const ok = login(username, password);
    if (ok) {
      router.replace('/(tabs)');
    } else {
      Alert.alert(
        'No se pudo iniciar sesión',
        `Correo o contraseña incorrectos. Prueba: ${DEMO_LOGIN_EMAIL} / ${DEMO_LOGIN_PASSWORD}`
      );
    }
  };

  return (
    <ScreenContent className="justify-center px-6" edges={['top', 'right', 'bottom', 'left']}>
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        className="max-w-[400px] w-full flex-1 justify-center self-center">
        <Box className="gap-4 py-2">
          <Text size="4xl" bold className="text-center text-typography-950">
            FinBank
          </Text>
          <Text className="mb-2 text-center text-typography-500">
            Inicia sesión
          </Text>

          <Input variant="underlined" size="lg" isDisabled={false} isInvalid={false} isReadOnly={false}>
            <InputField
              placeholder="Correo electrónico"
              keyboardType="email-address"
              value={username}
              onChangeText={setUsername}
              autoCorrect={false}
              autoCapitalize="none"
            />
          </Input>

          <Input variant="underlined" size="lg" isDisabled={false} isInvalid={false} isReadOnly={false}>
            <InputField
              placeholder="Contraseña"
              value={password}
              onChangeText={setPassword}
              secureTextEntry
            />
          </Input>

          <Button action="primary" className="mt-2" onPress={onSubmit}>
            <ButtonText>Entrar</ButtonText>
          </Button>
        </Box>
      </KeyboardAvoidingView>
    </ScreenContent>
  );
}
