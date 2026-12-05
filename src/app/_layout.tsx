import { useEffect } from 'react';
import { DarkTheme, DefaultTheme, ThemeProvider } from 'expo-router';
import * as SplashScreen from 'expo-splash-screen';
import { ActivityIndicator, View } from 'react-native';

import { AnimatedSplashOverlay } from '@/components/animated-icon';
import AppTabs from '@/components/app-tabs';
import AuthScreen from '@/components/auth/auth-screen';
import {
  TaskNovaThemeProvider,
  useTaskNovaTheme,
} from '@/contexts/theme-context';
import { AuthProvider, useAuth } from '@/contexts/auth-context';

SplashScreen.preventAutoHideAsync();

function RootNavigator() {
  const { theme, colors } = useTaskNovaTheme();
  const { user, loading } = useAuth();

  useEffect(() => {
    if (!loading) {
      SplashScreen.hideAsync();
    }
  }, [loading]);

  return (
    <ThemeProvider value={theme === 'dark' ? DarkTheme : DefaultTheme}>
      <AnimatedSplashOverlay />

      {loading ? (
        <View
          style={{
            flex: 1,
            backgroundColor: colors.background,
            justifyContent: 'center',
            alignItems: 'center',
          }}
        >
            <ActivityIndicator size="large" color={colors.primary} />
        </View>
      ) : user ? (
        <AppTabs />
      ) : (
        <AuthScreen />
      )}
    </ThemeProvider>
  );
}

export default function RootLayout() {
  return (
    <TaskNovaThemeProvider>
      <AuthProvider>
        <RootNavigator />
      </AuthProvider>
    </TaskNovaThemeProvider>
  );
}