import { Pressable, StyleSheet, Text, ViewStyle } from 'react-native';
import { useTaskNovaTheme } from '@/contexts/theme-context';
import { CyanGlow } from '@/constants/theme';

type NeumorphicButtonProps = {
  title: string;
  onPress: () => void;
  style?: ViewStyle;
};

export default function NeumorphicButton({
  title,
  onPress,
  style,
}: NeumorphicButtonProps) {
  const { colors } = useTaskNovaTheme();

  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => [
        styles.button,
        {
          backgroundColor: colors.primary,
          opacity: pressed ? 0.85 : 1,
        },
        CyanGlow,
        style,
      ]}
    >
      <Text style={[styles.text, { color: colors.text }]}>
        {title}
      </Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: {
    minHeight: 52,
    borderRadius: 16,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 20,
  },
  text: {
    fontSize: 16,
    fontWeight: '700',
  },
});