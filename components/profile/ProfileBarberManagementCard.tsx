'use client';

import { useRouter } from 'next/navigation';
import { AppCard } from '@/components/common/AppCard';
import { Eye, Badge, Scissors, Image as ImageIcon, GraduationCap, Clock } from 'lucide-react';
import { ProfileSettingsRow } from './ProfileSettingsRow';

interface ProfileBarberManagementCardProps {
  userBarberId: string;
}

export function ProfileBarberManagementCard({ userBarberId }: ProfileBarberManagementCardProps) {
  const router = useRouter();

  return (
    <div className="px-4 pb-4">
      <h2 className="text-lg font-semibold text-text-primary mb-3 px-1">
        Gestión de Perfil
      </h2>
      <AppCard padding="p-4" className="w-full">
        <div className="space-y-0">
          <ProfileSettingsRow
            icon={Eye}
            title="Ver mi perfil público"
            subtitle="Cómo ven tu perfil los demás"
            onTap={() => router.push(`/barber/${userBarberId}`)}
          />
          <div className="h-px bg-primary-gold/30 my-3" />
          <ProfileSettingsRow
            icon={Badge}
            title="Información Profesional"
            subtitle="Editar especialidad, experiencia y ubicación"
            onTap={() => router.push('/barber-info')}
          />
          <div className="h-px bg-primary-gold/30 my-3" />
          <ProfileSettingsRow
            icon={Scissors}
            title="Mis Servicios"
            subtitle="Editar, agregar o eliminar servicios"
            onTap={() => router.push('/barber-services')}
          />
          <div className="h-px bg-primary-gold/30 my-3" />
          <ProfileSettingsRow
            icon={ImageIcon}
            title="Mi Multimedia"
            subtitle="Editar, agregar o eliminar fotos y videos"
            onTap={() => router.push('/barber-media')}
          />
          <div className="h-px bg-primary-gold/30 my-3" />
          <ProfileSettingsRow
            icon={GraduationCap}
            title="Mis Cursos"
            subtitle="Gestiona tus cursos y certificaciones"
            onTap={() => router.push('/barber-courses')}
          />
          <div className="h-px bg-primary-gold/30 my-3" />
          <ProfileSettingsRow
            icon={Clock}
            title="Mi Horario"
            subtitle="Configura tus días y horas disponibles"
            onTap={() => router.push('/barber-availability')}
          />
        </div>
      </AppCard>
    </div>
  );
}

