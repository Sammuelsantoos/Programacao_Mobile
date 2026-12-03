import { StyleSheet } from 'react-native';
import { color, font } from './tokens';

export const layout = StyleSheet.create({
  fill: { flex: 1 },
  safe: { flex: 1, backgroundColor: color.background },
  between: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', gap: 8 },
  row: { flexDirection: 'row', gap: 8, alignItems: 'center' },
  wrap: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
});

export const typography = StyleSheet.create({
  title: { fontSize: 28, color: color.navy, fontFamily: font.heading, letterSpacing: -0.7 },
  sectionTitle: { fontSize: 15, fontFamily: font.heading, color: color.navy },
  text: { color: color.text, fontSize: 14, lineHeight: 21, fontFamily: font.body },
  muted: { color: color.muted, fontSize: 12, lineHeight: 18, fontFamily: font.body },
  eyebrow: { color: color.blue, fontSize: 10, fontFamily: font.strong, letterSpacing: 1.2 },
});
