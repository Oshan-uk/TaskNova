import { Ionicons } from '@expo/vector-icons';
import { useCallback, useState } from 'react';
import {
  Alert,
  FlatList,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import { useFocusEffect, useRouter } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import Skeleton from '@/components/Skeleton';
import { useTaskNovaTheme } from '@/contexts/theme-context';
import {
  deleteTask,
  getTasks,
  updateTask,
  type Task,
} from '@/services/task.service';

export default function TasksScreen() {
  const { colors } = useTaskNovaTheme();
  const insets = useSafeAreaInsets();
  const router = useRouter();

  const [tasks, setTasks] = useState<Task[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedStatus, setSelectedStatus] = useState('All');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [selectedPriority, setSelectedPriority] = useState('All');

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

  const toggleTaskCompletion = async (task: Task) => {
    try {
      await updateTask(task.id, {
        completed: !task.completed,
      });

      setTasks(previous =>
        previous.map(item =>
          item.id === task.id
            ? { ...item, completed: !item.completed }
            : item
        )
      );
    } catch (error) {
      Alert.alert(
        'Unable to Update Task',
        error instanceof Error ? error.message : 'Please try again.'
      );
    }
  };

  const handleDeleteTask = (task: Task) => {
    Alert.alert(
      'Delete Task',
      `Are you sure you want to delete "${task.title}"? This action cannot be undone.`,
      [
        {
          text: 'Cancel',
          style: 'cancel',
        },
        {
          text: 'Delete',
          style: 'destructive',
          onPress: async () => {
            try {
              await deleteTask(task.id);
              setTasks(previous =>
                previous.filter(item => item.id !== task.id)
              );
            } catch (error) {
              Alert.alert(
                'Unable to Delete Task',
                error instanceof Error
                  ? error.message
                  : 'Please try again.'
              );
            }
          },
        },
      ]
    );
  };

  useFocusEffect(
    useCallback(() => {
      loadTasks();
    }, [loadTasks])
  );

  const categories = [
    'All',
    ...Array.from(new Set(tasks.map(task => task.category))),
  ];

  const filteredTasks = tasks.filter(task => {
    const query = searchQuery.trim().toLowerCase();

    const matchesSearch =
      task.title.toLowerCase().includes(query) ||
      (task.description || '').toLowerCase().includes(query);

    const matchesStatus =
      selectedStatus === 'All' ||
      (selectedStatus === 'Completed' && task.completed) ||
      (selectedStatus === 'Pending' && !task.completed);

    const matchesCategory =
      selectedCategory === 'All' ||
      task.category === selectedCategory;

    const matchesPriority =
      selectedPriority === 'All' ||
      task.priority.toLowerCase() === selectedPriority.toLowerCase();

    return (
      matchesSearch &&
      matchesStatus &&
      matchesCategory &&
      matchesPriority
    );
  });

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

  const renderFilterChip = (
    label: string,
    selected: boolean,
    onPress: () => void
  ) => (
    <Pressable
      key={label}
      onPress={onPress}
      style={[
        styles.filterChip,
        {
          backgroundColor: selected ? colors.primary : colors.glass,
          borderColor: selected ? colors.primary : colors.glassBorder,
        },
      ]}
    >
      <Text
        style={[
          styles.filterChipText,
          { color: selected ? '#FFFFFF' : colors.textSecondary },
        ]}
      >
        {label}
      </Text>
    </Pressable>
  );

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
                  { color: item.completed ? '#16A34A' : colors.primary },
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

          <View style={styles.actionButtons}>
            <Pressable
              onPress={() =>
                router.push({
                  pathname: '/add',
                  params: { id: item.id },
                })
              }
              style={[
                styles.editButton,
                {
                  backgroundColor: colors.backgroundSelected,
                  borderColor: colors.glassBorder,
                },
              ]}
            >
              <Ionicons
                name="create-outline"
                size={17}
                color={colors.primary}
              />
              <Text style={[styles.editButtonText, { color: colors.primary }]}>
                Edit
              </Text>
            </Pressable>

            <Pressable
              onPress={() => toggleTaskCompletion(item)}
              style={[
                styles.completionButton,
                {
                  backgroundColor: item.completed
                    ? colors.backgroundSelected
                    : colors.primary,
                },
              ]}
            >
              <Ionicons
                name={
                  item.completed
                    ? 'refresh-outline'
                    : 'checkmark-circle-outline'
                }
                size={17}
                color={item.completed ? colors.primary : '#FFFFFF'}
              />

              <Text
                style={[
                  styles.completionButtonText,
                  { color: item.completed ? colors.primary : '#FFFFFF' },
                ]}
              >
                {item.completed ? 'Mark as Pending' : 'Mark as Completed'}
              </Text>
            </Pressable>

            <Pressable
              onPress={() => handleDeleteTask(item)}
              style={[
                styles.deleteButton,
                {
                  backgroundColor: colors.backgroundSelected,
                  borderColor: colors.glassBorder,
                },
              ]}
            >
              <Ionicons
                name="trash-outline"
                size={17}
                color={colors.danger}
              />
              <Text style={[styles.deleteButtonText, { color: colors.danger }]}>
                Delete
              </Text>
            </Pressable>
          </View>
        </View>
      </View>
    );
  };

  const renderSkeletonCards = () => (
    <View>
      {[1, 2, 3].map(item => (
        <View
          key={item}
          style={[
            styles.skeletonCard,
            {
              backgroundColor: colors.glass,
              borderColor: colors.glassBorder,
            },
          ]}
        >
          <View style={styles.skeletonAccent} />

          <View style={styles.skeletonContent}>
            <View style={styles.skeletonTopRow}>
              <Skeleton width={85} height={25} borderRadius={9} />
              <Skeleton width={95} height={25} borderRadius={9} />
            </View>

            <View style={styles.skeletonTitleSection}>
              <Skeleton width="75%" height={18} />
              <Skeleton
                width="95%"
                height={12}
                style={{ marginTop: 10 }}
              />
              <Skeleton
                width="55%"
                height={12}
                style={{ marginTop: 7 }}
              />
            </View>

            <View
              style={[
                styles.skeletonDivider,
                { backgroundColor: colors.glassBorder },
              ]}
            />

            <View style={styles.skeletonBottomRow}>
              <View style={styles.skeletonDate}>
                <Skeleton width={34} height={34} borderRadius={11} />

                <View>
                  <Skeleton width={55} height={8} />
                  <Skeleton
                    width={85}
                    height={11}
                    style={{ marginTop: 6 }}
                  />
                </View>
              </View>

              <Skeleton width={80} height={12} />
            </View>
          </View>
        </View>
      ))}
    </View>
  );

  const renderEmptyState = () => {
    const hasActiveFilters =
      searchQuery.length > 0 ||
      selectedStatus !== 'All' ||
      selectedCategory !== 'All' ||
      selectedPriority !== 'All';

    return (
      <View style={styles.emptyContainer}>
        <View
          style={[
            styles.emptyIcon,
            { backgroundColor: colors.backgroundSelected },
          ]}
        >
          <Ionicons
            name={hasActiveFilters ? 'search-outline' : 'clipboard-outline'}
            size={38}
            color={colors.primary}
          />
        </View>

        <Text style={[styles.emptyTitle, { color: colors.text }]}>
          {hasActiveFilters ? 'No Matching Tasks' : 'No Tasks Yet'}
        </Text>

        <Text
          style={[
            styles.emptySubtitle,
            { color: colors.textSecondary },
          ]}
        >
          {hasActiveFilters
            ? 'Try changing your search or filters.'
            : 'Your tasks will appear here once you create them.'}
        </Text>

        {hasActiveFilters && (
          <Pressable
            onPress={() => {
              setSearchQuery('');
              setSelectedStatus('All');
              setSelectedCategory('All');
              setSelectedPriority('All');
            }}
            style={[
              styles.clearFiltersButton,
              { backgroundColor: colors.primary },
            ]}
          >
            <Text style={styles.clearFiltersText}>Clear Filters</Text>
          </Pressable>
        )}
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
        data={filteredTasks}
        keyExtractor={item => item.id}
        renderItem={renderTask}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
        nestedScrollEnabled
        contentContainerStyle={[
          styles.listContent,
          {
            paddingTop: insets.top + 20,
            paddingBottom: insets.bottom + 130,
          },
        ]}
        ListHeaderComponent={
          <View>
            <View style={styles.heading}>
              <View style={styles.headingText}>
                <Text style={[styles.eyebrow, { color: colors.primary }]}>
                  STAY ORGANIZED
                </Text>

                <Text style={[styles.headingTitle, { color: colors.text }]}>
                  My Tasks
                </Text>

                <Text
                  style={[styles.subtitle, { color: colors.textSecondary }]}
                >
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
                  {filteredTasks.length}
                </Text>
                <Text
                  style={[styles.countLabel, { color: colors.textSecondary }]}
                >
                  TASKS
                </Text>
              </View>
            </View>

            <View
              style={[
                styles.searchContainer,
                {
                  backgroundColor: colors.glass,
                  borderColor: colors.glassBorder,
                },
              ]}
            >
              <Ionicons
                name="search-outline"
                size={20}
                color={colors.textSecondary}
              />

              <TextInput
                value={searchQuery}
                onChangeText={setSearchQuery}
                placeholder="Search your tasks..."
                placeholderTextColor={colors.textSecondary}
                style={[styles.searchInput, { color: colors.text }]}
                returnKeyType="search"
                autoCapitalize="none"
              />

              {searchQuery.length > 0 && (
                <Pressable onPress={() => setSearchQuery('')}>
                  <Ionicons
                    name="close-circle"
                    size={20}
                    color={colors.textSecondary}
                  />
                </Pressable>
              )}
            </View>

            <View style={styles.filterSection}>
              <Text style={[styles.filterTitle, { color: colors.text }]}>
                Status
              </Text>

              <ScrollView
                horizontal
                showsHorizontalScrollIndicator={false}
                contentContainerStyle={styles.filterScroll}
              >
                {['All', 'Pending', 'Completed'].map(status =>
                  renderFilterChip(
                    status,
                    selectedStatus === status,
                    () => setSelectedStatus(status)
                  )
                )}
              </ScrollView>
            </View>

            <View style={styles.filterSection}>
              <Text style={[styles.filterTitle, { color: colors.text }]}>
                Category
              </Text>

              <ScrollView
                horizontal
                showsHorizontalScrollIndicator={false}
                contentContainerStyle={styles.filterScroll}
              >
                {categories.map(category =>
                  renderFilterChip(
                    category,
                    selectedCategory === category,
                    () => setSelectedCategory(category)
                  )
                )}
              </ScrollView>
            </View>

            <View style={styles.filterSection}>
              <Text style={[styles.filterTitle, { color: colors.text }]}>
                Priority
              </Text>

              <ScrollView
                horizontal
                showsHorizontalScrollIndicator={false}
                contentContainerStyle={styles.filterScroll}
              >
                {['All', 'High', 'Medium', 'Low'].map(priority =>
                  renderFilterChip(
                    priority,
                    selectedPriority === priority,
                    () => setSelectedPriority(priority)
                  )
                )}
              </ScrollView>
            </View>

            <View style={styles.resultsHeader}>
              <Text style={[styles.resultsTitle, { color: colors.text }]}>
                Your Tasks
              </Text>

              <Text
                style={[styles.resultsCount, { color: colors.textSecondary }]}
              >
                {filteredTasks.length} found
              </Text>
            </View>
          </View>
        }
        ListEmptyComponent={
          loading ? renderSkeletonCards : renderEmptyState
        }
        ListFooterComponent={() => {
          if (loading || filteredTasks.length === 0) return null;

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
    marginBottom: 23,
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
  searchContainer: {
    height: 51,
    borderRadius: 15,
    borderWidth: 1,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 15,
    gap: 11,
  },
  searchInput: {
    flex: 1,
    height: '100%',
    fontSize: 13,
    fontWeight: '500',
  },
  filterSection: {
    marginTop: 20,
  },
  filterTitle: {
    fontSize: 13,
    fontWeight: '800',
    marginBottom: 10,
  },
  filterScroll: {
    gap: 9,
    paddingRight: 5,
  },
  filterChip: {
    paddingHorizontal: 15,
    paddingVertical: 9,
    borderRadius: 12,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  filterChipText: {
    fontSize: 11,
    fontWeight: '700',
  },
  resultsHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 26,
    marginBottom: 15,
  },
  resultsTitle: {
    fontSize: 18,
    fontWeight: '900',
  },
  resultsCount: {
    fontSize: 11,
    fontWeight: '600',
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
  actionButtons: {
    flexDirection: 'row',
    gap: 9,
    marginTop: 15,
  },
  editButton: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 7,
    paddingVertical: 11,
    borderRadius: 12,
    borderWidth: 1,
  },
  editButtonText: {
    fontSize: 12,
    fontWeight: '800',
  },
  completionButton: {
    flex: 1.5,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    paddingVertical: 11,
    borderRadius: 12,
    marginTop: 0,
  },
  completionButtonText: {
    fontSize: 11,
    fontWeight: '800',
  },
  deleteButton: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 7,
    paddingVertical: 11,
    borderRadius: 12,
    borderWidth: 1,
  },
  deleteButtonText: {
    fontSize: 12,
    fontWeight: '800',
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
  clearFiltersButton: {
    paddingHorizontal: 20,
    paddingVertical: 11,
    borderRadius: 12,
    marginTop: 18,
  },
  clearFiltersText: {
    color: '#FFFFFF',
    fontSize: 12,
    fontWeight: '800',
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
  skeletonCard: {
    flexDirection: 'row',
    borderWidth: 1,
    borderRadius: 18,
    marginBottom: 18,
    overflow: 'hidden',
  },
  skeletonAccent: {
    width: 3,
    backgroundColor: '#8B5CF6',
  },
  skeletonContent: {
    flex: 1,
    padding: 14,
  },
  skeletonTopRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  skeletonTitleSection: {
    marginTop: 18,
  },
  skeletonDivider: {
    height: 1,
    marginTop: 17,
    marginBottom: 14,
  },
  skeletonBottomRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  skeletonDate: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 9,
  },
});