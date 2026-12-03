import { StyleSheet, Text, View } from 'react-native';
import { LogoMark } from './Icon';
import { color, font } from '../../theme/tokens';
import { layout } from '../../theme/styles';

export function Brand({ dark = false, tagline = false }: { dark?: boolean; tagline?: boolean }) {
  return <View accessibilityLabel="IntegraSUS" style={styles.brand}>
    <LogoMark size={38} dark={dark} />
    <View>
      <View style={layout.row}>
        <Text style={[styles.brandText, dark && { color: color.white }]}>Integra<Text style={styles.brandSuffix}>SUS</Text></Text>
        <View style={styles.logoDot} />
      </View>
      {tagline && <Text style={[styles.brandTagline, dark && { color: '#a1c2ef' }]}>CUIDADO QUE CONECTA</Text>}
    </View>
  </View>;
}

const styles = StyleSheet.create({
  brand: { flexDirection: 'row', alignItems: 'center', gap: 9 },
  logoDot: { width: 5, height: 5, borderRadius: 3, backgroundColor: '#56d4ae', marginLeft: -5, marginTop: -12 },
  brandText: { color: color.navy, fontSize: 23, fontFamily: font.heading, letterSpacing: -1 },
  brandSuffix: { fontFamily: font.medium },
  brandTagline: { fontFamily: font.strong, fontSize: 7, letterSpacing: 1.85, color: color.muted },
});
