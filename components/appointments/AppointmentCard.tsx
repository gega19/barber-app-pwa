'use client';

import { useRouter } from 'next/navigation';
import { Calendar, Clock, CreditCard } from 'lucide-react';
import { Appointment, User } from '@/lib/api/endpoints';
import { formatAppointmentDate, getStatusConfig, getPaymentMethodLabel } from '@/lib/utils/appointmentUtils';
import { AppCard } from '@/components/common/AppCard';
import { AppAvatar } from '@/components/common/AppAvatar';
import { AppBadge } from '@/components/common/AppBadge';

interface AppointmentCardProps {
  appointment: Appointment;
  isBarber: boolean;
  currentUser?: User | null;
}

export function AppointmentCard({ appointment, isBarber, currentUser }: AppointmentCardProps) {
  const router = useRouter();

  // Determinar si el usuario actual es el barbero de esta cita específica
  const isUserBarber = currentUser != null && 
    appointment.barber != null && 
    currentUser.barberId != null && 
    currentUser.barberId === appointment.barber.id;

  // Determinar qué información mostrar
  let avatarUrl: string | null | undefined;
  let avatarSeed: string | null | undefined;
  let name: string;
  let specialtyOrPhone: string | null | undefined;

  if (isUserBarber) {
    // Si el usuario es el barbero, mostrar información del cliente
    name = appointment.client?.name || 'Cliente desconocido';
    avatarUrl = appointment.client?.avatar;
    avatarSeed = appointment.client?.avatarSeed || appointment.client?.name;
    specialtyOrPhone = appointment.client?.phone || undefined;
  } else {
    // Si el usuario es el cliente, mostrar información del barbero
    name = appointment.barber?.name || 'Barbero desconocido';
    avatarUrl = appointment.barber?.image || appointment.barber?.avatar;
    avatarSeed = appointment.barber?.avatarSeed || appointment.barber?.name;
    specialtyOrPhone = appointment.barber?.specialty || appointment.barber?.specialties?.[0];
  }

  const statusConfig = getStatusConfig(appointment.status);
  const dateFormat = formatAppointmentDate(appointment.date);

  const handleClick = () => {
    router.push(`/appointments/${appointment.id}`);
  };

  return (
    <div className="px-4 pb-4">
      <AppCard
        onClick={handleClick}
        padding="p-4"
        className="w-full"
      >
        <div className="flex items-start gap-4">
          {/* Avatar */}
          <AppAvatar
            imageUrl={avatarUrl}
            name={name}
            avatarSeed={avatarSeed}
            size={64}
          />

          {/* Content */}
          <div className="flex-1 min-w-0">
            <div className="flex items-start justify-between gap-2 mb-1">
              <h3 className="text-lg font-semibold text-text-primary truncate">
                {name}
              </h3>
              <AppBadge
                text={statusConfig.label}
                type={statusConfig.badgeType}
              />
            </div>

            {specialtyOrPhone && (
              <p className="text-sm text-text-secondary mb-2">
                {specialtyOrPhone}
              </p>
            )}

            <div className="space-y-2">
              {/* Date */}
              <div className="flex items-center gap-2">
                <Calendar className="w-4 h-4 text-text-secondary flex-shrink-0" />
                <p className="text-sm text-text-secondary truncate">
                  {dateFormat}
                </p>
              </div>

              {/* Time */}
              <div className="flex items-center gap-2">
                <Clock className="w-4 h-4 text-text-secondary flex-shrink-0" />
                <p className="text-sm text-text-secondary">
                  {appointment.time}
                </p>
              </div>

              {/* Payment Method */}
              {appointment.paymentMethod && (
                <div className="flex items-center gap-2">
                  <CreditCard className="w-4 h-4 text-text-secondary flex-shrink-0" />
                  <p className="text-sm text-text-secondary">
                    {appointment.paymentMethodName || getPaymentMethodLabel(appointment.paymentMethod)}
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>
      </AppCard>
    </div>
  );
}

