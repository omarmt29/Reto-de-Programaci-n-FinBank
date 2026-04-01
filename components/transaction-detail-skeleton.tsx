import { Box } from '@/components/ui/box';
import { Skeleton } from '@/components/ui/skeleton';
import { surfaceCardClass } from '@/constants/theme';

export function TransactionDetailSkeleton() {
  return (
    <Box className={`${surfaceCardClass} gap-4`}>
      <Box className="flex-row flex-wrap items-baseline justify-between gap-2">
        <Skeleton className="h-4 w-40" />
        <Skeleton className="h-10 w-36" />
      </Box>
      <Box className="gap-2 border-t border-outline-200 pt-4">
        <Skeleton className="h-3 w-24" />
        <Skeleton className="h-6 w-full" />
      </Box>
      <Box className="flex-row flex-wrap gap-2">
        <Skeleton className="h-8 w-28 rounded-full" />
        <Skeleton className="h-4 w-24 self-center" />
      </Box>
    </Box>
  );
}
