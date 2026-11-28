import { StyleSheet, View, ViewStyle } from 'react-native';
import { useTaskNovaTheme } from '@/contexts/theme-context';
import { NeumorphicShadows } from '@/constants/theme';

type NeumorphicCardProps = {
  children: React.ReactNode;
  style?: ViewStyle;
};

export default function NeumorphicCard({
  children,
  style,
}: NeumorphicCardProps) {
  const { colors, theme } = useTaskNovaTheme();

  return (
    <View style={styles.wrapper}>
      <View
        style={[
          styles.card,
          {
            backgroundColor: colors.backgroundElement,
          },
          NeumorphicShadows[theme].raised,
          style,
        ]}
      >
        {children}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    padding: 5,
  },
  card: {
    borderRadius: 22,
    padding: 18,
  },
});