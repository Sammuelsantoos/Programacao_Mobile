import { StyleSheet, Text, View } from 'react-native';
import { Icon } from '../../components/ui/Icon';
import { registration } from '../../domain/formatters';
import type { User } from '../../domain/types';
import { layout, typography } from '../../theme/styles';
import { color } from '../../theme/tokens';

export function WorkspaceIdentity({ user }: { user: User }) {
  return <View style={layout.between}>
        <View style={[layout.row, layout.fill]}><Icon name={user.perfil === 'medico' ? 'prescription' : 'pill'} size={15} />
          <Text style={[typography.eyebrow, layout.fill]}>{user.perfil === 'medico' ? 'CONSULTÓRIO MÉDICO' : 'ÁREA DA FARMÁCIA'}</Text></View>
        <Text style={typography.muted}>{registration(user)}</Text>
      </View>;
}

export function WorkspaceFooter() {
  return <View style={[layout.wrap, styles.footer]}>
        <Text style={typography.muted}>© {new Date().getFullYear()} IntegraSUS. Cuidado em cada conexão.</Text>
        <View style={layout.row}><Icon name="shield" size={14} tint={color.muted} /><Text style={typography.muted}>Sessão autenticada · Acesso profissional</Text></View>
      </View>;
}

const styles = StyleSheet.create({
  footer: { justifyContent: 'space-between', alignItems: 'center', paddingTop: 12 },
});
