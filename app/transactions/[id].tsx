import { Stack, useLocalSearchParams } from 'expo-router';
import { Platform } from 'react-native';
import Animated, { FadeIn, FadeInDown } from 'react-native-reanimated';

import { ScreenContent } from '@/components/screen-content';
import { Box } from '@/components/ui/box';
import { Text } from '@/components/ui/text';
import { surfaceCardClass } from '@/constants/theme';
import { useAuth } from '@/contexts/auth-context';

export default function TransactionDetailScreen() {
  const { id: idParam } = useLocalSearchParams<{ id: string | string[] }>();
  const id = Array.isArray(idParam) ? idParam[0] : idParam;
  const { accounts, transactions } = useAuth();

  const transaction = transactions.find((t) => t.id === id);

  const currencyForTransaction = () => {
    if (!transaction) return '';
    const accId =
      transaction.type === 'depósito'
        ? transaction.toAccountId
        : transaction.fromAccountId;
    return (
      accounts.find((a) => a.id === accId)?.currency ??
      accounts[0]?.currency ??
      ''
    );
  };

  if (!transaction) {
    return (
      <>
        <Stack.Screen options={{ title: 'Movimiento' }} />
        <ScreenContent>
          <Text className="text-typography-500">
            No encontramos este movimiento.
          </Text>
        </ScreenContent>
      </>
    );
  }

  const cur = currencyForTransaction();
  const isIn = transaction.type === 'depósito';
  const when = new Date(transaction.date);

  return (
    <>
      <Stack.Screen options={{ title: 'Detalle del movimiento' }} />
      <ScreenContent className="px-5 pb-10">
        {Platform.OS === 'web' ? (
          <Box className={`${surfaceCardClass} gap-4`}>
            <Box className="flex flex-row flex-wrap items-baseline justify-between gap-2">
              <Text size="sm" className="text-typography-500">
                {when.toLocaleString('es-ES', {
                  dateStyle: 'medium',
                  timeStyle: 'short',
                })}
              </Text>
              <Text
                size="3xl"
                bold
                className={`tabular-nums ${
                  isIn ? 'text-success-600' : 'text-error-500'
                }`}>
                {isIn ? '+' : '-'}
                {transaction.amount} {cur}
              </Text>
            </Box>

            <Box className="gap-2 border-t border-outline-200 pt-4">
              <Text size="xs" className="uppercase text-typography-500">
                Concepto
              </Text>
              <Text size="lg" className="text-typography-900">
                {transaction.description}
              </Text>
            </Box>

            <Box className="flex flex-row flex-wrap gap-2">
              <Text
                size="sm"
                className={`rounded-full px-3 py-1 ${
                  isIn
                    ? 'bg-green-100 text-green-800'
                    : 'bg-red-100 text-red-700'
                }`}>
                {transaction.type}
              </Text>
              <Text size="xs" className="self-center text-typography-500">
                ID · {transaction.id}
              </Text>
            </Box>

            <Box className="gap-2 border-t border-outline-200 pt-4">
              <Text size="xs" className="text-typography-500">
                Cuenta origen
              </Text>
              <Text size="sm" className="text-typography-800">
                {transaction.fromAccountId || '—'}
              </Text>
              <Text size="xs" className="mt-2 text-typography-500">
                Cuenta destino
              </Text>
              <Text size="sm" className="text-typography-800">
                {transaction.toAccountId || '—'}
              </Text>
            </Box>
          </Box>
        ) : (
          <Animated.View entering={FadeIn.duration(320)}>
            <Box className={`${surfaceCardClass} gap-4`}>
              <Animated.View entering={FadeInDown.delay(80).duration(320)}>
                <Box className="flex flex-row flex-wrap items-baseline justify-between gap-2">
                  <Text size="sm" className="text-typography-500">
                    {when.toLocaleString('es-ES', {
                      dateStyle: 'medium',
                      timeStyle: 'short',
                    })}
                  </Text>
                  <Text
                    size="3xl"
                    bold
                    className={`tabular-nums ${
                      isIn ? 'text-success-600' : 'text-error-500'
                    }`}>
                    {isIn ? '+' : '-'}
                    {transaction.amount} {cur}
                  </Text>
                </Box>
              </Animated.View>

              <Box className="gap-2 border-t border-outline-200 pt-4">
                <Text size="xs" className="uppercase text-typography-500">
                  Concepto
                </Text>
                <Text size="lg" className="text-typography-900">
                  {transaction.description}
                </Text>
              </Box>

              <Box className="flex flex-row flex-wrap gap-2">
                <Text
                  size="sm"
                  className={`rounded-full px-3 py-1 ${
                    isIn
                      ? 'bg-green-100 text-green-800'
                      : 'bg-red-100 text-red-700'
                  }`}>
                  {transaction.type}
                </Text>
                <Text size="xs" className="self-center text-typography-500">
                  ID · {transaction.id}
                </Text>
              </Box>

              <Box className="gap-2 border-t border-outline-200 pt-4">
                <Text size="xs" className="text-typography-500">
                  Cuenta origen
                </Text>
                <Text size="sm" className="text-typography-800">
                  {transaction.fromAccountId || '—'}
                </Text>
                <Text size="xs" className="mt-2 text-typography-500">
                  Cuenta destino
                </Text>
                <Text size="sm" className="text-typography-800">
                  {transaction.toAccountId || '—'}
                </Text>
              </Box>
            </Box>
          </Animated.View>
        )}
      </ScreenContent>
    </>
  );
}
