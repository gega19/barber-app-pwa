'use client';

import { CreditCard } from 'lucide-react';
import { PaymentMethod } from '@/lib/api/endpoints';
import { PaymentMethodCard } from './PaymentMethodCard';
import { LoadingList } from '@/components/common/LoadingList';
import { ErrorState } from '@/components/common/ErrorState';

interface PaymentSelectionStepProps {
  paymentMethods: PaymentMethod[];
  isLoading: boolean;
  error: Error | null;
  selectedPaymentId: string | null;
  onPaymentSelected: (paymentId: string) => void;
}

export function PaymentSelectionStep({
  paymentMethods,
  isLoading,
  error,
  selectedPaymentId,
  onPaymentSelected,
}: PaymentSelectionStepProps) {
  if (isLoading) {
    return (
      <div>
        <h2 className="text-2xl font-bold text-text-primary mb-2">
          Método de pago
        </h2>
        <p className="text-sm text-text-secondary mb-6">
          Elige cómo deseas pagar
        </p>
        <LoadingList count={3} />
      </div>
    );
  }

  if (error) {
    return (
      <div>
        <h2 className="text-2xl font-bold text-text-primary mb-2">
          Método de pago
        </h2>
        <p className="text-sm text-text-secondary mb-6">
          Elige cómo deseas pagar
        </p>
        <ErrorState
          message={error.message || 'Error al cargar métodos de pago'}
          onRetry={() => window.location.reload()}
        />
      </div>
    );
  }

  if (paymentMethods.length === 0) {
    return (
      <div>
        <h2 className="text-2xl font-bold text-text-primary mb-2">
          Método de pago
        </h2>
        <p className="text-sm text-text-secondary mb-6">
          Elige cómo deseas pagar
        </p>
        <div className="flex flex-col items-center justify-center py-12">
          <CreditCard className="w-16 h-16 text-text-secondary/50 mb-4" />
          <p className="text-base text-text-secondary">
            No hay métodos de pago disponibles
          </p>
        </div>
      </div>
    );
  }

  return (
    <div>
      <h2 className="text-2xl font-bold text-text-primary mb-2">
        Método de pago
      </h2>
      <p className="text-sm text-text-secondary mb-6">
        Elige cómo deseas pagar
      </p>
      <div>
        {paymentMethods.map((method) => (
          <PaymentMethodCard
            key={method.id}
            method={method}
            isSelected={selectedPaymentId === method.id}
            onTap={() => onPaymentSelected(method.id)}
          />
        ))}
      </div>
      {typeof paymentMethods.find(method => method.id === selectedPaymentId)?.config?.instructions === 'string' && (
        <div className="rounded-xl bg-background-card p-4 text-sm text-text-secondary whitespace-pre-wrap break-words">
          <h3 className="font-semibold text-text-primary mb-2">Instrucciones de pago del barbero</h3>
          {String(paymentMethods.find(method => method.id === selectedPaymentId)?.config?.instructions)}
        </div>
      )}
      <p className="text-sm text-text-secondary mt-4">La reserva no realiza cobros automáticos.</p>
    </div>
  );
}


