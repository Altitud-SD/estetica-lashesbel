import { useContext } from 'react';
import { TestimonialsContext } from '@/contexts';

export function useTestimonials() {
  const context = useContext(TestimonialsContext);
  if (!context) {
    throw new Error(
      'useTestimonials debe usarse dentro de un TestimonialsProvider',
    );
  }
  return context;
}
