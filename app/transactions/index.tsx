import { Link, Stack } from 'expo-router';
import { Pressable, ScrollView } from 'react-native';
import Animated, { FadeIn, FadeInDown } from 'react-native-reanimated';
import { useCallback, useEffect, useMemo, useState } from 'react';

import {
  TransactionRowSkeleton,
  TransactionsFiltersSkeleton,
} from '@/components/finbank-skeletons';
import { ScreenContent } from '@/components/screen-content';
import { UserDataStatusBanner } from '@/components/user-data-status-banner';
import { AccountPickerField } from '@/components/transaction-filters/account-picker-field';
import { FilterDateField } from '@/components/transaction-filters/filter-date-field';
import { Box } from '@/components/ui/box';
import { Button, ButtonText } from '@/components/ui/button';
import { Input, InputField } from '@/components/ui/input';
import { Slider, SliderFilledTrack, SliderThumb, SliderTrack } from '@/components/ui/slider';
import { Text } from '@/components/ui/text';
import { surfaceCardClass } from '@/constants/theme';
import { useAuth } from '@/contexts/auth-context';
import type { Account, Transaction } from '@/data/types';
import { filterTransactions } from '@/helpers/helpers';

function currencyForTransaction(t: Transaction, accounts: Account[]) {
  const accId = t.type === 'depósito' ? t.toAccountId : t.fromAccountId;
  return accounts.find((a) => a.id === accId)?.currency ?? accounts[0]?.currency ?? '';
}

function sortTransactionsDesc(list: Transaction[]) {
  return [...list].sort(
    (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()
  );
}

export default function TransactionsListScreen() {
  const { accounts, transactions, isUserDataLoading } = useAuth();
  const sorted = useMemo(() => sortTransactionsDesc(transactions), [transactions]);

  const amountCeiling = useMemo(
    () => Math.max(1000, ...transactions.map((x) => x.amount), 0),
    [transactions]
  );

  const sliderStep = useMemo(
    () => Math.max(1, Math.round(amountCeiling / 20)),
    [amountCeiling]
  );

  const [accountFilter, setAccountFilter] = useState('');
  const [maxAmount, setMaxAmount] = useState(amountCeiling);
  const [filterFromDate, setFilterFromDate] = useState<Date | null>(null);
  const [description, setDescription] = useState('');
  const [filtered, setFiltered] = useState<Transaction[]>(() => sorted);
  const [listAnimKey, setListAnimKey] = useState(0);

  useEffect(() => {
    setFiltered(sorted);
  }, [sorted]);

  useEffect(() => {
    setMaxAmount(amountCeiling);
  }, [amountCeiling]);

  const applyFilters = useCallback(() => {
    const next = filterTransactions(sorted, {
      accountId: accountFilter || undefined,
      maxAmount,
      fromLocalDay: filterFromDate,
      descriptionQuery: description,
    });
    setFiltered(sortTransactionsDesc(next));
    setListAnimKey((k) => k + 1);
  }, [sorted, accountFilter, maxAmount, filterFromDate, description]);

  const clearFilters = useCallback(() => {
    setAccountFilter('');
    setMaxAmount(amountCeiling);
    setFilterFromDate(null);
    setDescription('');
    setFiltered(sorted);
    setListAnimKey((k) => k + 1);
  }, [sorted, amountCeiling]);

  return (
    <>
      <Stack.Screen options={{ title: 'Movimientos' }} />
      <ScreenContent className="px-5 pb-28">
        <UserDataStatusBanner />
        {isUserDataLoading ? (
          <>
            <TransactionsFiltersSkeleton />
            <TransactionRowSkeleton count={7} />
          </>
        ) : null}
        {!isUserDataLoading ? (
          <>
        <Box className="mb-5 w-full flex-col gap-4">
          <Text size="sm" className="text-typography-500">
            Ajusta los criterios y pulsa Filtrar.
          </Text>

          <Box>
            <Text size="sm" className="mb-1.5 text-typography-500">
              Cuenta
            </Text>
            <AccountPickerField
              accounts={accounts}
              value={accountFilter}
              onChange={setAccountFilter}
            />
          </Box>

          <Box className=" max-w-[250px]">
            <Text size="sm" className="mb-1.5 text-typography-500">
              Monto máximo: {maxAmount}
            </Text>
            <Slider
              value={maxAmount}
              onChange={(value) => setMaxAmount(value)}
              size="lg"
              orientation="horizontal"
              isDisabled={false}
              isReversed={false}
              minValue={0}
              maxValue={amountCeiling}
              step={sliderStep}>
              <SliderTrack className="bg-primary-500 ">
                <SliderFilledTrack className="bg-primary-500" />
              </SliderTrack>
              <SliderThumb className="bg-primary-500" />
            </Slider>
          </Box>

          <Box>
            <Text size="sm" className="mb-1.5 text-typography-500">
              Desde fecha (opcional)
            </Text>
            <FilterDateField
              value={filterFromDate}
              onChange={setFilterFromDate}
            />
          </Box>

          <Box>
            <Text size="sm" className="mb-1.5 text-typography-500">
              Concepto (opcional)
            </Text>
            <Input variant="outline" size="md">
              <InputField
                placeholder="Buscar en la descripción"
                value={description}
                onChangeText={setDescription}
                autoCapitalize="none"
                autoCorrect={false}
              />
            </Input>
          </Box>

          <Box className="flex-row gap-3">
            <Button action="primary" className="flex-1" onPress={applyFilters}>
              <ButtonText>Filtrar</ButtonText>
            </Button>
            <Button
              action="secondary"
              variant="outline"
              className="flex-1"
              onPress={clearFilters}>
              <ButtonText>Limpiar</ButtonText>
            </Button>
          </Box>
        </Box>

        <Animated.View
          key={listAnimKey}
          entering={FadeIn.duration(280)}>
          <Text size="sm" className="mb-2 text-typography-400">
            {filtered.length === sorted.length
              ? `Mostrando ${filtered.length} movimientos.`
              : `${filtered.length} resultado${filtered.length === 1 ? '' : 's'} de ${sorted.length}.`}{' '}
            Toca un movimiento para ver el detalle.
          </Text>
        </Animated.View>

        <ScrollView showsVerticalScrollIndicator={false}>
          <Box className="gap-3">
            {filtered.length === 0 ? (
              <Animated.View entering={FadeInDown.duration(350)}>
                <Text className="text-typography-500">
                  No hay movimientos con esos criterios.
                </Text>
              </Animated.View>
            ) : (
              filtered.map((transaction, index) => {
                const cur = currencyForTransaction(transaction, accounts);
                const isIn = transaction.type === 'depósito';
                return (
                  <Animated.View
                    key={`${listAnimKey}-${transaction.id}`}
                    entering={FadeInDown.delay(Math.min(index * 40, 280)).duration(
                      380
                    )}>
                    <Link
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
                              {new Date(
                                transaction.date
                              ).toLocaleDateString('es-ES')}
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
                  </Animated.View>
                );
              })
            )}
          </Box>
        </ScrollView>
          </>
        ) : null}
      </ScreenContent>
    </>
  );
}
