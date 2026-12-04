import { useCallback, useEffect, useMemo, useState } from 'react';
import { ActivityIndicator, BackHandler, Platform } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { BottomNavigation } from './BottomNavigation';
import { WorkspaceDialogs, type WorkspaceDialog } from './WorkspaceDialogs';
import { WorkspaceHeader } from './WorkspaceHeader';
import { WorkspaceFooter, WorkspaceIdentity } from './WorkspaceMetadata';
import { useWorkspaceRecords } from './useWorkspaceRecords';
import { Page } from '../../components/layout/Page';
import { Button } from '../../components/ui/Button';
import { ErrorText } from '../../components/ui/ErrorText';
import { isStockAtRisk } from '../../domain/inventory';
import { profiles, type Screen } from '../../domain/profiles';
import type { Patient, PrescriptionReference, Recipe, Session } from '../../domain/types';
import { DashboardScreen } from '../../features/dashboard/DashboardScreen';
import { DispensingScreen } from '../../features/dispensing/DispensingScreen';
import { InventoryScreen } from '../../features/inventory/InventoryScreen';
import { PatientsScreen } from '../../features/patients/PatientsScreen';
import { HistoryScreen } from '../../features/prescriptions/HistoryScreen';
import { NewPrescriptionScreen } from '../../features/prescriptions/NewPrescriptionScreen';
import { apiFor } from '../../services/api';
import { layout } from '../../theme/styles';
import { color } from '../../theme/tokens';

type Props = {
  session: Session;
  screen: Screen;
  navigate: (target: Screen) => void;
  onSignOut: (expired?: boolean) => void;
};

export function Workspace({ session, screen, navigate, onSignOut }: Props) {
  const { usuario: user } = session;
  const profile = profiles[user.perfil];
  const api = useMemo(() => apiFor(session.token), [session.token]);
  const [dialog, setDialog] = useState<WorkspaceDialog>();
  const [patientId, setPatientId] = useState<number>();
  const [dispatchRecipe, setDispatchRecipe] = useState<Recipe>();
  const [dispatchVersion, setDispatchVersion] = useState(0);

  const onError = useCallback((error: unknown) => {
    if (typeof error === 'object' && error && 'status' in error && error.status === 401) onSignOut(true);
  }, [onSignOut]);
  const { data, loaded, busy, error, reload, updatePatient } = useWorkspaceRecords(api, user.perfil, onError);
  const stockAlerts = data.medicamentos.filter(item => isStockAtRisk(item.estoque));

  useEffect(() => {
    if (Platform.OS !== 'android') return;
    const listener = BackHandler.addEventListener('hardwareBackPress', () => {
      if (screen === 'inicio') return false;
      navigate('inicio');
      return true;
    });
    return () => listener.remove();
  }, [screen, navigate]);


  function go(target: Screen) {
    if (profile.routes.includes(target)) navigate(target);
  }

  const close = () => setDialog(undefined);
  const openRecipe = (ref: PrescriptionReference) => setDialog({ kind: 'details', ref });
  const showPatientForm = (patient?: Patient) => setDialog({ kind: 'patient', patient });
  const closeAndReload = () => { close(); void reload(); };

  function onPatientSave(patient: Patient) {
    updatePatient(patient);
    if (screen === 'receita') setPatientId(patient.id);
    closeAndReload();
  }

  function showDispatch(recipe: Recipe) {
    setDispatchRecipe(recipe);
    setDispatchVersion(version => version + 1);
    close();
    go('dispensar');
  }

  function renderScreen() {
    switch (screen) {
      case 'inicio':
        return <DashboardScreen data={data} user={user} go={go} onOpen={openRecipe} />;
      case 'receita':
        return <NewPrescriptionScreen api={api} user={user} patients={data.pacientes} medicines={data.medicamentos}
          patientId={patientId} onPatient={id => id ? setPatientId(id) : showPatientForm()}
          onIssued={(id, code) => { setPatientId(undefined); setDialog({ kind: 'issued', id, code }); void reload(); }}
          onHistory={() => go('historico')} onError={onError} />;
      case 'pacientes':
        return <PatientsScreen rows={data.pacientes} recipes={data.receitas} onEdit={showPatientForm} />;
      case 'estoque':
        return <InventoryScreen rows={data.medicamentos} onEdit={medicine => setDialog({ kind: 'medicine', medicine })} />;
      case 'historico':
        return <HistoryScreen user={user} recipes={data.receitas} onOpen={openRecipe}
          onPrimary={() => go(user.perfil === 'medico' ? 'receita' : 'dispensar')} />;
      case 'dispensar':
        return <DispensingScreen key={dispatchVersion} api={api} user={user} selected={dispatchRecipe}
          onSelected={setDispatchRecipe} onWithdraw={reload} onError={onError} />;
    }
  }

  return <SafeAreaView style={layout.safe}>
    <WorkspaceHeader user={user} screen={screen} hasStockAlerts={stockAlerts.length > 0} onHome={() => go('inicio')}
      onAccount={() => setDialog({ kind: 'account' })} onStockAlerts={() => setDialog({ kind: 'stockAlerts' })} />
    <Page key={screen} onRefresh={reload} refreshing={loaded && busy}>
      <WorkspaceIdentity user={user} />
      <ErrorText error={error} />
      {!loaded && busy && <ActivityIndicator color={color.blue} accessibilityLabel="Carregando dados" />}
      {error && <Button label="Tentar novamente" onPress={reload} />}
      {loaded && renderScreen()}
      {loaded && <WorkspaceFooter />}
    </Page>
    <BottomNavigation routes={profile.routes} screen={screen} onNavigate={go} />
    {dialog && <WorkspaceDialogs dialog={dialog} user={user} api={api} stockAlerts={stockAlerts}
      onClose={close} onSignOut={() => onSignOut()} onStock={() => go('estoque')}
      onPatientSave={onPatientSave} onRecordsChanged={closeAndReload} onOpenRecipe={openRecipe}
      onDispatch={showDispatch} onError={onError} />}
  </SafeAreaView>;
}
