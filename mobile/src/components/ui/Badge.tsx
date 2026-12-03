import { StyleSheet, Text, View } from 'react-native';
import { color, font } from '../../theme/tokens';

export type BadgeTone = 'blue' | 'green' | 'amber' | 'red';

export function Badge({ tone = 'blue', label }: { tone?: BadgeTone; label: string }) {
  const [backgroundColor, ink] = {
    blue: [color.soft, color.blue], green: [color.mint, color.green],
    amber: [color.gold, color.amber], red: [color.rose, color.red],
  }[tone];
  return <View style={[styles.badge, { backgroundColor }]}>
    <View style={[styles.badgeDot, { backgroundColor: ink }]} />
    <Text style={[styles.badgeText, { color: ink }]}>{label}</Text>
  </View>;
}

const styles = StyleSheet.create({
  badge: { alignSelf: 'flex-start', paddingHorizontal: 8, paddingVertical: 4, borderRadius: 5, flexDirection: 'row', alignItems: 'center', gap: 5 },
  badgeDot: { width: 5, height: 5, borderRadius: 3 },
  badgeText: { fontFamily: font.medium, fontSize: 10 },
});
