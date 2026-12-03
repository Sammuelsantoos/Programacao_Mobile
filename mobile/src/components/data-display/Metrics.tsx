import { StyleSheet, Text, View } from 'react-native';
import { Defs, LinearGradient, Polygon, Polyline, Stop } from 'react-native-svg';
import { Card } from '../ui/Card';
import { DecorativeSvg } from '../ui/DecorativeSvg';
import { Icon, type IconName } from '../ui/Icon';
import { useLayout } from '../../hooks/useLayout';
import { layout, typography } from '../../theme/styles';
import { color, font } from '../../theme/tokens';

const tones = [
  ['#edf4ff', '#387adb', '0,21 10,19 19,23 29,12 39,15 49,5 65,2'],
  ['#eaf8f3', '#15997f', '0,22 12,17 23,18 34,9 44,13 54,5 65,3'],
  ['#fff7e6', '#b6781c', '0,8 11,13 20,8 33,20 42,16 54,22 65,17'],
  ['#f4effe', '#9674d7', '0,24 11,19 21,21 32,14 43,17 53,6 65,2'],
] as const;
export type SummaryMetric = { label: string; value: number; icon: IconName; note: string };
export function Metrics({ items }: { items: SummaryMetric[] }) {
  const { tablet, compact } = useLayout();
  return <View style={styles.metricGrid}>{items.map((item, index) => {
    const [backgroundColor, tint, points] = tones[index % tones.length];
    return <Card key={item.label} style={tablet ? styles.metricWide : styles.metric}>
      <View style={layout.between}><Text style={[typography.muted, layout.fill]}>{item.label}</Text><View style={[styles.metricIcon, { backgroundColor }]}>
        <Icon name={item.icon} size={18} tint={tint} /></View></View>
      <View style={layout.between}><Text style={styles.value}>{item.value.toLocaleString('pt-BR')}</Text>
        <DecorativeSvg width={compact ? 47 : 65} height={27} viewBox="0 0 65 28">
          <Defs><LinearGradient id={`metric-${index}`} x1="0" x2="0" y1="0" y2="1">
            <Stop offset={0} stopColor={tint} stopOpacity={0.16} />
            <Stop offset={1} stopColor={tint} stopOpacity={0.02} />
          </LinearGradient></Defs>
          <Polygon points={`0,28 ${points} 65,28`} fill={`url(#metric-${index})`} />
          <Polyline points={points} stroke={tint} strokeWidth={1.5} fill="none" />
        </DecorativeSvg>
      </View>
      <Text style={[typography.muted, { color: tint, fontSize: 10 }]}>{item.note}</Text>
    </Card>;
  })}</View>;
}

const styles = StyleSheet.create({
  metricGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: 12 },
  metric: { flexBasis: '46%', flexGrow: 1, minHeight: 115 },
  metricWide: { flexBasis: '20%', flexGrow: 1, minHeight: 132, padding: 19 },
  metricIcon: { width: 34, height: 34, borderRadius: 9, justifyContent: 'center', alignItems: 'center' },
  value: { color: color.navy, fontFamily: font.heading, fontSize: 29 },
});
