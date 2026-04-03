import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { ThemeProvider, useTheme } from '../context/ThemeContext';

function RootStack() {
  const { isDark, colors } = useTheme();
  
  return (
    <>
      <Stack
        screenOptions={{
          headerShown: false,
          contentStyle: { backgroundColor: colors.background },
          animation: 'none',
        }}
      >
        <Stack.Screen name="index" />
        <Stack.Screen name="(tabs)" />
        <Stack.Screen name="auth" />
        <Stack.Screen 
          name="booking-detail" 
          options={{ presentation: 'modal' }} 
        />
        <Stack.Screen 
          name="edit-profile" 
          options={{ animation: 'slide_from_right' }} 
        />
        <Stack.Screen 
          name="profile-details" 
          options={{ animation: 'slide_from_right' }} 
        />
        <Stack.Screen 
          name="working-hours" 
          options={{ animation: 'slide_from_right' }} 
        />
        <Stack.Screen 
          name="create-event-type" 
          options={{ animation: 'slide_from_bottom', presentation: 'modal' }} 
        />
        <Stack.Screen 
          name="configure-event-type" 
          options={{ animation: 'slide_from_right' }} 
        />
        <Stack.Screen 
          name="book-meeting-select" 
          options={{ animation: 'slide_from_bottom', presentation: 'modal' }} 
        />
        <Stack.Screen 
          name="my-events" 
          options={{ animation: 'slide_from_right' }} 
        />
      </Stack>
      <StatusBar style={isDark ? "light" : "dark"} />
    </>
  );
}

export default function Layout() {
  return (
    <SafeAreaProvider>
      <ThemeProvider>
        <RootStack />
      </ThemeProvider>
    </SafeAreaProvider>
  );
}
