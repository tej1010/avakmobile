import { Stack } from 'expo-router';

export default function OrdersLayout() {
  return (
    <Stack screenOptions={{ headerShown: false }}>
      <Stack.Screen name="order-details/[id]" />
      <Stack.Screen name="return-request" />
      <Stack.Screen name="track-order" />
      <Stack.Screen name="cancel-order" />
    </Stack>
  );
}