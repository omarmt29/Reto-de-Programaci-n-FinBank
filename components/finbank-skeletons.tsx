import { Box } from '@/components/ui/box';
import { Skeleton } from '@/components/ui/skeleton';
import { surfaceCardClass } from '@/constants/theme';

export function HomeScreenSkeleton() {
  return (
    <Box className="min-h-0 flex-1 flex-col pb-8">
      <Box className="mb-8 shrink-0">
        <Skeleton className="h-7 w-40" />
      </Box>
      <Box className="shrink-0 flex-row gap-3">
        <Skeleton className="h-[150px] flex-1 rounded-2xl" />
        <Skeleton className="h-[150px] w-6 rounded-2xl" />
      </Box>
      <Box className="mt-5 min-h-0 flex-1 flex-col">
        <Box className="mb-5 flex flex-row justify-between">
          <Skeleton className="h-6 w-48" />
          <Skeleton className="h-5 w-20" />
        </Box>
        <TransactionRowSkeleton count={4} />
      </Box>
    </Box>
  );
}

export function TransactionsFiltersSkeleton() {
  return (
    <Box className="mb-5 w-full flex-col gap-4">
      <Skeleton className="h-4 w-[75%]" />
      <Skeleton className="h-12 w-full rounded-xl" />
      <Skeleton className="h-10 w-full rounded-xl" />
      <Skeleton className="h-12 w-full rounded-xl" />
      <Box className="flex-row gap-3">
        <Skeleton className="h-11 flex-1 rounded-xl" />
        <Skeleton className="h-11 flex-1 rounded-xl" />
      </Box>
    </Box>
  );
}

export function TransactionRowSkeleton({ count = 5 }: { count?: number }) {
  return (
    <Box className="gap-3">
      {Array.from({ length: count }).map((_, i) => (
        <Box
          key={i}
          className={`${surfaceCardClass} gap-3 rounded-2xl border border-outline-200 p-4`}>
          <Box className="flex-row justify-between">
            <Skeleton className="h-4 w-24" />
            <Skeleton className="h-6 w-28" />
          </Box>
          <Skeleton className="h-4 w-full" />
          <Skeleton className="h-4 w-[85%]" />
        </Box>
      ))}
    </Box>
  );
}

export function BankCardSkeleton() {
  return (
    <Skeleton className="h-[160px] w-full max-w-[420px] self-center rounded-2xl" />
  );
}

export function AccountsBrowseSkeleton() {
  return (
    <Box className="gap-5">
      <Skeleton className="h-4 w-full" />
      <BankCardSkeleton />
      <BankCardSkeleton />
      <BankCardSkeleton />
    </Box>
  );
}

export function AccountDetailSkeleton() {
  return (
    <Box className="gap-5">
      <BankCardSkeleton />
      <Skeleton className="h-7 w-32" />
      <TransactionRowSkeleton count={4} />
    </Box>
  );
}

export function ProfileScreenSkeleton() {
  return (
    <Box className="gap-6">
      <Box className={`${surfaceCardClass} flex-row items-center gap-4 p-4`}>
        <Skeleton className="h-[72px] w-[72px] rounded-2xl" />
        <Box className="min-w-0 flex-1 gap-2">
          <Skeleton className="h-6 w-[72%]" />
          <Skeleton className="h-4 w-full" />
          <Skeleton className="h-4 w-28 rounded-full" />
        </Box>
      </Box>
      <Box className="flex-row items-center justify-between">
        <Skeleton className="h-6 w-40" />
        <Skeleton className="h-6 w-8 rounded-full" />
      </Box>
      <Skeleton className="h-4 w-full" />
      <Box className="gap-4">
        <Skeleton className="h-[120px] w-full rounded-2xl" />
        <Skeleton className="h-[120px] w-full rounded-2xl" />
        <Skeleton className="h-[120px] w-full rounded-2xl" />
      </Box>
    </Box>
  );
}

export function AnalyticsDashboardSkeleton() {
  return (
    <Box className="gap-5 px-1">
      <Skeleton className="h-10 w-48" />
      <Skeleton className={`${surfaceCardClass} h-[120px] w-full rounded-2xl`} />
      <Skeleton className={`${surfaceCardClass} h-[180px] w-full rounded-2xl`} />
      <Skeleton className={`${surfaceCardClass} h-[180px] w-full rounded-2xl`} />
    </Box>
  );
}
