import type { Account, Transaction } from '@/data/types';
import { accountTypeLabel } from '@/helpers/helpers';

export function buildTransactionReceiptPlainText(
  transaction: Transaction,
  accounts: Account[],
  bankName = 'FinBank — comprobante demo'
): string {
  const acc = (id: string) => accounts.find((a) => a.id === id);
  const accLine = (id: string) => {
    if (!id) return '—';
    const a = acc(id);
    return `${id} · ${a ? accountTypeLabel(a.type) : ''}`;
  };
  const cur =
    transaction.type === 'depósito'
      ? acc(transaction.toAccountId)?.currency
      : acc(transaction.fromAccountId)?.currency ??
        acc(transaction.toAccountId)?.currency ??
        '';
  const when = new Date(transaction.date).toLocaleString('es-ES', {
    dateStyle: 'full',
    timeStyle: 'short',
  });
  return [
    bankName,
    '═'.repeat(36),
    `Referencia: ${transaction.id}`,
    `Fecha y hora: ${when}`,
    `Tipo: ${transaction.type}`,
    '',
    `Importe: ${transaction.amount.toLocaleString('es-ES', { minimumFractionDigits: 2, maximumFractionDigits: 2 })} ${cur}`,
    '',
    `Concepto`,
    transaction.description,
    '',
    `Cuenta origen: ${accLine(transaction.fromAccountId)}`,
    `Cuenta destino: ${accLine(transaction.toAccountId)}`,
    '',
    '— Documento generado en la app —',
  ].join('\n');
}
