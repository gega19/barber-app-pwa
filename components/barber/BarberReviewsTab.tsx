'use client';

import { useState, useEffect } from 'react';
import { Star, StarOff, MessageSquare, PlusCircle } from 'lucide-react';
import { Barber, Review } from '@/lib/api/endpoints';
import { useAuthStore } from '@/lib/store/auth-store';
import { useReviewsByBarber, useHasUserReviewedBarber, useCreateBarberReview } from '@/lib/hooks/useBarberReviews';
import { AppCard } from '@/components/common/AppCard';
import { AppAvatar } from '@/components/common/AppAvatar';
import { AppButton, ButtonType } from '@/components/common/AppButton';
import { ErrorState } from '@/components/common/ErrorState';
import { LoadingList } from '@/components/common/LoadingList';
import { ReviewFormModal } from '../workplace/ReviewFormModal';
import { formatBarberDate } from '@/lib/utils/barberUtils';

interface BarberReviewsTabProps {
  barber: Barber;
}

export function BarberReviewsTab({ barber }: BarberReviewsTabProps) {
  const { user, isAuthenticated } = useAuthStore();
  const { data: reviews = [], isLoading: isLoadingReviews, error: reviewsError, refetch: refetchReviews } = useReviewsByBarber(barber.id);
  const { data: hasReviewed = false, isLoading: isLoadingHasReviewed, error: hasReviewedError, refetch: refetchHasReviewed } = useHasUserReviewedBarber(barber.id, isAuthenticated);
  const createReviewMutation = useCreateBarberReview();
  const [showReviewModal, setShowReviewModal] = useState(false);

  const isLoading = isLoadingReviews || isLoadingHasReviewed;
  const error = reviewsError || hasReviewedError;

  // Check if current user is viewing their own profile
  const isOwnProfile = user?.barberId === barber.id;

  useEffect(() => {
    if (isAuthenticated && !isOwnProfile) {
      refetchHasReviewed();
    }
  }, [isAuthenticated, isOwnProfile, refetchHasReviewed]);

  const handleReviewSubmit = async (rating: number, comment?: string) => {
    try {
      await createReviewMutation.mutateAsync({
        barberId: barber.id,
        rating,
        comment,
      });
      setShowReviewModal(false);
      refetchReviews();
      refetchHasReviewed();
    } catch (error) {
      console.error('Error creating review:', error);
    }
  };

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

  if (isLoading) {
    return <LoadingList count={3} itemHeight={120} className="p-4" />;
  }

  if (error) {
    return (
      <div className="p-4">
        <ErrorState message="Error al cargar las reseñas." onRetry={() => { refetchReviews(); refetchHasReviewed(); }} />
      </div>
    );
  }

  const canUserReview = isAuthenticated && !hasReviewed && !isOwnProfile;
  const averageRating = reviews.length > 0
    ? reviews.reduce((sum, r) => sum + r.rating, 0) / reviews.length
    : barber.rating;
  const totalReviews = reviews.length > 0 ? reviews.length : barber.reviews;

  return (
    <div className="p-4 space-y-4">
      {/* Rating Summary */}
      <AppCard padding="p-4">
        <div className="flex items-center">
          <div className="flex-1">
            <div className="flex items-center mb-2">
              <span className="text-3xl font-bold text-text-primary">
                {averageRating.toFixed(1)}
              </span>
              <div className="flex ml-2">
                {renderStars(Math.round(averageRating))}
              </div>
            </div>
            <p className="text-sm text-text-secondary">
              {totalReviews} reseñas totales
            </p>
          </div>
        </div>
      </AppCard>

      {/* Add Review Button */}
      {canUserReview && (
        <AppButton
          text="Dejar Reseña"
          onPressed={() => setShowReviewModal(true)}
          icon={<PlusCircle className="w-5 h-5" />}
          type={ButtonType.PRIMARY}
          width="100%"
        />
      )}

      {/* Reviews List */}
      {reviews.length === 0 ? (
        <div className="py-12 flex flex-col items-center justify-center text-text-secondary">
          <MessageSquare className="w-16 h-16 mb-4 opacity-50" />
          <p className="text-center text-lg">No hay reseñas aún.</p>
          {canUserReview && <p className="text-center text-sm mt-2">¡Sé el primero en dejar una!</p>}
        </div>
      ) : (
        <div className="space-y-4">
          {reviews.map((review) => (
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

      {showReviewModal && (
        <ReviewFormModal
          onClose={() => setShowReviewModal(false)}
          onSubmit={handleReviewSubmit}
          isSubmitting={createReviewMutation.isPending}
        />
      )}
    </div>
  );
}



