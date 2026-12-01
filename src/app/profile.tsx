import Skeleton from "@/components/Skeleton";
import { useAuth } from "@/contexts/auth-context";
import { useTaskNovaTheme } from "@/contexts/theme-context";
import { getTasks, Task } from "@/services/task.service";
import { Ionicons } from "@expo/vector-icons";
import { useFocusEffect } from "expo-router";
import { useCallback, useState } from "react";
import {
  ActivityIndicator,
  Alert,
  Pressable,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

export default function ProfileScreen() {
  const { colors, theme } = useTaskNovaTheme();
  const { user, loading: authLoading, logout } = useAuth();
  const insets = useSafeAreaInsets();

  const [tasks, setTasks] = useState<Task[]>([]);
  const [loading, setLoading] = useState(true);
  const [signingOut, setSigningOut] = useState(false);

  useFocusEffect(
    useCallback(() => {
      let isActive = true;

      const loadProfileData = async () => {
        setLoading(true);

        try {
          const data = await getTasks();

          if (isActive) {
            setTasks(data);
          }
        } catch {
          if (isActive) {
            Alert.alert(
              "Unable to load profile",
              "Please check your internet connection and try again.",
            );
          }
        } finally {
          if (isActive) {
            setLoading(false);
          }
        }
      };

      if (!authLoading && user) {
        void loadProfileData();
      }

      return () => {
        isActive = false;
      };
    }, [authLoading, user]),
  );

  const completedCount = tasks.filter((task) => task.completed).length;
  const pendingCount = tasks.length - completedCount;

  const completionRate =
    tasks.length > 0 ? Math.round((completedCount / tasks.length) * 100) : 0;

  const displayName = user?.displayName || "TaskNova User";
  const email = user?.email || "No email available";
  const initial = displayName.charAt(0).toUpperCase();

  const accountCreated = user?.metadata.creationTime
    ? new Date(user.metadata.creationTime).toLocaleDateString(undefined, {
        day: "2-digit",
        month: "long",
        year: "numeric",
      })
    : "Not available";

  const handleLogout = () => {
    Alert.alert(
      "Sign Out",
      "Are you sure you want to sign out of your account?",
      [
        {
          text: "Cancel",
          style: "cancel",
        },
        {
          text: "Sign Out",
          style: "destructive",
          onPress: async () => {
            try {
              setSigningOut(true);
              await logout();
            } catch {
              Alert.alert(
                "Sign Out Failed",
                "Something went wrong. Please try again.",
              );
            } finally {
              setSigningOut(false);
            }
          },
        },
      ],
    );
  };

  const statItems = [
    {
      label: "Total Tasks",
      value: tasks.length,
      icon: "layers-outline" as const,
      color: colors.primary,
    },
    {
      label: "Completed",
      value: completedCount,
      icon: "checkmark-circle-outline" as const,
      color: colors.success,
    },
    {
      label: "Pending",
      value: pendingCount,
      icon: "hourglass-outline" as const,
      color: colors.glow,
    },
  ];

  if (authLoading) {
    return (
      <View
        style={[
          styles.container,
          styles.centered,
          { backgroundColor: colors.background },
        ]}
      >
        <ActivityIndicator size="small" color={colors.primary} />
      </View>
    );
  }

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <StatusBar
        barStyle={theme === "dark" ? "light-content" : "dark-content"}
      />

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={[
          styles.content,
          {
            paddingTop: insets.top + 12,
            paddingBottom: insets.bottom + 115,
          },
        ]}
      >
        <View style={styles.header}>
          <View>
            <Text style={[styles.brand, { color: colors.primary }]}>
              TASKNOVA
            </Text>
            <Text style={[styles.heading, { color: colors.text }]}>
              My Profile
            </Text>
            <Text style={[styles.subtitle, { color: colors.textSecondary }]}>
              Your personal account overview.
            </Text>
          </View>

          <View
            style={[
              styles.headerIcon,
              { backgroundColor: colors.backgroundSelected },
            ]}
          >
            <Ionicons name="person-outline" size={22} color={colors.primary} />
          </View>
        </View>

        <View
          style={[
            styles.profileCard,
            {
              backgroundColor: colors.glass,
              borderColor: colors.glassBorder,
            },
          ]}
        >
          <View
            style={[
              styles.avatar,
              { backgroundColor: colors.backgroundSelected },
            ]}
          >
            {user?.photoURL ? (
              <Ionicons name="person" size={38} color={colors.primary} />
            ) : (
              <Text style={[styles.avatarText, { color: colors.primary }]}>
                {initial}
              </Text>
            )}

            <View
              style={[
                styles.verifiedBadge,
                { backgroundColor: colors.success },
              ]}
            >
              <Ionicons name="checkmark" size={11} color="#FFFFFF" />
            </View>
          </View>

          <Text style={[styles.profileName, { color: colors.text }]}>
            {displayName}
          </Text>

          <Text style={[styles.profileEmail, { color: colors.textSecondary }]}>
            {email}
          </Text>

          <View
            style={[
              styles.memberBadge,
              { backgroundColor: colors.backgroundSelected },
            ]}
          >
            <Ionicons
              name="shield-checkmark-outline"
              size={13}
              color={colors.primary}
            />
            <Text style={[styles.memberText, { color: colors.primary }]}>
              TaskNova Member
            </Text>
          </View>
        </View>

        <View style={styles.sectionHeader}>
          <Text style={[styles.sectionTitle, { color: colors.text }]}>
            Task Statistics
          </Text>
          <Ionicons name="analytics-outline" size={19} color={colors.primary} />
        </View>

        <View style={styles.statsRow}>
          {loading
            ? [1, 2, 3].map((item) => (
                <View
                  key={item}
                  style={[
                    styles.statCard,
                    {
                      backgroundColor: colors.glass,
                      borderColor: colors.glassBorder,
                    },
                  ]}
                >
                  <Skeleton width={27} height={27} borderRadius={8} />
                  <Skeleton
                    width={35}
                    height={22}
                    borderRadius={6}
                    style={styles.statSkeletonNumber}
                  />
                  <Skeleton
                    width="75%"
                    height={10}
                    borderRadius={5}
                    style={styles.statSkeletonLabel}
                  />
                </View>
              ))
            : statItems.map((item) => (
                <View
                  key={item.label}
                  style={[
                    styles.statCard,
                    {
                      backgroundColor: colors.glass,
                      borderColor: colors.glassBorder,
                    },
                  ]}
                >
                  <Ionicons name={item.icon} size={25} color={item.color} />
                  <Text style={[styles.statNumber, { color: colors.text }]}>
                    {item.value}
                  </Text>
                  <Text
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
              backgroundColor: colors.glass,
              borderColor: colors.glassBorder,
            },
          ]}
        >
          <View style={styles.progressHeader}>
            <View>
              <Text style={[styles.progressTitle, { color: colors.text }]}>
                Productivity
              </Text>
              <Text
                style={[
                  styles.progressSubtitle,
                  { color: colors.textSecondary },
                ]}
              >
                Your task completion rate
              </Text>
            </View>

            {loading ? (
              <Skeleton width={45} height={24} borderRadius={7} />
            ) : (
              <Text
                style={[styles.progressPercentage, { color: colors.primary }]}
              >
                {completionRate}%
              </Text>
            )}
          </View>

          <View
            style={[
              styles.progressTrack,
              { backgroundColor: colors.backgroundSelected },
            ]}
          >
            {!loading && (
              <View
                style={[
                  styles.progressFill,
                  {
                    width: `${completionRate}%`,
                    backgroundColor: colors.primary,
                  },
                ]}
              />
            )}
          </View>

          <Text
            style={[styles.progressFooter, { color: colors.textSecondary }]}
          >
            {loading
              ? "Loading your productivity..."
              : `${completedCount} of ${tasks.length} tasks completed`}
          </Text>
        </View>

        <View style={styles.sectionHeader}>
          <Text style={[styles.sectionTitle, { color: colors.text }]}>
            Account Information
          </Text>
          <Ionicons
            name="person-circle-outline"
            size={19}
            color={colors.primary}
          />
        </View>

        <View
          style={[
            styles.infoCard,
            {
              backgroundColor: colors.glass,
              borderColor: colors.glassBorder,
            },
          ]}
        >
          <View style={styles.infoRow}>
            <View
              style={[
                styles.infoIcon,
                { backgroundColor: colors.backgroundSelected },
              ]}
            >
              <Ionicons name="mail-outline" size={19} color={colors.primary} />
            </View>

            <View style={styles.infoDetails}>
              <Text style={[styles.infoLabel, { color: colors.textSecondary }]}>
                Email Address
              </Text>
              <Text style={[styles.infoValue, { color: colors.text }]}>
                {email}
              </Text>
            </View>
          </View>

          <View
            style={[styles.divider, { backgroundColor: colors.glassBorder }]}
          />

          <View style={styles.infoRow}>
            <View
              style={[
                styles.infoIcon,
                { backgroundColor: colors.backgroundSelected },
              ]}
            >
              <Ionicons
                name="calendar-outline"
                size={19}
                color={colors.primary}
              />
            </View>

            <View style={styles.infoDetails}>
              <Text style={[styles.infoLabel, { color: colors.textSecondary }]}>
                Member Since
              </Text>
              <Text style={[styles.infoValue, { color: colors.text }]}>
                {accountCreated}
              </Text>
            </View>
          </View>

          <View
            style={[styles.divider, { backgroundColor: colors.glassBorder }]}
          />

          <View style={styles.infoRow}>
            <View
              style={[
                styles.infoIcon,
                { backgroundColor: colors.backgroundSelected },
              ]}
            >
              <Ionicons
                name="finger-print-outline"
                size={19}
                color={colors.primary}
              />
            </View>

            <View style={styles.infoDetails}>
              <Text style={[styles.infoLabel, { color: colors.textSecondary }]}>
                Authentication
              </Text>
              <Text style={[styles.infoValue, { color: colors.text }]}>
                Firebase Authentication
              </Text>
            </View>
          </View>
        </View>

        <Pressable
          accessibilityRole="button"
          disabled={signingOut}
          onPress={handleLogout}
          style={({ pressed }) => [
            styles.logoutButton,
            pressed && styles.logoutButtonPressed,
          ]}
        >
          {signingOut ? (
            <ActivityIndicator size="small" color="#FFFFFF" />
          ) : (
            <Ionicons name="log-out-outline" size={20} color="#FFFFFF" />
          )}

          <Text style={styles.logoutText}>
            {signingOut ? "Signing Out..." : "Sign Out"}
          </Text>
        </Pressable>

        <Text style={[styles.footerText, { color: colors.textSecondary }]}>
          TASKNOVA · Stay Focused. Stay Productive.
        </Text>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  centered: {
    justifyContent: "center",
    alignItems: "center",
  },
  content: {
    paddingHorizontal: 20,
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 22,
  },
  brand: {
    fontSize: 10,
    fontWeight: "900",
    letterSpacing: 2,
  },
  heading: {
    fontSize: 25,
    fontWeight: "900",
    marginTop: 3,
  },
  subtitle: {
    fontSize: 12,
    marginTop: 4,
  },
  headerIcon: {
    width: 45,
    height: 45,
    borderRadius: 15,
    justifyContent: "center",
    alignItems: "center",
  },
  profileCard: {
    alignItems: "center",
    paddingVertical: 25,
    paddingHorizontal: 16,
    borderRadius: 24,
    borderWidth: 1,
    marginBottom: 25,
    boxShadow: "0px 8px 20px rgba(46, 16, 101, 0.18)",
  },
  avatar: {
    width: 88,
    height: 88,
    borderRadius: 30,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 13,
    borderWidth: 2,
    borderColor: "#7C3AED",
  },
  avatarText: {
    fontSize: 36,
    fontWeight: "900",
  },
  verifiedBadge: {
    position: "absolute",
    right: -3,
    bottom: -3,
    width: 24,
    height: 24,
    borderRadius: 12,
    borderWidth: 3,
    borderColor: "#FFFFFF",
    alignItems: "center",
    justifyContent: "center",
  },
  profileName: {
    fontSize: 20,
    fontWeight: "900",
  },
  profileEmail: {
    fontSize: 12,
    marginTop: 5,
  },
  memberBadge: {
    flexDirection: "row",
    alignItems: "center",
    gap: 5,
    borderRadius: 12,
    paddingHorizontal: 11,
    paddingVertical: 6,
    marginTop: 13,
  },
  memberText: {
    fontSize: 10,
    fontWeight: "800",
  },
  sectionHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 12,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: "900",
  },
  statsRow: {
    flexDirection: "row",
    gap: 9,
    marginBottom: 15,
  },
  statCard: {
    flex: 1,
    minWidth: 0,
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: 16,
    paddingHorizontal: 4,
    borderRadius: 18,
    borderWidth: 1,
  },
  statNumber: {
    fontSize: 22,
    fontWeight: "900",
    marginTop: 7,
  },
  statLabel: {
    fontSize: 9,
    fontWeight: "700",
    marginTop: 3,
    textAlign: "center",
  },
  statSkeletonNumber: {
    marginTop: 7,
  },
  statSkeletonLabel: {
    marginTop: 5,
  },
  progressCard: {
    padding: 17,
    borderRadius: 20,
    borderWidth: 1,
    marginBottom: 25,
  },
  progressHeader: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 15,
  },
  progressTitle: {
    fontSize: 14,
    fontWeight: "900",
  },
  progressSubtitle: {
    fontSize: 10,
    marginTop: 4,
  },
  progressPercentage: {
    fontSize: 23,
    fontWeight: "900",
  },
  progressTrack: {
    height: 9,
    borderRadius: 10,
    overflow: "hidden",
  },
  progressFill: {
    height: "100%",
    borderRadius: 10,
  },
  progressFooter: {
    fontSize: 10,
    marginTop: 9,
  },
  infoCard: {
    borderRadius: 20,
    borderWidth: 1,
    paddingHorizontal: 15,
    marginBottom: 22,
  },
  infoRow: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 15,
  },
  infoIcon: {
    width: 42,
    height: 42,
    borderRadius: 13,
    justifyContent: "center",
    alignItems: "center",
  },
  infoDetails: {
    flex: 1,
    marginLeft: 12,
  },
  infoLabel: {
    fontSize: 10,
    fontWeight: "600",
  },
  infoValue: {
    fontSize: 12,
    fontWeight: "800",
    marginTop: 4,
  },
  divider: {
    height: 1,
    marginLeft: 54,
  },
  logoutButton: {
    minHeight: 55,
    borderRadius: 16,
    backgroundColor: "#B91422",
    borderWidth: 1,
    borderTopWidth: 2,
    borderBottomWidth: 6,
    borderTopColor: "#FF9EA6",
    borderLeftColor: "#E4535F",
    borderRightColor: "#8E1B27",
    borderBottomColor: "#5E0A13",
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 9,
    shadowColor: "#3D050B",
    shadowOffset: {
      width: 0,
      height: 6,
    },
    shadowOpacity: 0.45,
    shadowRadius: 6,
    elevation: 8,
  },
  logoutButtonPressed: {
    backgroundColor: "#9E0F1C",
    borderTopWidth: 4,
    borderBottomWidth: 2,
    borderTopColor: "#6E0A14",
    borderLeftColor: "#7D101B",
    borderRightColor: "#C13A46",
    borderBottomColor: "#E4535F",
    transform: [{ translateY: 4 }],
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 2,
    elevation: 2,
  },
  logoutText: {
    color: "#FFFFFF",
    fontSize: 13,
    fontWeight: "900",
    textShadowColor: "rgba(0, 0, 0, 0.45)",
    textShadowOffset: { width: 0, height: -1 },
    textShadowRadius: 1,
  },
  footerText: {
    textAlign: "center",
    fontSize: 9,
    fontWeight: "700",
    letterSpacing: 0.5,
    marginTop: 20,
  },
});
