import { useState } from 'react';
import { Pressable, Text, View } from 'react-native';
import { Field } from './Field';
import { fieldStyles } from './fieldStyles';
import { cardStyle } from '../ui/Card';
import { Empty } from '../ui/Empty';
import { Icon } from '../ui/Icon';
import { Sheet } from '../layout/Sheet';
import { normalize } from '../../domain/formatters';
import { layout, typography } from '../../theme/styles';

export type Choice = { id: number; title: string; subtitle?: string };
export function Select({ label, choices, value, onChange, hiddenLabel, searchable = true }: {
  label: string; choices: Choice[]; value?: number; onChange: (value: number) => void; hiddenLabel?: boolean; searchable?: boolean;
}) {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState('');
  const selected = choices.find(choice => choice.id === value);
  const matching = choices.filter(choice => normalize(`${choice.title} ${choice.subtitle || ''}`).includes(normalize(query)));
  return <View style={fieldStyles.container}>
    {!hiddenLabel && <Text style={fieldStyles.label}>{label}</Text>}
    <Pressable accessibilityRole="button" accessibilityLabel={`${label}: ${selected?.title || 'Selecionar'}`}
      onPress={() => { setQuery(''); setOpen(true); }} style={[fieldStyles.control, layout.between]}>
      <Text style={[layout.fill, selected ? typography.text : typography.muted]}>{selected?.title || 'Selecionar'}</Text>
      <Icon name="down" size={17} />
    </Pressable>
    {open && <Sheet title={label} onClose={() => setOpen(false)}>
      {searchable && <Field label="Buscar" startIcon="search" value={query} onChangeText={setQuery} placeholder="Digite para filtrar" />}
      {!matching.length && <Empty text="Nenhuma opção encontrada." />}
      {matching.map(choice => <Pressable key={choice.id} accessibilityRole="button"
        accessibilityState={{ selected: choice.id === value }} style={[cardStyle, layout.between]}
        onPress={() => { onChange(choice.id); setOpen(false); }}>
        <View style={layout.fill}>
          <Text style={typography.sectionTitle}>{choice.title}</Text>
          {choice.subtitle && <Text style={typography.muted}>{choice.subtitle}</Text>}
        </View>
        <Icon name={choice.id === value ? 'check' : 'chevron'} />
      </Pressable>)}
    </Sheet>}
  </View>;
}
