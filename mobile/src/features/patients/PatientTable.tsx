import { Text } from 'react-native';
import { DataTable, TableCell, TableRow, TableRowAction } from '../../components/data-display/DataTable';
import { PatientIdentity } from '../../components/data-display/PatientIdentity';
import { Empty } from '../../components/ui/Empty';
import { typography } from '../../theme/styles';
import { Button } from '../../components/ui/Button';
import type { Patient, Recipe } from '../../domain/types';

export function PatientTable({ rows, recipes, onEdit }: { rows: Patient[]; recipes: Recipe[]; onEdit: (patient?: Patient) => void }) {
  if (!rows.length) return <Empty text="Nenhum paciente encontrado." />;
  return <DataTable columns={[
    { label: 'Paciente', width: 220 }, { label: 'Data de nascimento', width: 138 }, { label: 'Telefone', width: 140 },
    { label: 'Receitas', width: 82 }, { label: 'Ações', width: 58 },
  ]} footer={<Button label="Cadastrar paciente" icon="plus" onPress={() => onEdit()} />}>
    {rows.map(patient => <TableRow key={patient.id}>
      <TableCell width={220}><PatientIdentity name={patient.nome} cpf={patient.cpf} id={patient.id} /></TableCell>
      <TableCell width={138}><Text style={typography.muted}>{patient.data_nascimento?.split('-').reverse().join('/') || '—'}</Text></TableCell>
      <TableCell width={140}><Text style={typography.muted}>{patient.telefone || '—'}</Text></TableCell>
      <TableCell width={82}><Text style={typography.text}>{recipes.filter(recipe => recipe.paciente_id === patient.id).length}</Text></TableCell>
      <TableCell width={58}><TableRowAction edit label={`Editar ${patient.nome}`} onPress={() => onEdit(patient)} /></TableCell>
    </TableRow>)}
  </DataTable>;
}
