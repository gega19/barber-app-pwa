import { Promotion } from '@/lib/api/endpoints';

/**
 * Filtra promociones activas (no expiradas y dentro del rango de validez)
 */
export function filterActivePromotions(promotions: Promotion[]): Promotion[] {
  const now = new Date();
  
  return promotions.filter((promotion) => {
    if (!promotion.isActive) return false;
    
    const validFrom = new Date(promotion.validFrom);
    const validUntil = new Date(promotion.validUntil);
    
    return validUntil > now && validFrom <= now;
  });
}

/**
 * Formatea el texto de descuento
 */
export function formatDiscount(promotion: Promotion): string {
  if (promotion.discount != null) {
    return `${Math.round(promotion.discount)}% OFF`;
  }
  if (promotion.discountAmount != null) {
    return `$${Math.round(promotion.discountAmount)} OFF`;
  }
  return '';
}

/**
 * Formatea la fecha de validez
 */
export function formatValidUntil(dateString: string): string {
  const date = new Date(dateString);
  return date.toLocaleDateString('es-ES', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  });
}

