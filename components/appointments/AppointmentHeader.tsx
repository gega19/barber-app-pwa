'use client';

import { useAuthStore } from '@/lib/store/auth-store';

interface AppointmentHeaderProps {
  isBarber: boolean;
}

export function AppointmentHeader({ isBarber }: AppointmentHeaderProps) {
  return (
    <div className="px-4 pt-4 pb-2">
      <h1 className="text-3xl font-bold text-primary-gold mb-1">
        Citas
      </h1>
      <p className="text-text-secondary text-sm">
        {isBarber
          ? 'Tus citas programadas y completadas'
          : 'Tus citas pasadas y futuras'}
      </p>
    </div>
  );
}

