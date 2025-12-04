import { Workplace } from '@/lib/api/endpoints';
import { buildImageUrl } from '@/lib/api/endpoints';

/**
 * Obtiene la URL del banner de la barbería
 */
export function getBannerUrl(workplace: Workplace): string {
  if (workplace.banner) {
    return buildImageUrl(workplace.banner);
  }
  if (workplace.image) {
    return buildImageUrl(workplace.image);
  }
  return '';
}

/**
 * Obtiene la URL de la imagen de la barbería
 */
export function getImageUrl(workplace: Workplace): string {
  if (workplace.image) {
    return buildImageUrl(workplace.image);
  }
  return '';
}

/**
 * Formatea el rating de la barbería
 */
export function formatRating(workplace: Workplace): string {
  return `${workplace.rating.toFixed(1)} (${workplace.reviews} reseñas)`;
}

/**
 * Verifica si la barbería es "Top"
 */
export function isTopWorkplace(workplace: Workplace): boolean {
  // Considerar "Top" si tiene rating >= 4.5 y al menos 10 reseñas
  return workplace.rating >= 4.5 && workplace.reviews >= 10;
}

