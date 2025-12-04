'use client';

import { useRouter } from 'next/navigation';
import Image from 'next/image';
import { ArrowLeft, Star, Store } from 'lucide-react';
import { Workplace } from '@/lib/api/endpoints';
import { getBannerUrl, getImageUrl, isTopWorkplace } from '@/lib/utils/workplaceUtils';
import { AppAvatar } from '@/components/common/AppAvatar';
import { AppBadge } from '@/components/common/AppBadge';
import { SocialMediaLinks } from '@/components/common/SocialMediaLinks';

interface WorkplaceDetailHeaderProps {
  workplace: Workplace;
}

export function WorkplaceDetailHeader({ workplace }: WorkplaceDetailHeaderProps) {
  const router = useRouter();
  const bannerUrl = getBannerUrl(workplace);
  const imageUrl = getImageUrl(workplace);
  const hasSocialMedia = !!(workplace.instagramUrl || workplace.tiktokUrl);

  return (
    <div className="relative w-full" style={{ height: hasSocialMedia ? '340px' : '300px' }}>
      {/* Banner Image */}
      <div className="absolute inset-0">
        {bannerUrl ? (
          <Image
            src={bannerUrl}
            alt={workplace.name}
            fill
            className="object-cover"
            priority
          />
        ) : (
          <div className="w-full h-full bg-gradient-to-br from-background-card to-background-dark" />
        )}
      </div>

      {/* Gradient Overlay */}
      <div className="absolute bottom-0 left-0 right-0 h-40 bg-gradient-to-t from-black/80 to-transparent" />

      {/* Back Button */}
      <div className="absolute top-0 left-0 p-4 z-10">
        <button
          onClick={() => router.back()}
          className="w-10 h-10 bg-black/50 rounded-full flex items-center justify-center hover:bg-black/70 transition-colors"
          aria-label="Volver"
        >
          <ArrowLeft className="w-6 h-6 text-white" />
        </button>
      </div>

      {/* Profile Info Overlay */}
      <div className="absolute bottom-0 left-0 right-0 p-6 z-10">
        <div className="flex items-end gap-4">
          {/* Profile Image */}
          <div className="relative">
            {imageUrl ? (
              <div className="w-24 h-24 rounded-full border-4 border-primary-gold overflow-hidden bg-background-card-dark">
                <Image
                  src={imageUrl}
                  alt={workplace.name}
                  width={96}
                  height={96}
                  className="object-cover w-full h-full"
                />
              </div>
            ) : (
              <div className="w-24 h-24 rounded-full border-4 border-primary-gold bg-primary-gold/20 flex items-center justify-center">
                <Store className="w-12 h-12 text-primary-gold" />
              </div>
            )}
          </div>

          {/* Name and Info */}
          <div className="flex-1 min-w-0 pb-2">
            <div className="flex items-start gap-2 mb-2">
              <h1 className="text-2xl font-bold text-white flex-1 truncate drop-shadow-lg">
                {workplace.name}
              </h1>
              {isTopWorkplace(workplace) && (
                <AppBadge
                  text="Top"
                  type="primary"
                  className="flex-shrink-0"
                />
              )}
            </div>

            {workplace.city && (
              <p className="text-white/70 text-sm mb-2 drop-shadow-md">
                {workplace.city}
              </p>
            )}

            <div className="flex items-center gap-2 mb-2">
              <Star className="w-5 h-5 text-primary-gold" />
              <span className="text-white font-semibold text-base drop-shadow-md">
                {workplace.rating.toFixed(1)}
              </span>
              <span className="text-white/70 text-sm drop-shadow-md">
                ({workplace.reviews} reseñas)
              </span>
            </div>

            {/* Social Media Links */}
            {(workplace.instagramUrl || workplace.tiktokUrl) && (
              <div className="mt-3">
                <SocialMediaLinks
                  instagramUrl={workplace.instagramUrl}
                  tiktokUrl={workplace.tiktokUrl}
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

