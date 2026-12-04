import { profiles } from '../../../shared/profiles.js';

export { profiles };
export type Role = keyof typeof profiles;
export type Screen = 'inicio' | 'receita' | 'pacientes' | 'historico' | 'dispensar' | 'estoque';
