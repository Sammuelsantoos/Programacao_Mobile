import { useState } from 'react';
import { Field } from '../../components/forms/Field';
import { SaveDialog } from '../../components/forms/SaveDialog';
import { digits } from '../../domain/formatters';
import type { Patient } from '../../domain/types';
import { useOperation, type FailureHandler } from '../../hooks/useOperation';
import type { Api } from '../../services/api';

export function PatientForm({ api, patient, onClose, onSave, onError }: {
  api: Api; patient?: Patient; onClose: () => void;
  onSave: (patient: Patient) => void; onError: FailureHandler;
}) {
  const [nome, setName] = useState(patient?.nome || '');
  const [cpf, setCpf] = useState(patient?.cpf || '');
  const [birthday, setBirthday] = useState(patient?.data_nascimento || '');
  const [phone, setPhone] = useState(patient?.telefone || '');
  const { run, busy, error } = useOperation(onError);
  async function save() {
    const cpfValue = digits(cpf);
    if (nome.trim().length < 3 || cpfValue.length !== 11) throw new Error('Informe o nome completo e os 11 dígitos do CPF.');
    const date = new Date(`${birthday}T00:00:00Z`);
    if (birthday && (!/^\d{4}-\d{2}-\d{2}$/.test(birthday) || Number.isNaN(+date) || date.toISOString().slice(0, 10) !== birthday || date > new Date())) {
      throw new Error('Informe a data de nascimento no formato AAAA-MM-DD.');
    }
    const payload = { nome: nome.trim(), cpf: cpfValue, data_nascimento: birthday, telefone: phone.trim() };
    if (patient) {
      await api.update('pacientes', patient.id, payload);
      onSave({ ...patient, ...payload });
    } else {
      onSave(await api.create('pacientes', payload));
    }
  }

  return <SaveDialog title={patient ? 'Editar paciente' : 'Novo paciente'} onClose={onClose} busy={busy} error={error}
    submitLabel="Salvar paciente" onSubmit={() => { void run(save); }}>
    <Field label="Nome completo" value={nome} onChangeText={setName} autoComplete="name" />
    <Field label="CPF" value={cpf} onChangeText={setCpf} keyboardType="number-pad" maxLength={14} />
    <Field label="Data de nascimento (opcional)" placeholder="AAAA-MM-DD" value={birthday} onChangeText={setBirthday} maxLength={10} />
    <Field label="Telefone (opcional)" value={phone} onChangeText={setPhone} keyboardType="phone-pad" />
  </SaveDialog>;
}
