import type { ServiceCategory } from './service.types';

export interface BeforeAfterItem {
  id: string;
  title: string;
  serviceCategory: ServiceCategory;
  technique: string;
  beforeImageUrl: string;
  afterImageUrl: string;
  description?: string;
}
