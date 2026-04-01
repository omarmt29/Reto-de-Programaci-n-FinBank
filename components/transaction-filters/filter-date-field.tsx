import { createElement, useState } from 'react';
import { Modal, Platform, Pressable } from 'react-native';
import DateTimePicker, {
  DateTimePickerAndroid,
} from '@react-native-community/datetimepicker';

import { Box } from '@/components/ui/box';
import { Button, ButtonText } from '@/components/ui/button';
import { Text } from '@/components/ui/text';

function toYmd(d: Date): string {
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
}

function parseYmd(s: string): Date | null {
  if (!s?.trim()) return null;
  const [y, m, d] = s.split('-').map(Number);
  if (!y || !m || !d) return null;
  const dt = new Date(y, m - 1, d);
  return Number.isNaN(dt.getTime()) ? null : dt;
}

type Props = {
  value: Date | null;
  onChange: (date: Date | null) => void;
};

export function FilterDateField({ value, onChange }: Props) {
  const [iosOpen, setIosOpen] = useState(false);
  const displayDate = value ?? new Date();

  const summary = value
    ? value.toLocaleDateString('es-ES', {
        day: 'numeric',
        month: 'long',
        year: 'numeric',
      })
    : 'Toca para elegir fecha';

  const openPicker = () => {
    if (Platform.OS === 'android') {
      DateTimePickerAndroid.open({
        value: displayDate,
        mode: 'date',
        maximumDate: new Date(),
        onChange: (event, selected) => {
          if (event.type === 'set' && selected) {
            onChange(
              new Date(
                selected.getFullYear(),
                selected.getMonth(),
                selected.getDate()
              )
            );
          }
        },
      });
      return;
    }

    if (Platform.OS === 'ios') {
      setIosOpen(true);
      return;
    }

    // web: native input below
  };

  if (Platform.OS === 'web') {
    return (
      <Box>
        {createElement('input', {
          type: 'date',
          value: value ? toYmd(value) : '',
          max: toYmd(new Date()),
          onChange: (e: { target: { value: string } }) => {
            onChange(parseYmd(e.target.value));
          },
          style: {
            width: '100%',
            minHeight: 48,
            paddingLeft: 12,
            paddingRight: 12,
            borderRadius: 8,
            borderWidth: 1,
            borderColor: '#a1a1aa',
            fontSize: 16,
            color: '#18181b',
            backgroundColor: '#fff',
          },
        })}
        {value ? (
          <Pressable
            onPress={() => onChange(null)}
            className="mt-2 self-start">
            <Text size="sm" className="text-primary-600">
              Quitar fecha
            </Text>
          </Pressable>
        ) : null}
      </Box>
    );
  }

  return (
    <>
      <Pressable
        onPress={openPicker}
        accessibilityRole="button"
        accessibilityLabel="Elegir fecha desde"
        className="min-h-12 justify-center rounded border border-outline-300 bg-background-0 px-3 active:opacity-90">
        <Text
          className={`text-base ${
            value ? 'text-typography-900' : 'text-typography-500'
          }`}>
          {summary}
        </Text>
      </Pressable>

      {value ? (
        <Pressable onPress={() => onChange(null)} className="mt-2 self-start">
          <Text size="sm" className="text-primary-600">
            Quitar fecha
          </Text>
        </Pressable>
      ) : null}

      {Platform.OS === 'ios' ? (
        <Modal
          visible={iosOpen}
          animationType="slide"
          transparent
          onRequestClose={() => setIosOpen(false)}>
          <Pressable
            className="flex-1 justify-end bg-black/45"
            onPress={() => setIosOpen(false)}>
            <Pressable
              onPress={(e) => e.stopPropagation()}
              className="rounded-t-3xl bg-background-0 px-4 pb-8 pt-3">
              <Text size="sm" className="mb-2 text-typography-500">
                Desde fecha (opcional)
              </Text>
              <DateTimePicker
                value={displayDate}
                mode="date"
                display="spinner"
                maximumDate={new Date()}
                onChange={(_, selected) => {
                  if (selected) {
                    onChange(
                      new Date(
                        selected.getFullYear(),
                        selected.getMonth(),
                        selected.getDate()
                      )
                    );
                  }
                }}
                style={{ alignSelf: 'center' }}
              />
              <Button
                action="primary"
                className="mt-4"
                onPress={() => setIosOpen(false)}>
                <ButtonText>Listo</ButtonText>
              </Button>
            </Pressable>
          </Pressable>
        </Modal>
      ) : null}
    </>
  );
}
