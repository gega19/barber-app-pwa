'use client';

import { useState, useEffect } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { useAuthStore } from '@/lib/store/auth-store';
import { reviewApi, Review } from '@/lib/api/endpoints';
import { Workplace } from '@/lib/api/endpoints';
import { AppCard } from '@/components/common/AppCard';
import { AppAvatar } from '@/components/common/AppAvatar';
import { AppButton, ButtonType } from '@/components/common/AppButton';
import { Star, StarOutline } from 'lucide-react';
// Format date without date-fns
function formatDate(dateString: string): string {
  const date = new Date(dateString);
  const months = [
    'ene', 'feb', 'mar', 'abr', 'may', 'jun',
    'jul', 'ago', 'sep', 'oct', 'nov', 'dic'
  ];
  return `${date.getDate()} ${months[date.getMonth()]} ${date.getFullYear()}`;
}
import { ReviewFormModal } from './ReviewFormModal';

interface WorkplaceReviewsTabProps {
  workplace: Workplace;
}

export function WorkplaceReviewsTab({ workplace }: WorkplaceReviewsTabProps) {
  const { user } = useAuthStore();
  const queryClient = useQueryClient();
  const [showReviewForm, setShowReviewForm] = useState(false);

  // Check if user has reviewed
  const { data: hasReviewed } = useQuery<boolean>({
    queryKey: ['hasReviewedWorkplace', workplace.id],
    queryFn: () => reviewApi.hasUserReviewedWorkplace(workplace.id),
    enabled: !!user,
    retry: false,
  });

  // Get reviews
  const { data: reviews = [], isLoading } = useQuery<Review[]>({
    queryKey: ['workplaceReviews', workplace.id],
    queryFn: () => reviewApi.getReviewsByWorkplace(workplace.id),
    retry: false,
    staleTime: 2 * 60 * 1000,
  });

  // Create review mutation
  const createReviewMutation = useMutation({
    mutationFn: (data: { rating: number; comment?: string }) =>
      reviewApi.createReview({ workplaceId: workplace.id, ...data }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['workplaceReviews', workplace.id] });
      queryClient.invalidateQueries({ queryKey: ['hasReviewedWorkplace', workplace.id] });
      queryClient.invalidateQueries({ queryKey: ['workplaces'] });
      setShowReviewForm(false);
    },
  });

  const isAuthenticated = !!user;
  const canReview = isAuthenticated && !hasReviewed;

  // Calculate average rating from reviews
  const averageRating =
    reviews.length > 0
      ? reviews.reduce((sum, r) => sum + r.rating, 0) / reviews.length
      : workplace.rating;
  const totalReviews = reviews.length > 0 ? reviews.length : workplace.reviews;

  return (
    <div className="p-4 space-y-4">
      {/* Rating Summary */}
      <AppCard padding="p-4" className="w-full">
        <div className="flex items-center gap-4">
          <div>
            <p className="text-3xl font-bold text-text-primary">{averageRating.toFixed(1)}</p>
            <div className="flex items-center gap-1 mt-1">
              {[1, 2, 3, 4, 5].map((i) => (
                <Star
                  key={i}
                  className={`w-5 h-5 ${
                    i <= Math.floor(averageRating)
                      ? 'text-primary-gold fill-primary-gold'
                      : 'text-text-secondary'
                  }`}
                />
              ))}
            </div>
            <p className="text-sm text-text-secondary mt-2">{totalReviews} reseñas totales</p>
          </div>
        </div>
      </AppCard>

      {/* Add Review Button */}
      {canReview && !showReviewForm && (
        <AppButton
          text="Dejar Reseña"
          onPressed={() => setShowReviewForm(true)}
          type={ButtonType.PRIMARY}
          width="100%"
        />
      )}

      {/* Reviews List */}
      {isLoading ? (
        <div className="space-y-3">
          {[1, 2, 3].map((i) => (
            <div key={i} className="h-24 bg-background-card-dark rounded-xl animate-pulse" />
          ))}
        </div>
      ) : reviews.length === 0 && !canReview ? (
        <div className="flex flex-col items-center justify-center py-12">
          <StarOutline className="w-16 h-16 text-text-secondary/50 mb-4" />
          <p className="text-text-secondary text-center">No hay reseñas aún</p>
        </div>
      ) : (
        <div className="space-y-3">
          {reviews.map((review) => (
            <AppCard key={review.id} padding="p-4" className="w-full">
              <div className="flex items-start gap-3">
                <AppAvatar
                  imageUrl={review.user.avatar}
                  name={review.user.name}
                  avatarSeed={review.user.avatarSeed || review.user.name}
                  size={40}
                />
                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between gap-2 mb-1">
                    <p className="text-base font-semibold text-text-primary">
                      {review.user.name}
                    </p>
                    <p className="text-xs text-text-secondary flex-shrink-0">
                      {formatDate(review.createdAt)}
                    </p>
                  </div>
                  <div className="flex items-center gap-1 mb-2">
                    {[1, 2, 3, 4, 5].map((i) => (
                      <Star
                        key={i}
                        className={`w-4 h-4 ${
                          i <= review.rating
                            ? 'text-primary-gold fill-primary-gold'
                            : 'text-text-secondary'
                        }`}
                      />
                    ))}
                  </div>
                  {review.comment && (
                    <p className="text-sm text-text-secondary leading-relaxed">
                      {review.comment}
                    </p>
                  )}
                </div>
              </div>
            </AppCard>
          ))}
        </div>
      )}

      {/* Review Form Modal */}
      {showReviewForm && (
        <ReviewFormModal
          onClose={() => setShowReviewForm(false)}
          onSubmit={(rating, comment) => {
            createReviewMutation.mutate({ rating, comment });
          }}
          isSubmitting={createReviewMutation.isPending}
        />
      )}
    </div>
  );
}

