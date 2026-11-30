import { BlurView } from 'expo-blur';
import type { ReactNode } from 'react';
import {
  StyleSheet,
  View,
  type StyleProp,
  type ViewStyle,
} from 'react-native';
import { useTaskNovaTheme } from '@/contexts/theme-context';
import { GlassShadows } from '@/constants/theme';

type GlassCardProps = {
  children: ReactNode;
  style?: StyleProp<ViewStyle>;
  intensity?: number;
  borderRadius?: number;
  glow?: boolean;
  padding?: number;
};

export default function GlassCard({
  children,
  style,
  intensity = 35,
  borderRadius = 24,
  glow = false,
  padding = 12,
}: GlassCardProps) {
  const { colors, theme } = useTaskNovaTheme();

  const shadow = glow
    ? GlassShadows[theme].glow
    : GlassShadows[theme].card;

  return (
    <View style={[styles.container, shadow, style]}>
      <BlurView
        intensity={intensity}
        tint={theme === 'dark' ? 'dark' : 'light'}
        style={[
          styles.glass,
          {
            borderRadius,
            backgroundColor: colors.glass,
            borderColor: colors.glassBorder,
            padding,
          },
        ]}
      >
        {children}
      </BlurView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
  borderRadius: 24,
  overflow: 'hidden',
},
  glass: {
    borderWidth: 1,
    overflow: 'hidden',
  },
});
