import { Redirect } from 'expo-router';

export default function Index() {
  // In a real app, check session here
  const isLoggedIn = true; // Simulating logged in state for now

  if (isLoggedIn) {
    return <Redirect href="/(tabs)" />;
  }

  return <Redirect href="/auth" />;
}
