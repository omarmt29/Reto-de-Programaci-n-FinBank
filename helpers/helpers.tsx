import { PiggyBank, Wallet, CreditCard } from 'lucide-react-native';
import { Account, Transaction } from '@/data/types';


export function AccountTypeIcon({
    type,
    color,
    size,
  }: {
    type: string;
    color: string;
    size: number;
  }) {
    const t = type.toLowerCase();
    if (t === 'ahorros') {
      return <PiggyBank size={size} color={color} strokeWidth={1.5} />;
    }
    if (t === 'corriente') {
      return <Wallet size={size} color={color} strokeWidth={1.5} />;
    }
    return <CreditCard size={size} color={color} strokeWidth={1.5} />;
}
  

/**
 * Miles con coma y dos decimales (ej. 3,454.00). Evita ambigüedad en móvil
 * frente a locales solo-enteros tipo es-ES ("3.454").
 */
export function formatBalanceForDisplay(amount: number): string {
  return amount.toLocaleString('en-US', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });
}

export function accountTypeLabel(type: string): string {
  const t = type.toLowerCase();
  if (t === 'ahorros') return 'Cuenta de ahorros';
  if (t === 'corriente') return 'Cuenta corriente';
  if (t === 'credito' || t === 'crédito') return 'Línea de crédito';
  return type.charAt(0).toUpperCase() + type.slice(1);
}

export type TransactionFilterCriteria = {
  accountId?: string;
  maxAmount: number;
  /** Inicio del día local (solo fecha). Si es null, no se filtra por fecha. */
  fromLocalDay: Date | null;
  descriptionQuery: string;
};

function startOfLocalDay(d: Date): number {
  const x = new Date(d.getFullYear(), d.getMonth(), d.getDate());
  return x.getTime();
}

export function filterTransactions(
  transactions: Transaction[],
  criteria: TransactionFilterCriteria
): Transaction[] {
  const q = criteria.descriptionQuery.trim().toLowerCase();
  const accountId = criteria.accountId?.trim() ?? '';
  const from = criteria.fromLocalDay;

  return transactions.filter((t) => {
    if (accountId && t.fromAccountId !== accountId && t.toAccountId !== accountId) {
      return false;
    }
    if (t.amount > criteria.maxAmount) {
      return false;
    }
    if (from) {
      const start = startOfLocalDay(from);
      const tDay = startOfLocalDay(new Date(t.date));
      if (tDay < start) {
        return false;
      }
    }
    if (q && !t.description.toLowerCase().includes(q)) {
      return false;
    }
    return true;
  });
}
