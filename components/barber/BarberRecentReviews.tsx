'use client';

import { Star, StarOff } from 'lucide-react';
import { Barber, Review } from '@/lib/api/endpoints';
import { AppCard } from '@/components/common/AppCard';
import { AppAvatar } from '@/components/common/AppAvatar';
import { formatBarberDate } from '@/lib/utils/barberUtils';

interface BarberRecentReviewsProps {
  reviews: Review[];
  barber: Barber;
  onViewAll?: () => void;
}

export function BarberRecentReviews({ reviews, barber, onViewAll }: BarberRecentReviewsProps) {
  if (reviews.length === 0) {
    return null;
  }

  const recentReviews = reviews.slice(0, 3);

  const renderStars = (rating: number) => {
    const stars = [];
    for (let i = 1; i <= 5; i++) {
      if (i <= rating) {
        stars.push(<Star key={i} className="w-4 h-4 text-primary-gold fill-primary-gold" />);
      } else {
        stars.push(<StarOff key={i} className="w-4 h-4 text-text-secondary" />);
      }
    }
    return stars;
  };

  return (
    <div>
      <div className="flex items-center justify-between mb-3">
        <h2 className="text-xl font-bold text-text-primary">Reseñas Recientes</h2>
        {barber.reviews > 3 && onViewAll && (
          <button
            onClick={onViewAll}
            className="text-sm text-primary-gold hover:text-primary-gold/80 transition-colors"
          >
            Ver todas
          </button>
        )}
      </div>

      <div className="space-y-3">
        {recentReviews.map((review) => (
          <AppCard key={review.id} padding="p-4">
            <div className="flex items-start gap-3">
              <AppAvatar
                imageUrl={review.user.avatar}
                name={review.user.name}
                avatarSeed={review.user.avatarSeed}
                size={40}
              />
              <div className="flex-1">
                <div className="flex justify-between items-center mb-1">
                  <p className="font-semibold text-text-primary">{review.user.name}</p>
                  <span className="text-xs text-text-secondary">{formatBarberDate(review.createdAt)}</span>
                </div>
                <div className="flex mb-2">
                  {renderStars(review.rating)}
                </div>
                {review.comment && (
                  <p className="text-sm text-text-secondary leading-relaxed line-clamp-3">
                    {review.comment}
                  </p>
                )}
              </div>
            </div>
          </AppCard>
        ))}
      </div>
    </div>
  );
}



