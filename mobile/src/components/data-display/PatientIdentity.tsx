import { StyleSheet, Text, View, type StyleProp, type TextStyle, type ViewStyle } from 'react-native';
import { Avatar } from './Avatar';
import { maskedCpf } from '../../domain/formatters';
import { layout, typography } from '../../theme/styles';
import { color, font } from '../../theme/tokens';

type Props = {
  name: string;
  cpf?: string;
  id: number;
  subtitle?: string;
  nameStyle?: StyleProp<TextStyle>;
  style?: StyleProp<ViewStyle>;
};

export function PatientIdentity({ name, cpf, id, subtitle, nameStyle = styles.name, style }: Props) {
  return <View style={[layout.row, style]}>
    <Avatar name={name} id={id} />
    <View style={layout.fill}>
      <Text style={nameStyle}>{name}</Text>
      <Text style={typography.muted}>CPF {maskedCpf(cpf)}{subtitle && ` · ${subtitle}`}</Text>
    </View>
  </View>;
}

const styles = StyleSheet.create({
  name: { color: color.navy, fontFamily: font.strong, fontSize: 12 },
});
