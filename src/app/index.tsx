import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import {
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import { useTaskNovaTheme } from '@/contexts/theme-context';

const tasks = [
  {
    title: 'Complete assignment',
    time: '09:00 AM',
    category: 'Study',
    color: '#A9D5F2',
    icon: 'book-outline' as const,
  },
  {
    title: 'Read programming notes',
    time: '11:30 AM',
    category: 'Learning',
    color: '#C5E7DC',
    icon: 'code-slash-outline' as const,
  },
  {
    title: 'Go for a workout',
    time: '05:00 PM',
    category: 'Personal',
    color: '#F6D0C6',
    icon: 'fitness-outline' as const,
  },
];

export default function HomeScreen() {
  const { colors, theme } = useTaskNovaTheme();

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <StatusBar
        barStyle={theme === 'dark' ? 'light-content' : 'dark-content'}
      />

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.content}
      >
        <View style={styles.header}>
          <View>
            <Text style={[styles.brand, { color: colors.cyan }]}>
              TASKNOVA
            </Text>
            <Text style={[styles.greeting, { color: colors.text }]}>
              Good Morning!
            </Text>
            <Text style={[styles.subtitle, { color: colors.textSecondary }]}>
              Let's make today productive.
            </Text>
          </View>

          <TouchableOpacity
            style={[
              styles.profileButton,
              {
                backgroundColor: colors.backgroundElement,
                shadowColor: theme === 'dark' ? '#000000' : '#A3B1C6',
              },
            ]}
            onPress={() => router.push('/profile')}
          >
            <Ionicons name="person-outline" size={25} color={colors.cyan} />
          </TouchableOpacity>
        </View>

        <View
          style={[
            styles.searchContainer,
            {
              backgroundColor: colors.backgroundElement,
              borderColor: colors.border,
            },
          ]}
        >
          <Ionicons
            name="search-outline"
            size={21}
            color={colors.textSecondary}
          />
          <TextInput
            placeholder="Search your tasks..."
            placeholderTextColor={colors.textSecondary}
            style={[styles.searchInput, { color: colors.text }]}
          />
          <Ionicons
            name="options-outline"
            size={21}
            color={colors.cyan}
          />
        </View>

        <View style={styles.sectionHeader}>
          <Text style={[styles.sectionTitle, { color: colors.text }]}>
            Overview
          </Text>
          <Text style={[styles.sectionSubtitle, { color: colors.textSecondary }]}>
            Your daily progress
          </Text>
        </View>

        <View style={styles.statsContainer}>
          <View
            style={[
              styles.statCard,
              { backgroundColor: colors.backgroundElement },
            ]}
          >
            <View style={[styles.statIcon, { backgroundColor: colors.peach }]}>
              <Ionicons name="list-outline" size={22} color={colors.text} />
            </View>
            <Text style={[styles.statNumber, { color: colors.text }]}>12</Text>
            <Text style={[styles.statLabel, { color: colors.textSecondary }]}>
              Total Tasks
            </Text>
          </View>

          <View
            style={[
              styles.statCard,
              { backgroundColor: colors.backgroundElement },
            ]}
          >
            <View style={[styles.statIcon, { backgroundColor: colors.mint }]}>
              <Ionicons
                name="checkmark-circle-outline"
                size={22}
                color={colors.text}
              />
            </View>
            <Text style={[styles.statNumber, { color: colors.text }]}>05</Text>
            <Text style={[styles.statLabel, { color: colors.textSecondary }]}>
              Completed
            </Text>
          </View>

          <View
            style={[
              styles.statCard,
              { backgroundColor: colors.backgroundElement },
            ]}
          >
            <View style={[styles.statIcon, { backgroundColor: colors.lavender }]}>
              <Ionicons
                name="time-outline"
                size={22}
                color={colors.text}
              />
            </View>
            <Text style={[styles.statNumber, { color: colors.text }]}>07</Text>
            <Text style={[styles.statLabel, { color: colors.textSecondary }]}>
              Remaining
            </Text>
          </View>
        </View>

        <View
          style={[
            styles.progressCard,
            { backgroundColor: colors.backgroundElement },
          ]}
        >
          <View style={styles.progressHeader}>
            <View>
              <Text style={[styles.progressTitle, { color: colors.text }]}>
                Daily Progress
              </Text>
              <Text style={[styles.progressSubtitle, { color: colors.textSecondary }]}>
                Keep going. You're doing great!
              </Text>
            </View>
            <Text style={[styles.progressPercentage, { color: colors.cyan }]}>
              58%
            </Text>
          </View>

          <View
            style={[
              styles.progressTrack,
              { backgroundColor: colors.backgroundSelected },
            ]}
          >
            <View
              style={[
                styles.progressFill,
                { width: '58%', backgroundColor: colors.cyan },
              ]}
            />
          </View>
        </View>

        <View style={styles.sectionHeader}>
          <View>
            <Text style={[styles.sectionTitle, { color: colors.text }]}>
              Today's Tasks
            </Text>
            <Text style={[styles.sectionSubtitle, { color: colors.textSecondary }]}>
              Your upcoming activities
            </Text>
          </View>

          <TouchableOpacity onPress={() => router.push('/tasks')}>
            <Text style={[styles.viewAll, { color: colors.cyan }]}>
              View All
            </Text>
          </TouchableOpacity>
        </View>

        {tasks.map((task, index) => (
          <TouchableOpacity
            key={index}
            activeOpacity={0.8}
            style={[
              styles.taskCard,
              {
                backgroundColor: colors.backgroundElement,
                borderColor: colors.border,
              },
            ]}
          >
            <View style={[styles.taskIcon, { backgroundColor: task.color }]}>
              <Ionicons name={task.icon} size={23} color="#3E414B" />
            </View>

            <View style={styles.taskDetails}>
              <Text style={[styles.taskTitle, { color: colors.text }]}>
                {task.title}
              </Text>
              <Text style={[styles.taskTime, { color: colors.textSecondary }]}>
                {task.time}  ·  {task.category}
              </Text>
            </View>

            <Ionicons
              name="ellipse-outline"
              size={23}
              color={colors.cyan}
            />
          </TouchableOpacity>
        ))}

        <TouchableOpacity
          style={[styles.addButton, { backgroundColor: colors.cyan }]}
          activeOpacity={0.8}
          onPress={() => router.push('/add')}
        >
          <Ionicons name="add" size={25} color="#FFFFFF" />
          <Text style={styles.addButtonText}>Create New Task</Text>
        </TouchableOpacity>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  content: {
    paddingHorizontal: 22,
    paddingTop: 55,
    paddingBottom: 35,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 25,
  },
  brand: {
    fontSize: 13,
    fontWeight: '800',
    letterSpacing: 3,
    marginBottom: 10,
  },
  greeting: {
    fontSize: 27,
    fontWeight: '800',
  },
  subtitle: {
    fontSize: 13,
    marginTop: 6,
  },
  profileButton: {
    width: 52,
    height: 52,
    borderRadius: 18,
    justifyContent: 'center',
    alignItems: 'center',
    elevation: 5,
    shadowOpacity: 0.18,
    shadowRadius: 8,
    shadowOffset: { width: 4, height: 4 },
  },
  searchContainer: {
    height: 54,
    borderRadius: 17,
    borderWidth: 1,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    marginBottom: 28,
  },
  searchInput: {
    flex: 1,
    fontSize: 14,
    marginHorizontal: 12,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  sectionTitle: {
    fontSize: 19,
    fontWeight: '800',
  },
  sectionSubtitle: {
    fontSize: 12,
    marginTop: 4,
  },
  statsContainer: {
    flexDirection: 'row',
    gap: 11,
    marginBottom: 22,
  },
  statCard: {
    flex: 1,
    borderRadius: 19,
    paddingVertical: 15,
    paddingHorizontal: 10,
    alignItems: 'center',
    elevation: 4,
    shadowColor: '#000000',
    shadowOpacity: 0.08,
    shadowRadius: 7,
    shadowOffset: { width: 3, height: 3 },
  },
  statIcon: {
    width: 39,
    height: 39,
    borderRadius: 13,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 11,
  },
  statNumber: {
    fontSize: 23,
    fontWeight: '800',
  },
  statLabel: {
    fontSize: 10,
    marginTop: 4,
  },
  progressCard: {
    borderRadius: 21,
    padding: 19,
    marginBottom: 28,
    elevation: 4,
    shadowColor: '#000000',
    shadowOpacity: 0.08,
    shadowRadius: 7,
    shadowOffset: { width: 3, height: 3 },
  },
  progressHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 17,
  },
  progressTitle: {
    fontSize: 16,
    fontWeight: '800',
  },
  progressSubtitle: {
    fontSize: 11,
    marginTop: 5,
  },
  progressPercentage: {
    fontSize: 24,
    fontWeight: '800',
  },
  progressTrack: {
    height: 10,
    borderRadius: 10,
    overflow: 'hidden',
  },
  progressFill: {
    height: '100%',
    borderRadius: 10,
  },
  viewAll: {
    fontSize: 13,
    fontWeight: '700',
  },
  taskCard: {
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: 18,
    borderWidth: 1,
    padding: 14,
    marginBottom: 12,
    elevation: 3,
    shadowColor: '#000000',
    shadowOpacity: 0.07,
    shadowRadius: 6,
    shadowOffset: { width: 3, height: 3 },
  },
  taskIcon: {
    width: 46,
    height: 46,
    borderRadius: 15,
    justifyContent: 'center',
    alignItems: 'center',
  },
  taskDetails: {
    flex: 1,
    marginLeft: 13,
  },
  taskTitle: {
    fontSize: 14,
    fontWeight: '700',
  },
  taskTime: {
    fontSize: 11,
    marginTop: 6,
  },
  addButton: {
    height: 55,
    borderRadius: 17,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 9,
    marginTop: 12,
    elevation: 6,
    shadowColor: '#42D6E8',
    shadowOpacity: 0.35,
    shadowRadius: 10,
    shadowOffset: { width: 0, height: 4 },
  },
  addButtonText: {
    color: '#FFFFFF',
    fontSize: 15,
    fontWeight: '800',
  },
});