import type React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { useLayout } from '../../hooks/useLayout';
import { layout, typography } from '../../theme/styles';

export function Heading({ title, subtitle, action }: { title: string; subtitle?: string; action?: React.ReactNode }) {
  const { tablet } = useLayout();
  return <View style={[styles.heading, tablet && action ? layout.between : null]}>
    <View style={tablet && action ? layout.fill : undefined}>
      <Text accessibilityRole="header" style={typography.title}>{title}</Text>
      {subtitle && <Text style={[typography.muted, { marginTop: 5 }]}>{subtitle}</Text>}
    </View>
    {action}
  </View>;
}

const styles = StyleSheet.create({
  heading: { gap: 12, marginBottom: 6 },
});
