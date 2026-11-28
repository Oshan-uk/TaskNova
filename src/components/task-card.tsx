import { StyleSheet, Text, View } from 'react-native';
import { useTaskNovaTheme } from '@/contexts/theme-context';
import NeumorphicCard from '@/components/ui/neumorphic-card';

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
    <NeumorphicCard style={styles.card}>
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
              backgroundColor: completed ? colors.mint : colors.peach,
            },
          ]}
        >
          <Text style={[styles.statusText, { color: colors.text }]}>
            {completed ? 'Done' : 'Pending'}
          </Text>
        </View>
      </View>
    </NeumorphicCard>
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
  },
  statusText: {
    fontSize: 12,
    fontWeight: '600',
  },
});