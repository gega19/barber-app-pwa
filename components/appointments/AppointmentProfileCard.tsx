'use client';

import { Appointment, User } from '@/lib/api/endpoints';
import { AppCard } from '@/components/common/AppCard';
import { AppAvatar } from '@/components/common/AppAvatar';

interface AppointmentProfileCardProps {
  appointment: Appointment;
  isBarber: boolean;
}

export function AppointmentProfileCard({ appointment, isBarber }: AppointmentProfileCardProps) {
  let avatarUrl: string | null | undefined;
  let avatarSeed: string | null | undefined;
  let name: string;
  let specialtyOrPhone: string | null | undefined;
  let email: string | undefined;

  if (isBarber) {
    name = appointment.client?.name || 'Cliente desconocido';
    avatarUrl = appointment.client?.avatar;
    avatarSeed = appointment.client?.avatarSeed || appointment.client?.name;
    specialtyOrPhone = appointment.client?.phone || undefined;
    email = appointment.client?.email;
  } else {
    name = appointment.barber?.name || 'Barbero desconocido';
    avatarUrl = appointment.barber?.image || appointment.barber?.avatar;
    avatarSeed = appointment.barber?.avatarSeed || appointment.barber?.name;
    specialtyOrPhone = appointment.barber?.specialty || appointment.barber?.specialties?.[0];
  }

  return (
    <AppCard padding="p-4" className="w-full">
      <div className="flex items-center gap-4">
        <AppAvatar
          imageUrl={avatarUrl}
          name={name}
          avatarSeed={avatarSeed}
          size={80}
        />
        <div className="flex-1 min-w-0">
          <h3 className="text-xl font-semibold text-text-primary mb-1 truncate">
            {name}
          </h3>
          {specialtyOrPhone && (
            <p className="text-sm text-text-secondary mb-1">
              {specialtyOrPhone}
            </p>
          )}
          {email && (
            <p className="text-xs text-text-secondary truncate">
              {email}
            </p>
          )}
        </div>
      </div>
    </AppCard>
  );
}

