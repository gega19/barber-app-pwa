'use client';

import { useRouter } from 'next/navigation';
import { Bot } from 'lucide-react';
import { AppCard } from '@/components/common/AppCard';
import { ProfileSettingsRow } from './ProfileSettingsRow';

export function ProfileAssistantCard() {
  const router = useRouter();

  return (
    <div className="px-4 pb-4">
      <h2 className="mb-3 px-1 text-lg font-semibold text-text-primary">Asistente</h2>
      <AppCard padding="p-4" className="w-full">
        <ProfileSettingsRow
          icon={Bot}
          title="Reservas, pagos y avisos"
          subtitle="Mira qué está activo y solicita lo que falte"
          onTap={() => router.push('/assistant')}
        />
      </AppCard>
    </div>
  );
}
