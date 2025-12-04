'use client';

import { useParams, useRouter } from 'next/navigation';
import { useState, useEffect } from 'react';
import { Calendar } from 'lucide-react';
import { useBarberById } from '@/lib/hooks/useBarbers';
import { useBarberServices } from '@/lib/hooks/useBarberServices';
import { useBarberMedia } from '@/lib/hooks/useBarberMedia';
import { useBarberCourses } from '@/lib/hooks/useBarberCourses';
import { usePromotionsByBarber } from '@/lib/hooks/usePromotionsByBarber';
import { useReviewsByBarber } from '@/lib/hooks/useBarberReviews';
import { useWorkplaceById } from '@/lib/hooks/useWorkplaces';
import { useAuthStore } from '@/lib/store/auth-store';
import { BarberDetailHeader } from '@/components/barber/BarberDetailHeader';
import { BarberLocationCard } from '@/components/barber/BarberLocationCard';
import { BarberExperienceCard } from '@/components/barber/BarberExperienceCard';
import { BarberServicesList } from '@/components/barber/BarberServicesList';
import { BarberServiceTypeCard } from '@/components/barber/BarberServiceTypeCard';
import { BarberWorkplaceCard } from '@/components/barber/BarberWorkplaceCard';
import { BarberPromotionCard } from '@/components/barber/BarberPromotionCard';
import { BarberRecentReviews } from '@/components/barber/BarberRecentReviews';
import { BarberTabs } from '@/components/barber/BarberTabs';
import { BarberPortfolioGrid } from '@/components/barber/BarberPortfolioGrid';
import { BarberInfoTab } from '@/components/barber/BarberInfoTab';
import { BarberReviewsTab } from '@/components/barber/BarberReviewsTab';
import { BarberCoursesList } from '@/components/barber/BarberCoursesList';
import { AppCard } from '@/components/common/AppCard';
import { AppButton, ButtonType } from '@/components/common/AppButton';
import { ErrorState } from '@/components/common/ErrorState';
import { LoadingList } from '@/components/common/LoadingList';
import { barberApi } from '@/lib/api/endpoints';

export default function BarberDetailPage() {
  const params = useParams();
  const router = useRouter();
  const barberId = params.id as string;
  const { user } = useAuthStore();

  const [activeTab, setActiveTab] = useState(0);
  const [currentUserBarberId, setCurrentUserBarberId] = useState<string | null>(null);
  const [serviceType, setServiceType] = useState<string | null>(null);
  const [instagramUrl, setInstagramUrl] = useState<string | null>(null);
  const [tiktokUrl, setTiktokUrl] = useState<string | null>(null);

  const { data: barber, isLoading: isLoadingBarber, error: barberError, refetch: refetchBarber } = useBarberById(barberId);
  const { data: services = [], isLoading: isLoadingServices } = useBarberServices(barberId);
  const { data: portfolio = [], isLoading: isLoadingPortfolio } = useBarberMedia(barberId);
  const { data: courses = [], isLoading: isLoadingCourses } = useBarberCourses(barberId);
  const { data: promotions = [] } = usePromotionsByBarber(barberId);
  const { data: reviews = [] } = useReviewsByBarber(barberId);
  const { data: workplace } = useWorkplaceById(barber?.workplaceId || '');

  // Load current user's barber ID and barber details
  useEffect(() => {
    const loadCurrentUserBarberId = async () => {
      if (!user || user.role !== 'BARBER') {
        return;
      }

      try {
        const barbers = await barberApi.getBarbers();
        const matchingBarber = barbers.find((b) => b.email === user.email);
        if (matchingBarber) {
          setCurrentUserBarberId(matchingBarber.id);
        }
      } catch (error) {
        console.error('Error loading current user barber ID:', error);
      }
    };

    const loadBarberDetails = async () => {
      if (!barber) return;

      try {
        const fullBarber = await barberApi.getBarberById(barberId);
        // The API response should include serviceType, instagramUrl, tiktokUrl
        // We'll need to check the actual response structure
        setServiceType(fullBarber.serviceType || null);
        setInstagramUrl(fullBarber.instagramUrl || null);
        setTiktokUrl(fullBarber.tiktokUrl || null);
      } catch (error) {
        console.error('Error loading barber details:', error);
      }
    };

    loadCurrentUserBarberId();
    if (barber) {
      loadBarberDetails();
    }
  }, [user, barber, barberId]);

  const isOwnProfile = currentUserBarberId === barberId;
  const isLoading = isLoadingBarber || isLoadingServices || isLoadingPortfolio || isLoadingCourses;

  const handleBookAppointment = () => {
    router.push(`/booking/${barberId}`);
  };

  const handleViewAllReviews = () => {
    setActiveTab(2); // Switch to Reviews tab
  };

  if (isLoadingBarber) {
    return (
      <div className="min-h-screen bg-background-dark">
        <div className="p-4">
          <LoadingList count={5} itemHeight={100} />
        </div>
      </div>
    );
  }

  if (barberError || !barber) {
    return (
      <div className="min-h-screen bg-background-dark">
        <div className="p-4">
          <ErrorState
            message="Error al cargar el perfil del barbero."
            onRetry={() => refetchBarber()}
          />
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-background-card-dark via-background-card to-background-dark pb-24">
      {/* Header */}
      <BarberDetailHeader
        barber={barber}
        instagramUrl={instagramUrl}
        tiktokUrl={tiktokUrl}
      />

      {/* Content */}
      <div className="p-4 space-y-6">
        {/* Location */}
        {barber.location && (
          <BarberLocationCard location={barber.location} />
        )}

        {/* Experience */}
        {barber.experienceYears !== undefined && (
          <BarberExperienceCard experience={barber.experienceYears} />
        )}

        {/* Services */}
        <BarberServicesList services={services} loading={isLoadingServices} />

        {/* Service Type */}
        {serviceType && (
          <BarberServiceTypeCard serviceType={serviceType} />
        )}

        {/* Workplace */}
        {workplace && (
          <BarberWorkplaceCard workplace={workplace} serviceType={serviceType} />
        )}

        {/* Promotions */}
        {promotions.length > 0 && (
          <div>
            <h2 className="text-xl font-bold text-text-primary mb-3">Promociones</h2>
            {promotions.map((promotion) => (
              <BarberPromotionCard key={promotion.id} promotion={promotion} />
            ))}
          </div>
        )}

        {/* Recent Reviews */}
        {reviews.length > 0 && (
          <BarberRecentReviews
            reviews={reviews}
            barber={barber}
            onViewAll={handleViewAllReviews}
          />
        )}

        {/* Tabs */}
        <AppCard padding="p-0" className="overflow-hidden">
          <BarberTabs activeTab={activeTab} onTabChange={setActiveTab} />
          <div className="min-h-[400px]">
            {activeTab === 0 && (
              <BarberPortfolioGrid portfolio={portfolio} isLoading={isLoadingPortfolio} />
            )}
            {activeTab === 1 && (
              <BarberInfoTab barber={barber} />
            )}
            {activeTab === 2 && (
              <BarberReviewsTab barber={barber} />
            )}
          </div>
        </AppCard>

        {/* Courses */}
        {courses.length > 0 && (
          <BarberCoursesList
            courses={courses}
            isLoading={isLoadingCourses}
            maxItems={2}
          />
        )}
      </div>

      {/* Floating Action Button - Book Appointment */}
      {!isOwnProfile && (
        <div className="fixed bottom-4 left-0 right-0 flex justify-center px-4 z-40">
          <AppButton
            text="Agendar Cita"
            onPressed={handleBookAppointment}
            icon={<Calendar className="w-5 h-5" />}
            type={ButtonType.PRIMARY}
            className="shadow-lg"
          />
        </div>
      )}
    </div>
  );
}

