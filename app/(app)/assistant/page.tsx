'use client';

import { useRouter } from 'next/navigation';
import { useQuery } from '@tanstack/react-query';
import { ArrowLeft, CheckCircle, Mail } from 'lucide-react';
import { AppCard } from '@/components/common/AppCard';
import { api } from '@/lib/api/client';
import { useAuthStore } from '@/lib/store/auth-store';

type Feature = {
  key: string;
  label: string;
  allowed: boolean;
  reason: string;
  support: string | null;
};

const titles: Record<string, string> = {
  bookings: 'Reservas por chat',
  payments: 'Verificación de pagos',
  reminders: 'Recordatorios',
  summaries: 'Resumen mensual',
};

const descriptions: Record<string, string> = {
  bookings: 'Tus clientes consultan horarios y reservan desde el chat.',
  payments: 'Cuando un cobro se acredita, la cita se actualiza sola.',
  reminders: 'Avisos para quien reservó y, si lo activas, también para ti.',
  summaries: 'Cierre del mes con citas atendidas y dinero recibido.',
};

function statusLabel(feature: Feature) {
  if (feature.allowed) return 'Habilitada';
  if (feature.reason === 'Piloto pausado') return 'Pausada';
  return 'No habilitada';
}

export default function AssistantPage() {
  const router = useRouter();
  const barberId = useAuthStore(state => state.user?.barberId);
  const { data, isLoading, isError, refetch } = useQuery({
    queryKey: ['assistant-features', barberId],
    queryFn: async () => (await api.get<Feature[]>('/pilot/me')).data,
    enabled: !!barberId,
  });

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#1A1A1A] to-[#0F0F0F]">
      <header className="sticky top-0 z-10 flex items-center gap-2 bg-background-card px-2 py-3">
        <button
          type="button"
          onClick={() => router.back()}
          className="rounded-lg p-2"
          aria-label="Volver"
        >
          <ArrowLeft className="h-6 w-6 text-text-primary" />
        </button>
        <h1 className="flex-1 text-center text-xl font-semibold text-text-primary">Asistente</h1>
        <span className="w-10" />
      </header>
      <main className="space-y-3 px-4 py-5">
        <p className="px-1 text-sm leading-relaxed text-text-secondary">
          Estas funciones atienden a tus clientes. Si una aparece como no habilitada, todavía no
          está activa en tu cuenta: puedes pedir que soporte la active.
        </p>
        {isLoading && <p className="px-1 text-sm text-text-secondary">Consultando acceso…</p>}
        {isError && (
          <button type="button" className="text-primary-gold" onClick={() => refetch()}>
            Reintentar consulta
          </button>
        )}
        {data?.map(feature => (
          <AppCard key={feature.key}>
            <h2 className="font-semibold text-text-primary">{titles[feature.key] ?? feature.label}</h2>
            <p className="mt-1.5 text-sm leading-relaxed text-text-secondary">
              {descriptions[feature.key]}
            </p>
            <div className="mt-3 flex flex-wrap items-center justify-between gap-2 text-sm">
              <span
                className={
                  feature.allowed
                    ? 'inline-flex items-center gap-1.5 font-medium text-primary-gold'
                    : 'text-text-secondary'
                }
              >
                {feature.allowed && <CheckCircle size={16} />}
                {statusLabel(feature)}
              </span>
              {feature.support && (
                <a
                  className="inline-flex items-center gap-1 rounded-md border border-primary-gold/40 px-2.5 py-1.5 text-primary-gold"
                  href={feature.support}
                  aria-label={`Solicitar acceso a ${feature.label}`}
                >
                  <Mail size={14} /> Solicitar acceso
                </a>
              )}
            </div>
          </AppCard>
        ))}
      </main>
    </div>
  );
}
