import { Pressable, StyleSheet, Text, View } from 'react-native';
import { workspaceRoutes } from '../navigation/routes';
import { Avatar } from '../../components/data-display/Avatar';
import { Brand } from '../../components/ui/Brand';
import { Icon } from '../../components/ui/Icon';
import { registration } from '../../domain/formatters';
import { profiles, type Screen } from '../../domain/profiles';
import type { User } from '../../domain/types';
import { useLayout } from '../../hooks/useLayout';
import { layout, typography } from '../../theme/styles';
import { color, font } from '../../theme/tokens';

type Props = {
  user: User;
  screen: Screen;
  hasStockAlerts: boolean;
  onHome: () => void;
  onAccount: () => void;
  onStockAlerts: () => void;
};

export function WorkspaceHeader({ user, screen, hasStockAlerts, onHome, onAccount, onStockAlerts }: Props) {
  const { tablet, desktop } = useLayout();
  const profile = profiles[user.perfil];

  return <View style={[styles.header, tablet && styles.headerWide]}>
      <View style={[layout.row, layout.fill]}>
        <Pressable accessibilityRole="button" accessibilityLabel="IntegraSUS, início" onPress={onHome}><Brand /></Pressable>
        {tablet && <View style={[layout.row, { marginLeft: 13 }]}>
          <Text style={typography.muted}>Workspace</Text><Icon name="chevron" size={12} tint={color.muted} />
          <Text style={typography.text}>{workspaceRoutes[screen].title}</Text>
        </View>}
      </View>
      <View style={layout.row}>
        {desktop && <View style={[layout.row, { marginRight: 9 }]}><View style={styles.online} /><Text style={typography.muted}>Conectado ao servidor</Text></View>}
        {user.perfil === 'farmaceutico' && <Pressable accessibilityRole="button" accessibilityLabel="Ver alertas de estoque"
          onPress={onStockAlerts} style={styles.account}>
          <Icon name="bell" tint={color.muted} />
          {hasStockAlerts && <View style={styles.notification} />}
        </Pressable>}
        <Pressable accessibilityRole="button" accessibilityLabel="Abrir minha conta" onPress={onAccount} style={styles.account}>
          <Avatar name={user.nome} />
          {tablet && <View><Text style={styles.userName}>{user.nome}</Text><Text style={typography.muted}>{profile.label} · {registration(user)}</Text></View>}
          {tablet && <Icon name="down" size={14} tint={color.muted} />}
        </Pressable>
      </View>
    </View>;
}

const styles = StyleSheet.create({
  header: { backgroundColor: color.white, minHeight: 69, paddingVertical: 8, paddingHorizontal: 18, flexDirection: 'row',
    alignItems: 'center', justifyContent: 'space-between', borderBottomWidth: 1, borderBottomColor: color.line },
  headerWide: { minHeight: 83, paddingHorizontal: 38 },
  account: { minHeight: 44, minWidth: 44, justifyContent: 'center', alignItems: 'center', flexDirection: 'row', gap: 8 },
  userName: { fontFamily: font.strong, color: color.navy, fontSize: 12 },
  online: { width: 6, height: 6, borderRadius: 5, backgroundColor: '#26bb8e' },
  notification: { backgroundColor: '#ffb254', width: 6, height: 6, borderRadius: 4, position: 'absolute', top: 9, right: 12 },
});
