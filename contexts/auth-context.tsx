import AsyncStorage from '@react-native-async-storage/async-storage';
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react';

import finbankUserJson from '@/data/mock/finbank-user.json';
import type {
  Account,
  FinbankMockData,
  Transaction,
  UserProfile,
} from '@/data/types';

const MOCK_USER = finbankUserJson as FinbankMockData;

const AUTH_STORAGE_KEY = '@finbank/isAuthenticated';

export const DEMO_LOGIN_EMAIL = MOCK_USER.credentials.email;
export const DEMO_LOGIN_PASSWORD = MOCK_USER.credentials.password;

type AuthContextValue = {
  isAuthenticated: boolean;
  isReady: boolean;
  login: (email: string, password: string) => boolean;
  logout: () => void;
  userProfile: UserProfile | null;
  accounts: Account[];
  transactions: Transaction[];
};

const AuthContext = createContext<AuthContextValue | null>(null);

function matchesCredentials(email: string, password: string): boolean {
  const e = email.trim().toLowerCase();
  const expectedEmail = MOCK_USER.credentials.email.trim().toLowerCase();
  return e === expectedEmail && password === MOCK_USER.credentials.password;
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [isReady, setIsReady] = useState(false);

  useEffect(() => {
    let cancelled = false;
    (async () => {
      try {
        const stored = await AsyncStorage.getItem(AUTH_STORAGE_KEY);
        if (!cancelled) setIsAuthenticated(stored === 'true');
      } finally {
        if (!cancelled) setIsReady(true);
      }
    })();
    return () => {
      cancelled = true;
    };
  }, []);

  const login = useCallback((email: string, password: string) => {
    const ok = matchesCredentials(email, password);
    if (ok) {
      setIsAuthenticated(true);
      void AsyncStorage.setItem(AUTH_STORAGE_KEY, 'true');
    }
    return ok;
  }, []);

  const logout = useCallback(() => {
    setIsAuthenticated(false);
    void AsyncStorage.removeItem(AUTH_STORAGE_KEY);
  }, []);

  const userProfile = isAuthenticated ? MOCK_USER.userProfile : null;
  const accounts = isAuthenticated ? MOCK_USER.accounts : [];
  const transactions = isAuthenticated ? MOCK_USER.transactions : [];

  const value = useMemo(
    () => ({
      isAuthenticated,
      isReady,
      login,
      logout,
      userProfile,
      accounts,
      transactions,
    }),
    [
      isAuthenticated,
      isReady,
      login,
      logout,
      userProfile,
      accounts,
      transactions,
    ]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within AuthProvider');
  return ctx;
}

export type { Account, Transaction, UserProfile } from '@/data/types';
