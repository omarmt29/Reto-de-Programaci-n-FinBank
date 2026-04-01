import { useMemo } from 'react';
import { Stack, useLocalSearchParams } from 'expo-router';
import { ScrollView } from 'react-native';

import { AccountDetailSkeleton } from '@/components/finbank-skeletons';
import BankCard from '@/components/ui/bankcard';
import { ScreenContent } from '@/components/screen-content';
import { UserDataStatusBanner } from '@/components/user-data-status-banner';
import { Box } from '@/components/ui/box';
import { Text } from '@/components/ui/text';
import TransactionCard from '@/components/ui/transactioncard';
import { Colors } from '@/constants/theme';
import { useAuth } from '@/contexts/auth-context';


export default function AccountDetailScreen() {
  const { id: idParam } = useLocalSearchParams<{ id: string | string[] }>();
  const id = Array.isArray(idParam) ? idParam[0] : idParam;
  const { accounts, transactions, isUserDataLoading } = useAuth();

  const account = useMemo(
    () => accounts.find((a) => a.id === id),
    [accounts, id]
  );

  const accountTransactions = useMemo(() => {
    if (!id) return [];
    return [...transactions]
      .filter((t) => t.toAccountId === id || t.fromAccountId === id)
      .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
  }, [transactions, id]);

  if (!id) {
    return (
      <>
        <Stack.Screen options={{ title: 'Cuenta' }} />
        <ScreenContent className="px-5 pb-10">
          <Text className="text-typography-500">
            No encontramos esta cuenta.
          </Text>
        </ScreenContent>
      </>
    );
  }

  if (isUserDataLoading) {
    return (
      <>
        <Stack.Screen options={{ title: 'Detalle de cuenta' }} />
        <ScreenContent className="px-5 pb-10">
          <UserDataStatusBanner />
          <AccountDetailSkeleton />
        </ScreenContent>
      </>
    );
  }

  if (!account) {
    return (
      <>
        <Stack.Screen options={{ title: 'Cuenta' }} />
        <ScreenContent className="px-5 pb-10">
          <UserDataStatusBanner />
          <Text className="text-typography-500">
            No encontramos esta cuenta.
          </Text>
        </ScreenContent>
      </>
    );
  }

  return (
    <>
      <Stack.Screen options={{ title: 'Detalle de cuenta' }} />
      <ScreenContent className="px-5 pb-10">
        <UserDataStatusBanner />
        <BankCard account={account} extendable iconsize={60} />

        <Box className="my-5">
          <Text size="lg" bold style={{ color: Colors.primary }}>
            Movimientos
          </Text>
          {accountTransactions.length === 0 ? (
            <Text size="sm" className="mt-2 text-typography-500">
              No hay movimientos asociados a esta cuenta.
            </Text>
          ) : null}
        </Box>
        <ScrollView
          contentContainerClassName="pb-1"
          contentContainerStyle={{ flexGrow: 1 }}
          keyboardShouldPersistTaps="handled"
          nestedScrollEnabled
          showsVerticalScrollIndicator>
          <TransactionCard
            transactions={accountTransactions}
            accounts={accounts}
          />
        </ScrollView>
      </ScreenContent>
    </>
  );
}
