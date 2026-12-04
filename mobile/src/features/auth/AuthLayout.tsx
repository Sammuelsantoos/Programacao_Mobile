import type React from 'react';
import { KeyboardAvoidingView, Platform, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { Brand } from '../../components/ui/Brand';
import { Icon } from '../../components/ui/Icon';
import type { Role } from '../../domain/profiles';
import { useLayout } from '../../hooks/useLayout';
import { layout } from '../../theme/styles';
import { color, font } from '../../theme/tokens';

export function AuthLayout({ role, onHome, children }: React.PropsWithChildren<{ role: Role; onHome: () => void }>) {
  const { tablet, width } = useLayout();
  const doctor = role === 'medico';
  const brand = (dark: boolean) => <Pressable accessibilityRole="button" accessibilityLabel="IntegraSUS, voltar ao login" onPress={onHome}>
    <Brand dark={dark} tagline />
  </Pressable>;
  return <KeyboardAvoidingView style={styles.root} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
    <ScrollView keyboardShouldPersistTaps="handled" contentContainerStyle={[styles.scroll, tablet && styles.columns]}>
      {tablet && <View style={styles.story}>
        {brand(true)}
        <View style={styles.storyBody}>
          <Text style={styles.blueEyebrow}>TECNOLOGIA A SERVIÇO DO CUIDADO</Text>
          <Text style={styles.storyTitle}>Conectando receitas.{'\n'}Cuidando de pessoas.</Text>
          <Text style={styles.storyText}>Do consultório à farmácia, cada profissional tem seu espaço para fazer o cuidado acontecer.</Text>
          <View style={styles.art}>
            <View style={styles.floating}>
              <View style={styles.artIcon}><Icon name={doctor ? 'prescription' : 'pill'} tint="white" size={22} /></View>
              <Text style={styles.artText}>{doctor ? 'Seu consultório conectado' : 'Sua farmácia conectada'}</Text>
              <View style={styles.artLine} /><View style={[styles.artLine, { width: '62%' }]} />
            </View>
            <View style={[styles.verified, width < 930 && styles.verifiedNarrow]}>
              <Icon name="shield" size={16} tint={color.green} />
              <Text style={styles.verifiedText}>O acesso certo para cada cuidado</Text>
            </View>
          </View>
        </View>
        <View style={layout.row}><Icon name="heart" size={14} tint="#a1c0ec" />
          <Text style={styles.storyFoot}>Feito para quem cuida de pessoas.</Text>
        </View>
      </View>}
      <View style={styles.formSide}>
        <View style={styles.formBox}>
          {!tablet && <View style={styles.mobileBrand}>{brand(false)}</View>}
          {children}
        </View>
      </View>
    </ScrollView>
  </KeyboardAvoidingView>;
}

export function AuthFooter({ children }: React.PropsWithChildren) {
  return <View style={styles.footer}>{children}</View>;
}

export function AuthLink({ label, onPress }: { label: string; onPress: () => void }) {
  return <Pressable accessibilityRole="link" onPress={onPress} style={styles.authLink}>
    <Text style={styles.linkText}>{label}</Text>
  </Pressable>;
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: color.white },
  scroll: { flexGrow: 1 },
  columns: { flexDirection: 'row' },
  story: { flex: 1, backgroundColor: '#084fbb', justifyContent: 'space-between', paddingHorizontal: '6%', paddingVertical: 55 },
  storyBody: { gap: 18, paddingVertical: 38 },
  blueEyebrow: { fontFamily: font.strong, fontSize: 10, letterSpacing: 1.25, color: '#a9c6f1' },
  storyTitle: { color: color.white, fontFamily: font.heading, fontSize: 43, lineHeight: 55, letterSpacing: -1.7 },
  storyText: { color: '#b7d0f2', fontFamily: font.body, lineHeight: 24, fontSize: 13, maxWidth: 350 },
  storyFoot: { color: '#a1c0ec', fontFamily: font.body, fontSize: 10 },
  formSide: { flex: 1, justifyContent: 'center', alignItems: 'center', paddingHorizontal: 25, paddingVertical: 30 },
  formBox: { width: '100%', maxWidth: 360, gap: 14 },
  mobileBrand: { marginBottom: 17, alignItems: 'flex-start' },
  art: { height: 156, marginTop: 22, justifyContent: 'center', maxWidth: 410 },
  floating: { padding: 16, gap: 10, width: 200, borderRadius: 11, transform: [{ rotate: '-5deg' }], borderWidth: 1,
    borderColor: '#ffffff33', backgroundColor: '#ffffff12' },
  artIcon: { width: 39, height: 39, borderRadius: 9, backgroundColor: '#ffffff22', justifyContent: 'center', alignItems: 'center' },
  artText: { color: color.white, fontFamily: font.strong, fontSize: 12 },
  artLine: { height: 4, width: '85%', borderRadius: 3, backgroundColor: '#ffffff25' },
  verified: { position: 'absolute', left: 167, bottom: 14, backgroundColor: '#dcfff4',
    flexDirection: 'row', gap: 8, alignItems: 'center', borderRadius: 9, paddingHorizontal: 12, minHeight: 44 },
  verifiedNarrow: { left: 109 },
  verifiedText: { color: color.green, fontFamily: font.body, fontSize: 10 },
  footer: { borderTopWidth: 1, borderColor: color.line, paddingTop: 14, marginTop: 7, gap: 8 },
  authLink: { alignItems: 'center', justifyContent: 'center', minHeight: 38 },
  linkText: { color: color.blue, fontFamily: font.medium, fontSize: 12, textAlign: 'center' },
});
