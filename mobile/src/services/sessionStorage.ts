import { Platform } from 'react-native';
import * as SecureStore from 'expo-secure-store';
import type { Session } from '../domain/types';

const nativeKey = 'integrasus.mobile.session';
const webKey = 'integrasus-session';

export function validSession(candidate: unknown): candidate is Session {
  const session = candidate as Partial<Session> | null;
  return !!session && typeof session.token === 'string' && Number.isInteger(session.usuario?.id) &&
    typeof session.usuario?.nome === 'string' && ['medico', 'farmaceutico'].includes(session.usuario.perfil);
}

export async function restoreSession(): Promise<Session | null> {
  try {
    const value = Platform.OS === 'web'
      ? window.sessionStorage.getItem(webKey)
      : await SecureStore.getItemAsync(nativeKey);
    const parsed: unknown = value ? JSON.parse(value) : null;
    return validSession(parsed) ? parsed : null;
  } catch {
    return null;
  }
}

export async function storeSession(session: Session | null) {
  try {
    if (Platform.OS === 'web') {
      if (session) window.sessionStorage.setItem(webKey, JSON.stringify(session));
      else window.sessionStorage.removeItem(webKey);
      return;
    }
    if (session) await SecureStore.setItemAsync(nativeKey, JSON.stringify(session));
    else await SecureStore.deleteItemAsync(nativeKey);
  } catch {
    // A sessão atual continua disponível em memória se o aparelho não oferecer armazenamento seguro.
  }
}
