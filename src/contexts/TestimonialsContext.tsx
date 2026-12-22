import { useEffect, useMemo, useState, type ReactNode } from 'react';
import { TESTIMONIALS_DATA } from '@/data';
import { fetchTestimonials } from '@/services';
import type { Testimonial, TestimonialsSummary } from '@/types';
import { TestimonialsContext } from './testimonials.context';

const HAS_TESTIMONIALS_CSV = Boolean(
  import.meta.env.VITE_TESTIMONIALS_CSV_URL?.trim(),
);
const AUTO_REFRESH_MS = 120_000;

export function TestimonialsProvider({ children }: { children: ReactNode }) {
  const [testimonials, setTestimonials] = useState<Testimonial[]>(() =>
    HAS_TESTIMONIALS_CSV ? [] : TESTIMONIALS_DATA,
  );
  const [summary, setSummary] = useState<TestimonialsSummary | null>(null);
  const [isLoading, setIsLoading] = useState(HAS_TESTIMONIALS_CSV);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!HAS_TESTIMONIALS_CSV) return;

    let cancelled = false;

    const syncTestimonials = () => {
      fetchTestimonials()
        .then((result) => {
          if (!cancelled) {
            setError(null);
            setTestimonials(result.testimonials);
            setSummary(result.summary);
          }
        })
        .catch((err: unknown) => {
          if (!cancelled) {
            setError(
              err instanceof Error
                ? err.message
                : 'No pudimos cargar las reseñas.',
            );
          }
        })
        .finally(() => {
          if (!cancelled) setIsLoading(false);
        });
    };

    const handleVisibility = () => {
      if (document.visibilityState === 'visible') {
        syncTestimonials();
      }
    };

    syncTestimonials();
    document.addEventListener('visibilitychange', handleVisibility);
    const intervalId = window.setInterval(syncTestimonials, AUTO_REFRESH_MS);

    return () => {
      cancelled = true;
      document.removeEventListener('visibilitychange', handleVisibility);
      window.clearInterval(intervalId);
    };
  }, []);

  const value = useMemo(
    () => ({
      testimonials,
      summary,
      isLoading,
      error,
    }),
    [testimonials, summary, isLoading, error],
  );

  return (
    <TestimonialsContext.Provider value={value}>
      {children}
    </TestimonialsContext.Provider>
  );
}
