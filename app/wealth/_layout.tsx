import { Stack } from 'expo-router';

export default function WealthLayout() {
  return (
    <Stack screenOptions={{ headerShown: false }}>
      <Stack.Screen name="index" />
      <Stack.Screen name="portfolio" />
      <Stack.Screen name="explore" />
      <Stack.Screen name="sip" />
    </Stack>
  );
}