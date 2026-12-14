import { STUDIO_CONFIG } from '@/data';

export function Footer() {
  return (
    <footer className="border-t border-stone bg-sand/60 py-6 text-center text-xs text-muted">
      <p>
        {STUDIO_CONFIG.brandName} · {STUDIO_CONFIG.openingHours}
      </p>
    </footer>
  );
}
