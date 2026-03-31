import { ImageBackground, Pressable } from 'react-native';

import { ScreenContent } from '@/components/screen-content';
import { Box } from '@/components/ui/box';
import { Carousel } from '@/components/ui/carousel';
import { Text } from '@/components/ui/text';
import { useAuth } from '@/contexts/auth-context';

import backgroundImage from '@/assets/images/header-bg2.png';
import RecentTransactions from '@/components/RecentTransactions';
import BankCard from '@/components/ui/bankcard';
import { Colors } from '@/constants/theme';
import { Link } from 'expo-router';

export default function HomeScreen() {
  const { accounts, userProfile } = useAuth();

  return (
    <ScreenContent
      fullBleedTop={
        <ImageBackground
          source={backgroundImage}
          resizeMode="cover"
          className="mb-4 w-full overflow-hidden">
          <Box className="bg-black/35 px-4 flex flex-row items-center py-8">
            <Text size="2xl" bold style={{ color: 'white'}}> ¡Hola, </Text>
            <Text size="2xl" bold style={{ color: Colors.primary }}>
               {userProfile?.name}!
            </Text>
          </Box>
        </ImageBackground>
      }>
      <Box className="min-h-0 flex-1 flex-col pb-8">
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
          <Text size="lg" className="shrink-0" bold style={{ color: Colors.primary }}>
            Transacciones recientes
          </Text>
          <Box className="mt-5 min-h-0 flex-1">
            <RecentTransactions />
          </Box>
        </Box>
      </Box>
    </ScreenContent>
  );
}
