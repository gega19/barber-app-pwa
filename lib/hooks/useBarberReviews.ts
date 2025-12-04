'use client';

import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { reviewApi, Review } from '@/lib/api/endpoints';

export function useReviewsByBarber(barberId: string) {
  return useQuery<Review[]>({
    queryKey: ['reviews', 'barber', barberId],
    queryFn: () => reviewApi.getReviewsByBarber(barberId),
    enabled: !!barberId,
    staleTime: 2 * 60 * 1000, // 2 minutes
  });
}

export function useHasUserReviewedBarber(barberId: string, enabled: boolean = true) {
  return useQuery<boolean>({
    queryKey: ['reviews', 'check', 'barber', barberId],
    queryFn: () => reviewApi.hasUserReviewedBarber(barberId),
    enabled: enabled && !!barberId,
    staleTime: 2 * 60 * 1000, // 2 minutes
  });
}

export function useCreateBarberReview() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (data: { barberId: string; rating: number; comment?: string }) =>
      reviewApi.createReview({
        barberId: data.barberId,
        rating: data.rating,
        comment: data.comment,
      }),
    onSuccess: (_, variables) => {
      // Invalidate reviews queries for this barber
      queryClient.invalidateQueries({ queryKey: ['reviews', 'barber', variables.barberId] });
      queryClient.invalidateQueries({ queryKey: ['reviews', 'check', 'barber', variables.barberId] });
      // Also invalidate barbers query to update rating/reviews count
      queryClient.invalidateQueries({ queryKey: ['barbers'] });
    },
  });
}



