'use client';

import { useState, useEffect } from 'react';
import { DiscoverHeader } from '@/components/discover/DiscoverHeader';
import { TrendingWorkplacesSection } from '@/components/discover/TrendingWorkplacesSection';
import { TrendingBarbersSection } from '@/components/discover/TrendingBarbersSection';
import { PromotionsSection } from '@/components/discover/PromotionsSection';

export default function DiscoverPage() {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) {
    return null;
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-background-card-dark via-background-card to-background-dark">
      <div className="pb-6">
        <DiscoverHeader />
        
        <div className="space-y-2">
          <TrendingWorkplacesSection />
          <TrendingBarbersSection />
          <PromotionsSection />
        </div>
      </div>
    </div>
  );
}
