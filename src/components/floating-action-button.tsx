import { Pressable, StyleSheet, Text } from 'react-native';
import { useTaskNovaTheme } from '@/contexts/theme-context';
import { CyanGlow } from '@/constants/theme';

type FloatingActionButtonProps = {
  onPress: () => void;
};

export default function FloatingActionButton({
  onPress,
}: FloatingActionButtonProps) {
  const { colors } = useTaskNovaTheme();

  return (
    <Pressable
      onPress={onPress}
      style={[
        styles.button,
        {
          backgroundColor: colors.cyan,
        },
        CyanGlow,
      ]}
    >
      <Text style={styles.icon}>+</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: {
    width: 60,
    height: 60,
    borderRadius: 30,
    justifyContent: 'center',
    alignItems: 'center',
    position: 'absolute',
    right: 24,
    bottom: 30,
  },
  icon: {
    fontSize: 34,
    color: '#FFFFFF',
    lineHeight: 38,
  },
});