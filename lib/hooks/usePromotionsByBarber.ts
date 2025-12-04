'use client';

import { useQuery } from '@tanstack/react-query';
import { promotionApi, Promotion } from '@/lib/api/endpoints';
import { filterActivePromotions } from '@/lib/utils/promotionUtils';

export function usePromotionsByBarber(barberId: string) {
  return useQuery<Promotion[]>({
    queryKey: ['promotions', 'barber', barberId],
    queryFn: async () => {
      const promotions = await promotionApi.getPromotionsByBarber(barberId);
      // Filter active promotions
      return filterActivePromotions(promotions);
    },
    enabled: !!barberId,
    staleTime: 5 * 60 * 1000, // 5 minutes
  });
}



