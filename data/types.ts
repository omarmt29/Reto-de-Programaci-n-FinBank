export type Account = {
  id: string;
  balance: number;
  currency: string;
  type: string;
  ownerId: string;
};

export type UserProfile = {
  id: string;
  name: string;
  email: string;
  avatar: string;
};

export type Transaction = {
  id: string;
  amount: number;
  date: string;
  type: string;
  fromAccountId: string;
  toAccountId: string;
  description: string;
};

export type FinbankMockCredentials = {
  email: string;
  password: string;
};

export type FinbankMockData = {
  credentials: FinbankMockCredentials;
  userProfile: UserProfile;
  accounts: Account[];
  transactions: Transaction[];
};
