import { Barber, Workplace } from '@/lib/api/endpoints';
import { HOME_CONSTANTS } from '@/lib/constants/homeConstants';

/**
 * Utilidades para filtrar y ordenar listas
 */
export class FilterUtils {
  /**
   * Filtra barberos por búsqueda
   */
  static filterBarbersBySearch(barbers: Barber[], query: string): Barber[] {
    if (!query || query.trim() === '') {
      return barbers;
    }

    const lowerQuery = query.toLowerCase().trim();
    return barbers.filter((barber) => {
      const nameMatch = barber.name.toLowerCase().includes(lowerQuery);
      const locationMatch = barber.location?.toLowerCase().includes(lowerQuery) ?? false;
      const specialtyMatch = barber.specialties?.some((s) =>
        s.toLowerCase().includes(lowerQuery)
      ) ?? false;

      return nameMatch || locationMatch || specialtyMatch;
    });
  }

  /**
   * Filtra barberías por búsqueda
   */
  static filterWorkplacesBySearch(
    workplaces: Workplace[],
    query: string
  ): Workplace[] {
    if (!query || query.trim() === '') {
      return workplaces;
    }

    const lowerQuery = query.toLowerCase().trim();
    return workplaces.filter((workplace) => {
      const nameMatch = workplace.name.toLowerCase().includes(lowerQuery);
      const cityMatch = workplace.city?.toLowerCase().includes(lowerQuery) ?? false;
      const addressMatch = workplace.address?.toLowerCase().includes(lowerQuery) ?? false;

      return nameMatch || cityMatch || addressMatch;
    });
  }

  /**
   * Ordena barberos según los criterios especificados
   */
  static sortBarbers(
    barbers: Barber[],
    sortBy: string,
    sortOrder: string
  ): Barber[] {
    const sorted = [...barbers];

    sorted.sort((a, b) => {
      let comparison = 0;

      switch (sortBy) {
        case HOME_CONSTANTS.SORT_BY_RATING:
          comparison = a.rating - b.rating;
          break;
        case HOME_CONSTANTS.SORT_BY_REVIEWS:
          comparison = a.reviews - b.reviews;
          break;
        default:
          comparison = a.rating - b.rating;
      }

      return sortOrder === HOME_CONSTANTS.SORT_ORDER_DESC
        ? -comparison
        : comparison;
    });

    return sorted;
  }

  /**
   * Ordena barberías según los criterios especificados
   */
  static sortWorkplaces(
    workplaces: Workplace[],
    sortBy: string,
    sortOrder: string
  ): Workplace[] {
    const sorted = [...workplaces];

    sorted.sort((a, b) => {
      let comparison = 0;

      switch (sortBy) {
        case HOME_CONSTANTS.SORT_BY_RATING:
          comparison = a.rating - b.rating;
          break;
        case HOME_CONSTANTS.SORT_BY_REVIEWS:
          comparison = a.reviews - b.reviews;
          break;
        default:
          comparison = a.rating - b.rating;
      }

      return sortOrder === HOME_CONSTANTS.SORT_ORDER_DESC
        ? -comparison
        : comparison;
    });

    return sorted;
  }

  /**
   * Aplica filtros y ordenamiento a barberos
   */
  static applyBarberFilters(
    barbers: Barber[],
    searchQuery: string,
    sortBy: string,
    sortOrder: string
  ): Barber[] {
    // Primero filtrar por búsqueda
    const filtered = this.filterBarbersBySearch(barbers, searchQuery);

    // Luego ordenar
    return this.sortBarbers(filtered, sortBy, sortOrder);
  }

  /**
   * Aplica filtros y ordenamiento a barberías
   */
  static applyWorkplaceFilters(
    workplaces: Workplace[],
    searchQuery: string,
    sortBy: string,
    sortOrder: string
  ): Workplace[] {
    // Primero filtrar por búsqueda
    const filtered = this.filterWorkplacesBySearch(workplaces, searchQuery);

    // Luego ordenar
    return this.sortWorkplaces(filtered, sortBy, sortOrder);
  }
}


