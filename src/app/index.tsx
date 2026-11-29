import AnalogClock from "@/components/ui/analog-clock";
import GlassCard from "@/components/ui/glass-card";
import { useTaskNovaTheme } from "@/contexts/theme-context";
import { Ionicons } from "@expo/vector-icons";
import { router } from "expo-router";
import { useMemo, useState } from "react";
import {
  StatusBar,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
  useWindowDimensions,
} from "react-native";

const tasks = [
  {
    id: "1",
    title: "Complete assignment",
    time: "09:00 AM",
    category: "Study",
    icon: "book-outline" as const,
  },
  {
    id: "2",
    title: "Read programming notes",
    time: "11:30 AM",
    category: "Learning",
    icon: "code-slash-outline" as const,
  },
  {
    id: "3",
    title: "Go for a workout",
    time: "05:00 PM",
    category: "Personal",
    icon: "fitness-outline" as const,
  },
];

export default function HomeScreen() {
  const { colors, theme } = useTaskNovaTheme();
  const { width, height } = useWindowDimensions();
  const [searchQuery, setSearchQuery] = useState("");
  const currentTime = new Date();

  const compact = height < 750;
  const horizontalPadding = width < 380 ? 16 : 22;
  const clockSize = compact ? 135 : 155;

  const greeting =
    currentTime.getHours() < 12
      ? "Good Morning"
      : currentTime.getHours() < 17
        ? "Good Afternoon"
        : "Good Evening";

  const filteredTasks = useMemo(
    () =>
      tasks.filter(
        (task) =>
          task.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
          task.category.toLowerCase().includes(searchQuery.toLowerCase()),
      ),
    [searchQuery],
  );

  const stats = [
    {
      label: "Total",
      number: "12",
      icon: "layers-outline" as const,
      color: colors.primary,
    },
    {
      label: "Completed",
      number: "05",
      icon: "checkmark-circle-outline" as const,
      color: colors.success,
    },
    {
      label: "Remaining",
      number: "07",
      icon: "hourglass-outline" as const,
      color: colors.glow,
    },
  ];

  return (
    <View
      style={[
        styles.container,
        {
          backgroundColor: colors.background,
          paddingHorizontal: horizontalPadding,
          paddingTop: compact ? 5 : 10,
          paddingBottom: 5,
        },
      ]}
    >
      <StatusBar
        barStyle={theme === "dark" ? "light-content" : "dark-content"}
      />

      <View style={styles.header}>
        <View>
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

          <Text style={[styles.subtitle, { color: colors.textSecondary }]}>
            Let&apos;s make today productive.
          </Text>
        </View>

        <TouchableOpacity
          activeOpacity={0.75}
          onPress={() => router.push("/profile")}
          style={[
            styles.profileButton,
            {
              backgroundColor: colors.glass,
              borderColor: colors.glassBorder,
            },
          ]}
        >
          <Ionicons name="person-outline" size={22} color={colors.primary} />
          <View
            style={[styles.onlineDot, { backgroundColor: colors.success }]}
          />
        </TouchableOpacity>
      </View>

      <GlassCard style={styles.clockCard} intensity={45} borderRadius={25}>
        <View style={styles.clockHeader}>
          <View style={styles.clockLabel}>
            <Ionicons name="time-outline" size={15} color={colors.primary} />
            <Text style={[styles.labelText, { color: colors.textSecondary }]}>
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
      </GlassCard>

      <View
        style={[
          styles.searchBox,
          {
            backgroundColor: colors.glass,
            borderColor: colors.glassBorder,
          },
        ]}
      >
        <Ionicons
          name="search-outline"
          size={19}
          color={colors.textSecondary}
        />

        <TextInput
          value={searchQuery}
          onChangeText={setSearchQuery}
          placeholder="Search your tasks..."
          placeholderTextColor={colors.textSecondary}
          returnKeyType="search"
          style={[styles.searchInput, { color: colors.text }]}
        />

        {searchQuery.length > 0 ? (
          <TouchableOpacity onPress={() => setSearchQuery("")}>
            <Ionicons name="close-circle" size={19} color={colors.primary} />
          </TouchableOpacity>
        ) : (
          <Ionicons name="options-outline" size={19} color={colors.primary} />
        )}
      </View>

      <View style={styles.sectionHeader}>
        <View>
          <Text style={[styles.sectionTitle, { color: colors.text }]}>
            Overview
          </Text>
          <Text
            style={[styles.sectionSubtitle, { color: colors.textSecondary }]}
          >
            Your daily performance
          </Text>
        </View>

        <View
          style={[
            styles.todayBadge,
            { backgroundColor: colors.backgroundSelected },
          ]}
        >
          <Ionicons name="calendar-outline" size={13} color={colors.primary} />
          <Text style={[styles.todayText, { color: colors.primary }]}>
            Today
          </Text>
        </View>
      </View>

      <View style={styles.statsRow}>
        {stats.map((item) => (
          <GlassCard
            key={item.label}
            style={styles.statCard}
            intensity={30}
            borderRadius={18}
          >
            <Ionicons name={item.icon} size={20} color={item.color} />
            <Text style={[styles.statNumber, { color: colors.text }]}>
              {item.number}
            </Text>
            <Text
              numberOfLines={1}
              style={[styles.statLabel, { color: colors.textSecondary }]}
            >
              {item.label}
            </Text>
          </GlassCard>
        ))}
      </View>

      <GlassCard style={styles.progressCard} intensity={30} borderRadius={20}>
        <View style={styles.progressHeader}>
          <View>
            <Text style={[styles.progressTitle, { color: colors.text }]}>
              Daily Progress
            </Text>
            <Text
              style={[styles.progressSubtitle, { color: colors.textSecondary }]}
            >
              5 of 12 tasks completed
            </Text>
          </View>

          <Text style={[styles.progressPercentage, { color: colors.primary }]}>
            42%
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
              { backgroundColor: colors.primary, width: "42%" },
            ]}
          />
        </View>
      </GlassCard>

      <View style={styles.taskHeader}>
        <View>
          <Text style={[styles.sectionTitle, { color: colors.text }]}>
            Today&apos;s Tasks
          </Text>
          <Text
            style={[styles.sectionSubtitle, { color: colors.textSecondary }]}
          >
            Upcoming activities
          </Text>
        </View>

        <TouchableOpacity onPress={() => router.push("/tasks")}>
          <Text style={[styles.viewAll, { color: colors.primary }]}>
            View All
          </Text>
        </TouchableOpacity>
      </View>

      <View style={styles.taskPreview}>
        {filteredTasks.length > 0 ? (
          filteredTasks.slice(0, compact ? 1 : 2).map((task) => (
            <TouchableOpacity
              key={task.id}
              activeOpacity={0.8}
              onPress={() => router.push("/tasks")}
            >
              <GlassCard
                style={styles.taskCard}
                intensity={25}
                borderRadius={16}
              >
                <View
                  style={[
                    styles.taskIcon,
                    { backgroundColor: colors.backgroundSelected },
                  ]}
                >
                  <Ionicons name={task.icon} size={19} color={colors.primary} />
                </View>

                <View style={styles.taskDetails}>
                  <Text
                    numberOfLines={1}
                    style={[styles.taskTitle, { color: colors.text }]}
                  >
                    {task.title}
                  </Text>
                  <Text
                    style={[styles.taskTime, { color: colors.textSecondary }]}
                  >
                    {task.time} · {task.category}
                  </Text>
                </View>

                <Ionicons
                  name="chevron-forward"
                  size={18}
                  color={colors.textSecondary}
                />
              </GlassCard>
            </TouchableOpacity>
          ))
        ) : (
          <Text style={[styles.emptyText, { color: colors.textSecondary }]}>
            No matching tasks found.
          </Text>
        )}
      </View>

      <TouchableOpacity
        activeOpacity={0.85}
        onPress={() => router.push("/add")}
        style={[styles.addButton, { backgroundColor: colors.primary }]}
      >
        <Ionicons name="add-circle-outline" size={21} color="#FFFFFF" />
        <Text style={styles.addButtonText}>Create New Task</Text>
        <Ionicons name="arrow-forward" size={17} color="#FFFFFF" />
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 9,
  },
  brandRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    marginBottom: 3,
  },
  brandDot: {
    width: 7,
    height: 7,
    borderRadius: 5,
  },
  brand: {
    fontSize: 10,
    fontWeight: "900",
    letterSpacing: 2.5,
  },
  greeting: {
    fontSize: 23,
    fontWeight: "900",
  },
  subtitle: {
    fontSize: 11,
    marginTop: 2,
  },
  profileButton: {
    width: 45,
    height: 45,
    borderRadius: 16,
    borderWidth: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  onlineDot: {
    position: "absolute",
    right: 7,
    top: 7,
    width: 8,
    height: 8,
    borderRadius: 5,
    borderWidth: 1,
    borderColor: "#FFFFFF",
  },
  clockCard: {
    alignItems: "center",
    paddingVertical: 9,
    paddingHorizontal: 12,
    marginBottom: 9,
  },
  clockHeader: {
    width: "100%",
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 5,
  },
  clockLabel: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
  },
  labelText: {
    fontSize: 9,
    fontWeight: "800",
    letterSpacing: 1.3,
  },
  liveBadge: {
    flexDirection: "row",
    alignItems: "center",
    gap: 5,
    borderRadius: 12,
    paddingHorizontal: 8,
    paddingVertical: 4,
  },
  liveDot: {
    width: 6,
    height: 6,
    borderRadius: 4,
  },
  liveText: {
    fontSize: 8,
    fontWeight: "900",
    letterSpacing: 1,
  },
  searchBox: {
    height: 43,
    borderRadius: 15,
    borderWidth: 1,
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 13,
    marginBottom: 10,
  },
  searchInput: {
    flex: 1,
    fontSize: 12,
    marginHorizontal: 9,
    paddingVertical: 5,
  },
  sectionHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 7,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: "900",
  },
  sectionSubtitle: {
    fontSize: 10,
    marginTop: 2,
  },
  todayBadge: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
    borderRadius: 10,
    paddingHorizontal: 9,
    paddingVertical: 5,
  },
  todayText: {
    fontSize: 9,
    fontWeight: "800",
  },
  statsRow: {
    flexDirection: "row",
    gap: 8,
    marginBottom: 9,
  },
  statCard: {
    flex: 1,
    minWidth: 0,
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: 8,
    paddingHorizontal: 3,
  },
  statNumber: {
    fontSize: 19,
    fontWeight: "900",
    marginTop: 2,
  },
  statLabel: {
    fontSize: 9,
    fontWeight: "700",
    marginTop: 1,
  },
  progressCard: {
    paddingVertical: 10,
    paddingHorizontal: 14,
    marginBottom: 10,
  },
  progressHeader: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 8,
  },
  progressTitle: {
    fontSize: 12,
    fontWeight: "900",
  },
  progressSubtitle: {
    fontSize: 9,
    marginTop: 2,
  },
  progressPercentage: {
    fontSize: 19,
    fontWeight: "900",
  },
  progressTrack: {
    height: 7,
    borderRadius: 10,
    overflow: "hidden",
  },
  progressFill: {
    height: "100%",
    borderRadius: 10,
  },
  taskHeader: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 6,
  },
  viewAll: {
    fontSize: 11,
    fontWeight: "800",
  },
  taskPreview: {
    flexShrink: 1,
    minHeight: 0,
  },
  taskCard: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 8,
    paddingHorizontal: 10,
    marginBottom: 5,
  },
  taskIcon: {
    width: 34,
    height: 34,
    borderRadius: 11,
    alignItems: "center",
    justifyContent: "center",
  },
  taskDetails: {
    flex: 1,
    marginLeft: 10,
  },
  taskTitle: {
    fontSize: 11,
    fontWeight: "800",
  },
  taskTime: {
    fontSize: 9,
    marginTop: 3,
  },
  emptyText: {
    fontSize: 11,
    paddingVertical: 12,
  },
  addButton: {
    minHeight: 43,
    borderRadius: 14,
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    gap: 9,
    marginTop: "auto",
  },
  addButtonText: {
    color: "#FFFFFF",
    fontSize: 12,
    fontWeight: "900",
  },
});
