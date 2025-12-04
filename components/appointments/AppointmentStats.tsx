'use client';

import { Appointment } from '@/lib/api/endpoints';
import { isUpcoming } from '@/lib/utils/appointmentUtils';

interface AppointmentStatsProps {
  appointments: Appointment[];
  isLoading?: boolean;
}

export function AppointmentStats({ appointments, isLoading }: AppointmentStatsProps) {
  if (isLoading) {
    return (
      <div className="px-4 pb-4 flex gap-3">
        <div className="flex-1 h-12 bg-background-card-dark rounded-lg animate-pulse" />
        <div className="flex-1 h-12 bg-background-card-dark rounded-lg animate-pulse" />
      </div>
    );
  }

  const total = appointments.length;
  const upcoming = appointments.filter(isUpcoming).length;

  return (
    <div className="px-4 pb-4 flex gap-3">
      <div className="flex-1 p-3 bg-primary-gold/20 rounded-lg border-2 border-primary-gold/30">
        <p className="text-center text-primary-gold text-sm font-semibold">
          {total} Total
        </p>
      </div>
      <div className="flex-1 p-3 bg-primary-gold/20 rounded-lg border-2 border-primary-gold/30">
        <p className="text-center text-primary-gold text-sm font-semibold">
          {upcoming} Próximas
        </p>
      </div>
    </div>
  );
}

