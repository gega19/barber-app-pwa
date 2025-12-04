/**
 * Utility functions for barber-related operations
 */

/**
 * Formats a date to display in the UI
 * @param dateString ISO date string
 * @returns Formatted date string (e.g., "15 nov 2024")
 */
export function formatBarberDate(dateString: string): string {
  const date = new Date(dateString);
  const months = [
    'ene', 'feb', 'mar', 'abr', 'may', 'jun',
    'jul', 'ago', 'sep', 'oct', 'nov', 'dic'
  ];
  return `${date.getDate()} ${months[date.getMonth()]} ${date.getFullYear()}`;
}

/**
 * Gets the service type label in Spanish
 * @param serviceType Service type value
 * @returns Localized service type label
 */
export function getServiceTypeLabel(serviceType: string | null | undefined): string {
  if (!serviceType) return '';
  
  switch (serviceType) {
    case 'LOCAL_ONLY':
      return 'Solo en local';
    case 'HOME_SERVICE':
      return 'Servicio a domicilio';
    case 'BOTH':
      return 'Ambos';
    default:
      return serviceType;
  }
}

/**
 * Checks if a barber is a "Top" barber based on rating
 * @param rating Barber rating (0-5)
 * @returns true if rating >= 4.8
 */
export function isTopBarber(rating: number): boolean {
  return rating >= 4.8;
}



