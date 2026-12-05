'use client';

import { Appointment } from '@/lib/api/endpoints';
import { AppBadge } from '@/components/common/AppBadge';

interface PaymentStatusWidgetProps {
  appointment: Appointment;
}

export function PaymentStatusWidget({ appointment }: PaymentStatusWidgetProps) {
  if (!appointment.paymentStatus) return null;

  const getStatusConfig = () => {
    switch (appointment.paymentStatus?.toUpperCase()) {
      case 'VERIFIED':
        return { label: 'Verificado', type: 'success' as const };
      case 'REJECTED':
        return { label: 'Rechazado', type: 'error' as const };
      case 'PARTIAL':
        return { label: 'Anticipo recibido', type: 'warning' as const };
      case 'NOT_REQUIRED':
        return { label: 'Se paga en la barbería', type: 'secondary' as const };
      case 'PENDING':
      default:
        return { label: 'Pendiente', type: 'warning' as const };
    }
  };

  const statusConfig = getStatusConfig();

  return (
    <div className="flex items-start gap-3">
      <div className="w-5 h-5 flex-shrink-0" />
      <div className="flex-1 min-w-0">
        <p className="text-sm text-text-secondary mb-1">Estado de Pago</p>
        <AppBadge
          text={statusConfig.label}
          type={statusConfig.type}
        />
        {appointment.paymentStatus?.toUpperCase() === 'PARTIAL' && appointment.balanceDue != null && (
          <p className="mt-1 text-sm text-text-secondary">Saldo {appointment.balanceDue}</p>
        )}
      </div>
    </div>
  );
}

