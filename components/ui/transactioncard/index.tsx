import React, { useMemo } from 'react';

import { surfaceCardClass } from '@/constants/theme';
import type { Account, Transaction } from '@/data/types';
import { Box } from '../box';
import { Text } from '../text';
import { SingleTransactionCardProps, TransactionCardProps } from './types';


function normalizeTransactions(
  input: Transaction | Transaction[]
): Transaction[] {
  return Array.isArray(input) ? input : input ? [input] : [];
}

function currencyForTx(t: Transaction, accounts?: Account[]): string {
  if (!accounts?.length) return '';
  const accId = t.type === 'depósito' ? t.toAccountId : t.fromAccountId;
  return (
    accounts.find((a) => a.id === accId)?.currency ??
    accounts[0]?.currency ??
    ''
  );
}

function SingleTransactionCard({
  transaction,
  currency,
  hideDetails,
  }: SingleTransactionCardProps) {
  const isIn = transaction.type === 'depósito';
  const when = new Date(transaction.date);

  return (
    <Box className={` ${surfaceCardClass} rounded-2xl  border border-outline-400/20 p-4 shadow-sm gap-4`}>
      <Box className="flex flex-row flex-wrap items-baseline justify-between gap-2">
        <Text size="sm" className="text-typography-500">
          {when.toLocaleString('es-ES', {
            dateStyle: 'medium',
            timeStyle: 'short',
          })}
        </Text>
        <Text
          size="md"
          bold
          className={`tabular-nums ${
            isIn ? 'text-success-600' : 'text-error-500'
          }`}>
          {isIn ? '+' : '-'}
          {transaction.amount} {currency}
        </Text>
      </Box>
      <Box className="gap-2 border-t border-outline-200/30 pt-4">
        <Text size="xs" className="uppercase text-typography-500">
          Concepto
        </Text>
        <Text size="xs" className="text-typography-900">
          {transaction.description}
        </Text>
      </Box>

      {!hideDetails && (
      
        <Box>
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

             
              
              <Box className="gap-2  pt-4">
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
        
      )}

            </Box>
 
    

  );
}

export default function TransactionCard({
  transactions,
  hideDetails,
  accounts,
}: TransactionCardProps) {
  const list = useMemo(() => normalizeTransactions(transactions), [transactions]);

  if (list.length === 0) {
    return null;
  }

  return (
    <Box className="w-full gap-4">
      {list.map((t) => (
        <SingleTransactionCard
          key={t.id}
          hideDetails={hideDetails}
          transaction={t}
          currency={currencyForTx(t, accounts)}
        />
      ))}
    </Box>
  );
}
