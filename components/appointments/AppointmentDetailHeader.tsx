'use client';

import { useRouter } from 'next/navigation';
import { ArrowLeft } from 'lucide-react';
import { Appointment } from '@/lib/api/endpoints';
import { getStatusConfig } from '@/lib/utils/appointmentUtils';
import { AppBadge } from '@/components/common/AppBadge';

interface AppointmentDetailHeaderProps {
  appointment: Appointment;
}

export function AppointmentDetailHeader({ appointment }: AppointmentDetailHeaderProps) {
  const router = useRouter();
  const statusConfig = getStatusConfig(appointment.status);

  return (
    <div className="px-4 pt-4 pb-2">
      <div className="flex items-center gap-4 mb-4">
        <button
          onClick={() => router.back()}
          className="p-2 hover:bg-background-card rounded-lg transition-colors"
          aria-label="Volver"
        >
          <ArrowLeft className="w-6 h-6 text-text-primary" />
        </button>
        <div className="flex-1">
          <h1 className="text-2xl font-bold text-text-primary">Detalle de Cita</h1>
        </div>
        <AppBadge
          text={statusConfig.label}
          type={statusConfig.badgeType}
        />
      </div>
    </div>
  );
}

