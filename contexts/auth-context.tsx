import AsyncStorage from '@react-native-async-storage/async-storage';
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from 'react';

import demoDb from '@/data/mock/db.json';
import type { Account, Transaction, UserProfile } from '@/data/types';
import { delay, fetchCredentials, fetchUserDashboard } from '@/lib/finbank-api';

const AUTH_STORAGE_KEY = '@finbank/isAuthenticated';
const MIN_SKELETON_MS = 420;

const demoCred = demoDb.credentials[0];

export const DEMO_LOGIN_EMAIL = demoCred.email;
export const DEMO_LOGIN_PASSWORD = demoCred.password;

type AuthContextValue = {
  isAuthenticated: boolean;
  isReady: boolean;
  isUserDataLoading: boolean;
  userDataError: string | null;
  login: (email: string, password: string) => Promise<boolean>;
  logout: () => void;
  refetchUserData: (opts?: { silent?: boolean }) => Promise<void>;
  userProfile: UserProfile | null;
  accounts: Account[];
  transactions: Transaction[];
};

const AuthContext = createContext<AuthContextValue | null>(null);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [isReady, setIsReady] = useState(false);
  const [isUserDataLoading, setIsUserDataLoading] = useState(false);
  const [userDataError, setUserDataError] = useState<string | null>(null);
  const [userProfile, setUserProfile] = useState<UserProfile | null>(null);
  const [accounts, setAccounts] = useState<Account[]>([]);
  const [transactions, setTransactions] = useState<Transaction[]>([]);

  const loadGen = useRef(0);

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

  const runDashboardLoad = useCallback(
    async (myGen: number, opts?: { silent?: boolean }) => {
      const silent = opts?.silent ?? false;
      const started = Date.now();
      if (!silent) {
        setIsUserDataLoading(true);
      }
      setUserDataError(null);
      try {
        const data = await fetchUserDashboard();
        const elapsed = Date.now() - started;
        if (!silent && elapsed < MIN_SKELETON_MS) {
          await delay(MIN_SKELETON_MS - elapsed);
        }
        if (myGen !== loadGen.current) return;
        setUserProfile(data.userProfile);
        setAccounts(data.accounts);
        setTransactions(data.transactions);
      } catch (e) {
        if (myGen !== loadGen.current) return;
        const message =
          e instanceof Error ? e.message : 'No se pudo conectar con el servidor.';
        setUserDataError(`${message} ¿Está corriendo npm run api?`);
        setUserProfile(null);
        setAccounts([]);
        setTransactions([]);
      } finally {
        if (myGen === loadGen.current && !silent) {
          setIsUserDataLoading(false);
        }
      }
    },
    []
  );

  useEffect(() => {
    if (!isAuthenticated) {
      loadGen.current += 1;
      setUserProfile(null);
      setAccounts([]);
      setTransactions([]);
      setUserDataError(null);
      setIsUserDataLoading(false);
      return;
    }
    const myGen = ++loadGen.current;
    void runDashboardLoad(myGen);
  }, [isAuthenticated, runDashboardLoad]);

  const login = useCallback(async (email: string, password: string) => {
    try {
      const creds = await fetchCredentials();
      const e = email.trim().toLowerCase();
      const match = creds.find(
        (c) =>
          c.email.trim().toLowerCase() === e && c.password === password
      );
      if (!match) return false;
      setIsAuthenticated(true);
      await AsyncStorage.setItem(AUTH_STORAGE_KEY, 'true');
      return true;
    } catch {
      return false;
    }
  }, []);

  const logout = useCallback(() => {
    loadGen.current += 1;
    setIsAuthenticated(false);
    void AsyncStorage.removeItem(AUTH_STORAGE_KEY);
  }, []);

  const refetchUserData = useCallback(
    async (opts?: { silent?: boolean }) => {
      if (!isAuthenticated) return;
      const myGen = ++loadGen.current;
      await runDashboardLoad(myGen, opts);
    },
    [isAuthenticated, runDashboardLoad]
  );

  const value = useMemo(
    () => ({
      isAuthenticated,
      isReady,
      isUserDataLoading,
      userDataError,
      login,
      logout,
      refetchUserData,
      userProfile,
      accounts,
      transactions,
    }),
    [
      isAuthenticated,
      isReady,
      isUserDataLoading,
      userDataError,
      login,
      logout,
      refetchUserData,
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
