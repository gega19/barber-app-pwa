'use client';

import { useRouter } from 'next/navigation';
import { ArrowLeft, Star } from 'lucide-react';
import { Barber } from '@/lib/api/endpoints';
import { buildImageUrl } from '@/lib/api/endpoints';
import { AppAvatar } from '@/components/common/AppAvatar';
import { AppBadge } from '@/components/common/AppBadge';
import { SocialMediaLinks } from '@/components/common/SocialMediaLinks';
import { isTopBarber } from '@/lib/utils/barberUtils';

interface BarberDetailHeaderProps {
  barber: Barber;
  instagramUrl?: string | null;
  tiktokUrl?: string | null;
}

export function BarberDetailHeader({ barber, instagramUrl, tiktokUrl }: BarberDetailHeaderProps) {
  const router = useRouter();
  const hasSocialMedia = !!(instagramUrl || tiktokUrl);

  return (
    <div className="relative w-full bg-gradient-to-b from-background-card to-background-dark">
      {/* Back Button */}
      <div className="absolute top-0 left-0 p-4 z-10">
        <button
          onClick={() => router.back()}
          className="w-10 h-10 bg-primary-gold rounded-full flex items-center justify-center hover:bg-primary-gold/80 transition-colors"
          aria-label="Volver"
        >
          <ArrowLeft className="w-5 h-5 text-text-dark" />
        </button>
      </div>

      {/* Profile Info */}
      <div className="pt-20 pb-6 px-6">
        <div className="flex items-start gap-4">
          {/* Avatar */}
          <AppAvatar
            imageUrl={barber.image || barber.avatar}
            name={barber.name}
            avatarSeed={barber.avatarSeed || barber.name}
            size={96}
            className="border-4 border-primary-gold flex-shrink-0"
          />

          {/* Name and Info */}
          <div className="flex-1 min-w-0">
            <div className="flex items-start gap-2 mb-2">
              <h1 className="text-2xl font-bold text-text-primary flex-1 truncate">
                {barber.name}
              </h1>
              {isTopBarber(barber.rating) && (
                <AppBadge
                  text="Top"
                  type="primary"
                  className="flex-shrink-0"
                />
              )}
            </div>

            {barber.specialty && (
              <p className="text-text-secondary text-sm mb-2">
                {barber.specialty}
              </p>
            )}

            <div className="flex items-center gap-2 mb-3">
              <Star className="w-5 h-5 text-primary-gold fill-primary-gold" />
              <span className="text-text-primary font-semibold text-base">
                {barber.rating.toFixed(1)}
              </span>
              <span className="text-text-secondary text-sm">
                ({barber.reviews} reseñas)
              </span>
            </div>

            {/* Social Media Links */}
            {(instagramUrl || tiktokUrl) && (
              <div className="mt-2">
                <SocialMediaLinks
                  instagramUrl={instagramUrl}
                  tiktokUrl={tiktokUrl}
                  iconSize={18}
                  spacing={8}
                />
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}



