'use client';

import { useQuery } from '@tanstack/react-query';
import { workplaceApi, Workplace } from '@/lib/api/endpoints';
import { useState, useEffect } from 'react';

export function useWorkplaces() {
  // Use state to avoid hydration mismatch
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  // Public endpoint - no auth required, but only fetch when mounted (client-side)
  return useQuery<Workplace[]>({
    queryKey: ['workplaces', 'all'],
    queryFn: () => workplaceApi.getWorkplaces(), // Get all workplaces for filtering
    enabled: mounted, // Only run query when mounted (client-side)
    retry: false, // Don't retry on errors
    retryOnMount: false, // Don't retry on mount if query failed
    refetchOnWindowFocus: false, // Don't refetch on window focus
    refetchOnReconnect: false, // Don't refetch on reconnect
    staleTime: 5 * 60 * 1000, // Consider data fresh for 5 minutes
  });
}

export function useWorkplaceById(workplaceId: string) {
  return useQuery<Workplace>({
    queryKey: ['workplaces', workplaceId],
    queryFn: () => workplaceApi.getWorkplaceById(workplaceId),
    enabled: !!workplaceId,
    staleTime: 5 * 60 * 1000, // 5 minutes
  });
}

