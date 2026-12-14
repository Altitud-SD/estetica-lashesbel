import { useId } from 'react';
import { STUDIO_CONFIG } from '@/data';
import { cn } from '@/utils';

interface BrandLogoProps {
  size?: 'sm' | 'md' | 'lg' | 'xl';
  showText?: boolean;
  showOrnament?: boolean;
  className?: string;
}

const SIZE_MAP: Record<NonNullable<BrandLogoProps['size']>, string> = {
  sm: 'h-8 w-8',
  md: 'h-10 w-10',
  lg: 'h-16 w-16',
  xl: 'h-24 w-24',
};

export function BrandLogo({
  size = 'md',
  showText = false,
  showOrnament = false,
  className,
}: BrandLogoProps) {
  const uid = useId();
  const goldGradId = `lb-gold-${uid}`;
  const lineLeftGradId = `lb-line-left-${uid}`;
  const lineRightGradId = `lb-line-right-${uid}`;

  return (
    <span className={cn('inline-flex items-center gap-2.5 select-none', className)}>
      <svg
        viewBox={showOrnament ? '0 0 120 138' : '0 0 120 116'}
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={cn(SIZE_MAP[size], 'shrink-0')}
        role="img"
        aria-label={`Logo ${STUDIO_CONFIG.brandName}`}
      >
        <defs>
          <linearGradient
            id={goldGradId}
            x1="15%"
            y1="5%"
            x2="85%"
            y2="95%"
            gradientUnits="objectBoundingBox"
          >
            <stop offset="0%" stopColor="#FBDF98" />
            <stop offset="35%" stopColor="#EBC26E" />
            <stop offset="65%" stopColor="#B79854" />
            <stop offset="100%" stopColor="#EBC26E" />
          </linearGradient>

          <linearGradient id={lineLeftGradId} x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#B79854" stopOpacity="0" />
            <stop offset="100%" stopColor="#EBC26E" stopOpacity="1" />
          </linearGradient>

          <linearGradient id={lineRightGradId} x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#EBC26E" stopOpacity="1" />
            <stop offset="100%" stopColor="#B79854" stopOpacity="0" />
          </linearGradient>
        </defs>

        {/* Monograma L (altura: 72u, de y=6 a y=78) */}
        <path
          d="M 20.5 6 L 38 6 L 38 8 C 34.5 8.2 33 10 33 14 L 33 71.5 C 33 74 33.8 75 36 75 L 57 75 C 64.5 74.2 69.5 68.5 72.5 59 C 71 71 65.5 78 57.5 78 L 20.5 78 L 20.5 76 C 24.5 75.8 26 74 26 70 L 26 14 C 26 10 24.5 8.2 20.5 8 Z"
          fill={`url(#${goldGradId})`}
        />

        {/* Monograma B (altura: 72u, de y=38 a y=110) */}
        <path
          fillRule="evenodd"
          clipRule="evenodd"
          d="M 43.5 38 L 72 38 C 86 38 93.5 44.5 93.5 54.5 C 93.5 63.5 86.5 69 77 70.5 C 90.5 71.8 99.5 79.5 99.5 91 C 99.5 102.5 89 110 73 110 L 43.5 110 L 43.5 108 C 48 107.8 50.5 106 50.5 102 L 50.5 46 C 50.5 42 48 40.2 43.5 40 Z M 57.5 40.8 L 57.5 69.2 L 71 69.2 C 79.5 69.2 85 63.2 85 55 C 85 46.8 79.5 40.8 71 40.8 Z M 57.5 72 L 57.5 107.2 L 72 107.2 C 83.5 107.2 90 100 90 89.5 C 90 79 83.5 72 72 72 Z"
          fill={`url(#${goldGradId})`}
        />

        {showOrnament && (
          <g>
            <rect x="18" y="124" width="32" height="1.2" fill={`url(#${lineLeftGradId})`} />
            <path
              d="M 60 118 Q 61.2 123.4 66.5 124.6 Q 61.2 125.8 60 131.2 Q 58.8 125.8 53.5 124.6 Q 58.8 123.4 60 118 Z"
              fill={`url(#${goldGradId})`}
            />
            <rect x="70" y="124" width="32" height="1.2" fill={`url(#${lineRightGradId})`} />
          </g>
        )}
      </svg>

      {showText && (
        <span className="text-lg font-semibold tracking-wide text-gradient-gold">
          {STUDIO_CONFIG.brandName}
        </span>
      )}
    </span>
  );
}
