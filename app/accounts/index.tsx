import { Link, Stack } from 'expo-router';
import { Pressable, ScrollView } from 'react-native';

import { AccountsBrowseSkeleton } from '@/components/finbank-skeletons';
import BankCard from '@/components/ui/bankcard';
import { ScreenContent } from '@/components/screen-content';
import { UserDataStatusBanner } from '@/components/user-data-status-banner';
import { Box } from '@/components/ui/box';
import { Text } from '@/components/ui/text';
import { useAuth } from '@/contexts/auth-context';

export default function AccountsIndexScreen() {
  const { accounts, isUserDataLoading } = useAuth();

  return (
    <>
      <Stack.Screen options={{ title: 'Cuentas' }} />
      <ScreenContent className="px-5 pb-28">
        <UserDataStatusBanner />

        {isUserDataLoading ? (
          <AccountsBrowseSkeleton />
        ) : (
          <ScrollView
            showsVerticalScrollIndicator={false}
            contentContainerClassName="pb-6">
            <Text size="sm" className="mb-5 text-typography-400">
              Toca una cuenta para ver movimientos y detalle.
            </Text>
            <Box className="gap-4">
              {accounts.map((account) => (
                <Link
                  key={account.id}
                  href={{
                    pathname: '/accounts/[id]',
                    params: { id: account.id },
                  }}
                  asChild>
                  <Pressable>
                    <BankCard account={account} />
                  </Pressable>
                </Link>
              ))}
            </Box>
          </ScrollView>
        )}
      </ScreenContent>
    </>
  );
}
