import { useEffect, useState } from 'react';
import { DarkTheme, DefaultTheme, ThemeProvider } from 'expo-router';
import * as SplashScreen from 'expo-splash-screen';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { ActivityIndicator, View } from 'react-native';

import { AnimatedSplashOverlay } from '@/components/animated-icon';
import WelcomeScreen from '@/components/onboarding/welcome-screen';
import AppTabs from '@/components/app-tabs';
import AuthScreen from '@/components/auth/auth-screen';
import {
  TaskNovaThemeProvider,
  useTaskNovaTheme,
} from '@/contexts/theme-context';
import { AuthProvider, useAuth } from '@/contexts/auth-context';

SplashScreen.preventAutoHideAsync();

const ONBOARDING_KEY = 'tasknova_onboarding_completed';

function RootNavigator() {
  const { theme, colors } = useTaskNovaTheme();
  const { user, loading } = useAuth();

  const [onboardingCompleted, setOnboardingCompleted] = useState<boolean | null>(null);

  useEffect(() => {
    const checkOnboarding = async () => {
      try {
        const completed = await AsyncStorage.getItem(ONBOARDING_KEY);
        setOnboardingCompleted(completed === 'true');
      } catch (error) {
        console.error('Failed to check onboarding:', error);
        setOnboardingCompleted(false);
      }
    };

    checkOnboarding();
  }, []);

  const handleOnboardingComplete = async () => {
    try {
      await AsyncStorage.setItem(ONBOARDING_KEY, 'true');
      setOnboardingCompleted(true);
    } catch (error) {
      console.error('Failed to save onboarding:', error);
    }
  };

  const showLoading = (onboardingCompleted === null) ||
    (onboardingCompleted && loading);

  return (
    <ThemeProvider value={theme === 'dark' ? DarkTheme : DefaultTheme}>
      {showLoading ? (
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
      ) : !onboardingCompleted ? (
        <WelcomeScreen onContinue={handleOnboardingComplete} />
      ) : user ? (
        <AppTabs />
      ) : (
        <AuthScreen />
      )}

      <AnimatedSplashOverlay />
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