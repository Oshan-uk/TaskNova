import { ComponentRef, useEffect, useMemo, useRef, useState } from 'react';
import { Ionicons } from '@expo/vector-icons';
import { BlurTargetView, BlurView } from 'expo-blur';
import { LinearGradient } from 'expo-linear-gradient';
import { router } from 'expo-router';
import {
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
  useWindowDimensions,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useTaskNovaTheme } from '@/contexts/theme-context';
import AnalogClock from '@/components/ui/analog-clock';

const tasks = [
  {
    id: '1',
    title: 'Complete assignment',
    time: '09:00 AM',
    category: 'Study',
    icon: 'book-outline' as const,
    completed: false,
  },
  {
    id: '2',
    title: 'Read programming notes',
    time: '11:30 AM',
    category: 'Learning',
    icon: 'code-slash-outline' as const,
    completed: false,
  },
  {
    id: '3',
    title: 'Go for a workout',
    time: '05:00 PM',
    category: 'Personal',
    icon: 'fitness-outline' as const,
    completed: false,
  },
];

const lightGradient = ['#DDD6FE', '#E0E7FF', '#FBCFE8', '#BFDBFE'] as const;

const darkGradient = ['#2E1065', '#1E1B4B', '#0F172A', '#4C1D95'] as const;

const getGreeting = () => {
  const hour = new Date().getHours();

  if (hour < 12) {
    return 'Good Morning';
  }

  if (hour < 17) {
    return 'Good Afternoon';
  }

  return 'Good Evening';
};

const formatCount = (count: number) => String(count).padStart(2, '0');

export default function HomeScreen() {
  const { colors, theme } = useTaskNovaTheme();
  const { width, height } = useWindowDimensions();
  const insets = useSafeAreaInsets();
  const blurTarget = useRef<ComponentRef<typeof View>>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [greeting, setGreeting] = useState(getGreeting);

  useEffect(() => {
    const timer = setInterval(() => setGreeting(getGreeting()), 60000);

    return () => clearInterval(timer);
  }, []);

  const isDark = theme === 'dark';
  const glassProps = {
    blurTarget,
    blurMethod: 'dimezisBlurViewSdk31Plus' as const,
    intensity: 40,
    tint: isDark ? ('dark' as const) : ('light' as const),
  };
  const glassFill = {
    backgroundColor: isDark
      ? 'rgba(255, 255, 255, 0.08)'
      : 'rgba(255, 255, 255, 0.25)',
  };
  const compact = height < 750;
  const veryCompact = height < 680;
  const horizontalPadding = width < 380 ? 15 : 20;
  const clockSize = veryCompact ? 130 : compact ? 150 : 170;

  const filteredTasks = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();

    return tasks.filter(
      task =>
        task.title.toLowerCase().includes(query) ||
        task.category.toLowerCase().includes(query),
    );
  }, [searchQuery]);

  const completedCount = tasks.filter(task => task.completed).length;

  const stats = [
    {
      label: 'Total',
      number: formatCount(tasks.length),
      icon: 'layers-outline' as const,
      color: colors.primary,
    },
    {
      label: 'Done',
      number: formatCount(completedCount),
      icon: 'checkmark-circle-outline' as const,
      color: colors.success,
    },
    {
      label: 'Left',
      number: formatCount(tasks.length - completedCount),
      icon: 'hourglass-outline' as const,
      color: colors.glow,
    },
  ];

  const previewTask = filteredTasks[0];

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <StatusBar
        barStyle={theme === 'dark' ? 'light-content' : 'dark-content'}
      />

      <BlurTargetView ref={blurTarget} style={StyleSheet.absoluteFill}>
        <LinearGradient
          colors={isDark ? darkGradient : lightGradient}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={StyleSheet.absoluteFill}
        />
      </BlurTargetView>

      <ScrollView
        bounces={false}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
        contentContainerStyle={[
          styles.content,
          {
            paddingHorizontal: horizontalPadding,
            paddingTop: insets.top + (veryCompact ? 2 : 6),
          },
        ]}
      >
        <View style={styles.header}>
          <View style={styles.headerText}>
            <View style={styles.brandRow}>
              <View
                style={[styles.brandDot, { backgroundColor: colors.primary }]}
              />
              <Text style={[styles.brand, { color: colors.primary }]}>
                TASKNOVA
              </Text>
            </View>

            <Text style={[styles.greeting, { color: colors.text }]}>
              {greeting}!
            </Text>

            {!veryCompact && (
              <Text style={[styles.subtitle, { color: colors.textSecondary }]}>
                Let&apos;s make today productive.
              </Text>
            )}
          </View>

          <TouchableOpacity
            activeOpacity={0.75}
            accessibilityRole="button"
            accessibilityLabel="Open profile"
            onPress={() => router.push('/profile')}
          >
            <View style={[styles.shadow, styles.profileShadow]}>
              <BlurView
                {...glassProps}
                style={[styles.profileButton, glassFill]}
              >
                <Ionicons
                  name="person-outline"
                  size={21}
                  color={colors.primary}
                />
                <View
                  style={[
                    styles.onlineDot,
                    { backgroundColor: colors.success },
                  ]}
                />
              </BlurView>
            </View>
          </TouchableOpacity>
        </View>

        <View style={[styles.shadow, styles.clockShadow]}>
          <BlurView {...glassProps} style={[styles.clockCard, glassFill]}>
            <LinearGradient
              pointerEvents="none"
              colors={['rgba(255, 255, 255, 0.7)', 'rgba(255, 255, 255, 0)']}
              style={styles.clockShine}
            />
            <View style={styles.clockHeader}>
              <View style={styles.clockLabel}>
                <Ionicons
                  name="time-outline"
                  size={14}
                  color={colors.primary}
                />
                <Text
                  style={[styles.labelText, { color: colors.textSecondary }]}
                >
                  YOUR LOCAL TIME
                </Text>
              </View>

              <View
                style={[
                  styles.liveBadge,
                  { backgroundColor: colors.backgroundSelected },
                ]}
              >
                <View
                  style={[styles.liveDot, { backgroundColor: colors.success }]}
                />
                <Text style={[styles.liveText, { color: colors.success }]}>
                  LIVE
                </Text>
              </View>
            </View>

            <AnalogClock size={clockSize} />
          </BlurView>
        </View>

        <View style={[styles.shadow, styles.searchShadow]}>
          <BlurView {...glassProps} style={[styles.searchBox, glassFill]}>
            <Ionicons
              name="search-outline"
              size={18}
              color={colors.textSecondary}
            />

            <TextInput
              value={searchQuery}
              onChangeText={setSearchQuery}
              placeholder="Search your tasks..."
              placeholderTextColor={colors.textSecondary}
              returnKeyType="search"
              autoCorrect={false}
              style={[styles.searchInput, { color: colors.text }]}
            />

            {searchQuery.length > 0 && (
              <TouchableOpacity
                hitSlop={10}
                accessibilityRole="button"
                accessibilityLabel="Clear search"
                onPress={() => setSearchQuery('')}
              >
                <Ionicons
                  name="close-circle"
                  size={18}
                  color={colors.primary}
                />
              </TouchableOpacity>
            )}
          </BlurView>
        </View>

        <View style={styles.sectionHeader}>
          <Text style={[styles.sectionTitle, { color: colors.text }]}>
            Overview
          </Text>

          <View
            style={[
              styles.todayBadge,
              { backgroundColor: colors.backgroundSelected },
            ]}
          >
            <Ionicons
              name="calendar-outline"
              size={12}
              color={colors.primary}
            />
            <Text style={[styles.todayText, { color: colors.primary }]}>
              Today
            </Text>
          </View>
        </View>

        <View style={styles.statsRow}>
          {stats.map(item => (
            <View key={item.label} style={[styles.shadow, styles.statShadow]}>
              <BlurView {...glassProps} style={[styles.statCard, glassFill]}>
                <View style={styles.statContent}>
                  <Ionicons name={item.icon} size={21} color={item.color} />
                  <Text style={[styles.statNumber, { color: colors.text }]}>
                    {item.number}
                  </Text>
                </View>
                <Text
                  style={[styles.statLabel, { color: colors.textSecondary }]}
                >
                  {item.label}
                </Text>
              </BlurView>
            </View>
          ))}
        </View>

        <View style={styles.taskHeader}>
          <Text style={[styles.sectionTitle, { color: colors.text }]}>
            Today&apos;s Tasks
          </Text>

          <TouchableOpacity hitSlop={10} onPress={() => router.push('/tasks')}>
            <Text style={[styles.viewAll, { color: colors.primary }]}>
              View All
            </Text>
          </TouchableOpacity>
        </View>

        <View style={styles.taskPreview}>
          {previewTask ? (
            <TouchableOpacity
              activeOpacity={0.8}
              onPress={() => router.push('/tasks')}
            >
              <View style={[styles.shadow, styles.taskShadow]}>
                <BlurView {...glassProps} style={[styles.taskCard, glassFill]}>
                  <View
                    style={[
                      styles.taskIcon,
                      { backgroundColor: colors.backgroundSelected },
                    ]}
                  >
                    <Ionicons
                      name={previewTask.icon}
                      size={22}
                      color={colors.primary}
                    />
                  </View>

                  <View style={styles.taskDetails}>
                    <Text
                      numberOfLines={1}
                      style={[styles.taskTitle, { color: colors.text }]}
                    >
                      {previewTask.title}
                    </Text>
                    <Text
                      style={[styles.taskTime, { color: colors.textSecondary }]}
                    >
                      {previewTask.time} · {previewTask.category}
                    </Text>
                  </View>

                  <Ionicons
                    name="chevron-forward"
                    size={22}
                    color={colors.textSecondary}
                  />
                </BlurView>
              </View>
            </TouchableOpacity>
          ) : (
            <Text style={[styles.emptyText, { color: colors.textSecondary }]}>
              No matching tasks found.
            </Text>
          )}
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  content: {
    flexGrow: 1,
    paddingBottom: 24,
  },
  shadow: {
    boxShadow: '0px 8px 20px rgba(46, 16, 101, 0.22)',
  },
  profileShadow: {
    borderRadius: 15,
  },
  clockShadow: {
    borderRadius: 26,
    marginBottom: 20,
    boxShadow: '0px 14px 28px rgba(46, 16, 101, 0.4)',
  },
  searchShadow: {
    borderRadius: 14,
    marginBottom: 12,
  },
  statShadow: {
    flex: 1,
    minWidth: 0,
    borderRadius: 20,
  },
  taskShadow: {
    borderRadius: 20,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  headerText: {
    flex: 1,
  },
  brandRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    marginBottom: 1,
  },
  brandDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
  },
  brand: {
    fontSize: 9,
    fontWeight: '900',
    letterSpacing: 2,
  },
  greeting: {
    fontSize: 21,
    fontWeight: '900',
  },
  subtitle: {
    fontSize: 10,
    marginTop: 1,
  },
  profileButton: {
    overflow: 'hidden',
    width: 42,
    height: 42,
    borderRadius: 15,
    justifyContent: 'center',
    alignItems: 'center',
  },
  onlineDot: {
    position: 'absolute',
    right: 6,
    top: 6,
    width: 8,
    height: 8,
    borderRadius: 4,
  },
  clockCard: {
    overflow: 'hidden',
    borderWidth: 4,
    borderColor: '#7C3AED',
    alignItems: 'center',
    padding: 16,
    borderRadius: 26,
  },
  clockShine: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    height: 70,
  },
  clockHeader: {
    width: '100%',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 10,
  },
  clockLabel: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
  },
  labelText: {
    fontSize: 10,
    fontWeight: '800',
    letterSpacing: 1.1,
  },
  liveBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    borderRadius: 12,
    paddingHorizontal: 7,
    paddingVertical: 3,
  },
  liveDot: {
    width: 5,
    height: 5,
    borderRadius: 2.5,
  },
  liveText: {
    fontSize: 9,
    fontWeight: '900',
    letterSpacing: 1,
  },
  searchBox: {
    overflow: 'hidden',
    minHeight: 41,
    borderRadius: 14,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 12,
  },
  searchInput: {
    flex: 1,
    fontSize: 12,
    marginHorizontal: 8,
    paddingVertical: 4,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 6,
  },
  sectionTitle: {
    fontSize: 15,
    fontWeight: '900',
  },
  todayBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    borderRadius: 10,
    paddingHorizontal: 8,
    paddingVertical: 4,
  },
  todayText: {
    fontSize: 9,
    fontWeight: '800',
  },
  statsRow: {
    flexDirection: 'row',
    gap: 10,
    marginBottom: 12,
  },
  statCard: {
    overflow: 'hidden',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 16,
    paddingHorizontal: 8,
    borderRadius: 20,
  },
  statContent: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
  },
  statNumber: {
    fontSize: 22,
    fontWeight: '900',
  },
  statLabel: {
    fontSize: 12,
    fontWeight: '700',
    marginTop: 4,
  },
  taskHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 6,
  },
  viewAll: {
    fontSize: 11,
    fontWeight: '800',
  },
  taskPreview: {
    marginBottom: 12,
  },
  taskCard: {
    overflow: 'hidden',
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
    borderRadius: 20,
  },
  taskIcon: {
    width: 44,
    height: 44,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
  },
  taskDetails: {
    flex: 1,
    marginHorizontal: 12,
  },
  taskTitle: {
    fontSize: 14,
    fontWeight: '800',
  },
  taskTime: {
    fontSize: 11,
    marginTop: 4,
  },
  emptyText: {
    fontSize: 11,
    paddingVertical: 8,
  },
});