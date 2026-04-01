import { getApiBaseUrl } from '@/constants/api';
import type { Account, Transaction, UserProfile } from '@/data/types';

export type CredentialRecord = {
  id: string;
  email: string;
  password: string;
};

const JSON_HEADERS = { Accept: 'application/json' } as const;
const JSON_WRITE_HEADERS = {
  Accept: 'application/json',
  'Content-Type': 'application/json',
} as const;

async function parseJson<T>(res: Response): Promise<T> {
  if (!res.ok) {
    const text = await res.text();
    throw new Error(text || `HTTP ${res.status}`);
  }
  return res.json() as Promise<T>;
}

export async function fetchCredentials(): Promise<CredentialRecord[]> {
  const base = getApiBaseUrl();
  const res = await fetch(`${base}/credentials`, { headers: JSON_HEADERS });
  return parseJson<CredentialRecord[]>(res);
}

export async function fetchUserDashboard(): Promise<{
  userProfile: UserProfile | null;
  accounts: Account[];
  transactions: Transaction[];
}> {
  const base = getApiBaseUrl();
  const [pRes, aRes, tRes] = await Promise.all([
    fetch(`${base}/userProfile`, { headers: JSON_HEADERS }),
    fetch(`${base}/accounts`, { headers: JSON_HEADERS }),
    fetch(`${base}/transactions`, { headers: JSON_HEADERS }),
  ]);

  const [profiles, accounts, transactions] = await Promise.all([
    parseJson<UserProfile[]>(pRes),
    parseJson<Account[]>(aRes),
    parseJson<Transaction[]>(tRes),
  ]);

  return {
    userProfile: profiles[0] ?? null,
    accounts,
    transactions,
  };
}

export function delay(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

export async function postTransaction(
  transaction: Transaction
): Promise<Transaction> {
  const base = getApiBaseUrl();
  const res = await fetch(`${base}/transactions`, {
    method: 'POST',
    headers: JSON_WRITE_HEADERS,
    body: JSON.stringify(transaction),
  });
  if (!res.ok) {
    const text = await res.text();
    throw new Error(text || `POST transactions ${res.status}`);
  }
  return parseJson<Transaction>(res);
}

export async function patchAccount(
  accountId: string,
  patch: Partial<Pick<Account, 'balance' | 'currency' | 'type' | 'ownerId'>>
): Promise<Account> {
  const base = getApiBaseUrl();
  const res = await fetch(
    `${base}/accounts/${encodeURIComponent(accountId)}`,
    {
      method: 'PATCH',
      headers: JSON_WRITE_HEADERS,
      body: JSON.stringify(patch),
    }
  );
  if (!res.ok) {
    const text = await res.text();
    throw new Error(text || `PATCH accounts/${accountId} ${res.status}`);
  }
  return parseJson<Account>(res);
}

export async function submitTransferToMockApi(input: {
  fromAccount: Account;
  toAccount: Account;
  amount: number;
  description: string;
}): Promise<{ transactionId: string }> {
  const id = `txn_${Date.now()}`;
  const transaction: Transaction = {
    id,
    amount: input.amount,
    date: new Date().toISOString(),
    type: 'retiro',
    fromAccountId: input.fromAccount.id,
    toAccountId: input.toAccount.id,
    description: input.description.trim(),
  };
  await postTransaction(transaction);
  await patchAccount(input.fromAccount.id, {
    balance: roundMoney(input.fromAccount.balance - input.amount),
  });
  await patchAccount(input.toAccount.id, {
    balance: roundMoney(input.toAccount.balance + input.amount),
  });
  return { transactionId: id };
}

function roundMoney(n: number): number {
  return Math.round(n * 100) / 100;
}
