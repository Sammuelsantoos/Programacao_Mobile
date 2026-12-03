import type { IconName } from '../../components/ui/Icon';
import type { Screen } from '../../domain/profiles';

export type Route = Screen | 'login' | 'cadastro' | 'consulta';

export const publicRoutes: Route[] = ['login', 'cadastro', 'consulta'];

export const workspaceRoutes = {
  inicio: { label: 'Início', title: 'Visão geral', icon: 'grid' },
  receita: { label: 'Receita', title: 'Nova receita', icon: 'prescription' },
  pacientes: { label: 'Pacientes', title: 'Pacientes', icon: 'users' },
  historico: { label: 'Histórico', title: 'Histórico', icon: 'history' },
  dispensar: { label: 'Dispensar', title: 'Dispensação', icon: 'pill' },
  estoque: { label: 'Estoque', title: 'Estoque', icon: 'box' },
} satisfies Record<Screen, { label: string; title: string; icon: IconName }>;

export function isWorkspaceScreen(value: string | undefined): value is Screen {
  return typeof value === 'string' && Object.hasOwn(workspaceRoutes, value);
}
