import { Link } from 'expo-router';
import React, { useMemo } from 'react';
import { Pressable, ScrollView } from 'react-native';

import { useAuth } from '@/contexts/auth-context';
import { Box } from './ui/box';
import { Text } from './ui/text';
import TransactionCard from './ui/transactioncard';

export default function RecentTransactions() {
  const { accounts, transactions } = useAuth();

  const recentTransactions = useMemo(() => {
    return [...transactions]
      .sort(
        (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()
      )
      .slice(0, 5);
  }, [transactions]);
  if (transactions.length === 0) {
    return (
      <Box
        className={`rounded-2xl border border-outline-300 bg-secondary-100/50 p-[18px] shadow-card-float`}>
        <Text size="sm" className="text-typography-500">
          No hay movimientos para mostrar. Si acabas de instalar la app, inicia
          sesión de nuevo.
        </Text>
      </Box>
    );
  }

  return (
    <Box
      className={`min-h-0 flex-1 flex-col overflow-hidden`}>
      <ScrollView
        className="min-h-0 flex-1"
        style={{ flexGrow: 1 }}
        contentContainerClassName="gap-3 pb-1"
        contentContainerStyle={{ flexGrow: 1 }}
        keyboardShouldPersistTaps="handled"
        nestedScrollEnabled
        showsVerticalScrollIndicator>
        {recentTransactions.map((transaction) => (
          <Link
            key={transaction.id}
            href={{
              pathname: '/transactions/[id]',
              params: { id: transaction.id },
            }}
            asChild>
            <Pressable className="w-full">
              <TransactionCard
                transactions={transaction}
                hideDetails={true}
                accounts={accounts}
              />
            </Pressable>
          </Link>
        ))}
      </ScrollView>
    </Box>
  );
}
