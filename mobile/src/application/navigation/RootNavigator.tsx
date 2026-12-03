import { useCallback, useEffect } from 'react';
import { ActivityIndicator, BackHandler, Platform, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { isWorkspaceScreen, publicRoutes, workspaceRoutes } from './routes';
import { useRoute } from './useRoute';
import { useSession } from '../session/useSession';
import { Workspace } from '../workspace/Workspace';
import { Brand } from '../../components/ui/Brand';
import { ErrorText } from '../../components/ui/ErrorText';
import { profiles } from '../../domain/profiles';
import type { Session } from '../../domain/types';
import { AuthScreen } from '../../features/auth/AuthScreen';
import { PublicLookupScreen } from '../../features/auth/PublicLookupScreen';
import { layout } from '../../theme/styles';
import { color } from '../../theme/tokens';

export function RootNavigator() {
  const { session, ready, role, setRole, notice, signIn, clearSession } = useSession();
  const { route, navigate } = useRoute();

  useEffect(() => {
    if (Platform.OS !== 'android' || (route !== 'consulta' && route !== 'cadastro')) return;
    const listener = BackHandler.addEventListener('hardwareBackPress', () => { navigate('login'); return true; });
    return () => listener.remove();
  }, [route, navigate]);

  useEffect(() => {
    if (!ready || !route) return;
    if (!session && !publicRoutes.includes(route)) navigate('login', true);
    if (session && route !== 'consulta' && !profiles[session.usuario.perfil].routes.includes(route)) navigate('inicio', true);
  }, [ready, route, session, navigate]);

  useEffect(() => {
    if (Platform.OS !== 'web') return;
    document.documentElement.lang = 'pt-BR';
    const title = route === 'consulta' ? 'Consulta de receita' : route === 'cadastro' ? 'Cadastro profissional' :
      session ? workspaceRoutes[isWorkspaceScreen(route) ? route : 'inicio'].title : 'Acesso profissional';
    document.title = `IntegraSUS · ${title}`;
  }, [route, session]);

  const signOut = useCallback((expired = false) => {
    clearSession(expired);
    navigate('login', true);
  }, [clearSession, navigate]);

  function enter(next: Session) {
    signIn(next);
    navigate('inicio', true);
  }

  if (!ready) return <SafeAreaView style={[layout.safe, styles.loading]}>
    <Brand /><ActivityIndicator color={color.blue} accessibilityLabel="Carregando IntegraSUS" />
  </SafeAreaView>;
  if (route === 'consulta') return <SafeAreaView style={layout.safe}>
    <PublicLookupScreen role={role} onBack={() => navigate(session ? 'inicio' : 'login')} />
  </SafeAreaView>;
  if (session) {
    const screen = isWorkspaceScreen(route) && profiles[session.usuario.perfil].routes.includes(route) ? route : 'inicio';
    return <Workspace key={session.token} session={session} screen={screen} navigate={navigate} onSignOut={signOut} />;
  }
  return <SafeAreaView style={layout.safe}>
    <ErrorText error={notice} />
    <AuthScreen role={role} register={route === 'cadastro'} onEnter={enter} onRole={setRole}
      onRegister={register => navigate(register ? 'cadastro' : 'login')} onConsult={() => navigate('consulta')} />
  </SafeAreaView>;
}

const styles = StyleSheet.create({
  loading: { alignItems: 'center', justifyContent: 'center', gap: 20 },
});
