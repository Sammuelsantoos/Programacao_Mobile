import { StyleSheet, Text, TextInput, View, type TextInputProps } from 'react-native';
import { fieldStyles } from './fieldStyles';
import { Icon, type IconName } from '../ui/Icon';
import { IconButton } from '../ui/IconButton';
import { color } from '../../theme/tokens';

export function Field({ label, hiddenLabel, startIcon, end, ...props }: TextInputProps & {
  label: string; hiddenLabel?: boolean; startIcon?: IconName; end?: { label: string; icon: IconName; onPress: () => void };
}) {
  return <View style={fieldStyles.container}>
    {!hiddenLabel && <Text style={fieldStyles.label}>{label}</Text>}
    <View>
      <TextInput accessibilityLabel={label} placeholderTextColor="#8a98ac" {...props}
        style={[fieldStyles.control, props.multiline && styles.multiline, startIcon && styles.withStart, end && styles.withEnd, props.style]} />
      {startIcon && <View pointerEvents="none" style={styles.fieldStart}><Icon name={startIcon} size={17} tint={color.muted} /></View>}
      {end && <IconButton label={end.label} icon={end.icon} onPress={end.onPress} size={16} tint={color.muted} style={styles.fieldEnd} />}
    </View>
  </View>;
}

const styles = StyleSheet.create({
  withStart: { paddingLeft: 39 },
  withEnd: { paddingRight: 46 },
  fieldStart: { position: 'absolute', left: 13, top: 0, bottom: 0, justifyContent: 'center' },
  fieldEnd: { position: 'absolute', right: 1, top: 1 },
  multiline: { minHeight: 82, textAlignVertical: 'top' },
});
