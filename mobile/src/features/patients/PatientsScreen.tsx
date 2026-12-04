import { useState } from 'react';
import { PatientTable } from './PatientTable';
import { SearchToolbar } from '../../components/forms/SearchToolbar';
import { Heading } from '../../components/layout/Heading';
import { Button } from '../../components/ui/Button';
import { maskedCpf } from '../../domain/formatters';
import { matchesSearch } from '../../domain/search';
import type { Patient, Recipe } from '../../domain/types';

export function PatientsScreen({ rows, recipes, onEdit }: { rows: Patient[]; recipes: Recipe[]; onEdit: (patient?: Patient) => void }) {
  const [query, setQuery] = useState('');
  const filtered = rows.filter(patient => matchesSearch(query, patient.nome, patient.cpf, maskedCpf(patient.cpf)));
  return <>
    <Heading title="Pacientes" subtitle="Pessoas no centro. Informações sempre à mão."
      action={<Button label="Novo paciente" icon="plus" primary onPress={() => onEdit()} />} />
    <SearchToolbar label="Buscar paciente" placeholder="Buscar paciente por nome ou CPF…" query={query} onQuery={setQuery} />
    <PatientTable rows={filtered} recipes={recipes} onEdit={onEdit} />
  </>;
}
