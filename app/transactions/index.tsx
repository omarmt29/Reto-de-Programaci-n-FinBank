import { Link, Stack } from 'expo-router';
import { Pressable, ScrollView } from 'react-native';

import { ScreenContent } from '@/components/screen-content';
import { Box } from '@/components/ui/box';
import { Text } from '@/components/ui/text';
import { surfaceCardClass } from '@/constants/theme';
import { useAuth } from '@/contexts/auth-context';
import type { Account, Transaction } from '@/data/types';

function currencyForTransaction(t: Transaction, accounts: Account[]) {
  const accId = t.type === 'depósito' ? t.toAccountId : t.fromAccountId;
  return accounts.find((a) => a.id === accId)?.currency ?? accounts[0]?.currency ?? '';
}

export default function TransactionsListScreen() {
  const { accounts, transactions } = useAuth();
  const sorted = [...transactions].sort(
    (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()
  );

  return (
    <>
      <Stack.Screen options={{ title: 'Movimientos' }} />
      <ScreenContent className="px-5 pb-28">
        <ScrollView showsVerticalScrollIndicator={false}>
          <Text size="sm" className="mb-4 text-typography-400">
            Toca un movimiento para ver el detalle.
          </Text>
          <Box className="gap-3">
            {sorted.map((transaction) => {
              const cur = currencyForTransaction(transaction, accounts);
              const isIn = transaction.type === 'depósito';
              return (
                <Link
                  key={transaction.id}
                  href={{
                    pathname: '/transactions/[id]',
                    params: { id: transaction.id },
                  }}
                  asChild>
                  <Pressable>
                    <Box
                      className={`${surfaceCardClass} rounded-2xl border border-outline-200 p-4`}>
                      <Box className="mb-2 flex flex-row items-center justify-between">
                        <Text size="sm" className="text-typography-500">
                          {new Date(transaction.date).toLocaleDateString('es-ES')}
                        </Text>
                        <Text
                          size="lg"
                          bold
                          className={
                            isIn ? 'text-green-600' : 'text-red-500'
                          }>
                          {isIn ? '+' : '-'}
                          {transaction.amount} {cur}
                        </Text>
                      </Box>
                      <Text size="sm" className="text-typography-900">
                        {transaction.description}
                      </Text>
                    </Box>
                  </Pressable>
                </Link>
              );
            })}
          </Box>
        </ScrollView>
      </ScreenContent>
    </>
  );
}
