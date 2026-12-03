import { StyleSheet, Text, View } from 'react-native';
import { font } from '../../theme/tokens';

const avatarColors = [['#e4efed', '#317280'], ['#f0eafb', '#8666b1'], ['#e9f1ff', '#4a78b9'], ['#fbeaf3', '#ae7491'], ['#fff0e4', '#a77957']];

export function Avatar({ name, id = 0 }: { name: string; id?: number }) {
  const parts = name.trim().replace(/^Dra?\.?\s+/i, '').split(/\s+/);
  const initials = parts.length === 1 ? parts[0].slice(0, 2) : parts[0][0] + parts[parts.length - 1][0];
  const [backgroundColor, ink] = avatarColors[id % avatarColors.length];
  return <View style={[styles.avatar, { backgroundColor }]}><Text style={[styles.initials, { color: ink }]}>{initials.toUpperCase()}</Text></View>;
}

const styles = StyleSheet.create({
  avatar: { width: 33, height: 33, borderRadius: 17, alignItems: 'center', justifyContent: 'center' },
  initials: { fontFamily: font.strong, fontSize: 11 },
});
