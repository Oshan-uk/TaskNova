import { DarkTheme, DefaultTheme, ThemeProvider } from 'expo-router';
import * as SplashScreen from 'expo-splash-screen';
import { AnimatedSplashOverlay } from '@/components/animated-icon';
import AppTabs from '@/components/app-tabs';
import {
  TaskNovaThemeProvider,
  useTaskNovaTheme,
} from '@/contexts/theme-context';
import { AuthProvider } from '@/contexts/auth-context';

SplashScreen.preventAutoHideAsync();

function RootNavigator() {
  const { theme } = useTaskNovaTheme();

  return (
    <ThemeProvider value={theme === 'dark' ? DarkTheme : DefaultTheme}>
      <AnimatedSplashOverlay />
      <AppTabs />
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