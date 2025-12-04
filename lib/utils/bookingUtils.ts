import { Service, Promotion } from '@/lib/api/endpoints';

/**
 * Calcula el precio base del servicio
 */
export function calculateBasePrice(
  service: Service | null | undefined,
  barberPrice: number
): number {
  if (!service) {
    return barberPrice;
  }
  return service.price;
}

/**
 * Calcula el monto de descuento basado en la promoción
 */
export function calculateDiscount(
  basePrice: number,
  promotion: Promotion | null | undefined
): number {
  if (!promotion) return 0;

  if (promotion.discountAmount != null) {
    return promotion.discountAmount;
  } else if (promotion.discount != null) {
    return basePrice * (promotion.discount / 100);
  }
  return 0;
}

/**
 * Calcula el precio final después de aplicar descuentos
 */
export function calculateTotalPrice(
  basePrice: number,
  discountAmount: number
): number {
  return basePrice - discountAmount;
}

/**
 * Calcula el precio final completo (base, descuento y total)
 */
export function calculatePriceBreakdown(
  service: Service | null | undefined,
  barberPrice: number,
  promotion: Promotion | null | undefined
): {
  basePrice: number;
  discountAmount: number;
  totalPrice: number;
} {
  const basePrice = calculateBasePrice(service, barberPrice);
  const discountAmount = calculateDiscount(basePrice, promotion);
  const totalPrice = calculateTotalPrice(basePrice, discountAmount);

  return {
    basePrice,
    discountAmount,
    totalPrice,
  };
}

/**
 * Verifica si una fecha es válida para reservar (no puede ser en el pasado)
 */
export function isValidBookingDate(date: Date): boolean {
  const now = new Date();
  const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  const selectedDate = new Date(date.getFullYear(), date.getMonth(), date.getDate());
  return selectedDate >= today;
}

/**
 * Encuentra la primera promoción activa de una lista
 */
export function findActivePromotion(
  promotions: Promotion[]
): Promotion | null {
  if (promotions.length === 0) return null;

  const now = new Date();
  // Obtener la primera promoción activa y válida
  const activePromotion = promotions.find(
    (p) =>
      p.isActive &&
      new Date(p.validFrom) < now &&
      new Date(p.validUntil) > now
  );

  return activePromotion || null;
}

/**
 * Formatea una fecha a YYYY-MM-DD
 */
export function formatDateForAPI(date: Date): string {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

/**
 * Obtiene la hora actual en formato HH:mm
 */
export function getCurrentTime(): string {
  const now = new Date();
  const hours = String(now.getHours()).padStart(2, '0');
  const minutes = String(now.getMinutes()).padStart(2, '0');
  return `${hours}:${minutes}`;
}


