import { Pressable, StyleSheet, Text, View } from 'react-native';
import { Icon } from '../ui/Icon';
import { color } from '../../theme/tokens';

export function Check({ label, value, onChange }: { label: string; value: boolean; onChange: (value: boolean) => void }) {
  return <Pressable accessibilityRole="checkbox" accessibilityState={{ checked: value }}
    style={styles.check} onPress={() => onChange(!value)}>
    <View style={[styles.checkbox, value && styles.primary]}>{value && <Icon name="check" size={15} tint={color.white} />}</View>
    <Text style={styles.checkText}>{label}</Text>
  </Pressable>;
}

const styles = StyleSheet.create({
  check: { flexDirection: 'row', alignItems: 'center', gap: 9, minHeight: 44 },
  checkbox: { width: 22, height: 22, borderRadius: 5, borderWidth: 1, borderColor: color.line, alignItems: 'center', justifyContent: 'center' },
  checkText: { flex: 1, color: color.text, fontSize: 13 },
  primary: { backgroundColor: color.blue, borderColor: color.blue },
});
