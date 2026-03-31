import { Account, Transaction } from "@/data/types";

export type TransactionCardProps = {
    /** Un movimiento o varios; se renderiza una tarjeta por ítem. */
    transactions: Transaction | Transaction[];
    accounts?: Account[];
    hideDetails?: boolean;
  };

  export type SingleTransactionCardProps = {
    transaction: Transaction;
    currency: string;
    hideDetails?: boolean;
  };
