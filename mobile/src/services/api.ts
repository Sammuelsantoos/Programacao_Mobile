import Constants from 'expo-constants';
import { Platform } from 'react-native';
import { createHttpApi } from '../../../shared/httpApi.js';
import type { Role } from '../domain/profiles';
import type { Medicine, Patient, Recipe, Records, Session } from '../domain/types';

type Credentials = { email: string; senha: string };
type Registration = Credentials & { nome: string; crm?: string; crf?: string };
type PatientInput = Omit<Patient, 'id'>;
type MedicineInput = Omit<Medicine, 'id'>;
type PrescriptionInput = {
  pacienteId: number;
  observacoes: string;
  itens: { medicamentoId: number; quantidade: number; posologia: string }[];
};
type WithdrawalInput = { codigoRetirada: string; itens: { receitaItemId: number; quantidade: number }[] };

type Creation = {
  pacientes: { input: PatientInput; output: Patient };
  medicamentos: { input: MedicineInput; output: Medicine };
  receitas: { input: PrescriptionInput; output: { id: number; codigoRetirada: string } };
  retiradas: { input: WithdrawalInput; output: { status: string } };
};

export interface Api {
  list<K extends keyof Records>(resource: K): Promise<Records[K]>;
  recipeDetails(id: number): Promise<Recipe>;
  prescription(code: string): Promise<Recipe>;
  create<K extends keyof Creation>(resource: K, body: Creation[K]['input']): Promise<Creation[K]['output']>;
  update<K extends 'pacientes' | 'medicamentos'>(resource: K, id: number, body: Creation[K]['input']): Promise<unknown>;
  cancel(id: number): Promise<unknown>;
  login(credentials: Credentials, role: Role): Promise<Session>;
  register(details: Registration, role: Role): Promise<unknown>;
}

const metroHost = Constants.expoConfig?.hostUri?.split(':')[0];
const androidHost = Platform.OS === 'android' ? '10.0.2.2' : 'localhost';
const localHost = metroHost && metroHost !== 'localhost' && metroHost !== '127.0.0.1' ? metroHost : androidHost;
const apiUrl = (process.env.EXPO_PUBLIC_API_URL?.trim() || (__DEV__ ? `http://${localHost}:3000` : '')).replace(/\/+$/, '');

function webApiOrigin() {
  const configured = process.env.EXPO_PUBLIC_WEB_API_URL?.trim();
  if (configured) return configured.replace(/\/+$/, '');
  if (!__DEV__) return '';
  const url = new URL(window.location.origin);
  url.port = '3000';
  return url.origin;
}

export function apiFor(token?: string): Api {
  if (Platform.OS === 'web') {
    return createHttpApi(token, webApiOrigin());
  }
  if (apiUrl) return createHttpApi(token, apiUrl);
  const missing = async (): Promise<never> => {
    throw new Error('Configure EXPO_PUBLIC_API_URL para conectar ao servidor do IntegraSUS.');
  };
  return {
    list: missing, recipeDetails: missing, prescription: missing, create: missing,
    update: missing, cancel: missing, login: missing, register: missing,
  };
}
