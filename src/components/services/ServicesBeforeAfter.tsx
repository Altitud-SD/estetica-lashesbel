import { useEffect, useState } from 'react';
import { SERVICES_BEFORE_AFTER_PHOTOS } from '@/data';
import { cn } from '@/utils';

export function ServicesBeforeAfter() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    if (SERVICES_BEFORE_AFTER_PHOTOS.length <= 1 || isPaused) return;

    const timer = window.setInterval(() => {
      setActiveIndex((prev) =>
        prev === SERVICES_BEFORE_AFTER_PHOTOS.length - 1 ? 0 : prev + 1,
      );
    }, 3500);

    return () => window.clearInterval(timer);
  }, [isPaused]);

  if (SERVICES_BEFORE_AFTER_PHOTOS.length === 0) return null;

  return (
    <div
      className="relative aspect-[9/16] w-full overflow-hidden rounded-2xl border border-stone bg-emerald-night shadow-xs lg:aspect-auto lg:h-full"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      {SERVICES_BEFORE_AFTER_PHOTOS.map((photo, index) => (
        <img
          key={photo.id}
          src={photo.src}
          alt={photo.alt}
          aria-hidden={index !== activeIndex}
          className={cn(
            'absolute inset-0 h-full w-full object-cover object-center transition-opacity duration-700 ease-in-out',
            index === activeIndex
              ? 'opacity-100'
              : 'pointer-events-none opacity-0',
          )}
        />
      ))}
    </div>
  );
}
