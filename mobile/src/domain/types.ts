import type { Role } from './profiles';

export type User = { id: number; nome: string; perfil: Role; crm?: string; crf?: string };
export type Session = { token: string; usuario: User };
export type Patient = { id: number; nome: string; cpf: string; data_nascimento?: string; telefone?: string };
export type Medicine = { id: number; nome: string; dosagem: string; estoque: number; principio_ativo?: string; fabricante?: string };
export type RecipeItem = {
  id: number; nome?: string; dosagem?: string; posologia?: string;
  estoque?: number; quantidade: number; quantidade_retirada: number;
};
export type Recipe = {
  id: number; medico_id: number; paciente_id: number; paciente_nome?: string; paciente_cpf?: string; medico_nome?: string;
  medico_crm?: string; data_emissao: string; codigo_retirada: string; status: string;
  observacoes?: string; itens?: RecipeItem[];
};
export type Withdrawal = {
  id: number; receita_id: number; paciente_nome?: string; medicamento_nome?: string;
  quantidade: number; data_retirada: string;
};
export type Records = { receitas: Recipe[]; pacientes: Patient[]; medicamentos: Medicine[]; retiradas: Withdrawal[] };

export type PrescriptionReference = Pick<Recipe, 'id' | 'codigo_retirada'>;
