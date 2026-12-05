import { Image } from "expo-image";
import { LinearGradient } from "expo-linear-gradient";
import * as SplashScreen from "expo-splash-screen";
import { useEffect, useState } from "react";
import { StyleSheet, View, useWindowDimensions } from "react-native";
import Animated, {
  FadeIn,
  FadeInDown,
  FadeOut,
  ZoomIn,
} from "react-native-reanimated";

export function AnimatedSplashOverlay() {
  const [visible, setVisible] = useState(true);
  const [started, setStarted] = useState(false);
  const { width } = useWindowDimensions();

  useEffect(() => {
    if (!started) return;

    const timer = setTimeout(() => {
      setVisible(false);
    }, 2400);

    return () => clearTimeout(timer);
  }, [started]);

  if (!visible) return null;

  return (
    <Animated.View
      entering={FadeIn.duration(400)}
      exiting={FadeOut.duration(500)}
      onLayout={() => {
        if (!started) {
          setStarted(true);
          SplashScreen.hideAsync();
        }
      }}
      style={styles.splashOverlay}
    >
      <LinearGradient
        colors={["#F8F3FF", "#EDE1FF", "#DDC8FF", "#CDB0FF"]}
        locations={[0, 0.35, 0.7, 1]}
        style={StyleSheet.absoluteFill}
      />

      <View style={styles.glowTop} />
      <View style={styles.glowBottom} />

      <Animated.View
        entering={ZoomIn.duration(1800).springify().damping(18)}
        style={[styles.logoContainer, { width: width * 0.88 }]}
      >
        <Image
          source={require("@/assets/images/tasknova-splash.png")}
          style={styles.logo}
          contentFit="contain"
        />
      </Animated.View>

      <Animated.Text
        entering={FadeInDown.delay(1400).duration(1200)}
        style={styles.tagline}
      >
        ORGANIZE. FOCUS. ACHIEVE.
      </Animated.Text>

      <Animated.View
        entering={FadeIn.delay(1800).duration(1200)}
        style={styles.loadingIndicator}
      >
        <View style={styles.loadingDot} />
        <View style={styles.loadingDot} />
        <View style={styles.loadingDot} />
      </Animated.View>
    </Animated.View>
  );
}

export function AnimatedIcon() {
  return (
    <View style={styles.iconContainer}>
      <Image
        source={require("@/assets/images/icon.png")}
        style={styles.appIcon}
        contentFit="contain"
      />
    </View>
  );
}

const styles = StyleSheet.create({
  splashOverlay: {
    ...StyleSheet.absoluteFill,
    alignItems: "center",
    justifyContent: "center",
    zIndex: 1000,
    overflow: "hidden",
  },
  logoContainer: {
    maxWidth: 440,
    alignItems: "center",
    justifyContent: "center",
  },
  logo: {
    width: "100%",
    aspectRatio: 1376 / 768,
  },
  tagline: {
    color: "#321064",
    fontSize: 12,
    fontWeight: "800",
    letterSpacing: 3,
    marginTop: 24,
    textAlign: "center",
  },
  glowTop: {
    position: "absolute",
    width: 280,
    height: 280,
    borderRadius: 140,
    backgroundColor: "rgba(180, 130, 255, 0.13)",
    top: -100,
    right: -100,
  },
  glowBottom: {
    position: "absolute",
    width: 320,
    height: 320,
    borderRadius: 160,
    backgroundColor: "rgba(100, 60, 255, 0.16)",
    bottom: -130,
    left: -120,
  },
  loadingIndicator: {
    flexDirection: "row",
    gap: 7,
    marginTop: 42,
  },
  loadingDot: {
    width: 5,
    height: 5,
    borderRadius: 3,
    backgroundColor: "#4C16B5",
  },
  iconContainer: {
    alignItems: "center",
    justifyContent: "center",
  },
  appIcon: {
    width: 128,
    height: 128,
  },
});
