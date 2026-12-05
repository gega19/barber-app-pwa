import { useQuery } from '@tanstack/react-query';
import { paymentMethodApi } from '@/lib/api/endpoints';

export function usePaymentMethods(barberId?: string) {
  return useQuery({
    queryKey: ['paymentMethods', barberId],
    queryFn: () => paymentMethodApi.getActivePaymentMethods(barberId),
    staleTime: 1000 * 60 * 10, // 10 minutes
  });
}

export function usePaymentMethodById(id: string | null) {
  return useQuery({
    queryKey: ['paymentMethod', id],
    queryFn: () => {
      if (!id) throw new Error('Payment method ID is required');
      return paymentMethodApi.getPaymentMethodById(id);
    },
    enabled: !!id,
    staleTime: 1000 * 60 * 10, // 10 minutes
  });
}

export function usePaymentMethodWithConfig(id: string | null) {
  return useQuery({
    queryKey: ['paymentMethodWithConfig', id],
    queryFn: () => {
      if (!id) throw new Error('Payment method ID is required');
      return paymentMethodApi.getPaymentMethodWithConfig(id);
    },
    enabled: !!id,
    staleTime: 1000 * 60 * 10, // 10 minutes
  });
}


