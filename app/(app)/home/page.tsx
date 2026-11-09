'use client';

import { useState } from 'react';
import { useBarbers } from '@/lib/hooks/useBarbers';
import { useWorkplaces } from '@/lib/hooks/useWorkplaces';
import { useDebounce } from '@/lib/hooks/useDebounce';
import { HOME_CONSTANTS } from '@/lib/constants/homeConstants';
import { FilterUtils } from '@/lib/utils/filterUtils';
import { HomeHeader } from '@/components/home/HomeHeader';
import { HomeTabs } from '@/components/home/HomeTabs';
import { HomeFiltersRow } from '@/components/home/HomeFiltersRow';
import { FiltersModal } from '@/components/home/FiltersModal';
import { BarbersTabContent } from '@/components/home/BarbersTabContent';
import { WorkplacesTabContent } from '@/components/home/WorkplacesTabContent';

export default function HomePage() {
  const [activeTab, setActiveTab] = useState<'barbers' | 'workplaces'>('barbers');
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState<string>(HOME_CONSTANTS.DEFAULT_SORT_BY);
  const [sortOrder, setSortOrder] = useState<string>(HOME_CONSTANTS.DEFAULT_SORT_ORDER);
  const [isFiltersModalOpen, setIsFiltersModalOpen] = useState(false);

  // Debounce search query
  const debouncedSearchQuery = useDebounce(
    searchQuery,
    HOME_CONSTANTS.SEARCH_DEBOUNCE_DURATION
  );

  // Get data
  const { data: barbers = [] } = useBarbers();
  const { data: workplaces = [] } = useWorkplaces();

  // Calculate filtered counts
  const filteredBarbers = FilterUtils.applyBarberFilters(
    barbers,
    debouncedSearchQuery,
    sortBy,
    sortOrder
  );
  const filteredWorkplaces = FilterUtils.applyWorkplaceFilters(
    workplaces,
    debouncedSearchQuery,
    sortBy,
    sortOrder
  );

  const count = activeTab === 'barbers' ? filteredBarbers.length : filteredWorkplaces.length;

  const handleFiltersApply = (newSortBy: string, newSortOrder: string) => {
    setSortBy(newSortBy);
    setSortOrder(newSortOrder);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-background-card-dark via-background-card to-background-dark">
      <HomeHeader
        searchValue={searchQuery}
        onSearchChange={setSearchQuery}
      />

      <div className="px-4">
        <HomeTabs activeTab={activeTab} onTabChange={setActiveTab} />
        <div className="mt-3">
          <HomeFiltersRow
            count={count}
            isBarberTab={activeTab === 'barbers'}
            onFiltersPressed={() => setIsFiltersModalOpen(true)}
          />
        </div>
      </div>

      <div className="flex-1 overflow-y-auto">
        {activeTab === 'barbers' ? (
          <BarbersTabContent
            searchQuery={debouncedSearchQuery}
            sortBy={sortBy}
            sortOrder={sortOrder}
          />
        ) : (
          <WorkplacesTabContent
            searchQuery={debouncedSearchQuery}
            sortBy={sortBy}
            sortOrder={sortOrder}
          />
        )}
      </div>

      <FiltersModal
        isOpen={isFiltersModalOpen}
        onClose={() => setIsFiltersModalOpen(false)}
        sortBy={sortBy}
        sortOrder={sortOrder}
        isBarberTab={activeTab === 'barbers'}
        onApply={handleFiltersApply}
      />
    </div>
  );
}
