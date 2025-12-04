'use client';

import { useQuery } from '@tanstack/react-query';
import { workplaceApi, WorkplaceMedia } from '@/lib/api/endpoints';
import { useState, useEffect } from 'react';

export function useWorkplaceMedia(workplaceId: string | undefined) {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  return useQuery<WorkplaceMedia[]>({
    queryKey: ['workplaceMedia', workplaceId],
    queryFn: () => workplaceApi.getWorkplaceMedia(workplaceId!),
    enabled: mounted && !!workplaceId,
    retry: false,
    retryOnMount: false,
    refetchOnWindowFocus: false,
    refetchOnReconnect: false,
    staleTime: 5 * 60 * 1000, // 5 minutes
  });
}

