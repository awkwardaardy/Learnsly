import { StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Text from '../components/Text';
import Button from '../components/Button';
import Card from '../components/Card';
import { colors, spacing } from '../lib/theme';

export default function ProfileScreen() {
  return (
    <SafeAreaView style={styles.container}>
      <Text variant="heading">Profile</Text>
      <Text variant="body" color="textSecondary" style={styles.subtitle}>
        Your account and settings.
      </Text>

      <Card style={styles.card}>
        <Text variant="label" color="accent">
          DISPLAY NAME
        </Text>
        <Text variant="subheading" style={styles.name}>
          Shain Kahn
        </Text>
      </Card>

      <Card style={styles.card}>
        <Text variant="label" color="accent">
          SETTINGS
        </Text>
        <Button
          label="Reset Progress"
          onPress={() => {}}
          variant="ghost"
          style={styles.resetButton}
        />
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
    marginBottom: spacing.md,
    gap: spacing.xs,
  },
  name: {
    marginTop: spacing.xs,
  },
  resetButton: {
    alignSelf: 'flex-start',
    paddingHorizontal: 0,
  },
});
