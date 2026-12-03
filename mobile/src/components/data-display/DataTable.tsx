import type React from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { Icon } from '../ui/Icon';
import { color, font } from '../../theme/tokens';

type Column = { label: string; width: number };
export function DataTable({ columns, children, footer }: React.PropsWithChildren<{ columns: Column[]; footer?: React.ReactNode }>) {
  const minimum = columns.reduce((total, col) => total + col.width, 0);
  return <View style={styles.table}>
    <ScrollView horizontal showsHorizontalScrollIndicator contentContainerStyle={{ flexGrow: 1 }}>
      <View style={{ flexGrow: 1, minWidth: minimum }}>
        <View style={[styles.row, styles.head]}>
          {columns.map(col => <Text key={col.label} style={[styles.columnName, { width: col.width, flexGrow: 1 }]}>{col.label}</Text>)}
        </View>
        {children}
      </View>
    </ScrollView>
    {footer && <View style={styles.footer}>{footer}</View>}
  </View>;
}

export function TableRow({ children }: React.PropsWithChildren) {
  return <View style={styles.row}>{children}</View>;
}

export function TableCell({ children, width }: React.PropsWithChildren<{ width: number }>) {
  return <View style={{ width, flexGrow: 1, paddingHorizontal: 10, minWidth: 0 }}>{children}</View>;
}

export function TableRowAction({ label, onPress, edit }: { label: string; onPress: () => void; edit?: boolean }) {
  return <Pressable accessibilityRole="button" accessibilityLabel={label} onPress={onPress} style={styles.action}>
    <Icon name={edit ? 'edit' : 'chevron'} size={15} />
  </Pressable>;
}

const styles = StyleSheet.create({
  table: { backgroundColor: color.white, borderRadius: 10, borderWidth: 1, borderColor: color.line, overflow: 'hidden' },
  row: { flexDirection: 'row', alignItems: 'center', minHeight: 61, borderBottomWidth: 1, borderBottomColor: color.line },
  head: { minHeight: 35, backgroundColor: '#fafbfd' },
  columnName: { fontFamily: font.strong, fontSize: 10, color: color.muted, paddingHorizontal: 10, textTransform: 'uppercase' },
  action: { width: 38, height: 40, borderRadius: 7, borderWidth: 1, borderColor: color.line, alignItems: 'center', justifyContent: 'center' },
  footer: { padding: 12 },
});
