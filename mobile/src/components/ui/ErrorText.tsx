import { StyleSheet, Text } from 'react-native';
import { color } from '../../theme/tokens';

export function ErrorText({ error }: { error?: string }) {
  if (!error) return null;
  return <Text accessibilityRole="alert" style={styles.error}>{error}</Text>;
}

const styles = StyleSheet.create({
  error: { padding: 12, color: color.red, backgroundColor: color.rose, borderRadius: 8, fontSize: 13 },
});
