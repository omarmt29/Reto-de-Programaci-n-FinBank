import { AnalyticsDashboard } from '@/components/analytics/AnalyticsDashboard';
import { ScreenContent } from '@/components/screen-content';
import { useAuth } from '@/contexts/auth-context';

export default function AnaliticasScreen() {
  const { accounts, transactions } = useAuth();

  return (
    <ScreenContent>
      <AnalyticsDashboard accounts={accounts} transactions={transactions} />
    </ScreenContent>
  );
}
