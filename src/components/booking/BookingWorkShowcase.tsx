import { useEffect, useRef } from 'react';
import { RevealOnScroll } from '@/components/ui';
import { WORK_SHOWCASE_PHOTOS } from '@/data';

const COPIES = [0, 1, 2] as const;
const AUTO_SCROLL_SPEED_PX_PER_SEC = 28;

export function BookingWorkShowcase() {
  const trackRef = useRef<HTMLDivElement>(null);
  const copySpanRef = useRef(0);
  const virtualScrollRef = useRef(0);
  const isHoveredRef = useRef(false);
  const pauseUntilRef = useRef(0);

  useEffect(() => {
    const track = trackRef.current;
    const count = WORK_SHOWCASE_PHOTOS.length;
    if (!track || count === 0) return;

    const measureAndCenter = () => {
      const firstCard = track.children[0] as HTMLElement | undefined;
      const secondSetCard = track.children[count] as HTMLElement | undefined;
      if (!firstCard || !secondSetCard) return;

      const span = secondSetCard.offsetLeft - firstCard.offsetLeft;
      if (span <= 0) return;

      const wasUnset = copySpanRef.current === 0;
      copySpanRef.current = span;
      if (wasUnset) {
        track.scrollLeft = span;
        virtualScrollRef.current = span;
      }
    };

    measureAndCenter();
    window.addEventListener('resize', measureAndCenter);

    let rafId = 0;
    let lastTime = performance.now();

    const step = (now: number) => {
      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;

      const span = copySpanRef.current;
      const isPaused =
        isHoveredRef.current ||
        now < pauseUntilRef.current ||
        document.visibilityState !== 'visible';

      if (span > 0 && !isPaused) {
        let next = virtualScrollRef.current + AUTO_SCROLL_SPEED_PX_PER_SEC * dt;
        if (next >= span * 1.75) {
          next -= span;
        }
        virtualScrollRef.current = next;
        track.scrollLeft = next;
      } else {
        virtualScrollRef.current = track.scrollLeft;
      }

      rafId = window.requestAnimationFrame(step);
    };

    rafId = window.requestAnimationFrame(step);

    return () => {
      window.removeEventListener('resize', measureAndCenter);
      window.cancelAnimationFrame(rafId);
    };
  }, []);

  if (WORK_SHOWCASE_PHOTOS.length === 0) return null;

  function handleScroll() {
    const track = trackRef.current;
    const span = copySpanRef.current;
    if (!track || span <= 0) return;

    if (track.scrollLeft < span * 0.25) {
      track.scrollLeft += span;
      virtualScrollRef.current = track.scrollLeft;
    } else if (track.scrollLeft > span * 1.75) {
      track.scrollLeft -= span;
      virtualScrollRef.current = track.scrollLeft;
    }
  }

  return (
    <section id="trabajos" className="space-y-5 pt-6">
      <RevealOnScroll className="space-y-1">
        <span className="inline-block text-xs font-semibold uppercase tracking-widest text-gold-dark">
          Galería
        </span>
        <h2 className="text-2xl font-semibold tracking-tight text-emerald-deep sm:text-3xl">
          Trabajos
        </h2>
      </RevealOnScroll>

      <RevealOnScroll delay={0.1}>
        <div
          ref={trackRef}
          onScroll={handleScroll}
          onMouseEnter={() => {
            isHoveredRef.current = true;
          }}
          onMouseLeave={() => {
            isHoveredRef.current = false;
          }}
          onTouchStart={() => {
            isHoveredRef.current = true;
          }}
          onTouchEnd={() => {
            pauseUntilRef.current = performance.now() + 800;
            isHoveredRef.current = false;
          }}
          className="no-scrollbar flex gap-3.5 overflow-x-auto pb-1"
        >
          {COPIES.flatMap((copyIdx) =>
            WORK_SHOWCASE_PHOTOS.map((photo) => (
              <div
                key={`${copyIdx}-${photo.id}`}
                className="relative aspect-[4/5] w-[68%] shrink-0 overflow-hidden rounded-2xl border border-stone bg-emerald-night shadow-xs sm:w-[44%] md:w-[31%] lg:w-[23.5%]"
              >
                <img
                  src={photo.src}
                  alt={photo.alt}
                  className="h-full w-full object-cover object-center"
                />
              </div>
            )),
          )}
        </div>
      </RevealOnScroll>
    </section>
  );
}
