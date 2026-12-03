import { StyleSheet, View } from 'react-native';
import { Field } from './Field';
import { Select } from './Select';
import { useLayout } from '../../hooks/useLayout';
import { layout } from '../../theme/styles';

export function SearchToolbar({ label, placeholder, query, onQuery, filter }: {
  label: string; placeholder: string; query: string; onQuery: (value: string) => void;
  filter?: { options: string[]; current: string; onChange: (value: string) => void };
}) {
  const { tablet } = useLayout();
  return <View style={[styles.lookupFields, tablet && layout.row]}>
    <View style={tablet && layout.fill}>
      <Field label={label} hiddenLabel startIcon="search" placeholder={placeholder} value={query} onChangeText={onQuery} />
    </View>
    {filter && <View style={tablet && styles.filterWidth}>
      <Select label="Filtrar resultados" hiddenLabel searchable={false}
        choices={filter.options.map((title, id) => ({ id, title }))}
        value={filter.options.indexOf(filter.current)} onChange={id => filter.onChange(filter.options[id])} />
    </View>}
  </View>;
}

const styles = StyleSheet.create({
  lookupFields: { gap: 10 },
  filterWidth: { width: 168 },
});
