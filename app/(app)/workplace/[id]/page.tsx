'use client';

import { useState, useEffect } from 'react';
import { useParams } from 'next/navigation';
import { useQuery } from '@tanstack/react-query';
import { workplaceApi, Workplace } from '@/lib/api/endpoints';
import { useWorkplaceMedia } from '@/lib/hooks/useWorkplaceMedia';
import { useBarbersByWorkplace } from '@/lib/hooks/useBarbersByWorkplace';
import { WorkplaceDetailHeader } from '@/components/workplace/WorkplaceDetailHeader';
import { WorkplaceInfoCard } from '@/components/workplace/WorkplaceInfoCard';
import { WorkplaceDescriptionCard } from '@/components/workplace/WorkplaceDescriptionCard';
import { WorkplaceTabs } from '@/components/workplace/WorkplaceTabs';
import { WorkplaceMediaGrid } from '@/components/workplace/WorkplaceMediaGrid';
import { WorkplaceBarbersList } from '@/components/workplace/WorkplaceBarbersList';
import { WorkplaceInfoTab } from '@/components/workplace/WorkplaceInfoTab';
import { WorkplaceReviewsTab } from '@/components/workplace/WorkplaceReviewsTab';
import { AppCard } from '@/components/common/AppCard';

export default function WorkplaceDetailPage() {
  const params = useParams();
  const workplaceId = params.id as string;
  const [activeTab, setActiveTab] = useState(0);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  // Fetch workplace
  const { data: workplace, isLoading } = useQuery<Workplace>({
    queryKey: ['workplace', workplaceId],
    queryFn: () => workplaceApi.getWorkplaceById(workplaceId),
    enabled: mounted && !!workplaceId,
    retry: false,
  });

  // Fetch media and barbers
  const { data: media = [], isLoading: isLoadingMedia } = useWorkplaceMedia(
    workplace?.id
  );
  const { data: barbers = [], isLoading: isLoadingBarbers } = useBarbersByWorkplace(
    workplace?.id
  );

  if (!mounted) {
    return null;
  }

  if (isLoading || !workplace) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-background-card-dark via-background-card to-background-dark">
        <div className="h-[300px] bg-background-card-dark animate-pulse" />
        <div className="px-4 py-6 space-y-4">
          <div className="h-24 bg-background-card-dark rounded-xl animate-pulse" />
          <div className="h-96 bg-background-card-dark rounded-xl animate-pulse" />
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-background-card-dark via-background-card to-background-dark">
      {/* Header */}
      <WorkplaceDetailHeader workplace={workplace} />

      {/* Content */}
      <div className="px-4 pb-6 space-y-4">
        {/* Info Card */}
        {workplace.address && <WorkplaceInfoCard address={workplace.address} />}

        {/* Description */}
        {workplace.description && (
          <WorkplaceDescriptionCard description={workplace.description} />
        )}

        {/* Tabs */}
        <AppCard padding="p-0" className="w-full overflow-hidden">
          <WorkplaceTabs activeTab={activeTab} onTabChange={setActiveTab} />
          <div className="h-[400px] overflow-y-auto">
            {activeTab === 0 && (
              <WorkplaceMediaGrid media={media} isLoading={isLoadingMedia} />
            )}
            {activeTab === 1 && (
              <WorkplaceBarbersList barbers={barbers} isLoading={isLoadingBarbers} />
            )}
            {activeTab === 2 && <WorkplaceInfoTab workplace={workplace} />}
            {activeTab === 3 && <WorkplaceReviewsTab workplace={workplace} />}
          </div>
        </AppCard>
      </div>
    </div>
  );
}

