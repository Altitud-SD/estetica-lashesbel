import { useMemo, useState } from 'react';
import type { LashService, ServiceCategory } from '@/types';

export type CategoryFilter = ServiceCategory | 'all';

export function useServicesFilter(services: LashService[]) {
  const [selectedCategory, setSelectedCategory] = useState<CategoryFilter>('all');

  const filteredServices = useMemo(() => {
    if (selectedCategory === 'all') return services;
    return services.filter((service) => service.category === selectedCategory);
  }, [services, selectedCategory]);

  return {
    selectedCategory,
    setSelectedCategory,
    filteredServices,
  };
}
