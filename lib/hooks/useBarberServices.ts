'use client';

import { useQuery } from '@tanstack/react-query';
import { serviceApi, Service } from '@/lib/api/endpoints';

export function useBarberServices(barberId: string) {
  return useQuery<Service[]>({
    queryKey: ['barber-services', barberId],
    queryFn: () => serviceApi.getBarberServices(barberId),
    enabled: !!barberId,
    staleTime: 5 * 60 * 1000, // 5 minutes
  });
}



