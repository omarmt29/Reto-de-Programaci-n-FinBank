import type { Account, Transaction } from '@/data/types';
import { accountTypeLabel } from '@/helpers/helpers';

function isDeposito(type: string): boolean {
  const n = type
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase();
  return n.includes('deposito');
}

function isRetiro(type: string): boolean {
  return type.toLowerCase().includes('retiro');
}

const ACCOUNT_COLORS: Record<string, string> = {
  ahorros: '#22c55e',
  corriente: '#94a3b8',
  credito: '#60a5fa',
  default: '#3D98EE',
};

export type AccountBarRow = {
  id: string;
  label: string;
  currency: string;
  balance: number;
  ratio: number;
  color: string;
};

export function buildAccountBalanceRows(accounts: Account[]): AccountBarRow[] {
  const max = Math.max(...accounts.map((a) => a.balance), 1);
  return accounts.map((a) => ({
    id: a.id,
    label: accountTypeLabel(a.type),
    currency: a.currency,
    balance: a.balance,
    ratio: a.balance / max,
    color: ACCOUNT_COLORS[a.type.toLowerCase()] ?? ACCOUNT_COLORS.default,
  }));
}

export type DailyMovementRow = {
  dateKey: string;
  label: string;
  depositos: number;
  retiros: number;
};

export function buildDailyDepositsWithdrawals(
  transactions: Transaction[]
): DailyMovementRow[] {
  const byDay = new Map<string, { depositos: number; retiros: number }>();

  for (const t of transactions) {
    const day = t.date.slice(0, 10);
    if (!byDay.has(day)) {
      byDay.set(day, { depositos: 0, retiros: 0 });
    }
    const row = byDay.get(day)!;
    if (isDeposito(t.type)) row.depositos += t.amount;
    else if (isRetiro(t.type)) row.retiros += t.amount;
  }

  return [...byDay.entries()]
    .sort(([a], [b]) => a.localeCompare(b))
    .map(([dateKey, v]) => ({
      dateKey,
      label: formatDayLabel(dateKey),
      depositos: v.depositos,
      retiros: v.retiros,
    }));
}

function formatDayLabel(isoDate: string): string {
  const d = new Date(`${isoDate}T12:00:00.000Z`);
  return d.toLocaleDateString('es-ES', { day: '2-digit', month: 'short' });
}

export type NetFlowPoint = {
  label: string;
  net: number;
};

/** Flujo neto por día (depósitos − retiros) para serie temporal. */
export function buildNetFlowSeries(rows: DailyMovementRow[]): NetFlowPoint[] {
  return rows.map((r) => ({
    label: r.label,
    net: r.depositos - r.retiros,
  }));
}

export const CHART_COLORS = {
  deposito: '#34d399',
  retiro: '#f87171',
  line: '#3D98EE',
  grid: 'rgba(163, 163, 163, 0.25)',
} as const;
