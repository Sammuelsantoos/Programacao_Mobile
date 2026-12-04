import { Text } from 'react-native';
import { Sheet } from '../../components/layout/Sheet';
import { Button } from '../../components/ui/Button';
import { Card } from '../../components/ui/Card';
import { registration } from '../../domain/formatters';
import { profiles } from '../../domain/profiles';
import type { Medicine, Patient, PrescriptionReference, Recipe, User } from '../../domain/types';
import { MedicineForm } from '../../features/inventory/MedicineForm';
import { PatientForm } from '../../features/patients/PatientForm';
import { IssuedPrescriptionDialog } from '../../features/prescriptions/IssuedPrescriptionDialog';
import { PrescriptionDetailsLoader } from '../../features/prescriptions/PrescriptionDetailsLoader';
import type { FailureHandler } from '../../hooks/useOperation';
import type { Api } from '../../services/api';
import { typography } from '../../theme/styles';

export type WorkspaceDialog =
  | { kind: 'account' }
  | { kind: 'stockAlerts' }
  | { kind: 'patient'; patient?: Patient }
  | { kind: 'medicine'; medicine?: Medicine }
  | { kind: 'issued'; id: number; code: string }
  | { kind: 'details'; ref: PrescriptionReference };

type Props = {
  dialog: WorkspaceDialog;
  user: User;
  api: Api;
  stockAlerts: Medicine[];
  onClose: () => void;
  onSignOut: () => void;
  onStock: () => void;
  onPatientSave: (patient: Patient) => void;
  onRecordsChanged: () => void;
  onOpenRecipe: (reference: PrescriptionReference) => void;
  onDispatch: (recipe: Recipe) => void;
  onError: FailureHandler;
};

export function WorkspaceDialogs({
  dialog, user, api, stockAlerts, onClose, onSignOut, onStock,
  onPatientSave, onRecordsChanged, onOpenRecipe, onDispatch, onError,
}: Props) {
  switch (dialog.kind) {
    case 'stockAlerts':
      return <Sheet title="Alertas do estoque" onClose={onClose}>
        {stockAlerts.map(item => <Card key={item.id}>
          <Text style={typography.sectionTitle}>{item.nome}</Text>
          <Text style={typography.muted}>{item.dosagem} · {item.estoque} un.</Text>
        </Card>)}
        {!stockAlerts.length && <Text style={typography.muted}>Todos os medicamentos estão com o estoque regular.</Text>}
        <Button label="Abrir estoque" icon="arrow" primary onPress={() => { onClose(); onStock(); }} />
      </Sheet>;
    case 'account':
      return <Sheet title="Minha conta" onClose={onClose}>
        <Card>
          <Text style={typography.sectionTitle}>{user.nome}</Text>
          <Text style={typography.muted}>{profiles[user.perfil].label} · {registration(user)}</Text>
        </Card>
        <Button label="Sair da conta" icon="logout" onPress={onSignOut} />
      </Sheet>;
    case 'patient':
      return <PatientForm api={api} patient={dialog.patient} onClose={onClose} onSave={onPatientSave} onError={onError} />;
    case 'medicine':
      return <MedicineForm api={api} medicine={dialog.medicine} onClose={onClose} onError={onError} onSave={onRecordsChanged} />;
    case 'issued':
      return <IssuedPrescriptionDialog code={dialog.code} onClose={onClose}
        onOpen={() => onOpenRecipe({ id: dialog.id, codigo_retirada: dialog.code })} />;
    case 'details':
      return <PrescriptionDetailsLoader api={api} user={user} reference={dialog.ref} close={onClose}
        cancel={onRecordsChanged} dispatch={onDispatch} onError={onError} />;
  }
}
