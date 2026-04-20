import { View, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Text from '../components/Text';
import Card from '../components/Card';
import { colors, spacing } from '../lib/theme';

export default function ProgressScreen() {
  return (
    <SafeAreaView style={styles.container}>
      <Text variant="heading">Progress</Text>
      <Text variant="body" color="textSecondary" style={styles.subtitle}>
        Keep your streak alive every day.
      </Text>

      <View style={styles.row}>
        <Card style={[styles.statCard, styles.streakCard]}>
          <Text variant="heading" color="primary" center>
            0
          </Text>
          <Text variant="label" color="textSecondary" center>
            Day Streak
          </Text>
        </Card>
        <Card style={[styles.statCard, styles.xpCard]}>
          <Text variant="heading" color="accent" center>
            0
          </Text>
          <Text variant="label" color="textSecondary" center>
            Total XP
          </Text>
        </Card>
      </View>

      <Card style={styles.historyCard}>
        <Text variant="label" color="accent">
          LESSONS COMPLETED
        </Text>
        <Text variant="body" color="textSecondary" style={styles.empty}>
          No lessons completed yet. Start learning!
        </Text>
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
  row: {
    flexDirection: 'row',
    gap: spacing.sm,
    marginBottom: spacing.md,
  },
  statCard: {
    flex: 1,
    alignItems: 'center',
    gap: spacing.xs,
  },
  streakCard: {
    borderTopWidth: 3,
    borderTopColor: colors.primary,
  },
  xpCard: {
    borderTopWidth: 3,
    borderTopColor: colors.accent,
  },
  historyCard: {
    gap: spacing.sm,
  },
  empty: {
    marginTop: spacing.xs,
  },
});
