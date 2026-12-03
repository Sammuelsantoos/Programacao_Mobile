import { StyleSheet, Text } from 'react-native';
import { Card } from './Card';
import { Icon } from './Icon';
import { typography } from '../../theme/styles';

export function Empty({ text }: { text: string }) {
  return <Card style={styles.empty}><Icon name="search" /><Text style={typography.muted}>{text}</Text></Card>;
}

const styles = StyleSheet.create({
  empty: { alignItems: 'center', justifyContent: 'center', minHeight: 88 },
});
