'use client';

import { useQuery } from '@tanstack/react-query';
import { authApi, UserStats } from '@/lib/api/endpoints';
import { useState, useEffect } from 'react';

export function useUserStats() {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  return useQuery<UserStats>({
    queryKey: ['userStats'],
    queryFn: () => authApi.getUserStats(),
    enabled: mounted,
    retry: false,
    retryOnMount: false,
    refetchOnWindowFocus: false,
    refetchOnReconnect: false,
    staleTime: 2 * 60 * 1000, // 2 minutes
  });
}

