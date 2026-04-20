import { StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Text from '../components/Text';
import Button from '../components/Button';
import Card from '../components/Card';
import { colors, spacing } from '../lib/theme';

export default function HomeScreen() {
  return (
    <SafeAreaView style={styles.container}>
      <Text variant="heading" center>
        Learnsly
      </Text>
      <Text variant="body" color="textSecondary" center style={styles.subtitle}>
        Your daily history lesson awaits.
      </Text>

      <Card style={styles.card}>
        <Text variant="label" color="accent">
          {"TODAY'S TOPIC"}
        </Text>
        <Text variant="subheading" style={styles.topicTitle}>
          The Fall of Rome
        </Text>
        <Text variant="body" color="textSecondary" style={styles.topicMeta}>
          5 challenges · 50 XP
        </Text>
        <Button label="Start Lesson" onPress={() => {}} fullWidth style={styles.button} />
      </Card>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
    padding: spacing.md,
    paddingTop: spacing.xl,
  },
  subtitle: {
    marginTop: spacing.xs,
    marginBottom: spacing.lg,
  },
  card: {
    gap: spacing.xs,
    borderLeftWidth: 4,
    borderLeftColor: colors.primary,
  },
  topicTitle: {
    marginTop: spacing.xs,
  },
  topicMeta: {
    marginBottom: spacing.sm,
  },
  button: {
    marginTop: spacing.sm,
  },
});
