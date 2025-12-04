'use client';

import { useQuery } from '@tanstack/react-query';
import { barberApi, Barber } from '@/lib/api/endpoints';
import { useState, useEffect } from 'react';

export function useBarbersByWorkplace(workplaceId: string | undefined) {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  return useQuery<Barber[]>({
    queryKey: ['barbersByWorkplace', workplaceId],
    queryFn: () => barberApi.getBarbersByWorkplace(workplaceId!),
    enabled: mounted && !!workplaceId,
    retry: false,
    retryOnMount: false,
    refetchOnWindowFocus: false,
    refetchOnReconnect: false,
    staleTime: 5 * 60 * 1000, // 5 minutes
  });
}

