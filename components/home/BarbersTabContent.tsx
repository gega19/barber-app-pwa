'use client';

import React, { useState, useEffect } from 'react';
import { useBarbers } from '@/lib/hooks/useBarbers';
import { FilterUtils } from '@/lib/utils/filterUtils';
import { Barber } from '@/lib/api/endpoints';
import { LoadingList } from '../common/LoadingList';
import { ErrorState } from '../common/ErrorState';
import { EmptyState } from '../common/EmptyState';
import { BarberCard } from '../barber/BarberCard';

interface BarbersTabContentProps {
  searchQuery: string;
  sortBy: string;
  sortOrder: string;
}

export function BarbersTabContent({
  searchQuery,
  sortBy,
  sortOrder,
}: BarbersTabContentProps) {
  const [mounted, setMounted] = useState(false);
  const { data: barbers = [], isLoading, error, refetch } = useBarbers();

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
        message="Error al cargar los barberos"
        onRetry={() => refetch()}
      />
    );
  }

  const filteredBarbers = FilterUtils.applyBarberFilters(
    barbers,
    searchQuery,
    sortBy,
    sortOrder
  );

  if (filteredBarbers.length === 0) {
    return (
      <EmptyState
        message="No se encontraron barberos"
        onRefresh={() => refetch()}
      />
    );
  }

  return (
    <div className="px-4 pb-4 space-y-4">
      {filteredBarbers.map((barber) => (
        <BarberCard key={barber.id} barber={barber} />
      ))}
    </div>
  );
}

