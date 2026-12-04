import type React from 'react';
import { StyleSheet, Text } from 'react-native';
import { DataTable, TableCell, TableRow, TableRowAction } from '../../components/data-display/DataTable';
import { PatientIdentity } from '../../components/data-display/PatientIdentity';
import { PrescriptionStatusBadge } from '../../components/data-display/PrescriptionStatusBadge';
import { Empty } from '../../components/ui/Empty';
import { typography } from '../../theme/styles';
import { displayDate } from '../../domain/formatters';
import type { Recipe } from '../../domain/types';
import { color, font } from '../../theme/tokens';

export function PrescriptionTable({ rows, onOpen, compact = false, footer }: {
  rows: Recipe[]; onOpen: (recipe: Recipe) => void; compact?: boolean; footer?: React.ReactNode;
}) {
  if (!rows.length) return <Empty text="Nenhuma receita por aqui." />;
  const columns = [
    { label: 'Paciente', width: 220 }, { label: 'Código', width: 92 }, { label: 'Emissão', width: 105 },
    ...(!compact ? [{ label: 'Prescritor', width: 155 }] : []),
    { label: 'Status', width: 106 }, { label: 'Ações', width: 58 },
  ];
  return <DataTable columns={columns} footer={footer}>{rows.map(recipe => {
    const name = recipe.paciente_nome || 'Paciente';
    return <TableRow key={recipe.id}>
      <TableCell width={220}><PatientIdentity name={name} cpf={recipe.paciente_cpf} id={recipe.paciente_id} /></TableCell>
      <TableCell width={92}><Text style={styles.code}>#{recipe.codigo_retirada}</Text></TableCell>
      <TableCell width={105}><Text style={typography.muted}>{displayDate(recipe.data_emissao)}</Text></TableCell>
      {!compact && <TableCell width={155}><Text style={typography.text}>{recipe.medico_nome || '—'}</Text></TableCell>}
      <TableCell width={106}><PrescriptionStatusBadge status={recipe.status} /></TableCell>
      <TableCell width={58}><TableRowAction label={`Ver receita de ${name}`} onPress={() => onOpen(recipe)} /></TableCell>
    </TableRow>;
  })}</DataTable>;
}

const styles = StyleSheet.create({
  code: { color: color.blue, fontFamily: font.strong, fontSize: 11 },
});
