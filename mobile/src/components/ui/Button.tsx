import { ActivityIndicator, Pressable, StyleSheet, Text, type PressableProps, type ViewStyle } from 'react-native';
import { Icon, type IconName } from './Icon';
import { color, font } from '../../theme/tokens';

export function Button({ label, icon, primary, danger, busy, style, ...props }: Omit<PressableProps, 'style'> & {
  label: string; icon?: IconName; primary?: boolean; danger?: boolean; busy?: boolean; style?: ViewStyle;
}) {
  const tint = primary ? color.white : danger ? color.red : color.blue;
  return <Pressable {...props} accessibilityRole="button" disabled={busy || props.disabled}
    style={({ pressed }) => [styles.button, primary && styles.primary, danger && styles.danger, style, (pressed || busy || props.disabled) && styles.dim]}>
    {busy ? <ActivityIndicator color={tint} /> : icon && <Icon name={icon} size={18} tint={tint} />}
    <Text style={[styles.buttonText, { color: tint }]}>{label}</Text>
  </Pressable>;
}

const styles = StyleSheet.create({
  button: { minHeight: 46, borderRadius: 9, paddingHorizontal: 14, paddingVertical: 10, borderWidth: 1, borderColor: color.line,
    backgroundColor: color.white, flexDirection: 'row', gap: 8, alignItems: 'center', justifyContent: 'center' },
  buttonText: { fontSize: 13, fontFamily: font.strong, flexShrink: 1, textAlign: 'center' },
  primary: { backgroundColor: color.blue, borderColor: color.blue },
  danger: { backgroundColor: color.rose, borderColor: '#f3d6df' },
  dim: { opacity: 0.64 },
});
