import { Ionicons } from '@expo/vector-icons';
import { Tabs } from 'expo-router';
import { ComponentProps } from 'react';
import { View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import AddTabButton from '@/components/ui/add-tab-button';
import { useTaskNovaTheme } from '@/contexts/theme-context';


type IconName = ComponentProps<typeof Ionicons>['name'];

const createTabIcon = (name: IconName) =>
  ({ focused }: { focused: boolean }) => (
    <View
      style={{
        width: 36,
        height: 36,
        borderRadius: 18,
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: focused ? '#8B5CF6' : '#EDE5F9',
        borderWidth: 1,
        borderBottomWidth: 3,
        borderColor: focused ? '#5B21B6' : '#CDBBEA',
        borderTopColor: focused ? '#C4B5FD' : '#FFFFFF',
        elevation: focused ? 6 : 2,
      }}
    >
      <Ionicons
        name={name}
        size={20}
        color={focused ? '#FFFFFF' : '#74619A'}
      />
    </View>
  );

export default function AppTabs() {
  const insets = useSafeAreaInsets();
  const { colors } = useTaskNovaTheme();

  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: colors.primary,
        tabBarInactiveTintColor: colors.textSecondary,
        tabBarStyle: {
          position: 'absolute',
          bottom: insets.bottom + 16,
          marginHorizontal: 16,
          height: 76,
          paddingTop: 7,
          paddingBottom: 7,
          borderRadius: 24,
          backgroundColor: colors.background,
          borderWidth: 1,
          borderBottomWidth: 5,
          borderColor: colors.glassBorder,
          overflow: 'visible',
          elevation: 12,
          shadowColor: '#3B1D6E',
          shadowOffset: { width: 0, height: 8 },
          shadowOpacity: 0.2,
          shadowRadius: 10,
        },
        tabBarIconStyle: {
          width: 36,
          height: 36,
        },
        tabBarLabelStyle: {
          fontSize: 11,
          fontWeight: '700',
        },
      }}
    >
      <Tabs.Screen
        name="index"
        options={{
          title: 'Home',
          tabBarIcon: createTabIcon('home'),
        }}
      />

      <Tabs.Screen
        name="tasks"
        options={{
          title: 'Tasks',
          tabBarIcon: createTabIcon('list'),
        }}
      />

      <Tabs.Screen
        name="add"
        options={{
          title: '',
          tabBarButton: props => (
            <AddTabButton onPress={event => props.onPress?.(event)} />
          ),
        }}
      />

      <Tabs.Screen
        name="profile"
        options={{
          title: 'Profile',
          tabBarIcon: createTabIcon('person'),
        }}
      />

      <Tabs.Screen
        name="settings"
        options={{
          title: 'Settings',
          tabBarIcon: createTabIcon('settings'),
        }}
      />
    </Tabs>
  );
}
