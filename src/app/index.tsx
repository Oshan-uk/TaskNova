import {
  ComponentRef,
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
} from 'react';
import { Ionicons } from '@expo/vector-icons';
import { BlurTargetView, BlurView } from 'expo-blur';
import { LinearGradient } from 'expo-linear-gradient';
import { router, useFocusEffect } from 'expo-router';
import {
  Alert,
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
import Skeleton from '@/components/Skeleton';
import { getTasks, Task } from '@/services/task.service';

const lightGradient = [
  '#C4B5FD',
  '#DDD6FE',
  '#E0E7FF',
  '#F5D0E8',
  '#BFDBFE',
] as const;

const darkGradient = [
  '#39245F',
  '#292344',
  '#252B49',
  '#45336B',
] as const;

const getGreeting = () => {
  const hour = new Date().getHours();

  if (hour < 12) return 'Good Morning';
  if (hour < 17) return 'Good Afternoon';

  return 'Good Evening';
};

const formatCount = (count: number) => String(count).padStart(2, '0');

const getCategoryIcon = (
  category: string,
): keyof typeof Ionicons.glyphMap => {
  const normalizedCategory = category.toLowerCase();

  if (normalizedCategory.includes('study')) return 'book-outline';
  if (normalizedCategory.includes('learn')) return 'code-slash-outline';
  if (normalizedCategory.includes('work')) return 'briefcase-outline';
  if (normalizedCategory.includes('personal')) return 'person-outline';
  if (normalizedCategory.includes('health')) return 'fitness-outline';
  if (normalizedCategory.includes('shop')) return 'cart-outline';
  if (normalizedCategory.includes('home')) return 'home-outline';

  return 'clipboard-outline';
};

const getTaskTime = (task: Task) => {
  if (!task.dueDate) return 'No due time';

  return task.dueDate.toDate().toLocaleTimeString([], {
    hour: '2-digit',
    minute: '2-digit',
  });
};

export default function HomeScreen() {
  const { colors, theme } = useTaskNovaTheme();
  const { width, height } = useWindowDimensions();
  const insets = useSafeAreaInsets();

  const blurTarget = useRef<ComponentRef<typeof View>>(null);

  const [searchQuery, setSearchQuery] = useState('');
  const [greeting, setGreeting] = useState(getGreeting);
  const [tasks, setTasks] = useState<Task[]>([]);
  const [loading, setLoading] = useState(true);

  const isDark = theme === 'dark';

  const glassProps = {
    blurTarget,
    blurMethod: 'dimezisBlurViewSdk31Plus' as const,
    intensity: 75,
    tint: isDark ? ('dark' as const) : ('light' as const),
  };

  const glassFill = {
    backgroundColor: isDark
      ? 'rgba(75, 60, 110, 0.22)'
      : 'rgba(255, 255, 255, 0.22)',
    borderWidth: 1,
    borderColor: isDark
      ? 'rgba(220, 205, 255, 0.28)'
      : 'rgba(255, 255, 255, 0.75)',
  };

  const glassShadow = {
    shadowColor: isDark ? '#080611' : '#514078',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: isDark ? 0.3 : 0.16,
    shadowRadius: 18,
    elevation: 7,
  };

  useEffect(() => {
    const timer = setInterval(() => setGreeting(getGreeting()), 60000);

    return () => clearInterval(timer);
  }, []);

  useFocusEffect(
    useCallback(() => {
      let isActive = true;

      const loadTasks = async () => {
        setLoading(true);

        try {
          const data = await getTasks();

          if (isActive) {
            setTasks(data);
          }
        } catch {
          if (isActive) {
            Alert.alert(
              'Unable to load tasks',
              'Please check your internet connection and try again.',
            );
          }
        } finally {
          if (isActive) {
            setLoading(false);
          }
        }
      };

      void loadTasks();

      return () => {
        isActive = false;
      };
    }, []),
  );

  const compact = height < 750;
  const veryCompact = height < 680;
  const horizontalPadding = width < 380 ? 15 : 20;
  const clockSize = veryCompact ? 130 : compact ? 150 : 170;

  const filteredTasks = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();

    return tasks.filter(
      task =>
        task.title.toLowerCase().includes(query) ||
        task.category.toLowerCase().includes(query) ||
        task.description.toLowerCase().includes(query),
    );
  }, [searchQuery, tasks]);

  const todayTasks = useMemo(() => {
    const today = new Date();

    return filteredTasks.filter(task => {
      if (!task.dueDate || task.completed) return false;

      const dueDate = task.dueDate.toDate();

      return (
        dueDate.getDate() === today.getDate() &&
        dueDate.getMonth() === today.getMonth() &&
        dueDate.getFullYear() === today.getFullYear()
      );
    });
  }, [filteredTasks]);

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

  const glassBorder = isDark
    ? 'rgba(220, 205, 255, 0.36)'
    : 'rgba(255, 255, 255, 0.9)';

  const shineColors: [string, string, ...string[]] = isDark
    ? [
        'rgba(220, 205, 255, 0.22)',
        'rgba(220, 205, 255, 0.07)',
        'rgba(220, 205, 255, 0)',
      ]
    : [
        'rgba(255, 255, 255, 0.88)',
        'rgba(255, 255, 255, 0.3)',
        'rgba(255, 255, 255, 0)',
      ];

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <StatusBar barStyle={isDark ? 'light-content' : 'dark-content'} />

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
            <View style={[styles.shadow, styles.profileShadow, glassShadow]}>
              <LinearGradient
                colors={['#A985F5', '#8055DC', '#653BC0']}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 1 }}
                style={styles.profileButton}
              >
                <LinearGradient
                  pointerEvents="none"
                  colors={['rgba(255,255,255,0.35)', 'rgba(255,255,255,0)']}
                  style={styles.smallShine}
                />

                <Ionicons
                  name="person-outline"
                  size={21}
                  color="#FFFFFF"
                />

                <View
                  style={[
                    styles.onlineDot,
                    { backgroundColor: colors.success },
                  ]}
                />
              </LinearGradient>
            </View>
          </TouchableOpacity>
        </View>

        <View style={[styles.shadow, styles.clockShadow]}>
          <LinearGradient
            colors={
              isDark
                ? ['#56368F', '#40266F', '#2D1B50']
                : ['#A985F5', '#8055DC', '#653BC0']
            }
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            style={[
              styles.clockCard,
              {
                borderColor: isDark
                  ? 'rgba(220, 195, 255, 0.25)'
                  : 'rgba(255, 255, 255, 0.45)',
                borderTopColor: isDark
                  ? 'rgba(235, 220, 255, 0.55)'
                  : 'rgba(255, 255, 255, 0.95)',
              },
            ]}
          >
            <LinearGradient
              pointerEvents="none"
              colors={
                isDark
                  ? [
                      'rgba(255,255,255,0.13)',
                      'rgba(255,255,255,0.03)',
                      'rgba(255,255,255,0)',
                    ]
                  : [
                      'rgba(255,255,255,0.38)',
                      'rgba(255,255,255,0.08)',
                      'rgba(255,255,255,0)',
                    ]
              }
              style={styles.clockShine}
            />

            <View style={styles.clockHeader}>
              <View style={styles.clockLabel}>
                <Ionicons
                  name="time-outline"
                  size={14}
                  color="#FFFFFF"
                />

                <Text style={styles.labelText}>
                  YOUR LOCAL TIME
                </Text>
              </View>

              <View
                style={[
                  styles.liveBadge,
                  {
                    backgroundColor: 'rgba(255,255,255,0.15)',
                    borderColor: 'rgba(255,255,255,0.25)',
                  },
                ]}
              >
                <View
                  style={[
                    styles.liveDot,
                    { backgroundColor: '#7CFFB2' },
                  ]}
                />

                <Text style={[styles.liveText, { color: '#7CFFB2' }]}>
                  LIVE
                </Text>
              </View>
            </View>

            <AnalogClock size={clockSize} />
          </LinearGradient>
        </View>

        <View style={[styles.shadow, styles.searchShadow, glassShadow]}>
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
              {
                backgroundColor: isDark
                  ? 'rgba(170, 145, 255, 0.18)'
                  : 'rgba(121, 82, 214, 0.12)',
                borderColor: glassBorder,
              },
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
          {loading
            ? [1, 2, 3].map(item => (
                <View
                  key={item}
                  style={[styles.shadow, styles.statShadow, glassShadow]}
                >
                  <BlurView
                    {...glassProps}
                    style={[styles.statCard, glassFill]}
                  >
                    <Skeleton width={55} height={25} borderRadius={7} />

                    <Skeleton
                      width={38}
                      height={12}
                      borderRadius={5}
                      style={styles.statSkeletonLabel}
                    />
                  </BlurView>
                </View>
              ))
            : stats.map(item => (
                <View
                  key={item.label}
                  style={[styles.shadow, styles.statShadow, glassShadow]}
                >
                  <BlurView
                    {...glassProps}
                    style={[styles.statCard, glassFill]}
                  >
                    <LinearGradient
                      pointerEvents="none"
                      colors={shineColors}
                      style={styles.cardShine}
                    />

                    <View style={styles.statContent}>
                      <Ionicons
                        name={item.icon}
                        size={21}
                        color={item.color}
                      />

                      <Text style={[styles.statNumber, { color: colors.text }]}>
                        {item.number}
                      </Text>
                    </View>

                    <Text
                      style={[
                        styles.statLabel,
                        { color: colors.textSecondary },
                      ]}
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
          {loading ? (
            <View style={[styles.shadow, styles.taskShadow, glassShadow]}>
              <BlurView {...glassProps} style={[styles.taskCard, glassFill]}>
                <Skeleton width={44} height={44} borderRadius={14} />

                <View style={styles.taskSkeletonDetails}>
                  <Skeleton width="75%" height={14} borderRadius={5} />

                  <Skeleton
                    width="55%"
                    height={11}
                    borderRadius={5}
                    style={styles.taskSkeletonTime}
                  />
                </View>

                <Skeleton width={18} height={18} borderRadius={6} />
              </BlurView>
            </View>
          ) : todayTasks.length > 0 ? (
            <View style={styles.todayTaskList}>
              {todayTasks.map(task => (
                <TouchableOpacity
                  key={task.id}
                  activeOpacity={0.8}
                  onPress={() => router.push('/tasks')}
                >
                  <View
                    style={[
                      styles.shadow,
                      styles.taskShadow,
                      glassShadow,
                    ]}
                  >
                    <BlurView
                      {...glassProps}
                      style={[styles.taskCard, glassFill]}
                    >
                      <LinearGradient
                        pointerEvents="none"
                        colors={shineColors}
                        style={styles.cardShine}
                      />

                      <View
                        style={[
                          styles.taskIcon,
                          {
                            backgroundColor: isDark
                              ? 'rgba(170, 145, 255, 0.2)'
                              : 'rgba(121, 82, 214, 0.12)',
                            borderColor: glassBorder,
                          },
                        ]}
                      >
                        <Ionicons
                          name={getCategoryIcon(task.category)}
                          size={22}
                          color={colors.primary}
                        />
                      </View>

                      <View style={styles.taskDetails}>
                        <Text
                          numberOfLines={1}
                          style={[
                            styles.taskTitle,
                            { color: colors.text },
                          ]}
                        >
                          {task.title}
                        </Text>

                        <Text
                          style={[
                            styles.taskTime,
                            { color: colors.textSecondary },
                          ]}
                        >
                          {getTaskTime(task)} · {task.category}
                        </Text>
                      </View>

                      <Ionicons
                        name="ellipse-outline"
                        size={22}
                        color={colors.primary}
                      />
                    </BlurView>
                  </View>
                </TouchableOpacity>
              ))}
            </View>
          ) : (
            <Text style={[styles.emptyText, { color: colors.textSecondary }]}>
              {searchQuery.trim()
                ? 'No matching tasks scheduled for today.'
                : 'No Tasks Scheduled for Today.'}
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
    shadowColor: '#24153F',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.2,
    shadowRadius: 18,
    elevation: 7,
  },
  profileShadow: {
    borderRadius: 15,
  },
  clockShadow: {
    borderRadius: 28,
    marginBottom: 20,
    shadowColor: '#3B176F',
    shadowOffset: { width: 0, height: 14 },
    shadowOpacity: 0.45,
    shadowRadius: 18,
    elevation: 16,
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
  smallShine: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    height: 25,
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
    alignItems: 'center',
    padding: 18,
    borderRadius: 28,
    borderWidth: 1,
  },
  clockShine: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    height: 120,
  },
  clockHeader: {
    width: '100%',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 12,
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
    color: '#FFFFFF',
  },
  liveBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    borderWidth: 1,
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
    minHeight: 45,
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
    borderWidth: 1,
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
  cardShine: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    height: 48,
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
  statSkeletonLabel: {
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
  todayTaskList: {
    gap: 10,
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
    borderWidth: 1,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
  },
  taskDetails: {
    flex: 1,
    marginHorizontal: 12,
  },
  taskSkeletonDetails: {
    flex: 1,
    marginHorizontal: 12,
  },
  taskSkeletonTime: {
    marginTop: 7,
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
