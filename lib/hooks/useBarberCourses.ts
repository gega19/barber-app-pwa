'use client';

import { useQuery } from '@tanstack/react-query';
import { barberCourseApi, BarberCourse } from '@/lib/api/endpoints';

export function useBarberCourses(barberId: string) {
  return useQuery<BarberCourse[]>({
    queryKey: ['barber-courses', barberId],
    queryFn: () => barberCourseApi.getBarberCourses(barberId),
    enabled: !!barberId,
    staleTime: 5 * 60 * 1000, // 5 minutes
  });
}



