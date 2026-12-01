import { useEffect, useRef } from 'react';
import {
  Animated,
  DimensionValue,
  StyleProp,
  ViewStyle,
} from 'react-native';
import { useTaskNovaTheme } from '@/contexts/theme-context';

interface SkeletonProps {
  width?: DimensionValue;
  height?: number;
  borderRadius?: number;
  circle?: boolean;
  style?: StyleProp<ViewStyle>;
}

export default function Skeleton({
  width = '100%',
  height = 16,
  borderRadius = 8,
  circle = false,
  style,
}: SkeletonProps) {
  const { colors } = useTaskNovaTheme();
  const opacity = useRef(new Animated.Value(0.4)).current;

  useEffect(() => {
    const animation = Animated.loop(
      Animated.sequence([
        Animated.timing(opacity, {
          toValue: 0.85,
          duration: 750,
          useNativeDriver: true,
        }),
        Animated.timing(opacity, {
          toValue: 0.4,
          duration: 750,
          useNativeDriver: true,
        }),
      ]),
    );

    animation.start();

    return () => animation.stop();
  }, [opacity]);

  return (
    <Animated.View
      style={[
        {
          width,
          height,
          borderRadius: circle ? height / 2 : borderRadius,
          backgroundColor: colors.backgroundSelected,
          borderWidth: 1,
          borderColor: colors.glassBorder,
          opacity,
        },
        style,
      ]}
    />
  );
}