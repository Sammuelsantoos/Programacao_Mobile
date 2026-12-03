import { normalize } from './formatters';

export function matchesSearch(query: string, ...values: (string | undefined)[]) {
  return normalize(values.join(' ')).includes(normalize(query));
}
