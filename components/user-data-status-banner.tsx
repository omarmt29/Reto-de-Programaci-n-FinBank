import { Box } from '@/components/ui/box';
import { Button, ButtonText } from '@/components/ui/button';
import { Text } from '@/components/ui/text';
import { useAuth } from '@/contexts/auth-context';

export function UserDataStatusBanner() {
  const { userDataError, refetchUserData } = useAuth();

  if (!userDataError) return null;

  return (
    <Box className="mb-4 rounded-2xl border border-error-200 bg-error-50 p-4">
      <Text size="sm" className="text-error-800">
        {userDataError}
      </Text>
      <Button
        action="primary"
        variant="outline"
        className="mt-3"
        onPress={() => void refetchUserData()}>
        <ButtonText>Reintentar</ButtonText>
      </Button>
    </Box>
  );
}
