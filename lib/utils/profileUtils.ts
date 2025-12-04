/**
 * Formatea un valor de estadística para mostrar
 */
export function formatStatValue(value: number | string | undefined): string {
  if (value === undefined || value === null) return '0';
  if (typeof value === 'string') return value;
  if (typeof value === 'number') {
    // Si es un decimal, mostrar con 1 decimal
    if (value % 1 !== 0) {
      return value.toFixed(1);
    }
    return value.toString();
  }
  return '0';
}

/**
 * Formatea una cantidad de dinero
 */
export function formatCurrency(amount: number | undefined): string {
  if (amount === undefined || amount === null) return '$0';
  return `$${amount.toFixed(2)}`;
}

/**
 * Obtiene el valor a mostrar para un campo (reemplaza valores vacíos)
 */
export function getDisplayValue(value: string | null | undefined): string {
  if (!value || value.trim() === '') return 'No configurado';
  return value;
}

