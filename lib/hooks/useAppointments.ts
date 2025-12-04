'use client';

import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { appointmentApi, Appointment } from '@/lib/api/endpoints';
import { useState, useEffect } from 'react';

export function useAppointments() {
  const [mounted, setMounted] = useState(false);
  const queryClient = useQueryClient();

  useEffect(() => {
    setMounted(true);
  }, []);

  const query = useQuery<Appointment[]>({
    queryKey: ['appointments'],
    queryFn: () => appointmentApi.getAppointments(),
    enabled: mounted,
    retry: false,
    retryOnMount: false,
    refetchOnWindowFocus: false,
    refetchOnReconnect: false,
    staleTime: 2 * 60 * 1000, // 2 minutes
  });

  const cancelMutation = useMutation({
    mutationFn: (id: string) => appointmentApi.cancelAppointment(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['appointments'] });
    },
  });

  const markAsAttendedMutation = useMutation({
    mutationFn: (id: string) => appointmentApi.markAsAttended(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['appointments'] });
    },
  });

  const createMutation = useMutation({
    mutationFn: (data: {
      barberId: string;
      serviceId?: string;
      date: string;
      time: string;
      paymentMethod: string;
      paymentProof?: string;
      notes?: string;
      currentTime?: string;
    }) => appointmentApi.createAppointment(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['appointments'] });
      queryClient.invalidateQueries({ queryKey: ['availableSlots'] });
    },
  });

  return {
    ...query,
    cancelAppointment: cancelMutation.mutateAsync,
    markAsAttended: markAsAttendedMutation.mutateAsync,
    createAppointment: createMutation.mutateAsync,
    isCancelling: cancelMutation.isPending,
    isCompleting: markAsAttendedMutation.isPending,
    isCreating: createMutation.isPending,
  };
}

