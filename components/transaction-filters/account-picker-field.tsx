import { useMemo, useState } from 'react';
import { FlatList, Modal, Pressable, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { Box } from '@/components/ui/box';
import { Text } from '@/components/ui/text';
import type { Account } from '@/data/types';
import { accountTypeLabel } from '@/helpers/helpers';
import { ChevronDownIcon } from 'lucide-react-native';
import { Colors } from '@/constants/theme';

type Props = {
  accounts: Account[];
  value: string;
  onChange: (accountId: string) => void;
};

export function AccountPickerField({ accounts, value, onChange }: Props) {
  const [open, setOpen] = useState(false);
  const insets = useSafeAreaInsets();

  const rows = useMemo(
    () => [
      { id: '', label: 'Todas las cuentas' },
      ...accounts.map((acc) => ({
        id: acc.id,
        label: accountTypeLabel(acc.type),
      })),
    ],
    [accounts]
  );

  const summary = useMemo(() => {
    if (!value) return 'Todas las cuentas';
    const acc = accounts.find((a) => a.id === value);
    return acc ? accountTypeLabel(acc.type) : 'Cuenta';
  }, [accounts, value]);

  return (
    <>
      <Pressable
        onPress={() => setOpen(true)}
        accessibilityRole="button"
        accessibilityLabel="Elegir cuenta para filtrar"
        className="min-h-12 flex-row items-center rounded border border-outline-300 bg-background-0 px-3 active:opacity-90">
        <Text className="flex-1 text-base text-typography-900">{summary}</Text>
        <ChevronDownIcon
          size={22}
          color={Colors.primary}
          strokeWidth={2}
        />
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
                  Cuenta
                </Text>
              </Box>
              <FlatList
                data={rows}
                keyExtractor={(item) => item.id || '__all__'}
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
                        {item.label}
                      </Text>
                      {item.id ? (
                        <Text
                          size="sm"
                          className="mt-0.5 text-typography-500">
                          {item.id}
                        </Text>
                      ) : null}
                    </Pressable>
                  );
                }}
              />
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
