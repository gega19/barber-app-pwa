'use client';

import { useRouter, useSearchParams } from 'next/navigation';
import { Suspense, useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { AlertTriangle, ArrowLeft, CheckCircle2, Mail } from 'lucide-react';
import { AppCard } from '@/components/common/AppCard';
import { api } from '@/lib/api/client';
import { useAuthStore } from '@/lib/store/auth-store';

type Feature = {
  key: string;
  label: string;
  allowed: boolean;
  reason: string;
  support: string | null;
  chosen: boolean;
  active: boolean;
  needsChannel: boolean;
};
type Collection = { mode: 'none' | 'deposit' | 'full'; percent: number | null; holdMinutes: number };
type Assistant = {
  features: Feature[];
  channel: { required: boolean; connected: boolean; name: string | null; preview: boolean };
  collection: Collection;
  greeting: string;
  summary: { text: string } | null;
};

const defaultGreeting =
  'Hola, qué tal. Te ayudo a agendar tu cita. ¿Qué te vas a hacer y para qué día?';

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

export default function AssistantRoute() {
  return (
    <Suspense fallback={<p className="p-4 text-sm text-text-secondary">Consultando acceso…</p>}>
      <AssistantPage />
    </Suspense>
  );
}

function AssistantPage() {
  const router = useRouter();
  const params = useSearchParams();
  const barberId = useAuthStore(state => state.user?.barberId);
  const [notice, setNotice] = useState('');
  const { data, isLoading, isError, refetch } = useQuery({
    queryKey: ['assistant', barberId],
    queryFn: async () => (await api.get<Assistant>('/assistant')).data,
    enabled: !!barberId,
  });

  async function change(feature: Feature, enabled: boolean) {
    setNotice('');
    try {
      await api.put('/assistant/features/' + feature.key, { enabled });
      await refetch();
    } catch {
      setNotice('No se pudo cambiar esta función.');
    }
  }

  async function connect() {
    setNotice('');
    try {
      const response = await api.post<{ authorizeUrl: string; preview: boolean }>('/assistant/whatsapp', { client: 'web' });
      window.location.href = response.data.authorizeUrl;
    } catch {
      setNotice('Activa reservas o recordatorios antes de conectar WhatsApp.');
    }
  }

  const result = params.get('whatsapp');

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#1A1A1A] to-[#0F0F0F]">
      <header className="sticky top-0 z-10 flex items-center gap-2 bg-background-card px-2 py-3">
        <button type="button" onClick={() => router.back()} className="rounded-lg p-2" aria-label="Volver">
          <ArrowLeft className="h-6 w-6 text-text-primary" />
        </button>
        <h1 className="flex-1 text-center text-xl font-semibold text-text-primary">Asistente</h1>
        <span className="w-10" />
      </header>
      <main className="space-y-3 px-4 py-5">
        <p className="px-1 text-sm leading-relaxed text-text-secondary">
          Enciende lo que quieras usar. Si algo no está habilitado, lo pides a soporte.
        </p>
        {result === 'connected' && <p className="text-sm text-primary-gold">WhatsApp de atención conectado.</p>}
        {result === 'error' && <p className="text-sm text-text-secondary">No se pudo confirmar el WhatsApp. Puedes intentarlo de nuevo.</p>}
        {notice && <p className="text-sm text-text-secondary">{notice}</p>}
        {isLoading && <p className="px-1 text-sm text-text-secondary">Consultando acceso…</p>}
        {isError && (
          <button type="button" className="text-primary-gold" onClick={() => refetch()}>
            Reintentar consulta
          </button>
        )}
        {data?.features.map(feature => (
          <AppCard key={feature.key}>
            <div className="flex items-start gap-3">
              <div className="min-w-0 flex-1">
                <h2 className="font-semibold text-text-primary">{titles[feature.key] ?? feature.label}</h2>
                <p className="mt-1.5 text-sm leading-relaxed text-text-secondary">{descriptions[feature.key]}</p>
              </div>
              {feature.allowed && (
                <button
                  type="button"
                  role="switch"
                  aria-checked={feature.chosen}
                  aria-label={titles[feature.key] ?? feature.label}
                  className={'mt-1 h-7 w-12 shrink-0 rounded-full p-1 transition ' + (feature.chosen ? 'bg-primary-gold' : 'bg-white/15')}
                  onClick={() => change(feature, !feature.chosen)}
                >
                  <span className={'block h-5 w-5 rounded-full bg-white transition ' + (feature.chosen ? 'translate-x-5' : '')} />
                </button>
              )}
            </div>
            {feature.reason === 'Piloto pausado' && <p className="mt-3 text-sm text-text-secondary">En pausa</p>}
            {feature.support && (
              <a className="mt-3 inline-flex items-center gap-1 text-sm text-primary-gold" href={feature.support}>
                <Mail size={14} /> Solicitar acceso
              </a>
            )}
            {feature.chosen && feature.needsChannel && data && (
              <WhatsappNotice connected={data.channel.connected} name={data.channel.name} onConnect={connect} />
            )}
            {feature.key === 'summaries' && feature.active && data?.summary && (
              <p className="mt-3 border-t border-white/10 pt-3 text-sm text-text-primary">{data.summary.text}</p>
            )}
            {feature.key === 'bookings' && feature.allowed && data?.collection && (
              <CollectionEditor key={data.collection.mode + String(data.collection.percent)} collection={data.collection} onSaved={() => { void refetch(); }} />
            )}
            {feature.key === 'bookings' && feature.allowed && data && (
              <GreetingEditor greeting={data.greeting} onSaved={() => { void refetch(); }} />
            )}
          </AppCard>
        ))}
      </main>
    </div>
  );
}

function GreetingEditor({ greeting, onSaved }: { greeting: string; onSaved: () => void }) {
  const [text, setText] = useState(greeting);
  const [error, setError] = useState('');
  const [saved, setSaved] = useState(false);

  async function save() {
    setError('');
    setSaved(false);
    try {
      await api.put('/assistant/greeting', { text });
      setSaved(true);
      onSaved();
    } catch {
      setError('No se pudo guardar el saludo.');
    }
  }

  return (
    <div className="mt-3 border-t border-white/10 pt-3">
      <p className="text-sm font-semibold text-text-primary">Saludo</p>
      <p className="mt-1 text-sm leading-relaxed text-text-secondary">
        Es lo primero que lee quien te escribe. Si lo dejas vacío, se usa el saludo de siempre.
      </p>
      <textarea
        className="mt-2 w-full rounded bg-white/10 px-3 py-2 text-sm text-text-primary"
        rows={3}
        maxLength={400}
        placeholder={defaultGreeting}
        value={text}
        onChange={event => { setText(event.target.value); setSaved(false); }}
      />
      <button type="button" className="mt-2 text-sm text-primary-gold" onClick={() => void save()}>
        Guardar saludo
      </button>
      {saved && <p className="mt-2 text-sm text-text-secondary">Saludo guardado.</p>}
      {error && <p className="mt-2 text-sm text-text-secondary">{error}</p>}
    </div>
  );
}

function CollectionEditor({ collection, onSaved }: { collection: Collection; onSaved: () => void }) {
  const [mode, setMode] = useState(collection.mode);
  const [percent, setPercent] = useState(String(collection.percent ?? 30));
  const [error, setError] = useState('');

  async function save(next = mode) {
    setError('');
    try {
      await api.put('/assistant/collection', {
        mode: next,
        percent: Number(percent),
        holdMinutes: collection.holdMinutes,
      });
      onSaved();
    } catch {
      setMode(collection.mode);
      setError('No se pudo guardar cómo cobras la reserva.');
    }
  }

  const options = [
    ['none', 'Sin anticipo'],
    ['deposit', 'Anticipo'],
    ['full', 'Pago total'],
  ] as const;

  return (
    <div className="mt-3 border-t border-white/10 pt-3">
      <p className="text-sm font-semibold text-text-primary">Cobro para reservar</p>
      <div className="mt-2 flex flex-wrap gap-2">
        {options.map(([value, label]) => (
          <button
            key={value}
            type="button"
            className={'rounded-full px-3 py-1 text-sm ' + (mode === value ? 'bg-primary-gold text-[#1A1A1A]' : 'bg-white/10 text-text-secondary')}
            onMouseDown={event => event.preventDefault()}
            onClick={() => { setMode(value); void save(value); }}
          >
            {label}
          </button>
        ))}
      </div>
      {mode === 'deposit' && (
        <label className="mt-2 block text-sm text-text-secondary">
          Porcentaje
          <input
            className="ml-2 w-16 rounded bg-white/10 px-2 py-1 text-text-primary"
            inputMode="numeric"
            value={percent}
            onChange={event => setPercent(event.target.value)}
            onBlur={() => void save()}
          />
        </label>
      )}
      {error && <p className="mt-2 text-sm text-text-secondary">{error}</p>}
    </div>
  );
}

function WhatsappNotice({
  connected,
  name,
  onConnect,
}: {
  connected: boolean;
  name: string | null;
  onConnect: () => void;
}) {
  if (connected) {
    return (
      <div className="mt-3 flex items-center gap-2 text-sm text-text-secondary">
        <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-400" />
        <span className="min-w-0 flex-1 truncate">{name ?? 'WhatsApp conectado'}</span>
        <button type="button" className="text-primary-gold" onClick={onConnect}>
          Cambiar
        </button>
      </div>
    );
  }
  return (
    <div className="mt-3 rounded-xl border border-amber-400/45 bg-amber-400/10 px-3 py-3">
      <p className="flex items-center gap-2 text-sm font-semibold text-amber-300">
        <AlertTriangle className="h-4 w-4 shrink-0" />
        Falta conectar WhatsApp
      </p>
      <p className="mt-1 text-sm leading-relaxed text-text-secondary">
        Sin el número de atención, esta función todavía no puede responder a tus clientes.
      </p>
      <button type="button" className="mt-2 text-sm font-semibold text-primary-gold" onClick={onConnect}>
        Conectar WhatsApp
      </button>
    </div>
  );
}
