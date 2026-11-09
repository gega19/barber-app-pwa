'use client';

import { useState, useEffect } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { useQuery } from '@tanstack/react-query';
import { appointmentApi, Appointment } from '@/lib/api/endpoints';
import { useAuthStore } from '@/lib/store/auth-store';
import { useAppointments } from '@/lib/hooks/useAppointments';
import { formatAppointmentDate, getPaymentMethodLabel, canCancel } from '@/lib/utils/appointmentUtils';
import { AppointmentDetailHeader } from '@/components/appointments/AppointmentDetailHeader';
import { AppointmentProfileCard } from '@/components/appointments/AppointmentProfileCard';
import { AppointmentDetailRow } from '@/components/appointments/AppointmentDetailRow';
import { PaymentStatusWidget } from '@/components/appointments/PaymentStatusWidget';
import { AppCard } from '@/components/common/AppCard';
import { AppButton, ButtonType } from '@/components/common/AppButton';
import { Calendar, Clock, CreditCard, StickyNote, Scissors, CheckCircle, X } from 'lucide-react';
import Image from 'next/image';
import { buildImageUrl } from '@/lib/api/endpoints';

export default function AppointmentDetailPage() {
  const params = useParams();
  const router = useRouter();
  const { user } = useAuthStore();
  const { cancelAppointment, markAsAttended, isCancelling, isCompleting } = useAppointments();
  const appointmentId = params.id as string;

  // Fetch appointment details
  const { data: appointments = [], isLoading } = useQuery<Appointment[]>({
    queryKey: ['appointments'],
    queryFn: () => appointmentApi.getAppointments(),
    enabled: !!appointmentId,
  });

  const appointment = appointments.find((a) => a.id === appointmentId);

  // Determinar si el usuario es barbero
  const isBarber = user != null &&
    appointment?.barber != null &&
    user.barberId != null &&
    user.barberId === appointment.barber.id;

  const handleCancel = async () => {
    if (!appointment) return;
    
    const confirmed = window.confirm(
      isBarber
        ? '¿Estás seguro de que deseas cancelar esta cita? El cliente será notificado.'
        : '¿Estás seguro de que deseas cancelar esta cita? Esta acción no se puede deshacer.'
    );

    if (confirmed) {
      try {
        await cancelAppointment(appointment.id);
        router.back();
      } catch (error) {
        console.error('Error canceling appointment:', error);
        alert('Error al cancelar la cita');
      }
    }
  };

  const handleMarkAsAttended = async () => {
    if (!appointment) return;

    const confirmed = window.confirm(
      '¿Estás seguro de que deseas marcar esta cita como completada?'
    );

    if (confirmed) {
      try {
        await markAsAttended(appointment.id);
        router.back();
      } catch (error) {
        console.error('Error marking as attended:', error);
        alert('Error al completar la cita');
      }
    }
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-background-card-dark via-background-card to-background-dark">
        <div className="px-4 py-8">
          <div className="h-8 bg-background-card-dark rounded animate-pulse mb-4" />
          <div className="h-64 bg-background-card-dark rounded animate-pulse" />
        </div>
      </div>
    );
  }

  if (!appointment) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-background-card-dark via-background-card to-background-dark">
        <div className="px-4 py-8">
          <p className="text-text-secondary text-center">Cita no encontrada</p>
        </div>
      </div>
    );
  }

  const canCancelAppointment = canCancel(appointment);
  const showBarberActions = isBarber &&
    appointment.status !== 'completed' &&
    appointment.status !== 'cancelled';
  const showClientActions = !isBarber &&
    (appointment.status === 'pending' || appointment.status === 'upcoming');

  return (
    <div className="min-h-screen bg-gradient-to-b from-background-card-dark via-background-card to-background-dark">
      <AppointmentDetailHeader appointment={appointment} />

      <div className="px-4 pb-6 space-y-4">
        {/* Profile Card */}
        <AppointmentProfileCard appointment={appointment} isBarber={isBarber} />

        {/* Appointment Details */}
        <div>
          <h2 className="text-xl font-bold text-text-primary mb-3">
            Información de la Cita
          </h2>
          <AppCard padding="p-5" className="w-full">
            <div className="space-y-4">
              <AppointmentDetailRow
                icon={Calendar}
                label="Fecha"
                value={formatAppointmentDate(appointment.date)}
              />
              <div className="h-px bg-primary-gold/30" />
              <AppointmentDetailRow
                icon={Clock}
                label="Hora"
                value={appointment.time}
              />
              {appointment.paymentMethod && (
                <>
                  <div className="h-px bg-primary-gold/30" />
                  <AppointmentDetailRow
                    icon={CreditCard}
                    label="Método de Pago"
                    value={appointment.paymentMethodName || getPaymentMethodLabel(appointment.paymentMethod)}
                  />
                </>
              )}
              {appointment.paymentStatus && (
                <>
                  <div className="h-px bg-primary-gold/30" />
                  <PaymentStatusWidget appointment={appointment} />
                </>
              )}
              {appointment.notes && (
                <>
                  <div className="h-px bg-primary-gold/30" />
                  <AppointmentDetailRow
                    icon={StickyNote}
                    label="Notas"
                    value={appointment.notes}
                    isMultiline
                  />
                </>
              )}
            </div>
          </AppCard>
        </div>

        {/* Service */}
        {appointment.serviceId && (
          <div>
            <AppCard padding="p-5" className="w-full">
              <div className="flex items-center gap-2 mb-3">
                <Scissors className="w-5 h-5 text-primary-gold" />
                <h3 className="text-lg font-semibold text-text-primary">Servicio</h3>
              </div>
              <p className="text-sm text-text-secondary">
                ID: {appointment.serviceId}
              </p>
            </AppCard>
          </div>
        )}

        {/* Payment Proof */}
        {appointment.paymentProof && (
          <div>
            <h2 className="text-xl font-bold text-text-primary mb-3">
              Comprobante de Pago
            </h2>
            <AppCard padding="p-4" className="w-full">
              <div className="relative w-full aspect-video rounded-lg overflow-hidden bg-background-card-dark">
                <Image
                  src={buildImageUrl(appointment.paymentProof)}
                  alt="Comprobante de pago"
                  fill
                  className="object-contain"
                />
              </div>
            </AppCard>
          </div>
        )}

        {/* Actions for Barbers */}
        {showBarberActions && (
          <div className="flex gap-3 pt-2">
            <AppButton
              text={isCompleting ? 'Completando...' : 'Completar'}
              onPressed={handleMarkAsAttended}
              disabled={isCompleting || isCancelling}
              isLoading={isCompleting}
              type={ButtonType.PRIMARY}
              icon={<CheckCircle className="w-5 h-5" />}
            />
            <AppButton
              text={isCancelling ? 'Cancelando...' : 'Cancelar'}
              onPressed={handleCancel}
              disabled={isCompleting || isCancelling}
              isLoading={isCancelling}
              type={ButtonType.SECONDARY}
              icon={<X className="w-5 h-5" />}
            />
          </div>
        )}

        {/* Actions for Clients */}
        {showClientActions && canCancelAppointment && (
          <div className="pt-2">
            <AppButton
              text={isCancelling ? 'Cancelando...' : 'Cancelar Cita'}
              onPressed={handleCancel}
              disabled={isCancelling}
              isLoading={isCancelling}
              type={ButtonType.OUTLINE}
              icon={<X className="w-5 h-5" />}
            />
          </div>
        )}

        {/* Rating (TODO) */}
        {appointment.status === 'completed' && !appointment.rating && (
          <div className="pt-2">
            <AppButton
              text="Calificar Cita"
              onPressed={() => {
                alert('Funcionalidad de calificación próximamente');
              }}
              type={ButtonType.PRIMARY}
            />
          </div>
        )}
      </div>
    </div>
  );
}

