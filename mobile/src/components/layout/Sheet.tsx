import type React from 'react';
import { KeyboardAvoidingView, Modal, Platform, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { IconButton } from '../ui/IconButton';
import { layout, typography } from '../../theme/styles';
import { color } from '../../theme/tokens';

export function Sheet({ title, children, onClose }: React.PropsWithChildren<{ title: string; onClose: () => void }>) {
  return <Modal transparent animationType="fade" onRequestClose={onClose}>
    <SafeAreaView style={styles.overlay}>
      <Pressable accessibilityElementsHidden importantForAccessibility="no-hide-descendants" onPress={onClose}
        style={StyleSheet.absoluteFill} />
      <View accessibilityViewIsModal style={styles.sheet}>
        <View style={styles.sheetHeader}>
          <Text accessibilityRole="header" style={[typography.sectionTitle, layout.fill]}>{title}</Text>
          <IconButton icon="close" label="Fechar" onPress={onClose} hitSlop={10} />
        </View>
        <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : undefined} style={styles.sheetBody}>
          <ScrollView keyboardShouldPersistTaps="handled" contentContainerStyle={styles.sheetContent}>{children}</ScrollView>
        </KeyboardAvoidingView>
      </View>
    </SafeAreaView>
  </Modal>;
}

const styles = StyleSheet.create({
  sheetHeader: { flexDirection: 'row', alignItems: 'center', paddingVertical: 8, paddingHorizontal: 18, borderBottomWidth: 1, borderColor: color.line, backgroundColor: color.white },
  overlay: { flex: 1, backgroundColor: '#11274475', justifyContent: 'center', alignItems: 'center', padding: 16 },
  sheet: { width: '100%', maxWidth: 550, maxHeight: '91%', backgroundColor: color.white, borderRadius: 15, overflow: 'hidden' },
  sheetBody: { flexShrink: 1 },
  sheetContent: { padding: 22, gap: 14 },
});
