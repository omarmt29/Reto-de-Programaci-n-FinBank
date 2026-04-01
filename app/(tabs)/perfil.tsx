import { Link, useRouter } from 'expo-router';
import { LogOut } from 'lucide-react-native';
import { Image, Pressable, ScrollView } from 'react-native';

import { ProfileScreenSkeleton } from '@/components/finbank-skeletons';
import BankCard from '@/components/ui/bankcard';
import { ScreenContent } from '@/components/screen-content';
import { UserDataStatusBanner } from '@/components/user-data-status-banner';
import { Box } from '@/components/ui/box';
import { Text } from '@/components/ui/text';
import { Colors, surfaceCardClass } from '@/constants/theme';
import { useAuth } from '@/contexts/auth-context';


export default function PerfilScreen() {
  const { logout, userProfile, accounts, isUserDataLoading } = useAuth();
  const router = useRouter();

  const handleLogout = () => {
    logout();
    router.replace('/login');
  };

  return (
    <ScreenContent className="px-5 ">
      <UserDataStatusBanner />
      {isUserDataLoading ? (
        <ProfileScreenSkeleton />
      ) : null}
      {!isUserDataLoading ? (
      <ScrollView
        className="flex-1"
        contentContainerClassName="pb-6"
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}>
       
        {userProfile ? (
          <Box className={`${surfaceCardClass} mb-8`}>
            <Box className="flex flex-row items-center gap-4">
              <Image
                source={{ uri: userProfile.avatar }}
                className="h-[72px] w-[72px] rounded-2xl bg-outline-200"
                accessibilityLabel="Foto de perfil"
              />
              <Box className="min-w-0 flex-1 flex-col gap-1">
                <Text size="xl" bold className="text-typography-950">
                  {userProfile.name}
                </Text>
                <Text size="sm" className="text-typography-500">
                  {userProfile.email}
                </Text>
                <Box className="mt-2 self-start rounded-full border border-outline-200 bg-background-0 px-3 py-1">
                  <Text size="xs" className="text-typography-600">
                    ID cliente · {userProfile.id}
                  </Text>
                </Box>
              </Box>
            </Box>
          </Box>
        ) : null}

        <Box className="mb-3 flex flex-row items-center justify-between">
          <Text size="lg" bold style={{ color: Colors.primary }}>
            Cuentas asociadas
          </Text>
          <Box className="rounded-full px-2 py-1" style={{ backgroundColor: Colors.primary }}>
            <Text size="xs" bold className="text-primary-400">
              {accounts.length}
            </Text>
          </Box>
        </Box>
        <Text size="sm" className="mb-5 text-typography-400">
          Información de cada producto vinculado a tu perfil.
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
              <BankCard account={account} key={account.id}  />
            </Pressable>
            </Link>
          ))}
        </Box>

        <Box className="mt-10 flex flex-col items-center justify-center">
            <Pressable
              className=" rounded-2xl border-error-400 shadow-md flex flex-row  bg-error-400 py-2 px-4 items-center justify-center gap-2"
              onPress={handleLogout}>
              <LogOut size={20} color="#ffffff" strokeWidth={2} />
              <Text className="text-white">Cerrar sesión</Text>
            </Pressable>
            <Text size="xs" className="mt-3 text-center text-typography-500">
              Saldrás de la app y tendrás que volver a iniciar sesión.
            </Text>
         </Box>
      </ScrollView>
      ) : null}
    </ScreenContent>
  );
}
