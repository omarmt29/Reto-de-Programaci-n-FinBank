import { useMemo, useState } from 'react';
import { FlatList, Modal, Pressable, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { Box } from '@/components/ui/box';
import { Text } from '@/components/ui/text';
import { Colors } from '@/constants/theme';
import type { Account } from '@/data/types';
import { accountTypeLabel } from '@/helpers/helpers';
import { ChevronDownIcon } from 'lucide-react-native';

type Props = {
  accounts: Account[];
  value: string;
  onChange: (accountId: string) => void;
  modalTitle: string;
  emptyLabel: string;
  /** Cuentas que no se pueden elegir (p. ej. la contrapartida). */
  excludeAccountIds?: string[];
};

export function TransferAccountPicker({
  accounts,
  value,
  onChange,
  modalTitle,
  emptyLabel,
  excludeAccountIds = [],
  }: Props) {
  const [open, setOpen] = useState(false);
  const insets = useSafeAreaInsets();

  const exclude = useMemo(
    () => new Set(excludeAccountIds.filter(Boolean)),
    [excludeAccountIds]
  );

  const rows = useMemo(
    () => accounts.filter((a) => !exclude.has(a.id)),
    [accounts, exclude]
  );

  const summary = useMemo(() => {
    if (!value) return emptyLabel;
    const acc = accounts.find((a) => a.id === value);
    if (!acc) return emptyLabel;
    return `${accountTypeLabel(acc.type)} · ${acc.currency}`;
  }, [accounts, value, emptyLabel]);

  return (
    <>
      <Pressable
        onPress={() => setOpen(true)}
        accessibilityRole="button"
        accessibilityLabel={modalTitle}
        className="min-h-12 flex-row items-center rounded border border-outline-300 bg-background-0 px-3 active:opacity-90">
        <Text
          className={`flex-1 text-base ${
            value ? 'text-typography-900' : 'text-typography-500'
          }`}>
          {summary}
        </Text>
        <ChevronDownIcon size={22} color={Colors.primary} strokeWidth={2} />
      </Pressable>

      <Modal
        visible={open}
        animationType="slide"
        transparent
        onRequestClose={() => setOpen(false)}>
        <Pressable
          className="flex-1 justify-end bg-black/45"
          onPress={() => setOpen(false)}>
          <Pressable
            onPress={(e) => e.stopPropagation()}
            className="max-h-[72%] rounded-t-3xl bg-background-0">
            <View style={{ paddingBottom: Math.max(insets.bottom, 16) }}>
              <Box className="border-b border-outline-200 px-4 py-3">
                <Text size="lg" bold className="text-typography-900">
                  {modalTitle}
                </Text>
              </Box>
              {rows.length === 0 ? (
                <Box className="px-4 py-6">
                  <Text className="text-typography-500">
                    No hay cuentas disponibles para esta selección.
                  </Text>
                </Box>
              ) : (
                <FlatList
                  data={rows}
                  keyExtractor={(item) => item.id}
                  keyboardShouldPersistTaps="handled"
                  renderItem={({ item }) => {
                    const selected = value === item.id;
                    return (
                      <Pressable
                        onPress={() => {
                          onChange(item.id);
                          setOpen(false);
                        }}
                        className={`border-b border-outline-100 px-4 py-4 active:bg-secondary-50 ${
                          selected ? 'bg-primary-50' : ''
                        }`}>
                        <Text
                          className={`text-base ${
                            selected
                              ? 'font-semibold text-primary-700'
                              : 'text-typography-900'
                          }`}>
                          {accountTypeLabel(item.type)}
                        </Text>
                        <Text size="sm" className="mt-0.5 text-typography-500">
                          {item.id}
                        </Text>
                        <Text size="sm" className="mt-1 text-typography-600">
                          Saldo:{' '}
                          {item.balance.toLocaleString('es-ES', {
                            minimumFractionDigits: 2,
                            maximumFractionDigits: 2,
                          })}{' '}
                          {item.currency}
                        </Text>
                      </Pressable>
                    );
                  }}
                />
              )}
              <Pressable
                onPress={() => setOpen(false)}
                className="mx-4 mt-2 rounded-2xl border border-outline-300 py-3">
                <Text className="text-center text-base text-typography-700">
                  Cancelar
                </Text>
              </Pressable>
            </View>
          </Pressable>
        </Pressable>
      </Modal>
    </>
  );
}
