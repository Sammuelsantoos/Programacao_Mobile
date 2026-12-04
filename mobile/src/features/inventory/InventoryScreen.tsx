import { useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { Metrics } from '../../components/data-display/Metrics';
import { SearchToolbar } from '../../components/forms/SearchToolbar';
import { Heading } from '../../components/layout/Heading';
import { Badge } from '../../components/ui/Badge';
import { Button } from '../../components/ui/Button';
import { Card } from '../../components/ui/Card';
import { Empty } from '../../components/ui/Empty';
import { Icon } from '../../components/ui/Icon';
import { isStockAtRisk, stockStatus } from '../../domain/inventory';
import { matchesSearch } from '../../domain/search';
import type { Medicine } from '../../domain/types';
import { useLayout } from '../../hooks/useLayout';
import { layout, typography } from '../../theme/styles';
import { color } from '../../theme/tokens';

export function InventoryScreen({ rows, onEdit }: { rows: Medicine[]; onEdit: (medicine?: Medicine) => void }) {
  const [query, setQuery] = useState('');
  const [filter, setFilter] = useState('Todos');
  const { tablet, desktop } = useLayout();
  const low = rows.filter(item => item.estoque > 0 && isStockAtRisk(item.estoque)).length;
  const out = rows.filter(item => item.estoque === 0).length;
  const filtered = rows.filter(item => matchesSearch(query, item.nome, item.principio_ativo, item.fabricante) &&
    (filter === 'Todos' || (filter === 'Esgotados' ? item.estoque === 0 : isStockAtRisk(item.estoque))));
  return <>
    <Heading title="Controle de estoque" subtitle="Disponibilidade organizada. Tratamentos em dia."
      action={<Button label="Cadastrar medicamento" icon="plus" primary onPress={() => onEdit()} />} />
    <Metrics items={[
      { label: 'Medicamentos', value: rows.length, icon: 'box', note: 'Catálogo cadastrado' },
      { label: 'Estoque baixo', value: low, icon: 'alert', note: 'Atenção até 10 unidades' },
      { label: 'Esgotados', value: out, icon: 'pill', note: 'Reposição necessária' },
    ]} />
    <SearchToolbar label="Buscar medicamento" placeholder="Buscar medicamento, princípio ativo ou fabricante…" query={query} onQuery={setQuery}
      filter={{ options: ['Todos', 'Estoque baixo', 'Esgotados'], current: filter, onChange: setFilter }} />
    {!filtered.length && <Empty text="Nenhum medicamento encontrado." />}
    <View style={styles.inventoryGrid}>
      {filtered.map(item => <Card key={item.id} style={desktop ? styles.stockThird : tablet ? styles.stockHalf : styles.stockFull}>
        <View style={layout.between}><View style={styles.stockIcon}><Icon name="pill" size={21} /></View>
          <Badge {...stockStatus(item.estoque)} />
        </View>
        <View><Text style={typography.sectionTitle}>{item.nome}</Text>
          <Text style={typography.muted}>{item.principio_ativo || 'Princípio ativo não informado'} · {item.dosagem}</Text></View>
        <View style={[layout.between, styles.stockBar]}><Text style={[typography.muted, layout.fill]}>{item.fabricante || 'Fabricante não informado'}</Text>
          <Text style={typography.sectionTitle}>{item.estoque} un.</Text></View>
        <Button label="Ajustar medicamento" icon="filter" onPress={() => onEdit(item)} />
      </Card>)}
    </View>
  </>;
}

const styles = StyleSheet.create({
  inventoryGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: 13 },
  stockFull: { width: '100%' },
  stockHalf: { width: '48.9%' },
  stockThird: { width: '32.3%' },
  stockIcon: { width: 39, height: 39, backgroundColor: color.soft, borderRadius: 10, justifyContent: 'center', alignItems: 'center' },
  stockBar: { padding: 11, borderRadius: 8, backgroundColor: '#f6f8fb' },
});
