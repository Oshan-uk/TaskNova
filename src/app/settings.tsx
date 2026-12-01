import { Ionicons } from '@expo/vector-icons';
import { useEffect, useState } from 'react';
import {
  Alert,
  ScrollView,
  StyleSheet,
  Switch,
  Text,
  View,
  Pressable,
} from 'react-native';

import { useTaskNovaTheme } from '@/contexts/theme-context';
import { useAuth } from '@/contexts/auth-context';
import {
  cancelAllTaskNotifications,
  getTaskRemindersEnabled,
  requestNotificationPermission,
  scheduleTaskNotification,
  setTaskRemindersEnabled,
} from '@/services/notification.service';
import { getTasks } from '@/services/task.service';

type ThemeMode = 'light' | 'dark' | 'system';

export default function SettingsScreen() {
  const { mode, theme, colors, setThemeMode } = useTaskNovaTheme();
  const { user } = useAuth();

  const [taskReminders, setTaskReminders] = useState(true);
  const [dailySummary, setDailySummary] = useState(false);
  const [loadingPreference, setLoadingPreference] = useState(true);

  const isDark = theme === 'dark';

  useEffect(() => {
    const loadPreferences = async () => {
      try {
        const enabled = await getTaskRemindersEnabled();
        setTaskReminders(enabled);
      } catch (error) {
        console.error('Unable to load notification preferences:', error);
      } finally {
        setLoadingPreference(false);
      }
    };

    loadPreferences();
  }, []);

  const handleTaskRemindersChange = async (enabled: boolean) => {
    try {
      if (enabled) {
        const permissionGranted = await requestNotificationPermission();

        if (!permissionGranted) {
          Alert.alert(
            'Permission required',
            'Please allow notifications in your device settings to receive task reminders.'
          );
          return;
        }

        await setTaskRemindersEnabled(true);
        setTaskReminders(true);

        const tasks = await getTasks();

        for (const task of tasks) {
          if (!task.completed && task.dueDate) {
            await scheduleTaskNotification(
              task.id,
              task.title,
              task.dueDate.toDate()
            );
          }
        }

        Alert.alert(
          'Reminders enabled',
          'Task reminders are now enabled.'
        );
      } else {
        await setTaskRemindersEnabled(false);
        await cancelAllTaskNotifications();
        setTaskReminders(false);

        Alert.alert(
          'Reminders disabled',
          'All scheduled task reminders have been cancelled.'
        );
      }
    } catch (error) {
      console.error('Unable to update task reminders:', error);

      Alert.alert(
        'Notification error',
        'Unable to update notification preferences. Please try again.'
      );
    }
  };

  const themeOptions: {
    value: ThemeMode;
    label: string;
    icon: keyof typeof Ionicons.glyphMap;
  }[] = [
    { value: 'light', label: 'Light', icon: 'sunny-outline' },
    { value: 'dark', label: 'Dark', icon: 'moon-outline' },
    { value: 'system', label: 'System', icon: 'phone-portrait-outline' },
  ];

  return (
    <ScrollView
      style={{ flex: 1, backgroundColor: colors.background }}
      contentContainerStyle={styles.scrollContent}
      showsVerticalScrollIndicator={false}
    >
      <View style={styles.header}>
        <View>
          <Text style={[styles.title, { color: colors.text }]}>
            Settings
          </Text>
          <Text style={[styles.subtitle, { color: colors.textSecondary }]}>
            Customize your TaskNova experience
          </Text>
        </View>

        <View
          style={[
            styles.headerIcon,
            {
              backgroundColor: colors.backgroundSelected,
              borderColor: colors.glassBorder,
            },
          ]}
        >
          <Ionicons name="settings-outline" size={24} color={colors.primary} />
        </View>
      </View>

      <View style={styles.section}>
        <View style={styles.sectionHeading}>
          <Ionicons name="color-palette-outline" size={19} color={colors.primary} />
          <Text style={[styles.sectionTitle, { color: colors.text }]}>
            Appearance
          </Text>
        </View>

        <View
          style={[
            styles.card,
            {
              backgroundColor: colors.backgroundElement,
              borderColor: colors.glassBorder,
            },
          ]}
        >
          <Text style={[styles.cardTitle, { color: colors.text }]}>
            Theme preference
          </Text>

          <Text style={[styles.cardDescription, { color: colors.textSecondary }]}>
            Choose how TaskNova looks on your device.
          </Text>

          <View style={styles.themeOptions}>
            {themeOptions.map((option) => {
              const selected = mode === option.value;

              return (
                <Pressable
                  key={option.value}
                  onPress={() => setThemeMode(option.value)}
                  style={[
                    styles.themeOption,
                    {
                      backgroundColor: selected
                        ? colors.backgroundSelected
                        : colors.background,
                      borderColor: selected
                        ? colors.primary
                        : colors.glassBorder,
                      borderWidth: selected ? 2 : 1,
                    },
                  ]}
                >
                  <Ionicons
                    name={option.icon}
                    size={23}
                    color={selected ? colors.primary : colors.textSecondary}
                  />

                  <Text
                    style={[
                      styles.themeLabel,
                      {
                        color: selected ? colors.primary : colors.text,
                      },
                    ]}
                  >
                    {option.label}
                  </Text>

                  {selected && (
                    <Ionicons
                      name="checkmark-circle"
                      size={17}
                      color={colors.primary}
                    />
                  )}
                </Pressable>
              );
            })}
          </View>
        </View>
      </View>

      <View style={styles.section}>
        <View style={styles.sectionHeading}>
          <Ionicons name="notifications-outline" size={19} color={colors.primary} />
          <Text style={[styles.sectionTitle, { color: colors.text }]}>
            Notifications
          </Text>
        </View>

        <View
          style={[
            styles.card,
            {
              backgroundColor: colors.backgroundElement,
              borderColor: colors.glassBorder,
            },
          ]}
        >
          <View style={styles.settingRow}>
            <View style={styles.settingInfo}>
              <View
                style={[
                  styles.settingIcon,
                  { backgroundColor: colors.backgroundSelected },
                ]}
              >
                <Ionicons name="alarm-outline" size={20} color={colors.primary} />
              </View>

              <View style={styles.settingText}>
                <Text style={[styles.settingTitle, { color: colors.text }]}>
                  Task reminders
                </Text>
                <Text style={[styles.settingDescription, { color: colors.textSecondary }]}>
                  Reminders for upcoming tasks
                </Text>
              </View>
            </View>

            <Switch
              value={taskReminders}
              onValueChange={handleTaskRemindersChange}
              disabled={loadingPreference}
              trackColor={{
                false: colors.backgroundSelected,
                true: colors.primary,
              }}
              thumbColor="#FFFFFF"
            />
          </View>

          <View style={[styles.divider, { backgroundColor: colors.glassBorder }]} />

          <View style={styles.settingRow}>
            <View style={styles.settingInfo}>
              <View
                style={[
                  styles.settingIcon,
                  { backgroundColor: colors.backgroundSelected },
                ]}
              >
                <Ionicons name="calendar-outline" size={20} color={colors.primary} />
              </View>

              <View style={styles.settingText}>
                <Text style={[styles.settingTitle, { color: colors.text }]}>
                  Daily summary
                </Text>
                <Text style={[styles.settingDescription, { color: colors.textSecondary }]}>
                  A summary of your daily tasks
                </Text>
              </View>
            </View>

            <Switch
              value={dailySummary}
              onValueChange={setDailySummary}
              trackColor={{
                false: colors.backgroundSelected,
                true: colors.primary,
              }}
              thumbColor="#FFFFFF"
            />
          </View>

          <Text style={[styles.infoText, { color: colors.textSecondary }]}>
            Task reminders are connected to your device notifications. Daily summary is not available yet.
          </Text>
        </View>
      </View>

      <View style={styles.section}>
        <View style={styles.sectionHeading}>
          <Ionicons name="person-circle-outline" size={19} color={colors.primary} />
          <Text style={[styles.sectionTitle, { color: colors.text }]}>
            Account
          </Text>
        </View>

        <View
          style={[
            styles.card,
            {
              backgroundColor: colors.backgroundElement,
              borderColor: colors.glassBorder,
            },
          ]}
        >
          <View style={styles.accountRow}>
            <View
              style={[
                styles.avatar,
                { backgroundColor: colors.primary },
              ]}
            >
              <Text style={styles.avatarText}>
                {(user?.email?.charAt(0) || 'U').toUpperCase()}
              </Text>
            </View>

            <View style={styles.accountInfo}>
              <Text style={[styles.accountName, { color: colors.text }]}>
                {user?.displayName || 'TaskNova User'}
              </Text>

              <Text style={[styles.accountEmail, { color: colors.textSecondary }]}>
                {user?.email || 'No email available'}
              </Text>
            </View>

            <Ionicons
              name="checkmark-circle"
              size={21}
              color={colors.primary}
            />
          </View>
        </View>
      </View>

      <View style={styles.section}>
        <View style={styles.sectionHeading}>
          <Ionicons name="information-circle-outline" size={19} color={colors.primary} />
          <Text style={[styles.sectionTitle, { color: colors.text }]}>
            About
          </Text>
        </View>

        <View
          style={[
            styles.card,
            {
              backgroundColor: colors.backgroundElement,
              borderColor: colors.glassBorder,
            },
          ]}
        >
          <View style={styles.aboutRow}>
            <View
              style={[
                styles.appIcon,
                { backgroundColor: colors.backgroundSelected },
              ]}
            >
              <Ionicons name="checkmark-done" size={25} color={colors.primary} />
            </View>

            <View style={styles.aboutInfo}>
              <Text style={[styles.appName, { color: colors.text }]}>
                TaskNova
              </Text>
              <Text style={[styles.cardDescription, { color: colors.textSecondary }]}>
                Organize your day. Achieve more.
              </Text>
            </View>
          </View>

          <View style={[styles.divider, { backgroundColor: colors.glassBorder }]} />

          <Text style={[styles.footerText, { color: colors.textSecondary }]}>
            Made to help you stay organized and productive.
          </Text>
        </View>
      </View>

      <Text style={[styles.bottomText, { color: colors.textSecondary }]}>
        TASKNOVA • YOUR PRODUCTIVITY COMPANION
      </Text>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  scrollContent: {
    paddingHorizontal: 20,
    paddingTop: 42,
    paddingBottom: 110,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 32,
  },
  title: {
    fontSize: 29,
    fontWeight: '900',
    letterSpacing: -0.8,
  },
  subtitle: {
    fontSize: 13,
    marginTop: 5,
  },
  headerIcon: {
    width: 48,
    height: 48,
    borderRadius: 16,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
    elevation: 3,
  },
  section: {
    marginBottom: 25,
  },
  sectionHeading: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 9,
    marginBottom: 12,
    marginLeft: 3,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '800',
  },
  card: {
    borderRadius: 20,
    borderWidth: 1,
    padding: 17,
    elevation: 4,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.09,
    shadowRadius: 7,
  },
  cardTitle: {
    fontSize: 15,
    fontWeight: '800',
  },
  cardDescription: {
    fontSize: 12,
    marginTop: 5,
  },
  themeOptions: {
    flexDirection: 'row',
    gap: 8,
    marginTop: 18,
  },
  themeOption: {
    flex: 1,
    minHeight: 78,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 5,
    paddingVertical: 9,
  },
  themeLabel: {
    fontSize: 12,
    fontWeight: '700',
  },
  settingRow: {
    minHeight: 65,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 8,
  },
  settingInfo: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 11,
  },
  settingIcon: {
    width: 40,
    height: 40,
    borderRadius: 13,
    alignItems: 'center',
    justifyContent: 'center',
  },
  settingText: {
    flex: 1,
  },
  settingTitle: {
    fontSize: 13,
    fontWeight: '800',
  },
  settingDescription: {
    fontSize: 11,
    marginTop: 4,
  },
  divider: {
    height: 1,
    marginVertical: 10,
  },
  infoText: {
    fontSize: 10,
    lineHeight: 15,
    marginTop: 10,
  },
  accountRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  avatar: {
    width: 47,
    height: 47,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarText: {
    color: '#FFFFFF',
    fontSize: 21,
    fontWeight: '900',
  },
  accountInfo: {
    flex: 1,
  },
  accountName: {
    fontSize: 14,
    fontWeight: '800',
  },
  accountEmail: {
    fontSize: 11,
    marginTop: 5,
  },
  aboutRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 13,
  },
  appIcon: {
    width: 48,
    height: 48,
    borderRadius: 15,
    alignItems: 'center',
    justifyContent: 'center',
  },
  aboutInfo: {
    flex: 1,
  },
  appName: {
    fontSize: 16,
    fontWeight: '900',
  },
  footerText: {
    fontSize: 11,
    lineHeight: 17,
  },
  bottomText: {
    textAlign: 'center',
    fontSize: 9,
    fontWeight: '800',
    letterSpacing: 1.3,
    marginTop: 2,
    marginBottom: 12,
  },
});