import { ExternalLink, Quote, Star } from 'lucide-react';
import { BEFORE_AFTER_GALLERY_DATA, STUDIO_CONFIG } from '@/data';
import { useTestimonials } from '@/hooks';
import { cn } from '@/utils';
import { BeforeAfterCompare } from './BeforeAfterCompare';

export function ExperienciasSection() {
  const { testimonials, summary, isLoading, error } = useTestimonials();

  return (
    <section id="experiencias" className="space-y-8 pt-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div className="space-y-2">
          <span className="inline-block text-xs font-semibold uppercase tracking-widest text-gold-dark">
            Experiencias
          </span>
          <div className="flex flex-wrap items-center gap-3">
            <h2 className="text-2xl font-semibold tracking-tight text-emerald-deep sm:text-3xl">
              Resultados y reseñas
            </h2>
            {summary && (
              <span className="inline-flex items-center gap-1.5 rounded-full border border-gold-dark/40 bg-gold-tint px-3 py-1 text-xs font-semibold text-emerald-deep">
                <Star className="h-3.5 w-3.5 fill-gold text-gold-dark" />
                <span>{summary.averageRating.toFixed(1)}</span>
                <span className="font-normal text-muted">
                  · {summary.totalCount}{' '}
                  {summary.totalCount === 1 ? 'reseña' : 'reseñas'}
                </span>
              </span>
            )}
          </div>
          <p className="max-w-xl text-sm text-muted">
            Transformaciones reales y la opinión de quienes ya pasaron por el estudio.
          </p>
        </div>

        {STUDIO_CONFIG.googleMapsUrl && (
          <a
            href={STUDIO_CONFIG.googleMapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-full border border-gold-dark/50 bg-gold-tint px-3.5 py-1.5 text-xs font-medium text-emerald-deep transition-colors hover:bg-gold-light/40"
          >
            Ver en Google Maps
            <ExternalLink className="h-3.5 w-3.5" />
          </a>
        )}
      </div>

      {BEFORE_AFTER_GALLERY_DATA.length > 0 && (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {BEFORE_AFTER_GALLERY_DATA.map((item) => (
            <BeforeAfterCompare key={item.id} item={item} />
          ))}
        </div>
      )}

      {error && (
        <div className="rounded-xl border border-gold-dark/40 bg-gold-tint px-4 py-3 text-xs text-emerald-deep">
          {error}
        </div>
      )}

      {isLoading && testimonials.length === 0 ? (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {Array.from({ length: 3 }).map((_, idx) => (
            <div key={idx} className="h-36 animate-pulse rounded-2xl bg-sand" />
          ))}
        </div>
      ) : testimonials.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-stone bg-white/60 p-8 text-center text-sm text-muted">
          Todavía no hay reseñas cargadas.
        </div>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {testimonials.map((item) => (
            <article
              key={item.id}
              className="flex flex-col justify-between gap-4 rounded-2xl border border-stone bg-white/80 p-5 shadow-xs"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <div
                    className="flex items-center gap-0.5"
                    aria-label={`${item.rating} de 5 estrellas`}
                  >
                    {Array.from({ length: 5 }).map((_, starIdx) => (
                      <Star
                        key={starIdx}
                        className={cn(
                          'h-4 w-4',
                          starIdx < item.rating
                            ? 'fill-gold text-gold-dark'
                            : 'text-stone',
                        )}
                      />
                    ))}
                  </div>
                  <Quote className="h-4 w-4 text-gold-dark/50" />
                </div>

                <p className="text-sm leading-relaxed text-ink">
                  “{item.comment}”
                </p>
              </div>

              <p className="border-t border-stone/70 pt-3 text-xs font-semibold text-emerald-deep">
                {item.clientName}
              </p>
            </article>
          ))}
        </div>
      )}
    </section>
  );
}
