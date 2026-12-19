import { useCallback, useEffect, useState } from 'react';
import { TESTIMONIALS_DATA } from '@/data';
import { fetchTestimonials } from '@/services';
import type { Testimonial } from '@/types';

const HAS_TESTIMONIALS_CSV = Boolean(
  import.meta.env.VITE_TESTIMONIALS_CSV_URL?.trim(),
);

export function useTestimonials() {
  const [testimonials, setTestimonials] = useState<Testimonial[]>(() =>
    HAS_TESTIMONIALS_CSV ? [] : TESTIMONIALS_DATA,
  );
  const [isLoading, setIsLoading] = useState(HAS_TESTIMONIALS_CSV);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!HAS_TESTIMONIALS_CSV) return;

    let cancelled = false;
    fetchTestimonials()
      .then((loaded) => {
        if (!cancelled) {
          setError(null);
          setTestimonials(loaded);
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

    return () => {
      cancelled = true;
    };
  }, []);

  const refreshTestimonials = useCallback(async () => {
    setIsLoading(true);
    setError(null);
    try {
      const loaded = await fetchTestimonials();
      setTestimonials(loaded);
    } catch (err) {
      setError(
        err instanceof Error ? err.message : 'No pudimos cargar las reseñas.',
      );
    } finally {
      setIsLoading(false);
    }
  }, []);

  return {
    testimonials,
    isLoading,
    error,
    refreshTestimonials,
  };
}
