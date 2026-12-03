import { profiles } from './profiles';
import type { User } from './types';

export const registration = (user: User) => `${profiles[user.perfil].registration} ${user.crm || user.crf || ''}`.trim();
export const digits = (value: string) => value.replace(/\D/g, '');
export const normalize = (value: string) => value.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().trim();
export function maskedCpf(value?: string) {
  const cpf = digits(value || '');
  return cpf.length === 11 ? `${cpf.slice(0, 3)}.***.***-${cpf.slice(-2)}` : '—';
}

export function parseDate(value: string) {
  return new Date(value.includes('T') ? value : `${value.replace(' ', 'T')}Z`);
}

export function displayDate(value: string) {
  if (!value) return '—';
  const date = parseDate(value);
  if (Number.isNaN(date.getTime())) return '—';
  return date.toLocaleString('pt-BR', { dateStyle: 'short', timeStyle: 'short' });
}
