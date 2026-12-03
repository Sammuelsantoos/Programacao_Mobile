import type React from 'react';
import { StyleSheet, View, type ViewStyle } from 'react-native';
import { color } from '../../theme/tokens';

export function Card({ children, style }: React.PropsWithChildren<{ style?: ViewStyle }>) {
  return <View style={[cardStyle, style]}>{children}</View>;
}

const styles = StyleSheet.create({
  card: { backgroundColor: color.white, borderRadius: 11, borderWidth: 1, borderColor: color.line, padding: 16, gap: 12, minWidth: 0 },
});

export const cardStyle = styles.card;
