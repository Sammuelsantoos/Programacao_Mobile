import { Pressable, StyleSheet, Text, View } from 'react-native';
import { isWorkspaceScreen, workspaceRoutes } from '../navigation/routes';
import { Icon } from '../../components/ui/Icon';
import type { Screen } from '../../domain/profiles';
import { useLayout } from '../../hooks/useLayout';
import { color, font } from '../../theme/tokens';

type Props = { routes: string[]; screen: Screen; onNavigate: (screen: Screen) => void };

export function BottomNavigation({ routes, screen, onNavigate }: Props) {
  const { tablet } = useLayout();
  return <View accessibilityRole="tablist" accessibilityLabel="Telas principais" style={[styles.tabs, tablet && styles.tabsWide]}>
      {routes.filter(isWorkspaceScreen).map(key => {
        const { label, icon } = workspaceRoutes[key];
        const active = key === screen;
        return <Pressable key={key} accessibilityRole="tab" accessibilityState={{ selected: active }}
          onPress={() => onNavigate(key)} style={[styles.tab, tablet && styles.tabWide, active && styles.activeTab]}>
          <Icon name={icon} tint={active ? color.blue : color.muted} />
          <Text style={[styles.tabLabel, active && styles.activeLabel]}>{label}</Text>
        </Pressable>;
      })}
    </View>;
}

const styles = StyleSheet.create({
  tabs: { flexDirection: 'row', gap: 4, minHeight: 64, padding: 6, backgroundColor: color.white, borderTopWidth: 1, borderTopColor: color.line },
  tabsWide: { justifyContent: 'center', gap: 17, minHeight: 77, paddingVertical: 10 },
  tab: { flexGrow: 1, flexShrink: 1, flexBasis: 0, minHeight: 51, alignItems: 'center', justifyContent: 'center',
    borderRadius: 8, gap: 4, paddingHorizontal: 3 },
  tabWide: { flexGrow: 0, flexShrink: 0, flexBasis: 100 },
  tabLabel: { color: color.muted, fontSize: 11, fontFamily: font.medium, textAlign: 'center' },
  activeTab: { backgroundColor: color.soft },
  activeLabel: { color: color.blue, fontFamily: font.strong },
});
