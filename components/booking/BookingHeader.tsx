'use client';

import { useRouter } from 'next/navigation';
import { ArrowLeft, Star } from 'lucide-react';
import { Barber } from '@/lib/api/endpoints';
import { AppAvatar } from '@/components/common/AppAvatar';

interface BookingHeaderProps {
  barber: Barber;
}

export function BookingHeader({ barber }: BookingHeaderProps) {
  const router = useRouter();

  return (
    <div className="px-5 py-5 border-b border-border-gold">
      <div className="flex items-center gap-3">
        <button
          onClick={() => router.back()}
          className="w-10 h-10 bg-background-card-dark rounded-full flex items-center justify-center border border-border-gold hover:bg-background-card transition-colors"
          aria-label="Volver"
        >
          <ArrowLeft className="w-5 h-5 text-primary-gold" />
        </button>
        <AppAvatar
          imageUrl={barber.image || barber.avatar}
          name={barber.name}
          avatarSeed={barber.avatarSeed || barber.name}
          size={48}
          className="border-2 border-primary-gold"
        />
        <div className="flex-1 min-w-0">
          <h2 className="text-lg font-bold text-text-primary truncate">
            {barber.name}
          </h2>
          <div className="flex items-center gap-1">
            <Star className="w-3.5 h-3.5 text-primary-gold fill-primary-gold" />
            <span className="text-xs text-text-secondary">
              {barber.rating.toFixed(1)}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}


