import { useState } from 'react';
import { Text, View } from 'react-native';
import { PrescriptionStatusBadge } from '../../components/data-display/PrescriptionStatusBadge';
import { Sheet } from '../../components/layout/Sheet';
import { Button } from '../../components/ui/Button';
import { Card } from '../../components/ui/Card';
import { ErrorText } from '../../components/ui/ErrorText';
import { displayDate, maskedCpf } from '../../domain/formatters';
import { isOpen, recipeName } from '../../domain/recipes';
import type { Recipe, User } from '../../domain/types';
import { useOperation, type FailureHandler } from '../../hooks/useOperation';
import { printRecipe } from '../../services/prescriptionDocuments';
import { layout, typography } from '../../theme/styles';

function RecipeContent({ recipe }: { recipe: Recipe }) {
  return <>
    <Card>
      <View style={layout.between}>
        <Text style={[typography.sectionTitle, layout.fill]}>{recipeName(recipe)}</Text>
        <PrescriptionStatusBadge status={recipe.status} />
      </View>
      <Text style={typography.muted}>CPF {maskedCpf(recipe.paciente_cpf)}</Text>
      <Text style={typography.text}>{recipe.medico_nome || 'Prescritor'}{recipe.medico_crm ? ` · CRM ${recipe.medico_crm}` : ''}</Text>
      <Text style={typography.muted}>Emissão: {displayDate(recipe.data_emissao)}</Text>
    </Card>
    
    {recipe.itens?.map(item => <Card key={item.id}>
      <Text style={typography.sectionTitle}>{item.nome} {item.dosagem}</Text>
      <Text style={typography.text}>{item.posologia || 'Sem instruções adicionais.'}</Text>
      <Text style={typography.muted}>{item.quantidade} un. prescritas · {item.quantidade_retirada} un. retiradas</Text>
    </Card>)}
    {recipe.observacoes && <Card><Text style={typography.sectionTitle}>Orientações gerais</Text><Text style={typography.text}>{recipe.observacoes}</Text></Card>}
  </>;
}

export function PrescriptionDetails({ recipe, user, onClose, onCancel, onDispatch, onError }: {
  recipe: Recipe; user?: User; onClose: () => void; onCancel?: () => Promise<void>;
  onDispatch?: () => void; onError?: FailureHandler;
}) {
  const { busy, error, run } = useOperation(onError);
  const canCancel = user?.perfil === 'medico' && recipe.medico_id === user.id && isOpen(recipe) && onCancel;
  const [confirm, setConfirm] = useState(false);
  return <Sheet title={`Receita #${recipe.codigo_retirada}`} onClose={() => { if (!busy) onClose(); }}>
    <RecipeContent recipe={recipe} />
    <ErrorText error={error} />
    <Button label="Imprimir" icon="print" busy={busy} onPress={() => { void run(() => printRecipe(recipe)); }} />
    {canCancel && !confirm && <Button label="Cancelar receita" danger disabled={busy} onPress={() => setConfirm(true)} />}
    {canCancel && confirm && <Card>
      <Text style={typography.sectionTitle}>Cancelar esta receita?</Text>
      <Text style={typography.muted}>A receita ficará indisponível para novas retiradas.</Text>
      <View style={layout.wrap}>
        <Button label="Voltar" disabled={busy} onPress={() => setConfirm(false)} />
        <Button label="Confirmar cancelamento" danger busy={busy} onPress={() => { void run(onCancel); }} />
      </View>
    </Card>}
    {user?.perfil === 'farmaceutico' && isOpen(recipe) && onDispatch &&
      <Button label="Dispensar" primary icon="pill" disabled={busy} onPress={onDispatch} />}
  </Sheet>;
}