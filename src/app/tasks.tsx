import { Ionicons } from '@expo/vector-icons';
import { useCallback, useState } from 'react';
import {
  ActivityIndicator,
  Alert,
  FlatList,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { useFocusEffect } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useTaskNovaTheme } from '@/contexts/theme-context';
import { getTasks, type Task } from '@/services/task.service';

export default function TasksScreen() {
  const { colors } = useTaskNovaTheme();
  const insets = useSafeAreaInsets();

  const [tasks, setTasks] = useState<Task[]>([]);
  const [loading, setLoading] = useState(true);

  const loadTasks = useCallback(async () => {
    try {
      setLoading(true);
      const result = await getTasks();
      setTasks(result);
    } catch (error) {
      Alert.alert(
        'Unable to Load Tasks',
        error instanceof Error ? error.message : 'Please try again later.'
      );
    } finally {
      setLoading(false);
    }
  }, []);

  useFocusEffect(
    useCallback(() => {
      loadTasks();
    }, [loadTasks])
  );

  const formatDate = (date: Task['dueDate']) => {
    if (!date) return 'No due date';

    return date.toDate().toLocaleDateString('en-US', {
      day: 'numeric',
      month: 'short',
      year: 'numeric',
    });
  };

  const getPriorityColor = (priority: string) => {
    switch (priority.toLowerCase()) {
      case 'high':
        return '#EF5555';
      case 'medium':
        return '#E9A23B';
      default:
        return '#28B889';
    }
  };

  const renderTask = ({ item }: { item: Task }) => {
    const priorityColor = getPriorityColor(item.priority);

    return (
      <View
        style={[
          styles.taskCard,
          {
            backgroundColor: colors.glass,
            borderColor: colors.glassBorder,
          },
        ]}
      >
        <View
          style={[
            styles.priorityAccent,
            { backgroundColor: priorityColor },
          ]}
        />

        <View style={styles.cardContent}>
          <View style={styles.topRow}>
            <View style={styles.categoryBadge}>
              <Ionicons
                name="folder-outline"
                size={12}
                color={colors.primary}
              />
              <Text style={[styles.categoryText, { color: colors.primary }]}>
                {item.category}
              </Text>
            </View>

            <View
              style={[
                styles.statusBadge,
                {
                  backgroundColor: item.completed
                    ? '#16A34A18'
                    : colors.backgroundSelected,
                },
              ]}
            >
              <View
                style={[
                  styles.statusDot,
                  {
                    backgroundColor: item.completed
                      ? '#16A34A'
                      : colors.primary,
                  },
                ]}
              />
              <Text
                style={[
                  styles.statusBadgeText,
                  {
                    color: item.completed ? '#16A34A' : colors.primary,
                  },
                ]}
              >
                {item.completed ? 'Completed' : 'In Progress'}
              </Text>
            </View>
          </View>

          <View style={styles.titleSection}>
            <Text
              numberOfLines={2}
              style={[
                styles.taskTitle,
                {
                  color: colors.text,
                  textDecorationLine: item.completed
                    ? 'line-through'
                    : 'none',
                  opacity: item.completed ? 0.65 : 1,
                },
              ]}
            >
              {item.title}
            </Text>

            <Text
              numberOfLines={2}
              style={[
                styles.taskDescription,
                { color: colors.textSecondary },
              ]}
            >
              {item.description || 'No description added'}
            </Text>
          </View>

          <View
            style={[
              styles.divider,
              { backgroundColor: colors.glassBorder },
            ]}
          />

          <View style={styles.bottomRow}>
            <View style={styles.dueDateContainer}>
              <View
                style={[
                  styles.dateIcon,
                  { backgroundColor: colors.backgroundSelected },
                ]}
              >
                <Ionicons
                  name="calendar-outline"
                  size={15}
                  color={colors.primary}
                />
              </View>

              <View>
                <Text
                  style={[
                    styles.dateLabel,
                    { color: colors.textSecondary },
                  ]}
                >
                  DUE DATE
                </Text>
                <Text style={[styles.dateText, { color: colors.text }]}>
                  {formatDate(item.dueDate)}
                </Text>
              </View>
            </View>

            <View style={styles.priorityInfo}>
              <View
                style={[
                  styles.priorityDot,
                  { backgroundColor: priorityColor },
                ]}
              />
              <Text
                style={[
                  styles.priorityText,
                  { color: colors.textSecondary },
                ]}
              >
                {item.priority} Priority
              </Text>
            </View>
          </View>
        </View>
      </View>
    );
  };

  return (
    <View
      style={[
        styles.container,
        { backgroundColor: colors.background },
      ]}
    >
      <FlatList
        data={tasks}
        keyExtractor={item => item.id}
        renderItem={renderTask}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={[
          styles.listContent,
          {
            paddingTop: insets.top + 20,
            paddingBottom: insets.bottom + 120,
            flexGrow: 1,
          },
        ]}
        ListHeaderComponent={
          <View style={styles.heading}>
            <View style={styles.headingText}>
              <Text style={[styles.eyebrow, { color: colors.primary }]}>
                STAY ORGANIZED
              </Text>

              <Text style={[styles.headingTitle, { color: colors.text }]}>
                My Tasks
              </Text>

              <Text style={[styles.subtitle, { color: colors.textSecondary }]}>
                Everything you need to get done.
              </Text>
            </View>

            <View
              style={[
                styles.countBadge,
                {
                  backgroundColor: colors.glass,
                  borderColor: colors.glassBorder,
                },
              ]}
            >
              <Text style={[styles.countNumber, { color: colors.primary }]}>
                {tasks.length}
              </Text>
              <Text style={[styles.countLabel, { color: colors.textSecondary }]}>
                TASKS
              </Text>
            </View>
          </View>
        }
        ListEmptyComponent={() => {
          if (loading) return null;

          return (
            <View style={styles.emptyContainer}>
              <View
                style={[
                  styles.emptyIcon,
                  { backgroundColor: colors.backgroundSelected },
                ]}
              >
                <Ionicons
                  name="clipboard-outline"
                  size={38}
                  color={colors.primary}
                />
              </View>

              <Text style={[styles.emptyTitle, { color: colors.text }]}>
                No Tasks Yet
              </Text>

              <Text
                style={[
                  styles.emptySubtitle,
                  { color: colors.textSecondary },
                ]}
              >
                Your tasks will appear here once you create them.
              </Text>
            </View>
          );
        }}
        ListFooterComponent={() => {
          if (loading || tasks.length === 0) return null;

          return (
            <View style={styles.footer}>
              <View
                style={[
                  styles.footerLine,
                  { backgroundColor: colors.glassBorder },
                ]}
              />
              <Text style={{ color: colors.textSecondary }}>
                You've reached the end of your tasks.
              </Text>
            </View>
          );
        }}
      />

      {loading && (
        <View style={styles.loadingOverlay}>
          <ActivityIndicator size="large" color={colors.primary} />
          <Text style={[styles.loadingText, { color: colors.textSecondary }]}>
            Loading your tasks...
          </Text>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  listContent: {
    paddingHorizontal: 20,
  },
  heading: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 27,
  },
  headingText: {
    flex: 1,
  },
  eyebrow: {
    fontSize: 10,
    fontWeight: '800',
    letterSpacing: 2,
    marginBottom: 7,
  },
  headingTitle: {
    fontSize: 30,
    fontWeight: '900',
    letterSpacing: -1,
  },
  subtitle: {
    fontSize: 12,
    marginTop: 6,
  },
  countBadge: {
  width: 65,
  height: 65,
  borderRadius: 15,
  borderColor: '#7C3AED',
  borderWidth: 1.5,
  alignItems: 'center',
  justifyContent: 'center',
  marginLeft: 12,
  boxShadow:
    '0px 8px 18px rgba(124, 58, 237, 0.25), 0px 2px 5px rgba(91, 33, 182, 0.15)',
  },
  countNumber: {
    fontSize: 23,
    fontWeight: '900',
  },
  countLabel: {
    fontSize: 9,
    fontWeight: '800',
    letterSpacing: 1,
    marginTop: 1,
  },
  taskCard: {
  flexDirection: 'row',
  borderWidth: 1,
  borderRadius: 18,
  marginBottom: 18,
  overflow: 'hidden',
  boxShadow:
    '0px 10px 22px rgba(124, 58, 237, 0.22), 0px 2px 6px rgba(91, 33, 182, 0.14)',
  },
  priorityAccent: {
    width: 3,
  },
  cardContent: {
    flex: 1,
    padding: 14,
  },
  topRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    flexWrap: 'wrap',
    gap: 10,
  },
  categoryBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    paddingHorizontal: 10,
    paddingVertical: 7,
    borderRadius: 9,
    backgroundColor: '#80808012',
  },
  categoryText: {
    fontSize: 10,
    fontWeight: '800',
  },
  statusBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingHorizontal: 10,
    paddingVertical: 7,
    borderRadius: 9,
  },
  statusDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
  },
  statusBadgeText: {
    fontSize: 10,
    fontWeight: '800',
  },
  titleSection: {
    marginTop: 18,
  },
  taskTitle: {
    fontSize: 17,
    fontWeight: '900',
    letterSpacing: -0.3,
    lineHeight: 23,
  },
  taskDescription: {
    fontSize: 12,
    lineHeight: 18,
    marginTop: 6,
  },
  divider: {
    height: 1,
    marginTop: 17,
    marginBottom: 14,
  },
  bottomRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    flexWrap: 'wrap',
    gap: 12,
  },
  dueDateContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 9,
  },
  dateIcon: {
    width: 34,
    height: 34,
    borderRadius: 11,
    alignItems: 'center',
    justifyContent: 'center',
  },
  dateLabel: {
    fontSize: 8,
    fontWeight: '800',
    letterSpacing: 1,
    marginBottom: 3,
  },
  dateText: {
    fontSize: 11,
    fontWeight: '700',
  },
  priorityInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  priorityDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
  },
  priorityText: {
    fontSize: 10,
    fontWeight: '700',
  },
  emptyContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 65,
    paddingHorizontal: 25,
  },
  emptyIcon: {
    width: 78,
    height: 78,
    borderRadius: 25,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 18,
  },
  emptyTitle: {
    fontSize: 19,
    fontWeight: '900',
  },
  emptySubtitle: {
    fontSize: 12,
    textAlign: 'center',
    lineHeight: 19,
    marginTop: 8,
  },
  footer: {
    alignItems: 'center',
    paddingVertical: 20,
    gap: 12,
  },
  footerLine: {
    width: 45,
    height: 3,
    borderRadius: 2,
  },
  loadingOverlay: {
    ...StyleSheet.absoluteFill,
    alignItems: 'center',
    justifyContent: 'center',
  },
  loadingText: {
    fontSize: 12,
    marginTop: 12,
  },
});
