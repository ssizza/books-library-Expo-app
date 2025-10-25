import { Stack } from 'expo-router';

export default function Layout() {
  return (
    <Stack
      screenOptions={{
        headerShown: false,
      }}
    >
      <Stack.Screen name="index" options={{ title: 'Onboarding' }} />
      <Stack.Screen name="books" options={{ title: 'Books' }} />
      <Stack.Screen name="book/[id]" options={{ title: 'Book' }} />
    </Stack>
  );
}