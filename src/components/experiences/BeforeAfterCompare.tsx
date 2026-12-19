import {
  ReactCompareSlider,
  ReactCompareSliderImage,
} from 'react-compare-slider';
import type { BeforeAfterItem } from '@/types';

interface BeforeAfterCompareProps {
  item: BeforeAfterItem;
}

export function BeforeAfterCompare({ item }: BeforeAfterCompareProps) {
  return (
    <article className="overflow-hidden rounded-2xl border border-stone bg-white/80 shadow-xs">
      <div className="relative aspect-[4/3]">
        <ReactCompareSlider
          itemOne={
            <ReactCompareSliderImage
              src={item.beforeImageUrl}
              alt={`Antes: ${item.title}`}
            />
          }
          itemTwo={
            <ReactCompareSliderImage
              src={item.afterImageUrl}
              alt={`Después: ${item.title}`}
            />
          }
          className="h-full w-full"
        />
        <span className="pointer-events-none absolute top-3 left-3 rounded-full bg-emerald-night/75 px-2.5 py-0.5 text-[11px] font-medium text-ivory backdrop-blur-xs">
          Antes
        </span>
        <span className="pointer-events-none absolute top-3 right-3 rounded-full bg-emerald-night/75 px-2.5 py-0.5 text-[11px] font-medium text-gold-light backdrop-blur-xs">
          Después
        </span>
      </div>

      <div className="space-y-1 p-4">
        <span className="text-[11px] font-medium uppercase tracking-wider text-gold-dark">
          {item.technique}
        </span>
        <h3 className="text-sm font-semibold text-emerald-deep">{item.title}</h3>
      </div>
    </article>
  );
}
