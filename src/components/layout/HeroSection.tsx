import { CalendarDays, Star } from 'lucide-react';
import { Button } from '@/components/ui';
import { STUDIO_CONFIG } from '@/data';
import { useTestimonials } from '@/hooks';

export function HeroSection() {
  const { summary } = useTestimonials();

  const ratingLabel = summary
    ? Number.isInteger(summary.averageRating)
      ? String(summary.averageRating)
      : summary.averageRating.toFixed(1)
    : '5';

  const reviewsHref = STUDIO_CONFIG.googleMapsUrl || '#experiencias';
  const isExternalReviews = Boolean(STUDIO_CONFIG.googleMapsUrl);

  return (
    <section
      id="inicio"
      className="relative flex min-h-[460px] w-full items-center overflow-hidden bg-emerald-night px-4 py-16 text-left text-ivory sm:min-h-[540px] sm:py-20"
    >
      <img
        src="/images/hero-bg.jpg"
        alt=""
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 h-full w-full object-cover object-right md:object-center"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-r from-emerald-night/90 via-emerald-night/55 to-emerald-night/15"
      />

      <div className="relative z-10 mx-auto w-full max-w-6xl">
        <div className="flex max-w-xl flex-col items-start gap-5">
          <div className="space-y-2.5">
            <h1 className="text-4xl font-semibold tracking-tight text-gradient-gold sm:text-5xl md:text-6xl">
              {STUDIO_CONFIG.brandName}
            </h1>
            <p className="text-base font-normal tracking-wide text-ivory/90 sm:text-lg">
              {STUDIO_CONFIG.tagline}
            </p>
          </div>

          <div className="flex flex-col items-start gap-4 pt-1">
            <a
              href={reviewsHref}
              target={isExternalReviews ? '_blank' : undefined}
              rel={isExternalReviews ? 'noopener noreferrer' : undefined}
              className="inline-flex items-center gap-2 rounded-full border border-gold-dark/50 bg-emerald-night/75 px-5 py-2 text-sm font-medium text-ivory backdrop-blur-sm transition-colors hover:border-gold hover:bg-emerald-deep/85"
            >
              <Star className="h-4 w-4 fill-gold text-gold" />
              <span className="font-semibold text-gold">{ratingLabel}</span>
              <span>
                {summary ? `+${summary.totalCount} en Google` : 'en Google'}
              </span>
            </a>

            <a href="#turnos">
              <Button variant="gold" className="px-7 py-3 text-base shadow-md">
                <CalendarDays className="h-4 w-4" />
                Agenda tu turno
              </Button>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
