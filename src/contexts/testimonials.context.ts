import { createContext } from 'react';
import type { Testimonial, TestimonialsSummary } from '@/types';

export interface TestimonialsContextValue {
  testimonials: Testimonial[];
  summary: TestimonialsSummary | null;
  isLoading: boolean;
  error: string | null;
}

export const TestimonialsContext = createContext<
  TestimonialsContextValue | undefined
>(undefined);
