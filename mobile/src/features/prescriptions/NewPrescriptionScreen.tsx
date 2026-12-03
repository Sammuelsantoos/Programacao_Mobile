import { useRef, useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { PatientIdentity } from '../../components/data-display/PatientIdentity';
import { Check } from '../../components/forms/Check';
import { Field } from '../../components/forms/Field';
import { Select } from '../../components/forms/Select';
import { Heading } from '../../components/layout/Heading';
import { Button } from '../../components/ui/Button';
import { Card } from '../../components/ui/Card';
import { ErrorText } from '../../components/ui/ErrorText';
import { Icon } from '../../components/ui/Icon';
import { maskedCpf, registration } from '../../domain/formatters';
import type { Medicine, Patient, User } from '../../domain/types';
import { useLayout } from '../../hooks/useLayout';
import { useOperation, type FailureHandler } from '../../hooks/useOperation';
import type { Api } from '../../services/api';
import { layout, typography } from '../../theme/styles';
import { color } from '../../theme/tokens';

type Line = { key: number; medicamentoId?: number; quantidade: string; posologia: string };
const newLine = (key: number): Line => ({ key, quantidade: '1', posologia: '' });

export function NewPrescriptionScreen({ api, user, patients, medicines, patientId, onPatient, onIssued, onHistory, onError }: {
  api: Api; user: User; patients: Patient[]; medicines: Medicine[]; patientId?: number;
  onPatient: (id?: number) => void; onIssued: (id: number, code: string) => void;
  onHistory: () => void; onError: FailureHandler;
}) {
  const sequence = useRef(1);
  const { desktop, tablet } = useLayout();
  const patient = patients.find(item => item.id === patientId);
  const [lines, setLines] = useState([newLine(0)]);
  const [notes, setNotes] = useState('');
  const [reviewed, setReviewed] = useState(false);
  const { run, busy, error } = useOperation(onError);
  const update = (key: number, patch: Partial<Line>) => setLines(current => current.map(line => line.key === key ? { ...line, ...patch } : line));

  async function submit() {
    const invalid = 'Selecione o paciente e os medicamentos, preencha quantidade e posologia e confirme a revisão.';
    if (!patientId || !reviewed) throw new Error(invalid);
    const items = lines.map(line => {
      const { medicamentoId, quantidade, posologia } = line;
      if (!medicamentoId || !/^\d+$/.test(quantidade) || Number(quantidade) < 1 || !posologia.trim()) {
        throw new Error(invalid);
      }
      return { medicamentoId, quantidade: Number(quantidade), posologia: posologia.trim() };
    });
    if (new Set(items.map(item => item.medicamentoId)).size !== items.length) {
      throw new Error('Cada medicamento pode ser incluído somente uma vez.');
    }
    const result = await api.create('receitas', { pacienteId: patientId, observacoes: notes.trim(), itens: items });
    setLines([newLine(sequence.current++)]);
    setNotes('');
    setReviewed(false);
    onIssued(result.id, result.codigoRetirada);
  }

  return <>
    <Heading title="Nova receita" subtitle="Um novo cuidado, com tudo o que seu paciente precisa."
      action={<Button label="Ver histórico" icon="history" onPress={onHistory} />} />
    <View style={[styles.recipeLayout, desktop && styles.recipeWide]}>
      <View style={[styles.recipeMain, desktop && styles.recipeMainWide]}>

        <Card>
          <View style={layout.between}>
            <Text style={[typography.sectionTitle, layout.fill]}>Dados do paciente</Text>
            <Button label="Novo paciente" icon="plus" onPress={() => onPatient()} />
          </View>
          <Select label="Paciente" choices={patients.map(item => ({ id: item.id, title: item.nome, subtitle: maskedCpf(item.cpf) }))}
            value={patientId} onChange={onPatient} />
          {patient && <PatientIdentity name={patient.nome} id={patient.id} cpf={patient.cpf} nameStyle={typography.text}
            subtitle={patient.telefone || 'Sem telefone'} style={styles.recipeLine} />}
        </Card>

        <Card>
          <Text style={typography.sectionTitle}>Prescrição médica</Text>
          {lines.map((line, index) => <View key={line.key} style={styles.recipeLine}>
            <Text style={typography.eyebrow}>MEDICAMENTO {index + 1}</Text>
            <View style={[styles.recipeFields, tablet && styles.recipeWide]}>
              <View style={tablet && layout.fill}>
                <Select label="Medicamento" value={line.medicamentoId} onChange={id => update(line.key, { medicamentoId: id })}
                  choices={medicines.map(medicine => ({ id: medicine.id, title: medicine.nome, subtitle: medicine.dosagem }))} />
              </View>
              <View style={tablet && styles.recipeQuantity}>
                <Field label="Quantidade" value={line.quantidade} onChangeText={quantidade => update(line.key, { quantidade })} keyboardType="number-pad" maxLength={4} />
              </View>
            </View>
            <Field label="Posologia e instruções" placeholder="Informe a dose, frequência e duração do tratamento."
              value={line.posologia} onChangeText={posologia => update(line.key, { posologia })} multiline maxLength={2000} />
            {lines.length > 1 && <Button label="Remover medicamento" danger onPress={() => setLines(current => current.filter(item => item.key !== line.key))} />}
          </View>)}
          <Button label="Adicionar medicamento" icon="plus" onPress={() => setLines(current => [...current, newLine(sequence.current++)])} />
          <Field label="Orientações gerais (opcional)" placeholder="Recomendações e observações para o paciente."
            value={notes} onChangeText={setNotes} multiline maxLength={4000} />
        </Card>

      </View>
      <View style={desktop && styles.recipeSummary}>
        <Card>
          <Text style={typography.sectionTitle}>Resumo da prescrição</Text>
          {[
            ['Profissional', user.nome], ['Registro', registration(user)],
            ['Paciente', patient?.nome || 'Não selecionado'], ['Medicamentos', String(lines.length)],
          ].map(([label, value]) => <View key={label} style={layout.between}>
            <Text style={typography.muted}>{label}</Text><Text style={styles.summaryValue}>{value}</Text>
          </View>)}
          <View style={[layout.row, styles.recipeInfo]}>
            <Icon name="shield" tint={color.blue} />
            <Text style={[typography.text, layout.fill]}>Um código único será gerado para consultar a receita e registrar a retirada na farmácia.</Text>
          </View>
          <Check label="Confirmo que conferi os dados do paciente e as instruções desta prescrição." value={reviewed} onChange={setReviewed} />
          <ErrorText error={error} />
          <Button label="Emitir receita" icon="prescription" primary busy={busy} onPress={() => { void run(submit); }} />
        </Card>
        
      </View>
    </View>
  </>;
}

const styles = StyleSheet.create({
  recipeLayout: { gap: 18 },
  recipeWide: { flexDirection: 'row', alignItems: 'flex-start' },
  recipeMain: { minWidth: 0, gap: 18 },
  recipeMainWide: { flex: 1 },
  recipeSummary: { width: 306 },
  recipeLine: { padding: 14, gap: 12, borderRadius: 10, backgroundColor: '#f7f9fc', borderWidth: 1, borderColor: color.line },
  recipeFields: { gap: 12 },
  recipeQuantity: { width: 108 },
  recipeInfo: { backgroundColor: color.soft, borderRadius: 9, padding: 12 },
  summaryValue: { ...typography.text, flexShrink: 1, textAlign: 'right' },
});
