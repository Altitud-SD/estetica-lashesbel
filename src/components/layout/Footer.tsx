import { MessageCircle } from 'lucide-react';
import { BrandLogo, InstagramIcon, RevealOnScroll } from '@/components/ui';
import { STUDIO_CONFIG } from '@/data';
import { useWhatsApp } from '@/hooks';

export function Footer() {
  const { getWhatsAppLink } = useWhatsApp();

  return (
    <footer className="bg-emerald-night text-ivory">
      <RevealOnScroll y={12}>
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-6">
          <a href="#inicio" className="flex items-center">
            <BrandLogo size="md" />
          </a>

          <div className="flex items-center gap-3">
            <a
              href={getWhatsAppLink()}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="WhatsApp"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-gold/30 bg-emerald-deep/75 text-gold-light transition-colors hover:border-gold hover:bg-gold/20 hover:text-gold"
            >
              <MessageCircle className="h-5 w-5" />
            </a>

            <a
              href={STUDIO_CONFIG.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-gold/30 bg-emerald-deep/75 text-gold-light transition-colors hover:border-gold hover:bg-gold/20 hover:text-gold"
            >
              <InstagramIcon className="h-5 w-5" />
            </a>
          </div>
        </div>
      </RevealOnScroll>
    </footer>
  );
}
