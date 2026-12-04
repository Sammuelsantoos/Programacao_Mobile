import { useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { PatientIdentity } from '../../components/data-display/PatientIdentity';
import { PrescriptionStatusBadge } from '../../components/data-display/PrescriptionStatusBadge';
import { Check } from '../../components/forms/Check';
import { Field } from '../../components/forms/Field';
import { PrescriptionCodeField } from '../../components/forms/PrescriptionCodeField';
import { Heading } from '../../components/layout/Heading';
import { Badge } from '../../components/ui/Badge';
import { Button } from '../../components/ui/Button';
import { Card } from '../../components/ui/Card';
import { ErrorText } from '../../components/ui/ErrorText';
import { Icon } from '../../components/ui/Icon';
import { displayDate, registration } from '../../domain/formatters';
import { stockStatus } from '../../domain/inventory';
import { isOpen, recipeName, requireRecipeCode, statuses } from '../../domain/recipes';
import type { Recipe, User } from '../../domain/types';
import { useLayout } from '../../hooks/useLayout';
import { useOperation, type FailureHandler } from '../../hooks/useOperation';
import type { Api } from '../../services/api';
import { layout, typography } from '../../theme/styles';
import { color, font } from '../../theme/tokens';

export function DispensingScreen({ api, user, selected, onSelected, onWithdraw, onError }: {
  api: Api; user: User; selected?: Recipe; onSelected: (recipe?: Recipe) => void;
  onWithdraw: (code: string, status: string) => void; onError: FailureHandler;
}) {
  const [code, setCode] = useState(selected?.codigo_retirada || '');
  const [quantities, setQuantities] = useState<Record<number, number>>({});
  const [confirmed, setConfirmed] = useState(false);
  const { busy, error, run } = useOperation(onError);
  const [notice, setNotice] = useState('');
  const { tablet } = useLayout();

  async function lookup() {
    const normalizedCode = requireRecipeCode(code);
    setQuantities({});
    setConfirmed(false);
    setNotice('');
    onSelected(await api.prescription(normalizedCode));
  }

  async function withdraw() {
    if (!selected || !isOpen(selected)) return;
    const items = Object.entries(quantities).filter(([, quantity]) => quantity > 0)
      .map(([id, quantidade]) => ({ receitaItemId: Number(id), quantidade }));
    if (!items.length || !confirmed) throw new Error('Informe as quantidades e confirme a conferência dos medicamentos.');
    const result = await api.create('retiradas', { codigoRetirada: selected.codigo_retirada, itens: items });
    onSelected(undefined);
    setQuantities({});
    setConfirmed(false);
    onWithdraw(selected.codigo_retirada, result.status);
    setNotice(`Retirada registrada · ${statuses[result.status] || result.status}`);
    onSelected(await api.prescription(selected.codigo_retirada));
  }

  return <>
    <Heading title="Terminal de dispensação" subtitle="Da receita à entrega. Cada etapa com mais segurança." />
    <Card>
      <Text style={typography.sectionTitle}>Localizar uma receita</Text>
      <Text style={typography.muted}>Digite o código de retirada informado pelo paciente.</Text>
      <View style={[styles.lookupFields, tablet && layout.row]}>
        <View style={tablet && layout.fill}>
          <PrescriptionCodeField hiddenLabel startIcon="scan" value={code} editable={!busy} onSubmitEditing={() => { void run(lookup); }}
            onChangeText={value => { onSelected(undefined); setNotice(''); setCode(value); }} />
        </View>
        <Button label="Buscar receita" icon="search" primary busy={busy && !selected && !notice}
          disabled={busy} onPress={() => { void run(lookup); }} />
      </View>
    </Card>
    {notice && <Badge tone="green" label={notice} />}
    <ErrorText error={error} />
    {selected ? <>
      <Card>
        <View style={layout.between}>
          <PatientIdentity name={recipeName(selected)} id={selected.paciente_id} cpf={selected.paciente_cpf}
            style={layout.fill} nameStyle={typography.sectionTitle} />
          <PrescriptionStatusBadge status={selected.status} />
        </View>
        <Text style={typography.muted}>{selected.medico_nome} · CRM {selected.medico_crm} · {displayDate(selected.data_emissao)}</Text>
        {selected.itens?.map(item => {
          const remaining = Math.max(0, item.quantidade - item.quantidade_retirada);
          const stock = item.estoque ?? 0;
          const max = Math.min(remaining, stock);
          const quantity = quantities[item.id] || 0;
          return <View key={item.id} style={styles.quantity}>
            <View style={layout.between}>
              <View style={layout.fill}><Text style={typography.sectionTitle}>{item.nome}</Text><Text style={typography.muted}>{item.dosagem}</Text></View>
              <Badge tone={stockStatus(stock).tone} label={`${stock} un. em estoque`} />
            </View>
            <View style={layout.row}>
              {[
                { label: 'Prescrito', value: item.quantidade }, { label: 'Já dispensado', value: item.quantidade_retirada },
                { label: 'Restante', value: remaining },
              ].map(({ label, value }) => <View key={label} style={styles.dispatchMetric}>
                <Text style={typography.muted}>{label}</Text><Text style={typography.sectionTitle}>{value}</Text>
              </View>)}
            </View>
            <Text style={typography.muted}>{item.posologia || 'Sem instruções adicionais.'}</Text>
            {isOpen(selected) && remaining > 0 && <View style={[layout.wrap, styles.quantityRow]}>
              <Text style={typography.text}>Quantidade a entregar</Text>
              <View style={layout.row}>
                <Button label="−" accessibilityLabel={`Diminuir ${item.nome}`} disabled={busy || quantity === 0}
                  onPress={() => setQuantities(current => ({ ...current, [item.id]: Math.max(0, (current[item.id] || 0) - 1) }))} />
                <View style={styles.quantityInput}>
                  <Field label={`Quantidade de ${item.nome}`} hiddenLabel value={String(quantity)} style={styles.quantityValue}
                    keyboardType="number-pad" selectTextOnFocus editable={!busy && max > 0}
                    onChangeText={value => { if (/^\d*$/.test(value)) setQuantities(current => ({ ...current, [item.id]: Math.min(max, Number(value)) })); }} />
                </View>
                <Button label="+" accessibilityLabel={`Aumentar ${item.nome}`} disabled={busy || quantity >= max}
                  onPress={() => setQuantities(current => ({ ...current, [item.id]: Math.min(max, (current[item.id] || 0) + 1) }))} />
              </View>
            </View>}
          </View>;
        })}
        {!!selected.observacoes && <Text style={typography.text}>Orientações · {selected.observacoes}</Text>}
      </Card>
      {isOpen(selected) && <Card>
        <Text style={typography.sectionTitle}>Conferência da retirada</Text>
        <Field label="Farmacêutico responsável" value={`${user.nome} · ${registration(user)}`} editable={false} />
        <Text style={typography.muted}>A retirada será vinculada à sua conta autenticada.</Text>
        <Check label="Conferi os medicamentos, a quantidade, o lote e a validade antes da entrega." value={confirmed} onChange={setConfirmed} />
        <Button label="Registrar retirada e dar baixa" icon="check" primary busy={busy} onPress={() => { void run(withdraw); }} />
      </Card>}
    </> : !notice && <Card style={styles.dispatchEmpty}>
      <Icon name="scan" tint={color.blue} size={28} />
      <Text style={typography.sectionTitle}>Pronto para o próximo atendimento</Text>
      <Text style={typography.muted}>Busque uma receita para consultar os medicamentos e registrar a retirada.</Text>
    </Card>}
  </>;
}

const styles = StyleSheet.create({
  lookupFields: { gap: 10 },
  quantity: { padding: 14, gap: 11, borderWidth: 1, borderColor: color.line, borderRadius: 10 },
  quantityRow: { alignItems: 'center', justifyContent: 'space-between' },
  quantityInput: { width: 58 },
  quantityValue: { color: color.navy, fontFamily: font.heading, fontSize: 16, textAlign: 'center', paddingHorizontal: 4 },
  dispatchMetric: { backgroundColor: color.background, flex: 1, gap: 3, padding: 8, borderRadius: 7 },
  dispatchEmpty: { paddingVertical: 31, alignItems: 'center' },
});
