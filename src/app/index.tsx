import { useTaskNovaTheme } from "@/contexts/theme-context";
import { Ionicons } from "@expo/vector-icons";
import { router } from "expo-router";
import { useEffect, useMemo, useState } from "react";
import {
  ScrollView,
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
    color: "#A9D5F2",
    icon: "book-outline" as const,
  },
  {
    id: "2",
    title: "Read programming notes",
    time: "11:30 AM",
    category: "Learning",
    color: "#C5E7DC",
    icon: "code-slash-outline" as const,
  },
  {
    id: "3",
    title: "Go for a workout",
    time: "05:00 PM",
    category: "Personal",
    color: "#F6D0C6",
    icon: "fitness-outline" as const,
  },
];

export default function HomeScreen() {
  const { colors, theme } = useTaskNovaTheme();
  const { width } = useWindowDimensions();

  const [currentTime, setCurrentTime] = useState(new Date());
  const [searchQuery, setSearchQuery] = useState("");

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date());
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const greeting =
    currentTime.getHours() < 12
      ? "Good Morning"
      : currentTime.getHours() < 17
        ? "Good Afternoon"
        : "Good Evening";

  const formattedTime = currentTime.toLocaleTimeString("en-LK", {
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    hour12: true,
  });

  const formattedDate = currentTime.toLocaleDateString("en-LK", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
  });

  const filteredTasks = useMemo(
    () =>
      tasks.filter(
        (task) =>
          task.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
          task.category.toLowerCase().includes(searchQuery.toLowerCase()),
      ),
    [searchQuery],
  );

  const shadowColor = theme === "dark" ? "#080B10" : "#A3B1C6";

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <StatusBar
        barStyle={theme === "dark" ? "light-content" : "dark-content"}
      />

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={[
          styles.content,
          { paddingHorizontal: width < 380 ? 17 : 22 },
        ]}
      >
        <View style={styles.header}>
          <View>
            <View style={styles.brandRow}>
              <View
                style={[styles.brandDot, { backgroundColor: colors.cyan }]}
              />
              <Text style={[styles.brand, { color: colors.cyan }]}>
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
            style={[
              styles.profileButton,
              {
                backgroundColor: colors.backgroundElement,
                borderColor: colors.border,
                shadowColor,
              },
            ]}
            onPress={() => router.push("/profile")}
          >
            <Ionicons name="person-outline" size={24} color={colors.cyan} />
            <View
              style={[
                styles.profileIndicator,
                { backgroundColor: colors.success },
              ]}
            />
          </TouchableOpacity>
        </View>

        <View
          style={[
            styles.clockCard,
            {
              backgroundColor: colors.backgroundElement,
              borderColor: colors.border,
              shadowColor,
            },
          ]}
        >
          <View style={styles.clockTopRow}>
            <View style={styles.clockLabelContainer}>
              <Ionicons name="time-outline" size={16} color={colors.cyan} />
              <Text
                style={[styles.clockLabel, { color: colors.textSecondary }]}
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

          <Text
            adjustsFontSizeToFit
            numberOfLines={1}
            style={[styles.clockTime, { color: colors.text }]}
          >
            {formattedTime}
          </Text>

          <View style={styles.clockBottomRow}>
            <View style={styles.dateContainer}>
              <Ionicons name="calendar-outline" size={15} color={colors.cyan} />
              <Text style={[styles.dateText, { color: colors.textSecondary }]}>
                {formattedDate}
              </Text>
            </View>

            <Ionicons name="sunny-outline" size={21} color={colors.warning} />
          </View>

          <View
            style={[
              styles.clockDecoration,
              {
                borderColor: colors.cyan,
                opacity: theme === "dark" ? 0.09 : 0.12,
              },
            ]}
          />
          <View
            style={[
              styles.clockDecorationSmall,
              { backgroundColor: colors.cyan, opacity: 0.08 },
            ]}
          />
        </View>

        <View
          style={[
            styles.searchContainer,
            {
              backgroundColor: colors.backgroundElement,
              borderColor: colors.border,
              shadowColor,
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
            value={searchQuery}
            onChangeText={setSearchQuery}
            returnKeyType="search"
            style={[styles.searchInput, { color: colors.text }]}
          />

          {searchQuery.length > 0 ? (
            <TouchableOpacity onPress={() => setSearchQuery("")}>
              <Ionicons
                name="close-circle"
                size={21}
                color={colors.textSecondary}
              />
            </TouchableOpacity>
          ) : (
            <Ionicons name="options-outline" size={21} color={colors.cyan} />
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
            <Ionicons name="today-outline" size={14} color={colors.cyan} />
            <Text style={[styles.todayText, { color: colors.cyan }]}>
              Today
            </Text>
          </View>
        </View>

        <View style={styles.statsContainer}>
          {[
            {
              label: "Total Tasks",
              number: "12",
              icon: "layers-outline" as const,
              color: colors.peach,
            },
            {
              label: "Completed",
              number: "05",
              icon: "checkmark-done-outline" as const,
              color: colors.mint,
            },
            {
              label: "Remaining",
              number: "07",
              icon: "hourglass-outline" as const,
              color: colors.lavender,
            },
          ].map((item) => (
            <View
              key={item.label}
              style={[
                styles.statCard,
                {
                  backgroundColor: colors.backgroundElement,
                  borderColor: colors.border,
                  shadowColor,
                },
              ]}
            >
              <View style={[styles.statIcon, { backgroundColor: item.color }]}>
                <Ionicons name={item.icon} size={21} color="#3E414B" />
              </View>

              <Text
                adjustsFontSizeToFit
                numberOfLines={1}
                style={[styles.statNumber, { color: colors.text }]}
              >
                {item.number}
              </Text>

              <Text
                numberOfLines={1}
                style={[styles.statLabel, { color: colors.textSecondary }]}
              >
                {item.label}
              </Text>
            </View>
          ))}
        </View>

        <View
          style={[
            styles.progressCard,
            {
              backgroundColor: colors.backgroundElement,
              borderColor: colors.border,
              shadowColor,
            },
          ]}
        >
          <View style={styles.progressHeader}>
            <View style={styles.progressHeading}>
              <View
                style={[
                  styles.progressIcon,
                  { backgroundColor: colors.backgroundSelected },
                ]}
              >
                <Ionicons
                  name="analytics-outline"
                  size={19}
                  color={colors.cyan}
                />
              </View>

              <View>
                <Text style={[styles.progressTitle, { color: colors.text }]}>
                  Daily Progress
                </Text>
                <Text
                  style={[
                    styles.progressSubtitle,
                    { color: colors.textSecondary },
                  ]}
                >
                  Keep moving forward!
                </Text>
              </View>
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
                { width: "58%", backgroundColor: colors.cyan },
              ]}
            />
          </View>

          <View style={styles.progressFooter}>
            <Text
              style={[
                styles.progressFooterText,
                { color: colors.textSecondary },
              ]}
            >
              5 of 12 tasks completed
            </Text>
            <Ionicons name="trending-up" size={17} color={colors.success} />
          </View>
        </View>

        <View style={styles.sectionHeader}>
          <View>
            <Text style={[styles.sectionTitle, { color: colors.text }]}>
              Today&apos;s Tasks
            </Text>
            <Text
              style={[styles.sectionSubtitle, { color: colors.textSecondary }]}
            >
              Your upcoming activities
            </Text>
          </View>

          <TouchableOpacity
            activeOpacity={0.7}
            onPress={() => router.push("/tasks")}
          >
            <Text style={[styles.viewAll, { color: colors.cyan }]}>
              View All
            </Text>
          </TouchableOpacity>
        </View>

        {filteredTasks.length > 0 ? (
          filteredTasks.map((task) => (
            <TouchableOpacity
              key={task.id}
              activeOpacity={0.8}
              style={[
                styles.taskCard,
                {
                  backgroundColor: colors.backgroundElement,
                  borderColor: colors.border,
                  shadowColor,
                },
              ]}
              onPress={() => router.push("/tasks")}
            >
              <View style={[styles.taskIcon, { backgroundColor: task.color }]}>
                <Ionicons name={task.icon} size={22} color="#3E414B" />
              </View>

              <View style={styles.taskDetails}>
                <Text style={[styles.taskTitle, { color: colors.text }]}>
                  {task.title}
                </Text>

                <Text
                  style={[styles.taskTime, { color: colors.textSecondary }]}
                >
                  {task.time} · {task.category}
                </Text>
              </View>

              <View
                style={[
                  styles.taskStatus,
                  { backgroundColor: colors.backgroundSelected },
                ]}
              >
                <Ionicons
                  name="ellipse-outline"
                  size={21}
                  color={colors.cyan}
                />
              </View>
            </TouchableOpacity>
          ))
        ) : (
          <View
            style={[
              styles.emptySearch,
              { backgroundColor: colors.backgroundElement },
            ]}
          >
            <Ionicons
              name="search-outline"
              size={28}
              color={colors.textSecondary}
            />
            <Text
              style={[styles.emptySearchText, { color: colors.textSecondary }]}
            >
              No matching tasks found.
            </Text>
          </View>
        )}

        <TouchableOpacity
          style={[
            styles.addButton,
            {
              backgroundColor: colors.cyan,
              shadowColor: colors.cyan,
            },
          ]}
          activeOpacity={0.8}
          onPress={() => router.push("/add")}
        >
          <View style={styles.addIconContainer}>
            <Ionicons name="add" size={23} color="#FFFFFF" />
          </View>
          <Text style={styles.addButtonText}>Create New Task</Text>
          <Ionicons name="arrow-forward" size={19} color="#FFFFFF" />
        </TouchableOpacity>

        <View style={styles.footer}>
          <Ionicons name="flash" size={13} color={colors.cyan} />
          <Text style={[styles.footerText, { color: colors.textSecondary }]}>
            Make every moment count.
          </Text>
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
    paddingTop: 54,
    paddingBottom: 35,
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 24,
  },
  brandRow: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 8,
    gap: 7,
  },
  brandDot: {
    width: 7,
    height: 7,
    borderRadius: 5,
  },
  brand: {
    fontSize: 12,
    fontWeight: "900",
    letterSpacing: 3,
  },
  greeting: {
    fontSize: 27,
    fontWeight: "900",
    letterSpacing: -0.7,
  },
  subtitle: {
    fontSize: 12,
    marginTop: 5,
  },
  profileButton: {
    width: 51,
    height: 51,
    borderRadius: 18,
    justifyContent: "center",
    alignItems: "center",
    borderWidth: 1,
    elevation: 7,
    shadowOpacity: 0.24,
    shadowRadius: 9,
    shadowOffset: { width: 5, height: 5 },
  },
  profileIndicator: {
    position: "absolute",
    width: 9,
    height: 9,
    borderRadius: 5,
    right: 8,
    top: 8,
    borderWidth: 1,
    borderColor: "#FFFFFF",
  },
  clockCard: {
    borderRadius: 25,
    padding: 21,
    marginBottom: 22,
    borderWidth: 1,
    overflow: "hidden",
    elevation: 9,
    shadowOpacity: 0.22,
    shadowRadius: 13,
    shadowOffset: { width: 6, height: 7 },
  },
  clockTopRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  clockLabelContainer: {
    flexDirection: "row",
    alignItems: "center",
    gap: 7,
  },
  clockLabel: {
    fontSize: 10,
    fontWeight: "800",
    letterSpacing: 1.8,
  },
  liveBadge: {
    flexDirection: "row",
    alignItems: "center",
    borderRadius: 20,
    paddingHorizontal: 9,
    paddingVertical: 5,
    gap: 5,
  },
  liveDot: {
    width: 6,
    height: 6,
    borderRadius: 4,
  },
  liveText: {
    fontSize: 9,
    fontWeight: "900",
    letterSpacing: 1,
  },
  clockTime: {
    fontSize: 38,
    fontWeight: "900",
    letterSpacing: 1,
    marginTop: 18,
    marginBottom: 16,
    fontVariant: ["tabular-nums"],
  },
  clockBottomRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  dateContainer: {
    flexDirection: "row",
    alignItems: "center",
    flex: 1,
    gap: 7,
  },
  dateText: {
    fontSize: 11,
    fontWeight: "600",
    flexShrink: 1,
  },
  clockDecoration: {
    position: "absolute",
    width: 150,
    height: 150,
    borderRadius: 100,
    borderWidth: 20,
    right: -75,
    top: 20,
  },
  clockDecorationSmall: {
    position: "absolute",
    width: 75,
    height: 75,
    borderRadius: 50,
    right: 5,
    bottom: -40,
  },
  searchContainer: {
    height: 54,
    borderRadius: 17,
    borderWidth: 1,
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 16,
    marginBottom: 28,
    elevation: 4,
    shadowOpacity: 0.1,
    shadowRadius: 7,
    shadowOffset: { width: 3, height: 4 },
  },
  searchInput: {
    flex: 1,
    fontSize: 13,
    marginHorizontal: 12,
    paddingVertical: 8,
  },
  sectionHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 15,
  },
  sectionTitle: {
    fontSize: 19,
    fontWeight: "900",
    letterSpacing: -0.4,
  },
  sectionSubtitle: {
    fontSize: 11,
    marginTop: 4,
  },
  todayBadge: {
    flexDirection: "row",
    alignItems: "center",
    gap: 5,
    paddingHorizontal: 11,
    paddingVertical: 7,
    borderRadius: 12,
  },
  todayText: {
    fontSize: 10,
    fontWeight: "800",
  },
  statsContainer: {
    flexDirection: "row",
    gap: 10,
    marginBottom: 22,
  },
  statCard: {
    flex: 1,
    borderRadius: 19,
    paddingVertical: 14,
    paddingHorizontal: 5,
    alignItems: "center",
    borderWidth: 1,
    elevation: 5,
    shadowOpacity: 0.16,
    shadowRadius: 8,
    shadowOffset: { width: 4, height: 5 },
  },
  statIcon: {
    width: 38,
    height: 38,
    borderRadius: 13,
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 10,
  },
  statNumber: {
    fontSize: 23,
    fontWeight: "900",
  },
  statLabel: {
    fontSize: 9,
    fontWeight: "700",
    marginTop: 4,
  },
  progressCard: {
    borderRadius: 22,
    padding: 18,
    marginBottom: 28,
    borderWidth: 1,
    elevation: 5,
    shadowOpacity: 0.14,
    shadowRadius: 8,
    shadowOffset: { width: 4, height: 5 },
  },
  progressHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 17,
  },
  progressHeading: {
    flexDirection: "row",
    alignItems: "center",
    gap: 11,
  },
  progressIcon: {
    width: 39,
    height: 39,
    borderRadius: 13,
    justifyContent: "center",
    alignItems: "center",
  },
  progressTitle: {
    fontSize: 15,
    fontWeight: "900",
  },
  progressSubtitle: {
    fontSize: 10,
    marginTop: 4,
  },
  progressPercentage: {
    fontSize: 25,
    fontWeight: "900",
  },
  progressTrack: {
    height: 11,
    borderRadius: 10,
    overflow: "hidden",
  },
  progressFill: {
    height: "100%",
    borderRadius: 10,
  },
  progressFooter: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginTop: 11,
  },
  progressFooterText: {
    fontSize: 10,
    fontWeight: "600",
  },
  viewAll: {
    fontSize: 12,
    fontWeight: "800",
  },
  taskCard: {
    flexDirection: "row",
    alignItems: "center",
    borderRadius: 18,
    borderWidth: 1,
    padding: 12,
    marginBottom: 11,
    elevation: 4,
    shadowOpacity: 0.13,
    shadowRadius: 7,
    shadowOffset: { width: 3, height: 4 },
  },
  taskIcon: {
    width: 45,
    height: 45,
    borderRadius: 15,
    justifyContent: "center",
    alignItems: "center",
  },
  taskDetails: {
    flex: 1,
    marginLeft: 12,
  },
  taskTitle: {
    fontSize: 13,
    fontWeight: "800",
  },
  taskTime: {
    fontSize: 10,
    marginTop: 6,
  },
  taskStatus: {
    width: 35,
    height: 35,
    borderRadius: 12,
    justifyContent: "center",
    alignItems: "center",
  },
  emptySearch: {
    minHeight: 100,
    borderRadius: 18,
    justifyContent: "center",
    alignItems: "center",
    gap: 8,
  },
  emptySearchText: {
    fontSize: 12,
    fontWeight: "600",
  },
  addButton: {
    height: 57,
    borderRadius: 18,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 10,
    marginTop: 12,
    elevation: 9,
    shadowOpacity: 0.4,
    shadowRadius: 12,
    shadowOffset: { width: 0, height: 5 },
  },
  addIconContainer: {
    width: 31,
    height: 31,
    borderRadius: 11,
    backgroundColor: "rgba(255,255,255,0.2)",
    justifyContent: "center",
    alignItems: "center",
  },
  addButtonText: {
    color: "#FFFFFF",
    fontSize: 14,
    fontWeight: "900",
  },
  footer: {
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    gap: 6,
    marginTop: 23,
  },
  footerText: {
    fontSize: 10,
    fontWeight: "600",
    letterSpacing: 0.3,
  },
});
