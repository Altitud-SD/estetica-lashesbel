import type { LashService } from '@/types';

// Catálogo base de servicios para completar con precios y descripciones finales.
export const SERVICES_DATA: LashService[] = [
  {
    id: 'srv-clasicas',
    slug: 'extensiones-clasicas',
    name: 'Extensiones Clásicas (Pelo por Pelo)',
    category: 'extensiones',
    description: 'Efecto natural que aporta longitud y curvatura sutil.',
    durationMinutes: 90,
    price: 0,
    retentionDays: '20-25 días',
    featured: true,
  },
  {
    id: 'srv-lifting',
    slug: 'lifting-de-pestanas',
    name: 'Lifting de Pestañas + Nutrición',
    category: 'lifting',
    description: 'Elevación y tinte desde la raíz sobre tu pestaña natural.',
    durationMinutes: 60,
    price: 0,
    retentionDays: '6-8 semanas',
    featured: true,
  },
];
