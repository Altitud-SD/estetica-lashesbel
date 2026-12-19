import { TESTIMONIALS_DATA } from '@/data';
import type { Testimonial } from '@/types';
import { normalizeGoogleSheetsCsvUrl, parseCsv } from '@/utils';

function normalizeRating(raw: string): number {
  const numeric = Number(raw.replace(',', '.').replace(/[^\d.]/g, ''));
  if (!Number.isFinite(numeric) || numeric <= 0) return 5;
  return Math.min(5, Math.max(1, Math.round(numeric)));
}

export function parseTestimonialsCsv(csvText: string): Testimonial[] {
  const { headers, rows } = parseCsv(csvText);
  if (headers.length === 0 || rows.length === 0) return [];

  const nameIdx = headers.findIndex((h) =>
    ['nombre', 'cliente', 'clienta', 'name'].includes(h),
  );
  const commentIdx = headers.findIndex((h) =>
    ['comentario', 'resena', 'opinion', 'comment', 'texto'].includes(h),
  );
  const ratingIdx = headers.findIndex((h) =>
    ['estrellas', 'calificacion', 'puntuacion', 'rating', 'stars'].includes(h),
  );

  if (nameIdx === -1 || commentIdx === -1) return [];

  const parsed: Testimonial[] = [];

  rows.forEach((row, index) => {
    const clientName = (row[nameIdx] ?? '').trim();
    const comment = (row[commentIdx] ?? '').trim();
    if (!clientName || !comment) return;

    const rating =
      ratingIdx !== -1 ? normalizeRating(row[ratingIdx] ?? '') : 5;

    parsed.push({
      id: `rev-${index + 1}`,
      clientName,
      comment,
      rating,
    });
  });

  return parsed;
}

export async function fetchTestimonials(): Promise<Testimonial[]> {
  const rawUrl = import.meta.env.VITE_TESTIMONIALS_CSV_URL?.trim();
  if (!rawUrl) {
    return TESTIMONIALS_DATA;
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
