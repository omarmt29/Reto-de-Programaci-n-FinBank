import { ImageBackground, Pressable } from 'react-native';

import { HomeScreenSkeleton } from '@/components/finbank-skeletons';
import RecentTransactions from '@/components/RecentTransactions';
import { ScreenContent } from '@/components/screen-content';
import { UserDataStatusBanner } from '@/components/user-data-status-banner';
import { Box } from '@/components/ui/box';
import { Carousel } from '@/components/ui/carousel';
import { Skeleton } from '@/components/ui/skeleton';
import { Text } from '@/components/ui/text';
import BankCard from '@/components/ui/bankcard';
import { Colors } from '@/constants/theme';
import { useAuth } from '@/contexts/auth-context';
import backgroundImage from '@/assets/images/header-bg2.png';
import { Link } from 'expo-router';

export default function HomeScreen() {
  const { accounts, userProfile, isUserDataLoading } = useAuth();

  return (
    <ScreenContent
      fullBleedTop={
        <ImageBackground
          source={backgroundImage}
          resizeMode="cover"
          className="mb-4 w-full overflow-hidden">
          <Box className="bg-black/35 px-4 flex flex-row items-center py-8">
            <Text size="2xl" bold style={{ color: 'white'}}>
              ¡Hola,{' '}
            </Text>
            {isUserDataLoading ? (
              <Skeleton className="mt-1 h-8 w-44 rounded-lg bg-white/40" />
            ) : (
              <Text size="2xl" bold style={{ color: Colors.primary }}>
                {userProfile?.name}!
              </Text>
            )}
          </Box>
        </ImageBackground>
      }>
      <Box className="min-h-0 flex-1 flex-col pb-8">
        <UserDataStatusBanner />
        {isUserDataLoading ? (
          <HomeScreenSkeleton />
        ) : (
          <>
            <Box className="mb-8 shrink-0">
              <Text size="lg" bold style={{ color: Colors.primary }}>
                Mis productos
              </Text>
            </Box>

            <Box className="shrink-0">
              <Carousel
                data={accounts}
                renderItem={({ item }) => (
                  <Link
                    key={item.id}
                    href={{
                      pathname: '/accounts/[id]',
                      params: { id: item.id },
                    }}
                    asChild>
                    <Pressable>
                      <BankCard account={item} key={item.id} extendable={false} />
                    </Pressable>
                  </Link>
                )}
              />
            </Box>

            {/*
              min-h-0 + flex-1 en la cadena: en Android el ScrollView de Recientes
              suele quedar en altura 0 si el padre intermedio no participa en el flex.
            */}
            <Box className="mt-5 min-h-0 flex-1 flex-col">
              <Box className="flex flex-row items-center justify-between">
                <Text
                  size="lg"
                  className="shrink-0"
                  bold
                  style={{ color: Colors.primary }}>
                  Transacciones recientes
                </Text>
                <Link href="/transactions">
                  <Text
                    size="lg"
                    className="shrink-0"
                    bold
                    style={{ color: Colors.primary }}>
                    Ver todas
                  </Text>
                </Link>
              </Box>
              <Box className="mt-5 min-h-0 flex-1">
                <RecentTransactions />
              </Box>
            </Box>
          </>
        )}
      </Box>
    </ScreenContent>
  );
}
