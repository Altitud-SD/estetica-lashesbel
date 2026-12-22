import { TESTIMONIALS_DATA } from '@/data';
import type { Testimonial, TestimonialsResult, TestimonialsSummary } from '@/types';
import { normalizeGoogleSheetsCsvUrl, normalizeHeader, parseCsv } from '@/utils';

function normalizeRating(raw: string): number {
  const numeric = Number(raw.replace(',', '.').replace(/[^\d.]/g, ''));
  if (!Number.isFinite(numeric) || numeric <= 0) return 5;
  return Math.min(5, Math.max(1, Math.round(numeric)));
}

function normalizeAverageRating(raw: string): number {
  const numeric = Number(raw.replace(',', '.').replace(/[^\d.]/g, ''));
  if (!Number.isFinite(numeric) || numeric <= 0) return 5;
  const clamped = Math.min(5, Math.max(1, numeric));
  return Math.round(clamped * 10) / 10;
}

function normalizeTotalCount(raw: string): number {
  const digits = raw.replace(/[^\d]/g, '');
  const parsed = Number.parseInt(digits, 10);
  return Number.isFinite(parsed) && parsed > 0 ? parsed : 0;
}

function computeSummary(testimonials: Testimonial[]): TestimonialsSummary | null {
  if (testimonials.length === 0) return null;
  const sum = testimonials.reduce((acc, item) => acc + item.rating, 0);
  return {
    averageRating: Math.round((sum / testimonials.length) * 10) / 10,
    totalCount: testimonials.length,
  };
}

export function parseTestimonialsCsv(csvText: string): TestimonialsResult {
  const { headers, rows } = parseCsv(csvText);
  if (headers.length === 0 || rows.length === 0) {
    return { testimonials: [], summary: null };
  }

  const nameIdx = headers.findIndex((h) =>
    ['nombre', 'cliente', 'clienta', 'name'].includes(h),
  );
  const commentIdx = headers.findIndex((h) =>
    ['comentario', 'resena', 'opinion', 'comment', 'texto'].includes(h),
  );
  const ratingIdx = headers.findIndex((h) =>
    ['estrellas', 'calificacion', 'puntuacion', 'rating', 'stars'].includes(h),
  );

  if (nameIdx === -1 || commentIdx === -1) {
    return { testimonials: [], summary: null };
  }

  const testimonials: Testimonial[] = [];
  let explicitSummary: TestimonialsSummary | null = null;

  for (const [index, row] of rows.entries()) {
    const clientName = (row[nameIdx] ?? '').trim();
    const comment = (row[commentIdx] ?? '').trim();
    const rawRating = ratingIdx !== -1 ? (row[ratingIdx] ?? '') : '';

    if (!clientName) continue;

    if (normalizeHeader(clientName) === 'total') {
      const totalCount = normalizeTotalCount(comment);
      explicitSummary = {
        averageRating: normalizeAverageRating(rawRating),
        totalCount,
      };
      continue;
    }

    if (!comment) continue;

    testimonials.push({
      id: `rev-${index + 1}`,
      clientName,
      comment,
      rating: ratingIdx !== -1 ? normalizeRating(rawRating) : 5,
    });
  }

  const summary = explicitSummary
    ? {
        averageRating: explicitSummary.averageRating,
        totalCount:
          explicitSummary.totalCount > 0
            ? explicitSummary.totalCount
            : testimonials.length,
      }
    : computeSummary(testimonials);

  return { testimonials, summary };
}

export async function fetchTestimonials(): Promise<TestimonialsResult> {
  const rawUrl = import.meta.env.VITE_TESTIMONIALS_CSV_URL?.trim();
  if (!rawUrl) {
    return {
      testimonials: TESTIMONIALS_DATA,
      summary: computeSummary(TESTIMONIALS_DATA),
    };
  }

  const response = await fetch(normalizeGoogleSheetsCsvUrl(rawUrl), {
    cache: 'no-store',
  });
  if (!response.ok) {
    throw new Error(`No se pudieron leer las reseñas (${response.status})`);
  }

  const csvText = await response.text();
  return parseTestimonialsCsv(csvText);
}
