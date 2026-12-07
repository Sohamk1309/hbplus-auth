import { Stack } from 'expo-router';

import { useAuth } from '@/contexts/auth-context';

export default function AppLayout() {
  const { isAdmin } = useAuth();

  return (
    <Stack screenOptions={{ headerShown: false }}>
      <Stack.Screen name="(tabs)" />

      {/* Role-based route: only users whose Firestore role is 'admin'. */}
      <Stack.Protected guard={isAdmin}>
        <Stack.Screen name="admin" />
      </Stack.Protected>
    </Stack>
  );
}
