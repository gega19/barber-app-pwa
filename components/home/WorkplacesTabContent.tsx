'use client';

import React, { useState, useEffect } from 'react';
import { useWorkplaces } from '@/lib/hooks/useWorkplaces';
import { FilterUtils } from '@/lib/utils/filterUtils';
import { LoadingList } from '../common/LoadingList';
import { ErrorState } from '../common/ErrorState';
import { EmptyState } from '../common/EmptyState';
import { WorkplaceCard } from '../workplace/WorkplaceCard';

interface WorkplacesTabContentProps {
  searchQuery: string;
  sortBy: string;
  sortOrder: string;
}

export function WorkplacesTabContent({
  searchQuery,
  sortBy,
  sortOrder,
}: WorkplacesTabContentProps) {
  const [mounted, setMounted] = useState(false);
  const { data: workplaces = [], isLoading, error, refetch } = useWorkplaces();

  // Prevent hydration mismatch
  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted || isLoading) {
    return <LoadingList />;
  }

  if (error) {
    return (
      <ErrorState
        message="Error al cargar las barberías"
        onRetry={() => refetch()}
      />
    );
  }

  const filteredWorkplaces = FilterUtils.applyWorkplaceFilters(
    workplaces,
    searchQuery,
    sortBy,
    sortOrder
  );

  if (filteredWorkplaces.length === 0) {
    return (
      <EmptyState
        message="No se encontraron barberías"
        onRefresh={() => refetch()}
      />
    );
  }

  return (
    <div className="px-4 pb-4 space-y-4">
      {filteredWorkplaces.map((workplace) => (
        <WorkplaceCard key={workplace.id} workplace={workplace} />
      ))}
    </div>
  );
}

