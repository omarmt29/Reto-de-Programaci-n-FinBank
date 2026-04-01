import { useCallback, useEffect, useMemo, useState } from 'react';
import {
  Alert,
  KeyboardAvoidingView,
  Modal,
  Platform,
  Pressable,
  ScrollView,
} from 'react-native';

import { useRouter } from 'expo-router';

import { ScreenContent } from '@/components/screen-content';
import { TransferAccountPicker } from '@/components/transfer-account-picker';
import { UserDataStatusBanner } from '@/components/user-data-status-banner';
import { Box } from '@/components/ui/box';
import { Button, ButtonSpinner, ButtonText } from '@/components/ui/button';
import { Input, InputField } from '@/components/ui/input';
import { Text } from '@/components/ui/text';
import { Colors, surfaceCardClass } from '@/constants/theme';
import { useAuth } from '@/contexts/auth-context';
import { accountTypeLabel } from '@/helpers/helpers';
import { submitTransferToMockApi } from '@/lib/finbank-api';

function parseAmount(text: string): number {
  const n = parseFloat(text.replace(',', '.').trim());
  return Number.isFinite(n) ? n : NaN;
}

export default function TransferScreen() {
  const router = useRouter();
  const { accounts, isUserDataLoading, refetchUserData } = useAuth();

  const [fromAccountId, setFromAccountId] = useState('');
  const [toAccountId, setToAccountId] = useState('');
  const [amountText, setAmountText] = useState('');
  const [description, setDescription] = useState('');

  const [confirmVisible, setConfirmVisible] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    if (toAccountId && toAccountId === fromAccountId) {
      setToAccountId('');
    }
  }, [fromAccountId, toAccountId]);

  const fromAccount = useMemo(
    () => accounts.find((a) => a.id === fromAccountId),
    [accounts, fromAccountId]
  );
  const toAccount = useMemo(
    () => accounts.find((a) => a.id === toAccountId),
    [accounts, toAccountId]
  );

  const amount = parseAmount(amountText);

  const validationMessage = useMemo(() => {
    if (!fromAccountId) return 'Elige la cuenta origen.';
    if (!toAccountId) return 'Elige la cuenta destino.';
    if (fromAccountId === toAccountId) return 'Origen y destino deben ser distintos.';
    if (!Number.isFinite(amount) || amount <= 0) return 'Indica un importe mayor que cero.';
    if (fromAccount && amount > fromAccount.balance) {
      return 'Saldo insuficiente en la cuenta origen.';
    }
    if (!description.trim()) return 'Añade una descripción.';
    return null;
  }, [fromAccountId, toAccountId, amount, description, fromAccount]);

  const resetForm = useCallback(() => {
    setFromAccountId('');
    setToAccountId('');
    setAmountText('');
    setDescription('');
    setConfirmVisible(false);
  }, []);

  const openConfirm = () => {
    if (validationMessage) {
      Alert.alert('Revisa el formulario', validationMessage);
      return;
    }
    setConfirmVisible(true);
  };

  const runTransfer = () => {
    if (isSubmitting || !fromAccount || !toAccount) return;
    setIsSubmitting(true);
    void (async () => {
      try {
        const { transactionId } = await submitTransferToMockApi({
          fromAccount,
          toAccount,
          amount,
          description: description.trim(),
        });
        await refetchUserData({ silent: true });
        setConfirmVisible(false);
        resetForm();
        router.push({
          pathname: '/transactions/[id]',
          params: { id: transactionId },
        });
      } catch (e) {
        const msg =
          e instanceof Error ? e.message : 'No se pudo registrar la transferencia.';
        Alert.alert(
          'Error al guardar',
          `${msg}\nComprueba que npm run api esté en marcha.`
        );
      } finally {
        setIsSubmitting(false);
      }
    })();
  };

  return (
    <ScreenContent className="flex-1 px-5 pb-6" edges={['top', 'left', 'right', 'bottom']}>
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        className="flex-1">
        <ScrollView
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
          contentContainerClassName="pb-8">
          <UserDataStatusBanner />

          <Text size="2xl" bold className="mb-1 text-typography-950">
            Nueva transferencia
          </Text>
          <Text size="sm" className="mb-6 text-typography-500">
            Al confirmar se crea el movimiento en json-server y se actualizan los
            saldos (demo 1:1 entre divisas).
          </Text>

          {isUserDataLoading ? (
            <Text className="text-typography-500">Cargando cuentas…</Text>
          ) : (
            <Box className={`flex-col gap-5 ${surfaceCardClass}`}>
              <Box>
                <Text size="sm" className="mb-1.5 text-typography-500">
                  Cuenta origen
                </Text>
                <TransferAccountPicker
                  accounts={accounts}
                  value={fromAccountId}
                  onChange={setFromAccountId}
                  modalTitle="Cuenta origen"
                  emptyLabel="Seleccionar cuenta origen"
                  excludeAccountIds={toAccountId ? [toAccountId] : []}
                />
              </Box>

              <Box>
                <Text size="sm" className="mb-1.5 text-typography-500">
                  Cuenta destino
                </Text>
                <TransferAccountPicker
                  accounts={accounts}
                  value={toAccountId}
                  onChange={setToAccountId}
                  modalTitle="Cuenta destino"
                  emptyLabel="Seleccionar cuenta destino"
                  excludeAccountIds={fromAccountId ? [fromAccountId] : []}
                />
              </Box>

              <Box>
                <Text size="sm" className="mb-1.5 text-typography-500">
                  Importe
                </Text>
                <Input variant="outline" size="md">
                  <InputField
                    placeholder="0,00"
                    value={amountText}
                    onChangeText={setAmountText}
                    keyboardType="decimal-pad"
                    autoCorrect={false}
                  />
                </Input>
                {fromAccount ? (
                  <Text size="xs" className="mt-1 text-typography-500">
                    Disponible:{' '}
                    {fromAccount.balance.toLocaleString('es-ES', {
                      minimumFractionDigits: 2,
                    })}{' '}
                    {fromAccount.currency}
                  </Text>
                ) : null}
              </Box>

              <Box>
                <Text size="sm" className="mb-1.5 text-typography-500">
                  Concepto / descripción
                </Text>
                <Input variant="outline" size="md">
                  <InputField
                    placeholder="Ej. Pago a familia"
                    value={description}
                    onChangeText={setDescription}
                    autoCapitalize="sentences"
                  />
                </Input>
              </Box>

              <Button action="primary" onPress={openConfirm}>
                <ButtonText>Revisar y confirmar</ButtonText>
              </Button>
            </Box>
          )}
        </ScrollView>
      </KeyboardAvoidingView>

      <Modal
        visible={confirmVisible}
        animationType="fade"
        transparent
        onRequestClose={() => !isSubmitting && setConfirmVisible(false)}>
        <Pressable
          className="flex-1 justify-center bg-black/50 px-5"
          onPress={() => !isSubmitting && setConfirmVisible(false)}>
          <Pressable
            onPress={(e) => e.stopPropagation()}
            className="max-w-[400px] self-center rounded-2xl border border-outline-200 bg-background-0 p-5"
            style={{ width: '100%' }}>
            <Text size="lg" bold className="mb-2 text-typography-950">
              Confirmar transferencia
            </Text>
            <Text size="sm" className="mb-4 text-typography-500">
              Se guardará en el mock (POST + saldos). En demo no hay tipo de cambio
              real entre divisas.
            </Text>

            {fromAccount && toAccount ? (
              <Box className="mb-4 gap-2 border-b border-outline-100 pb-4">
                <ConfirmRow
                  label="Desde"
                  value={`${accountTypeLabel(fromAccount.type)} (${fromAccount.currency})`}
                />
                <ConfirmRow
                  label="Hacia"
                  value={`${accountTypeLabel(toAccount.type)} (${toAccount.currency})`}
                />
                <ConfirmRow
                  label="Importe"
                  value={`${amount.toLocaleString('es-ES', { minimumFractionDigits: 2 })} ${fromAccount.currency}${
                    fromAccount.currency !== toAccount.currency
                      ? ` → ${toAccount.currency} (1:1 demo)`
                      : ''
                  }`}
                />
                <ConfirmRow label="Concepto" value={description.trim()} />
              </Box>
            ) : null}

            <Box className="flex-row gap-3">
              <Button
                action="secondary"
                variant="outline"
                className="flex-1"
                onPress={() => setConfirmVisible(false)}
                isDisabled={isSubmitting}>
                <ButtonText>Editar</ButtonText>
              </Button>
              <Button
                action="primary"
                className="flex-1"
                style={{ backgroundColor: Colors.primary }}
                onPress={runTransfer}
                isDisabled={isSubmitting}>
                {isSubmitting ? (
                  <ButtonSpinner color="#fff" />
                ) : (
                  <ButtonText>Confirmar</ButtonText>
                )}
              </Button>
            </Box>
          </Pressable>
        </Pressable>
      </Modal>
    </ScreenContent>
  );
}

function ConfirmRow({ label, value }: { label: string; value: string }) {
  return (
    <Box>
      <Text size="xs" className="uppercase text-typography-500">
        {label}
      </Text>
      <Text className="text-typography-900">{value}</Text>
    </Box>
  );
}
