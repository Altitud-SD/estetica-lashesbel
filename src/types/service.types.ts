export type ServiceCategory =
  | 'extensiones'
  | 'lifting'
  | 'cejas'
  | 'mantenimiento'
  | 'combos'
  | 'otros';

export interface LashService {
  id: string;
  slug: string;
  name: string;
  category: ServiceCategory;
  categoryLabel?: string;
  price: number;
  featured?: boolean;
  imageUrl?: string;
}
