'use client';

import { useRouter } from 'next/navigation';
import { AppCard } from '@/components/common/AppCard';
import { Scissors, Settings, Bell, Lock, Trash2 } from 'lucide-react';
import { ProfileSettingsRow } from './ProfileSettingsRow';

interface ProfileSettingsCardProps {
  isBarber: boolean;
  onDeleteAccount: () => void;
}

export function ProfileSettingsCard({ isBarber, onDeleteAccount }: ProfileSettingsCardProps) {
  const router = useRouter();

  return (
    <div className="px-4 pb-4">
      <h2 className="text-lg font-semibold text-text-primary mb-3 px-1">
        Configuración
      </h2>
      <AppCard padding="p-4" className="w-full">
        <div className="space-y-0">
          {!isBarber && (
            <>
              <ProfileSettingsRow
                icon={Scissors}
                title="Convertirse en Barbero"
                subtitle="Comienza a ofrecer tus servicios"
                onTap={() => router.push('/become-barber')}
              />
              <div className="h-px bg-primary-gold/30 my-3" />
            </>
          )}
          <ProfileSettingsRow
            icon={Settings}
            title="Preferencias"
            subtitle="Configura tus preferencias"
            onTap={() => {
              // TODO: Implement preferences
              alert('Funcionalidad próximamente');
            }}
          />
          <div className="h-px bg-primary-gold/30 my-3" />
          <ProfileSettingsRow
            icon={Bell}
            title="Notificaciones"
            subtitle="Gestiona tus notificaciones"
            onTap={() => {
              // TODO: Implement notifications
              alert('Funcionalidad próximamente');
            }}
          />
          <div className="h-px bg-primary-gold/30 my-3" />
          <ProfileSettingsRow
            icon={Lock}
            title="Seguridad"
            subtitle="Autenticación biométrica y seguridad"
            onTap={() => router.push('/security-settings')}
          />
          <div className="h-px bg-primary-gold/30 my-3" />
          <ProfileSettingsRow
            icon={Trash2}
            title="Eliminar Cuenta"
            subtitle="Elimina permanentemente tu cuenta"
            onTap={onDeleteAccount}
            iconColor="text-error"
            titleColor="text-error"
            subtitleColor="text-error"
            iconBackgroundColor="bg-error/20"
          />
        </div>
      </AppCard>
    </div>
  );
}

