import { AnalyticsDashboard } from '@/components/analytics/AnalyticsDashboard';
import { AnalyticsDashboardSkeleton } from '@/components/finbank-skeletons';
import { ScreenContent } from '@/components/screen-content';
import { UserDataStatusBanner } from '@/components/user-data-status-banner';
import { useAuth } from '@/contexts/auth-context';

export default function AnaliticasScreen() {
  const { accounts, transactions, isUserDataLoading } = useAuth();

  return (
    <ScreenContent>
      <UserDataStatusBanner />
      {isUserDataLoading ? (
        <AnalyticsDashboardSkeleton />
      ) : (
        <AnalyticsDashboard accounts={accounts} transactions={transactions} />
      )}
    </ScreenContent>
  );
}
