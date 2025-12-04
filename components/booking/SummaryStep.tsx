'use client';

import { Scissors, Calendar, Clock, CreditCard } from 'lucide-react';
import { Service, PaymentMethod, Promotion } from '@/lib/api/endpoints';
import { AppCard } from '@/components/common/AppCard';
import { formatAppointmentDate } from '@/lib/utils/appointmentUtils';
import { PriceBreakdown } from './PriceBreakdown';

interface SummaryStepProps {
  selectedService: Service;
  selectedDate: Date;
  selectedTime: string;
  selectedPaymentMethod: PaymentMethod | null;
  activePromotion?: Promotion | null;
  basePrice: number;
  discountAmount: number;
  totalPrice: number;
}

export function SummaryStep({
  selectedService,
  selectedDate,
  selectedTime,
  selectedPaymentMethod,
  activePromotion,
  basePrice,
  discountAmount,
  totalPrice,
}: SummaryStepProps) {
  return (
    <div>
      <h2 className="text-2xl font-bold text-text-primary mb-6">
        Resumen de tu cita
      </h2>

      <AppCard className="p-5">
        <div className="space-y-4">
          {/* Service */}
          <div className="flex items-start gap-3">
            <Scissors className="w-5 h-5 text-primary-gold flex-shrink-0 mt-0.5" />
            <div className="flex-1 min-w-0">
              <p className="text-xs text-text-secondary mb-1">Servicio</p>
              <p className="text-base font-semibold text-text-primary">
                {selectedService.name}
              </p>
            </div>
          </div>

          <div className="h-px bg-border-gold" />

          {/* Date */}
          <div className="flex items-start gap-3">
            <Calendar className="w-5 h-5 text-primary-gold flex-shrink-0 mt-0.5" />
            <div className="flex-1 min-w-0">
              <p className="text-xs text-text-secondary mb-1">Fecha</p>
              <p className="text-base font-semibold text-text-primary">
                {formatAppointmentDate(selectedDate)}
              </p>
            </div>
          </div>

          <div className="h-px bg-border-gold" />

          {/* Time */}
          <div className="flex items-start gap-3">
            <Clock className="w-5 h-5 text-primary-gold flex-shrink-0 mt-0.5" />
            <div className="flex-1 min-w-0">
              <p className="text-xs text-text-secondary mb-1">Hora</p>
              <p className="text-base font-semibold text-text-primary">
                {selectedTime}
              </p>
            </div>
          </div>

          <div className="h-px bg-border-gold" />

          {/* Payment Method */}
          <div className="flex items-start gap-3">
            <CreditCard className="w-5 h-5 text-primary-gold flex-shrink-0 mt-0.5" />
            <div className="flex-1 min-w-0">
              <p className="text-xs text-text-secondary mb-1">
                Método de pago
              </p>
              <p className="text-base font-semibold text-text-primary">
                {selectedPaymentMethod?.name || 'No seleccionado'}
              </p>
            </div>
          </div>

          <div className="pt-4">
            <PriceBreakdown
              basePrice={basePrice}
              discountAmount={discountAmount}
              totalPrice={totalPrice}
              promotion={activePromotion}
            />
          </div>
        </div>
      </AppCard>
    </div>
  );
}


