export type ServiceCategory =
  | 'extensiones'
  | 'lifting'
  | 'cejas'
  | 'mantenimiento'
  | 'combos';

export interface LashService {
  id: string;
  slug: string;
  name: string;
  category: ServiceCategory;
  description: string;
  durationMinutes: number;
  price: number;
  retentionDays?: string;
  featured?: boolean;
  imageUrl?: string;
}
