import { Star } from 'lucide-react';
import { STUDIO_CONFIG } from '@/data';
import { useTestimonials } from '@/hooks';
import { cn } from '@/utils';

interface GoogleReviewsButtonProps {
  variant?: 'dark' | 'light';
  className?: string;
}

export function GoogleReviewsButton({
  variant = 'dark',
  className,
}: GoogleReviewsButtonProps) {
  const { summary } = useTestimonials();

  const ratingLabel = summary
    ? Number.isInteger(summary.averageRating)
      ? String(summary.averageRating)
      : summary.averageRating.toFixed(1)
    : '5';

  const reviewsHref = STUDIO_CONFIG.googleMapsUrl || '#resenas';
  const isExternalReviews = Boolean(STUDIO_CONFIG.googleMapsUrl);

  return (
    <a
      href={reviewsHref}
      target={isExternalReviews ? '_blank' : undefined}
      rel={isExternalReviews ? 'noopener noreferrer' : undefined}
      className={cn(
        'inline-flex items-center gap-2 rounded-full px-5 py-2 text-sm font-medium text-white backdrop-blur-md transition-all duration-300',
        variant === 'dark' && 'bg-gold/25 hover:bg-gold/35',
        variant === 'light' && 'bg-[#8A7742] hover:bg-[#99844B]',
        className,
      )}
    >
      <Star className="h-4 w-4 fill-[#FFE066] text-[#FFE066]" />
      <span className="font-semibold text-[#FFE066]">{ratingLabel}</span>
      <span className="text-white">
        {summary ? `+${summary.totalCount} en Google Maps` : 'en Google Maps'}
      </span>
    </a>
  );
}
