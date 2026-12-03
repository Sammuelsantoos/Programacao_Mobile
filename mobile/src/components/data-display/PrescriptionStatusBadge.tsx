import { Badge, type BadgeTone } from '../ui/Badge';
import { statuses } from '../../domain/recipes';

const tones: Record<string, BadgeTone> = {
  PENDENTE: 'amber',
  PARCIAL: 'blue',
  RETIRADA: 'green',
  CANCELADA: 'red',
  EXPIRADA: 'red',
};

export function PrescriptionStatusBadge({ status }: { status: string }) {
  return <Badge label={statuses[status] || status} tone={tones[status]} />;
}
