import type { Recipe } from './types';

export const statuses: Record<string, string> = {
  PENDENTE: 'Pendente', PARCIAL: 'Parcial', RETIRADA: 'Dispensada',
  CANCELADA: 'Cancelada', EXPIRADA: 'Expirada',
};
export const isOpen = (recipe: Recipe) => ['PENDENTE', 'PARCIAL'].includes(recipe.status);

export function requireRecipeCode(value: string) {
  const code = value.trim().toUpperCase();
  if (!/^[A-Z0-9]{6}$/.test(code)) throw new Error('Digite um código de retirada de seis caracteres.');
  return code;
}

export const recipeName = (recipe: Recipe) => recipe.paciente_nome || 'Paciente';
