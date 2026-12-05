'use client';

import { useState, useEffect, useMemo } from 'react';
import { useAuthStore } from '@/lib/store/auth-store';
import { useAppointments } from '@/lib/hooks/useAppointments';
import { Appointment } from '@/lib/api/endpoints';
import { isUpcoming, parseAppointmentDateTime } from '@/lib/utils/appointmentUtils';
import { AppointmentHeader } from '@/components/appointments/AppointmentHeader';
import { AppointmentStats } from '@/components/appointments/AppointmentStats';
import { AppointmentTabs } from '@/components/appointments/AppointmentTabs';
import { AppointmentCard } from '@/components/appointments/AppointmentCard';
import { AppointmentCardSkeleton } from '@/components/appointments/AppointmentCardSkeleton';
import { AppointmentEmptyState } from '@/components/appointments/AppointmentEmptyState';
import { ErrorState } from '@/components/common/ErrorState';

export default function AppointmentsPage() {
  const [mounted, setMounted] = useState(false);
  const [activeTab, setActiveTab] = useState(0);
  const { user } = useAuthStore();
  const { data: appointments = [], isLoading, error, refetch } = useAppointments();

  useEffect(() => {
    setMounted(true);
  }, []);

  // Determinar si el usuario es barbero
  const isBarber = !!user?.isBarber && user?.barberId != null;

  // Filtrar citas según el tab activo
  const filteredAppointments = useMemo(() => {
    if (!mounted || isLoading) return [];

    let filtered: Appointment[];

    if (activeTab === 0) {
      // Todas
      filtered = [...appointments];
    } else if (activeTab === 1) {
      // Próximas
      filtered = appointments.filter(isUpcoming);
    } else {
      // Completadas
      filtered = appointments.filter((a) => a.status === 'completed');
    }

    // Ordenar por fecha y hora (más próximas primero)
    filtered.sort((a, b) => {
      const dateTimeA = parseAppointmentDateTime(a);
      const dateTimeB = parseAppointmentDateTime(b);
      return dateTimeA.getTime() - dateTimeB.getTime();
    });

    return filtered;
  }, [appointments, activeTab, mounted, isLoading]);

  if (!mounted) {
    return null;
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-background-card-dark via-background-card to-background-dark">
      <div className="pb-6">
        <AppointmentHeader isBarber={isBarber} />
        <AppointmentStats appointments={appointments} isLoading={isLoading} />
        <AppointmentTabs activeTab={activeTab} onTabChange={setActiveTab} />

        <div className="mt-2">
          {isLoading ? (
            <>
              <AppointmentCardSkeleton />
              <AppointmentCardSkeleton />
              <AppointmentCardSkeleton />
            </>
          ) : error ? (
            <div className="px-4 py-6">
              <ErrorState
                message="Error al cargar las citas"
                onRetry={() => refetch()}
              />
            </div>
          ) : filteredAppointments.length === 0 ? (
            <AppointmentEmptyState tabIndex={activeTab} />
          ) : (
            filteredAppointments.map((appointment) => (
              <AppointmentCard
                key={appointment.id}
                appointment={appointment}
                isBarber={isBarber}
                currentUser={user}
              />
            ))
          )}
        </div>
      </div>
    </div>
  );
}
