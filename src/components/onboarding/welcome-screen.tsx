import { useEffect } from 'react';
import { Image } from 'expo-image';
import { LinearGradient } from 'expo-linear-gradient';
import { Pressable, StyleSheet, Text, View, useWindowDimensions } from 'react-native';
import Animated, {
  FadeInDown,
  ZoomIn,
  useSharedValue,
  useAnimatedStyle,
  withRepeat,
  withSequence,
  withTiming,
} from 'react-native-reanimated';

type WelcomeScreenProps = {
  onContinue: () => void;
};

export default function WelcomeScreen({
  onContinue,
}: WelcomeScreenProps) {
  const { height } = useWindowDimensions();

  const pulse = useSharedValue(1);

  useEffect(() => {
    pulse.value = withRepeat(
      withSequence(
        withTiming(1.15, { duration: 1800 }),
        withTiming(1, { duration: 1800 }),
      ),
      -1,
      false,
    );
  }, []);

  const pulseStyle = useAnimatedStyle(() => ({
    transform: [{ scale: pulse.value }],
  }));

  return (
    <LinearGradient
      colors={['#F8F3FF', '#EDE1FF', '#DDC8FF']}
      locations={[0, 0.55, 1]}
      style={styles.container}
    >
      <View style={styles.content}>
        <View style={styles.heroContainer}>
          <View style={styles.circleContainer}>
            <Animated.View
              style={[styles.pulseCircle, pulseStyle]}
            />

            <Animated.View
              entering={ZoomIn.duration(1200).springify()}
              style={styles.heroCircle}
            >
              <Image
                source={require('@/assets/images/tasknova-splash.png')}
                style={[
                  styles.heroImage,
                  { height: height * 0.36 },
                ]}
                contentFit="contain"
              />
            </Animated.View>
          </View>

          <Animated.View
            entering={FadeInDown.delay(400).duration(900)}
          >
            <Text style={styles.heading}>
              Stay Organized,{'\n'}
              <Text style={styles.headingHighlight}>Always.</Text>
            </Text>
          </Animated.View>

          <Animated.Text
            entering={FadeInDown.delay(650).duration(900)}
            style={styles.description}
          >
            Take control of your day, manage your tasks effortlessly,
            and stay focused on what matters most. Your productivity
            journey starts here.
          </Animated.Text>
        </View>

        <Animated.View
          entering={FadeInDown.delay(900).duration(800)}
          style={styles.buttonContainer}
        >
          <Pressable
            onPress={onContinue}
            style={({ pressed }) => [
              styles.buttonWrapper,
              pressed && styles.buttonPressed,
            ]}
          >
            <Text style={styles.button}>Next  →</Text>
          </Pressable>

          <Text style={styles.footerText}>
            MAKE EVERY DAY COUNT
          </Text>
        </Animated.View>
      </View>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  content: {
    flex: 1,
    paddingHorizontal: 28,
    paddingTop: 55,
    paddingBottom: 30,
    justifyContent: 'space-between',
  },
  heroContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  circleContainer: {
    width: 340,
    height: 340,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 35,
  },
  pulseCircle: {
    position: 'absolute',
    width: 310,
    height: 310,
    borderRadius: 155,
    backgroundColor: '#d9c1ff2b',
    opacity: 0.65,
  },
  heroCircle: {
    width: 290,
    height: 290,
    borderRadius: 145,
    backgroundColor: '#FFFFFF',
    alignItems: 'center',
    justifyContent: 'center',
  },
  heroImage: {
    width: '100%',
  },
  heading: {
    fontSize: 36,
    fontWeight: '900',
    color: '#321064',
    textAlign: 'center',
    lineHeight: 44,
    letterSpacing: -1,
  },
  headingHighlight: {
    color: '#7138ED',
  },
  description: {
    fontSize: 15,
    lineHeight: 25,
    color: '#594775',
    textAlign: 'center',
    marginTop: 18,
    paddingHorizontal: 5,
  },
  buttonContainer: {
    width: '100%',
    alignItems: 'center',
  },
  buttonWrapper: {
    width: '100%',
    height: 58,
    borderRadius: 18,
    backgroundColor: '#7138ED',
    justifyContent: 'center',
    alignItems: 'center',
    elevation: 5,
    shadowColor: '#7138ED',
    shadowOffset: { width: 0, height: 5 },
    shadowOpacity: 0.25,
    shadowRadius: 10,
  },
  buttonPressed: {
    opacity: 0.8,
    transform: [{ scale: 0.98 }],
  },
  button: {
    color: '#FFFFFF',
    fontSize: 17,
    fontWeight: '800',
    letterSpacing: 0.5,
  },
  footerText: {
    color: '#795BA3',
    fontSize: 10,
    fontWeight: '800',
    letterSpacing: 3,
    marginTop: 22,
  },
});