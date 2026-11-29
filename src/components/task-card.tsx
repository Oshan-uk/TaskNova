import { StyleSheet, Text, View } from 'react-native';
import { useTaskNovaTheme } from '@/contexts/theme-context';
import GlassCard from '@/components/ui/glass-card';

type TaskCardProps = {
  title: string;
  description: string;
  completed: boolean;
};

export default function TaskCard({
  title,
  description,
  completed,
}: TaskCardProps) {
  const { colors } = useTaskNovaTheme();

  return (
    <GlassCard style={styles.card} intensity={30} borderRadius={22}>
      <View style={styles.content}>
        <View style={styles.textContainer}>
          <Text style={[styles.title, { color: colors.text }]}>
            {title}
          </Text>

          <Text style={[styles.description, { color: colors.textSecondary }]}>
            {description}
          </Text>
        </View>

        <View
          style={[
            styles.status,
            {
              backgroundColor: completed
                ? colors.mint
                : colors.peach,
              borderColor: colors.glassBorder,
            },
          ]}
        >
          <Text
            style={[
              styles.statusText,
              { color: completed ? colors.success : colors.warning },
            ]}
          >
            {completed ? 'Done' : 'Pending'}
          </Text>
        </View>
      </View>
    </GlassCard>
  );
}

const styles = StyleSheet.create({
  card: {
    marginBottom: 14,
  },
  content: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 12,
  },
  textContainer: {
    flex: 1,
  },
  title: {
    fontSize: 16,
    fontWeight: '700',
  },
  description: {
    fontSize: 13,
    marginTop: 6,
  },
  status: {
    paddingHorizontal: 12,
    paddingVertical: 7,
    borderRadius: 20,
    borderWidth: 1,
  },
  statusText: {
    fontSize: 12,
    fontWeight: '600',
  },
});