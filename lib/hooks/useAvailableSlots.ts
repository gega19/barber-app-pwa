import { useQuery } from '@tanstack/react-query';
import { barberAvailabilityApi } from '@/lib/api/endpoints';
import { formatDateForAPI, getCurrentTime } from '@/lib/utils/bookingUtils';

export function useAvailableSlots(
  barberId: string,
  date: Date | null,
  enabled: boolean = true
) {
  return useQuery({
    queryKey: ['availableSlots', barberId, date ? formatDateForAPI(date) : null],
    queryFn: async () => {
      if (!date) return [];
      const dateStr = formatDateForAPI(date);
      const currentTime = getCurrentTime();
      return barberAvailabilityApi.getAvailableSlots(barberId, dateStr, currentTime);
    },
    enabled: enabled && !!date && !!barberId,
    staleTime: 1000 * 60 * 5, // 5 minutes
  });
}


