import { useState } from 'react';
import { StyleSheet, Text } from 'react-native';
import { AuthLayout, AuthFooter } from './AuthLayout';
import { PrescriptionCodeField } from '../../components/forms/PrescriptionCodeField';
import { Heading } from '../../components/layout/Heading';
import { Button } from '../../components/ui/Button';
import { ErrorText } from '../../components/ui/ErrorText';
import type { Role } from '../../domain/profiles';
import { requireRecipeCode } from '../../domain/recipes';
import type { Recipe } from '../../domain/types';
import { PrescriptionDetails } from '../prescriptions/PrescriptionDetails';
import { useOperation } from '../../hooks/useOperation';
import { apiFor } from '../../services/api';
import { typography } from '../../theme/styles';
import { color } from '../../theme/tokens';

export function PublicLookupScreen({ role, onBack }: { role: Role; onBack: () => void }) {
  const [code, setCode] = useState('');
  const [recipe, setRecipe] = useState<Recipe>();
  const { busy, error, run } = useOperation();
  async function lookup() {
    setRecipe(await apiFor().prescription(requireRecipeCode(code)));
  }
  return <AuthLayout role={role} onHome={onBack}>
    <Text style={[typography.eyebrow, { color: '#697e99' }]}>CONSULTA DE RECEITA</Text>
    <Heading title="Seu tratamento, por aqui." subtitle="Informe o código de retirada para visualizar sua receita." />
    <PrescriptionCodeField value={code} onChangeText={setCode} onSubmitEditing={() => { void run(lookup); }} />
    <ErrorText error={error} />
    <Button label="Consultar receita" icon="search" primary busy={busy} onPress={() => { void run(lookup); }} />
    <AuthFooter><Button label="Voltar para o login" icon="back" style={styles.returnButton} disabled={busy} onPress={onBack} /></AuthFooter>
    {recipe && <PrescriptionDetails recipe={recipe} onClose={() => setRecipe(undefined)} />}
  </AuthLayout>;
}

const styles = StyleSheet.create({
  returnButton: { backgroundColor: color.soft, borderColor: color.soft },
});
