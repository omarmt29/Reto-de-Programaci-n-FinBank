import { Stack, useLocalSearchParams } from 'expo-router';
import { useMemo } from 'react';
import { Alert, Platform, ScrollView, Share } from 'react-native';
import Animated, { FadeIn, FadeInDown } from 'react-native-reanimated';

import { TransactionDetailSkeleton } from '@/components/transaction-detail-skeleton';
import { ScreenContent } from '@/components/screen-content';
import { UserDataStatusBanner } from '@/components/user-data-status-banner';
import { Box } from '@/components/ui/box';
import { Button, ButtonText } from '@/components/ui/button';
import { Text } from '@/components/ui/text';
import { surfaceCardClass } from '@/constants/theme';
import { useAuth } from '@/contexts/auth-context';
import { buildTransactionReceiptPlainText } from '@/helpers/transaction-receipt';

function downloadReceiptTxtWeb(filename: string, text: string) {
  if (typeof document === 'undefined') return;
  const blob = new Blob([text], { type: 'text/plain;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  a.remove();
  URL.revokeObjectURL(url);
}

export default function TransactionDetailScreen() {
  const { id: idParam } = useLocalSearchParams<{ id: string | string[] }>();
  const id = Array.isArray(idParam) ? idParam[0] : idParam;
  const { accounts, transactions, isUserDataLoading } = useAuth();

  const transaction = transactions.find((t) => t.id === id);

  const receiptText = useMemo(
    () =>
      transaction
        ? buildTransactionReceiptPlainText(transaction, accounts)
        : '',
    [transaction, accounts]
  );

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

  const handleShareReceipt = async () => {
    if (!receiptText) return;
    try {
      await Share.share({
        message: receiptText,
        title: 'Comprobante de movimiento',
      });
    } catch {
      Alert.alert('No se pudo compartir', 'Inténtalo de nuevo.');
    }
  };

  const handleDownloadWeb = () => {
    if (Platform.OS !== 'web' || !transaction) return;
    downloadReceiptTxtWeb(`movimiento-${transaction.id}.txt`, receiptText);
  };

  const handlePrintWeb = () => {
    if (Platform.OS !== 'web' || typeof window === 'undefined') return;
    window.print();
  };

  if (!id) {
    return (
      <>
        <Stack.Screen options={{ title: 'Movimiento' }} />
        <ScreenContent className="px-5 pb-10">
          <Text className="text-typography-500">
            No encontramos este movimiento.
          </Text>
        </ScreenContent>
      </>
    );
  }

  if (isUserDataLoading) {
    return (
      <>
        <Stack.Screen options={{ title: 'Movimiento' }} />
        <ScreenContent className="px-5 pb-10">
          <UserDataStatusBanner />
          <TransactionDetailSkeleton />
        </ScreenContent>
      </>
    );
  }

  if (!transaction) {
    return (
      <>
        <Stack.Screen options={{ title: 'Movimiento' }} />
        <ScreenContent className="px-5 pb-10">
          <UserDataStatusBanner />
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

  const detailCard = (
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
  );

  const receiptActions = (
    <Box className="mt-6 flex-col gap-3 print:hidden">
      <Text size="xs" className="text-typography-500">
        Comprobante
      </Text>
      <Button action="secondary" onPress={() => void handleShareReceipt()}>
        <ButtonText>Compartir recibo</ButtonText>
      </Button>
      {Platform.OS === 'web' ? (
        <>
          <Button action="secondary" variant="outline" onPress={handleDownloadWeb}>
            <ButtonText>Descargar (.txt)</ButtonText>
          </Button>
          <Button action="primary" variant="outline" onPress={handlePrintWeb}>
            <ButtonText>Imprimir</ButtonText>
          </Button>
        </>
      ) : null}
    </Box>
  );

  return (
    <>
      <Stack.Screen options={{ title: 'Detalle del movimiento' }} />
      <ScreenContent className="flex-1 px-5 pb-10">
        <UserDataStatusBanner />
        <ScrollView
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
          contentContainerClassName="pb-8">
          {Platform.OS === 'web' ? (
            <>
              {detailCard}
              {receiptActions}
            </>
          ) : (
            <Animated.View entering={FadeIn.duration(320)}>
              <Animated.View entering={FadeInDown.delay(80).duration(320)}>
                {detailCard}
              </Animated.View>
              {receiptActions}
            </Animated.View>
          )}
        </ScrollView>
      </ScreenContent>
    </>
  );
}
