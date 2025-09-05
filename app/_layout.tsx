import { Stack } from "expo-router";

export default function RootLayout() {
  return (<Stack screenOptions={{ headerTitleAlign: 'center' }}>
    <Stack.Screen name="index" options={{ title: 'Login' }} />
    <Stack.Screen name="forgot-password" options={{ title: 'Forgot Password' }} />
    <Stack.Screen name="verify-otp" options={{ title: 'Verify Code' }} />
    <Stack.Screen name="reset-password" options={{ title: 'Reset Password' }} />
  </Stack>);
}
