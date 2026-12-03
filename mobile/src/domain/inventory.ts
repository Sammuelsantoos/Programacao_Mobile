export const isStockAtRisk = (stock: number) => stock <= 10;

export function stockStatus(stock: number) {
  if (stock === 0) return { tone: 'red', label: 'Esgotado' } as const;
  if (stock <= 2) return { tone: 'red', label: 'Crítico' } as const;
  if (isStockAtRisk(stock)) return { tone: 'amber', label: 'Estoque baixo' } as const;
  return { tone: 'green', label: 'Regular' } as const;
}
