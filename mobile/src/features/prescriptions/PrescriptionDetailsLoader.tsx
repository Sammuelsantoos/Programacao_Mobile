import { useEffect, useState } from 'react';
import { ActivityIndicator } from 'react-native';
import { PrescriptionDetails } from './PrescriptionDetails';
import { Sheet } from '../../components/layout/Sheet';
import { ErrorText } from '../../components/ui/ErrorText';
import type { PrescriptionReference, Recipe, User } from '../../domain/types';
import { message, type FailureHandler } from '../../hooks/useOperation';
import type { Api } from '../../services/api';
import { color } from '../../theme/tokens';

export function PrescriptionDetailsLoader({ api, user, reference, close, cancel, dispatch, onError }: {
  api: Api; user: User; reference: PrescriptionReference;
  close: () => void; cancel: () => void; dispatch: (recipe: Recipe) => void; onError: FailureHandler;
}) {
  const [recipe, setRecipe] = useState<Recipe>();
  const [loadError, setLoadError] = useState('');

  useEffect(() => {
    let active = true;
    api.recipeDetails(reference.id).then(
      result => { if (active) setRecipe(result); },
      error => { if (active) { onError(error); setLoadError(message(error)); } },
    );
    return () => { active = false; };
  }, [api, onError, reference.id]);

  if (!recipe) return <Sheet title={`Receita #${reference.codigo_retirada}`} onClose={close}>
    {loadError ? <ErrorText error={loadError} /> : <ActivityIndicator color={color.blue} accessibilityLabel="Carregando receita" />}
  </Sheet>;
  
  return <PrescriptionDetails recipe={recipe} user={user} onClose={close} onError={onError}
    onDispatch={() => dispatch(recipe)}
    onCancel={async () => { await api.cancel(recipe.id); cancel(); }} />;
}