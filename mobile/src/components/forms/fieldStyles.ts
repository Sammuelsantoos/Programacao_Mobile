import { StyleSheet } from 'react-native';
import { color, font } from '../../theme/tokens';

export const fieldStyles = StyleSheet.create({
  container: { gap: 6 },
  label: { fontSize: 12, color: color.navy, fontFamily: font.medium },
  control: {
    minHeight: 46,
    paddingVertical: 10,
    paddingHorizontal: 12,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#e2e8f1',
    backgroundColor: color.white,
    color: color.text,
    fontSize: 14,
    fontFamily: font.body,
  },
});
