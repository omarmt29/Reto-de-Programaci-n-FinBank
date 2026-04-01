import { Redirect, useRouter } from 'expo-router';
import { useState } from 'react';
import { Alert, KeyboardAvoidingView, Platform, Pressable } from 'react-native';

import { ScreenContent } from '@/components/screen-content';
import { Box } from '@/components/ui/box';
import { Button, ButtonSpinner, ButtonText } from '@/components/ui/button';
import { Input, InputField } from '@/components/ui/input';
import { Text } from '@/components/ui/text';
import { DEMO_LOGIN_EMAIL, DEMO_LOGIN_PASSWORD, useAuth } from '@/contexts/auth-context';
import { Eye, EyeOff   } from 'lucide-react-native';

export default function LoginScreen() {
  const { login, isAuthenticated, isReady } = useAuth();
  const router = useRouter();
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  if (!isReady) {
    return null;
  }

  if (isAuthenticated) {
    return <Redirect href="/(tabs)" />;
  }

  const onSubmit = () => {
    if (isSubmitting) return;
    setIsSubmitting(true);
    void (async () => {
      try {
        const ok = await login(username, password);
        if (ok) {
          router.replace('/(tabs)');
        } else {
          Alert.alert(
            'No se pudo iniciar sesión',
            `Correo o contraseña incorrectos, o el servidor no responde. Asegúrate de ejecutar npm run api. Prueba: ${DEMO_LOGIN_EMAIL} / ${DEMO_LOGIN_PASSWORD}`
          );
        }
      } finally {
        setIsSubmitting(false);
      }
    })();
  };

  return (
    <ScreenContent className=" px-6" >
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        className="max-w-[400px] w-full flex-1 justify-start pt-20 self-center">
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



          <Box className="relative flex flex-row w-full">
            <Input variant="underlined" size="lg" isDisabled={false} isInvalid={false} isReadOnly={false} className="w-full">
              <InputField
                placeholder="Contraseña"
                value={password}
                onChangeText={setPassword}
                secureTextEntry={!showPassword}
              />

            </Input>
            <Pressable className="absolute right-0 top-3 z-10 self-center" onPress={() => setShowPassword(!showPassword)}>
              {showPassword ? <Eye  color="#666" size={20}/> : <EyeOff  color="#666" size={20} /> }
            </Pressable>
          </Box>


          <Button
            action="primary"
            className="mt-2"
            onPress={onSubmit}
            isDisabled={isSubmitting}>
            {isSubmitting ? <ButtonSpinner color="#fff" /> : <ButtonText>Entrar</ButtonText>}
          </Button>
        </Box>
      </KeyboardAvoidingView>
    </ScreenContent>
  );
}
