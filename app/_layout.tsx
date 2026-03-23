import { Stack } from 'expo-router';

export default function RootLayout() {
  return (
    <Stack screenOptions={{ headerShown: false }}>
      <Stack.Screen name="auth/phone" />
      <Stack.Screen name="auth/otp" />
      <Stack.Screen name="(tabs)" />
    </Stack>
  );
}