import { StyleSheet, Text, View } from 'react-native';
import { Card } from '../../components/ui/Card';
import { parseDate } from '../../domain/formatters';
import type { Records } from '../../domain/types';
import { layout, typography } from '../../theme/styles';
import { color, font } from '../../theme/tokens';

export function WeeklyChart({ data }: { data: Records }) {
  const days = Array.from({ length: 7 }, (_, i) => {
    const day = new Date();
    day.setDate(day.getDate() - (6 - i));
    const sameDay = (value: string) => parseDate(value).toDateString() === day.toDateString();
    return {
      key: day.toDateString(), label: day.toLocaleDateString('pt-BR', { weekday: 'short' }).replace('.', ''),
      issued: data.receitas.filter(recipe => sameDay(recipe.data_emissao)).length,
      picked: new Set(data.retiradas.filter(withdrawal => sameDay(withdrawal.data_retirada)).map(item => item.receita_id)).size,
    };
  });
  const max = Math.max(4, ...days.flatMap(day => [day.issued, day.picked]));
  return <Card style={styles.chartCard}>
    <View style={layout.between}>
      <View style={layout.fill}><Text style={typography.sectionTitle}>Um panorama dos atendimentos</Text>
        <Text style={typography.muted}>Movimentação dos últimos 7 dias</Text></View>
      <View><Text style={[styles.legend, { color: color.blue }]}>● Emitidas</Text>
        <Text style={[styles.legend, { color: color.green }]}>● Dispensadas</Text></View>
    </View>
    <View style={layout.row}>
      <View style={styles.axis}>{[1, .75, .5, .25, 0].map(part => <Text key={part} style={styles.axisLabel}>{Math.round(part * max)}</Text>)}</View>
      <View style={styles.plot}>
        <View pointerEvents="none" style={styles.gridLines}>
          {[0, 1, 2, 3, 4].map(i => <View key={i} style={styles.gridLine} />)}
        </View>
        {days.map(day => <View key={day.key} style={styles.day} accessible
          accessibilityLabel={`${day.label}: ${day.issued} emitidas, ${day.picked} com retiradas`}>
          <View style={styles.bars}>
            <View style={[styles.bar, { height: day.issued / max * 131, backgroundColor: color.blue }]} />
            <View style={[styles.bar, { height: day.picked / max * 131, backgroundColor: '#5fc3ab' }]} />
          </View>
          <Text style={styles.axisLabel}>{day.label}</Text>
        </View>)}
      </View>
    </View>
  </Card>;
}

const styles = StyleSheet.create({
  chartCard: { minHeight: 246, padding: 19, gap: 20 },
  axis: { height: 131, justifyContent: 'space-between', marginBottom: 20 },
  axisLabel: { color: color.muted, fontFamily: font.body, fontSize: 10 },
  legend: { fontFamily: font.body, fontSize: 10 },
  plot: { flex: 1, minWidth: 0, flexDirection: 'row' },
  gridLines: { position: 'absolute', top: 0, left: 0, right: 0, height: 131, justifyContent: 'space-between' },
  gridLine: { borderBottomWidth: 1, borderColor: '#ecf0f6', borderStyle: 'dashed' },
  day: { flex: 1, alignItems: 'center', gap: 5 },
  bars: { height: 131, flexDirection: 'row', alignItems: 'flex-end', gap: 3 },
  bar: { width: 9, borderTopLeftRadius: 3, borderTopRightRadius: 3 },
});
