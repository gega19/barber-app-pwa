'use client';

import { AppCard } from '@/components/common/AppCard';
import { GraduationCap } from 'lucide-react';
import { ProfileSettingsRow } from './ProfileSettingsRow';

export function ProfileOthersCard() {
  const handleTutorial = () => {
    // TODO: Implement tutorial/onboarding reset
    if (typeof window !== 'undefined') {
      localStorage.removeItem('onboarding-completed');
      window.location.href = '/onboarding?return=/home';
    }
  };

  return (
    <div className="px-4 pb-4">
      <h2 className="text-lg font-semibold text-text-primary mb-3 px-1">
        Otros
      </h2>
      <AppCard padding="p-4" className="w-full">
        <ProfileSettingsRow
          icon={GraduationCap}
          title="Ver Tutorial"
          subtitle="Revisa la guía de bienvenida"
          onTap={handleTutorial}
        />
      </AppCard>
    </div>
  );
}

