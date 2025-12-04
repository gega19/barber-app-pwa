'use client';

import { useQuery } from '@tanstack/react-query';
import { barberApi, Barber } from '@/lib/api/endpoints';
import { useState, useEffect } from 'react';

export function useBarbers() {
  // Use state to avoid hydration mismatch
  const [hasToken, setHasToken] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    // Only check token on client side
    const token = localStorage.getItem('auth_token');
    setHasToken(!!token);
    
    // Listen for token changes
    const handleStorageChange = () => {
      const token = localStorage.getItem('auth_token');
      setHasToken(!!token);
    };
    
    window.addEventListener('storage', handleStorageChange);
    // Also listen for custom event when token is set
    window.addEventListener('auth:token-set', handleStorageChange);
    
    return () => {
      window.removeEventListener('storage', handleStorageChange);
      window.removeEventListener('auth:token-set', handleStorageChange);
    };
  }, []);

  return useQuery<Barber[]>({
    queryKey: ['barbers', 'best'],
    queryFn: () => barberApi.getBestBarbers(100), // Get more barbers for filtering
    enabled: mounted && hasToken, // Only run query if mounted and we have a token
    retry: false, // Don't retry on 401 errors
    retryOnMount: false, // Don't retry on mount if query failed
    refetchOnWindowFocus: false, // Don't refetch on window focus
    refetchOnReconnect: false, // Don't refetch on reconnect
    staleTime: 5 * 60 * 1000, // Consider data fresh for 5 minutes
  });
}

export function useBarberById(barberId: string) {
  return useQuery<Barber>({
    queryKey: ['barbers', barberId],
    queryFn: () => barberApi.getBarberById(barberId),
    enabled: !!barberId,
    staleTime: 5 * 60 * 1000, // 5 minutes
  });
}

