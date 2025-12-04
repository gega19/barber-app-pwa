'use client';

import { useQuery } from '@tanstack/react-query';
import { barberMediaApi, BarberMedia } from '@/lib/api/endpoints';

export function useBarberMedia(barberId: string) {
  return useQuery<BarberMedia[]>({
    queryKey: ['barber-media', barberId],
    queryFn: () => barberMediaApi.getBarberMedia(barberId),
    enabled: !!barberId,
    staleTime: 5 * 60 * 1000, // 5 minutes
  });
}



