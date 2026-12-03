import type React from 'react';
import { KeyboardAvoidingView, Platform, RefreshControl, ScrollView, StyleSheet, type ViewStyle } from 'react-native';
import { useLayout } from '../../hooks/useLayout';
import { layout } from '../../theme/styles';
import { color } from '../../theme/tokens';

export function Page({ children, onRefresh, refreshing = false, contentStyle }: React.PropsWithChildren<{
  onRefresh?: () => void; refreshing?: boolean; contentStyle?: ViewStyle;
}>) {
  const { tablet, desktop } = useLayout();
  return <KeyboardAvoidingView style={layout.fill} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
    <ScrollView keyboardShouldPersistTaps="handled"
      contentContainerStyle={[styles.page, tablet && styles.pageWide, desktop && styles.pageDesktop, contentStyle]}
      refreshControl={onRefresh && Platform.OS !== 'web' ? <RefreshControl refreshing={refreshing} onRefresh={onRefresh} tintColor={color.blue} /> : undefined}>
      {children}
    </ScrollView>
  </KeyboardAvoidingView>;
}

const styles = StyleSheet.create({
  page: { padding: 18, gap: 16, paddingBottom: 34, width: '100%', maxWidth: 1400, alignSelf: 'center' },
  pageWide: { padding: 26, paddingBottom: 38, gap: 20 },
  pageDesktop: { paddingHorizontal: 38, paddingTop: 27 },
});
