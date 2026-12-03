import { useState } from 'react';
import { Text, View } from 'react-native';
import { PrescriptionTable } from './PrescriptionTable';
import { SearchToolbar } from '../../components/forms/SearchToolbar';
import { Heading } from '../../components/layout/Heading';
import { Button } from '../../components/ui/Button';
import { ErrorText } from '../../components/ui/ErrorText';
import { statuses } from '../../domain/recipes';
import { matchesSearch } from '../../domain/search';
import type { Recipe, User } from '../../domain/types';
import { useOperation } from '../../hooks/useOperation';
import { exportPrescriptionsCsv } from '../../services/prescriptionDocuments';
import { layout, typography } from '../../theme/styles';

export function HistoryScreen({ user, recipes, onOpen, onPrimary }: {
  user: User; recipes: Recipe[]; onOpen: (recipe: Recipe) => void; onPrimary: () => void;
}) {

  const [query, setQuery] = useState('');
  const [filter, setFilter] = useState('Todas');
  const [page, setPage] = useState(1);
  const { busy, error, run } = useOperation();
  const doctor = user.perfil === 'medico';
  const filtered = recipes.filter(recipe => (filter === 'Todas' || statuses[recipe.status] === filter) && matchesSearch(query, recipe.paciente_nome, recipe.paciente_cpf, recipe.codigo_retirada, recipe.medico_nome));
  const pages = Math.max(1, Math.ceil(filtered.length / 8));
  const visiblePage = Math.min(page, pages);
  
  return (
   <>
    <Heading title={doctor ? 'Minhas receitas' : 'Histórico de receitas'}
      subtitle={doctor ? 'Acompanhe as prescrições emitidas por você e suas retiradas.' : 'Cada prescrição, do primeiro cuidado à última retirada.'}
      action={<View style={layout.wrap}>
        <Button label="Exportar CSV" icon="download" disabled={!filtered.length} busy={busy} onPress={() => { void run(() => exportPrescriptionsCsv(filtered)); }} />
        <Button label={doctor ? 'Nova receita' : 'Dispensar receita'} icon={doctor ? 'prescription' : 'pill'} primary onPress={onPrimary} />
      </View>} />

    <SearchToolbar label="Buscar receita" placeholder="Buscar por paciente, CPF, código ou médico…" query={query}
      onQuery={value => { setPage(1); setQuery(value); }}
      filter={{ options: ['Todas', ...Object.values(statuses)], current: filter, onChange: value => { setPage(1); setFilter(value); } }} />

    <ErrorText error={error} />

    <PrescriptionTable rows={filtered.slice((visiblePage - 1) * 8, visiblePage * 8)} onOpen={onOpen}
      footer={<View style={layout.wrap}>
        <Text style={[typography.muted, layout.fill]}>{filtered.length} receita(s) · Página {visiblePage} de {pages}</Text>
        {pages > 1 && <>
          <Button label="Anterior" disabled={visiblePage === 1} onPress={() => setPage(visiblePage - 1)} />
          <Button label="Próxima" disabled={visiblePage === pages} onPress={() => setPage(visiblePage + 1)} />
        </>}
      </View>} />
  </>
  );
}