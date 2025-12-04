'use client';

import { useQuery } from '@tanstack/react-query';
import { promotionApi, Promotion } from '@/lib/api/endpoints';
import { filterActivePromotions } from '@/lib/utils/promotionUtils';
import { useState, useEffect } from 'react';

export function usePromotions() {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  return useQuery<Promotion[]>({
    queryKey: ['promotions', 'active'],
    queryFn: async () => {
      const promotions = await promotionApi.getPromotions();
      // Filter active promotions (not expired and within validity range)
      return filterActivePromotions(promotions);
    },
    enabled: mounted, // Only run query when mounted (client-side)
    retry: false,
    retryOnMount: false,
    refetchOnWindowFocus: false,
    refetchOnReconnect: false,
    staleTime: 5 * 60 * 1000, // Consider data fresh for 5 minutes
  });
}

