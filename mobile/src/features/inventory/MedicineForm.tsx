import { useState } from 'react';
import { Field } from '../../components/forms/Field';
import { SaveDialog } from '../../components/forms/SaveDialog';
import type { Medicine } from '../../domain/types';
import { useOperation, type FailureHandler } from '../../hooks/useOperation';
import type { Api } from '../../services/api';

export function MedicineForm({ api, medicine, onClose, onSave, onError }: {
  api: Api; medicine?: Medicine; onClose: () => void;
  onSave: (medicine: Medicine) => void; onError: FailureHandler;
}) {
  const [name, setName] = useState(medicine?.nome || '');
  const [dose, setDose] = useState(medicine?.dosagem || '');
  const [active, setActive] = useState(medicine?.principio_ativo || '');
  const [manufacturer, setManufacturer] = useState(medicine?.fabricante || '');
  const [stock, setStock] = useState(String(medicine?.estoque ?? 0));
  const { run, busy, error } = useOperation(onError);
  async function save() {
    if (!name.trim() || !dose.trim() || !/^\d+$/.test(stock) || !Number.isSafeInteger(Number(stock))) {
      throw new Error('Informe o nome, a dosagem e a quantidade inteira em estoque.');
    }
    const payload = { nome: name.trim(), dosagem: dose.trim(), principio_ativo: active.trim(), fabricante: manufacturer.trim(), estoque: Number(stock) };
    if (medicine) {
      await api.update('medicamentos', medicine.id, payload);
      onSave({ ...medicine, ...payload });
    } else {
      onSave(await api.create('medicamentos', payload));
    }
  }

  return <SaveDialog title={medicine ? 'Ajustar medicamento' : 'Cadastrar medicamento'} onClose={onClose} busy={busy} error={error}
    submitLabel="Salvar medicamento" onSubmit={() => { void run(save); }}>
    <Field label="Nome do medicamento" value={name} onChangeText={setName} />
    <Field label="Princípio ativo (opcional)" value={active} onChangeText={setActive} />
    <Field label="Dosagem" value={dose} onChangeText={setDose} />
    <Field label="Fabricante (opcional)" value={manufacturer} onChangeText={setManufacturer} />
    <Field label="Estoque em unidades" value={stock} onChangeText={setStock} keyboardType="number-pad" maxLength={9} />
  </SaveDialog>;
}
