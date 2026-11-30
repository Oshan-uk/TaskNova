import { StyleSheet, Text, View } from 'react-native';
import { useTaskNovaTheme } from '@/contexts/theme-context';

export default function SettingsScreen() {
  const { colors } = useTaskNovaTheme();

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <Text style={[styles.title, { color: colors.text }]}>Settings</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  title: {
    fontSize: 22,
    fontWeight: '900',
  },
});