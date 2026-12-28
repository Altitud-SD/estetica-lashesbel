import { Quote, Star } from 'lucide-react';
import { GoogleReviewsButton, RevealOnScroll } from '@/components/ui';
import { BEFORE_AFTER_GALLERY_DATA } from '@/data';
import { useTestimonials } from '@/hooks';
import { cn } from '@/utils';
import { BeforeAfterCompare } from './BeforeAfterCompare';

export function ExperienciasSection() {
  const { testimonials, isLoading, error } = useTestimonials();
  const visibleTestimonials = testimonials.slice(0, 5);

  return (
    <section id="resenas" className="space-y-6 pt-2">
      <RevealOnScroll className="flex flex-wrap items-end justify-between gap-4">
        <div className="space-y-2">
          <span className="inline-block text-xs font-semibold uppercase tracking-widest text-gold-dark">
            Opiniones
          </span>
          <h2 className="text-2xl font-semibold tracking-tight text-emerald-deep sm:text-3xl">
            Reseñas
          </h2>
          <p className="max-w-xl text-sm text-muted">
            Las opiniones de quienes ya pasaron por el estudio.
          </p>
        </div>

        <GoogleReviewsButton variant="light" />
      </RevealOnScroll>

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
      ) : visibleTestimonials.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-stone bg-white/60 p-8 text-center text-sm text-muted">
          Todavía no hay reseñas cargadas.
        </div>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {visibleTestimonials.map((item, index) => (
            <RevealOnScroll
              key={item.id}
              delay={0.05 + index * 0.07}
              className="flex"
            >
              <article className="flex flex-1 flex-col justify-between gap-4 rounded-2xl border border-gold-dark/30 bg-gradient-emerald-radial p-5 text-ivory shadow-sm">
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
                              ? 'fill-gold text-gold'
                              : 'text-ivory/25',
                          )}
                        />
                      ))}
                    </div>
                    <Quote className="h-4 w-4 text-gold/50" />
                  </div>

                  <p className="text-sm leading-relaxed text-ivory/90">
                    “{item.comment}”
                  </p>
                </div>

                <div className="flex items-center gap-1.5 border-t border-ivory/15 pt-3 text-xs">
                  <span className="font-semibold text-gold-light">
                    {item.clientName}
                  </span>
                  <span className="text-ivory/60">· en Google Maps</span>
                </div>
              </article>
            </RevealOnScroll>
          ))}
        </div>
      )}
    </section>
  );
}
