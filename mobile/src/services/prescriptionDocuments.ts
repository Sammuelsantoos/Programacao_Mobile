import { Platform } from 'react-native';
import * as Print from 'expo-print';
import * as Sharing from 'expo-sharing';
import { File, Paths } from 'expo-file-system';
import { displayDate, maskedCpf } from '../domain/formatters';
import { recipeName, statuses } from '../domain/recipes';
import type { Recipe } from '../domain/types';

function csvField(value: string) {
  const safeValue = /^[\s]*[=+\-@]/.test(value) ? `'${value}` : value;
  return `"${safeValue.replace(/"/g, '""')}"`;
}

export async function exportPrescriptionsCsv(recipes: Recipe[]) {
  const rows = [['Código', 'Paciente', 'Emissão', 'Status', 'Prescritor'],
    ...recipes.map(recipe => [recipe.codigo_retirada, recipeName(recipe), displayDate(recipe.data_emissao), statuses[recipe.status] || recipe.status, recipe.medico_nome || ''])];
  const csv = '\uFEFF' + rows.map(row => row.map(csvField).join(';')).join('\r\n');
  const name = `receitas-${Date.now()}.csv`;
  if (Platform.OS === 'web') {
    const url = URL.createObjectURL(new Blob([csv], { type: 'text/csv;charset=utf-8' }));
    const link = document.createElement('a');
    link.href = url;
    link.download = name;
    link.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
    return;
  }
  if (!await Sharing.isAvailableAsync()) throw new Error('O compartilhamento de arquivos não está disponível neste aparelho.');
  const file = new File(Paths.cache, name);
  try {
    await file.write(csv);
    await Sharing.shareAsync(file.uri, { mimeType: 'text/csv', UTI: 'public.comma-separated-values-text' });
  } catch (error) {
    if (file.exists) file.delete();
    throw error;
  }
}

const htmlText = (value: string | undefined) => (value || '').replace(/[&<>"']/g, char =>
  ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char] || char);

export async function printRecipe(recipe: Recipe) {
  const rows = (recipe.itens || []).map(item =>
    `<li><strong>${htmlText(item.nome)} ${htmlText(item.dosagem)}</strong><br>${htmlText(item.posologia)}<br>${item.quantidade} un.</li>`).join('');
  const html = `<!DOCTYPE html><html lang="pt-BR"><meta charset="utf-8"><body style="font:16px sans-serif;margin:30px">
    <h1>IntegraSUS · Receita #${htmlText(recipe.codigo_retirada)}</h1>
    <p>${htmlText(recipe.paciente_nome)} · CPF ${maskedCpf(recipe.paciente_cpf)}</p>
    <p>${htmlText(recipe.medico_nome)} · CRM ${htmlText(recipe.medico_crm)}</p>
    <p>Emissão: ${htmlText(displayDate(recipe.data_emissao))} · ${htmlText(statuses[recipe.status] || recipe.status)}</p>
    <ul>${rows}</ul><p>${htmlText(recipe.observacoes)}</p></body></html>`;
  if (Platform.OS !== 'web') {
    await Print.printAsync({ html });
    return;
  }
  const frame = document.createElement('iframe');
  frame.title = 'Impressão da receita';
  Object.assign(frame.style, { position: 'fixed', width: '1px', height: '1px', opacity: '0', pointerEvents: 'none' });
  await new Promise<void>((resolve, reject) => {
    frame.onload = () => {
      const target = frame.contentWindow;
      if (!target) {
        frame.remove();
        reject(new Error('Não foi possível abrir a impressão.'));
        return;
      }
      target.addEventListener('afterprint', () => frame.remove(), { once: true });
      target.print();
      resolve();
    };
    frame.srcdoc = html;
    document.body.appendChild(frame);
  });
}
