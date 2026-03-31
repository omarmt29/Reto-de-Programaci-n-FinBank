import { PiggyBank, Wallet, CreditCard } from 'lucide-react-native';
import { Colors } from '@/constants/theme';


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
  


export function accountTypeLabel(type: string): string {
  const t = type.toLowerCase();
  if (t === 'ahorros') return 'Cuenta de ahorros';
  if (t === 'corriente') return 'Cuenta corriente';
  if (t === 'credito' || t === 'crédito') return 'Línea de crédito';
  return type.charAt(0).toUpperCase() + type.slice(1);
}
