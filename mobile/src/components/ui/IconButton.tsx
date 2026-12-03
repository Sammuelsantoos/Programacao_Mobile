import { Pressable, StyleSheet, type PressableProps, type StyleProp, type ViewStyle } from 'react-native';
import { Icon, type IconName } from './Icon';

type Props = Omit<PressableProps, 'style' | 'accessibilityLabel'> & {
  label: string;
  icon: IconName;
  size?: number;
  tint?: string;
  style?: StyleProp<ViewStyle>;
};

export function IconButton({ label, icon, size, tint, style, ...props }: Props) {
  return <Pressable {...props} accessibilityRole="button" accessibilityLabel={label} style={[styles.button, style]}>
    <Icon name={icon} size={size} tint={tint} />
  </Pressable>;
}

const styles = StyleSheet.create({
  button: { minWidth: 44, minHeight: 44, alignItems: 'center', justifyContent: 'center' },
});
