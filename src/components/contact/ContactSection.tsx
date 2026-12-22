import { MessageCircle } from 'lucide-react';
import { InstagramIcon, RevealOnScroll } from '@/components/ui';
import { STUDIO_CONFIG } from '@/data';
import { useWhatsApp } from '@/hooks';

export function ContactSection() {
  const { getWhatsAppLink } = useWhatsApp();

  return (
    <section id="contacto" className="space-y-8 pt-6">
      <RevealOnScroll className="space-y-2">
        <span className="inline-block text-xs font-semibold uppercase tracking-widest text-gold-dark">
          ¿Dónde encontrarnos?
        </span>
        <h2 className="text-2xl font-semibold tracking-tight text-emerald-deep sm:text-3xl">
          Contacto
        </h2>
        <p className="max-w-xl text-sm text-muted">
          Escribinos por WhatsApp, seguinos en Instagram o mirá cómo llegar al estudio.
        </p>
      </RevealOnScroll>

      <div className="grid items-stretch gap-6 lg:grid-cols-12">
        <RevealOnScroll
          delay={0.08}
          className="overflow-hidden rounded-2xl border border-stone bg-emerald-night shadow-xs lg:col-span-4"
        >
          <video
            src={STUDIO_CONFIG.studioVideoUrl}
            controls
            autoPlay
            muted
            loop
            playsInline
            preload="metadata"
            aria-label="Video del estudio LashesBel"
            className="h-full max-h-[520px] w-full object-cover"
          />
        </RevealOnScroll>

        <div className="flex flex-col justify-between gap-5 lg:col-span-8">
          <div className="grid gap-3 sm:grid-cols-2">
            <RevealOnScroll delay={0.12}>
              <a
                href={getWhatsAppLink()}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center gap-3 rounded-2xl border border-stone bg-white/80 p-4 shadow-xs transition-colors duration-200 hover:border-emerald-deep hover:bg-emerald-deep"
              >
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-sage-mist text-emerald-deep transition-colors group-hover:bg-gold/20 group-hover:text-gold-light">
                  <MessageCircle className="h-5 w-5" />
                </span>
                <div className="min-w-0">
                  <p className="text-xs text-muted transition-colors group-hover:text-ivory/75">
                    WhatsApp
                  </p>
                  <p className="truncate text-sm font-semibold text-emerald-deep transition-colors group-hover:text-gold-light">
                    {STUDIO_CONFIG.whatsappDisplay}
                  </p>
                </div>
              </a>
            </RevealOnScroll>

            <RevealOnScroll delay={0.18}>
              <a
                href={STUDIO_CONFIG.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center gap-3 rounded-2xl border border-stone bg-white/80 p-4 shadow-xs transition-colors duration-200 hover:border-emerald-deep hover:bg-emerald-deep"
              >
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-sage-mist text-emerald-deep transition-colors group-hover:bg-gold/20 group-hover:text-gold-light">
                  <InstagramIcon className="h-5 w-5" />
                </span>
                <div className="min-w-0">
                  <p className="text-xs text-muted transition-colors group-hover:text-ivory/75">
                    Instagram
                  </p>
                  <p className="truncate text-sm font-semibold text-emerald-deep transition-colors group-hover:text-gold-light">
                    {STUDIO_CONFIG.instagramHandle}
                  </p>
                </div>
              </a>
            </RevealOnScroll>
          </div>

          <RevealOnScroll
            delay={0.22}
            className="flex-1 overflow-hidden rounded-2xl border border-stone bg-sand shadow-xs min-h-[320px]"
          >
            <iframe
              title="Ubicación de LashesBel en Google Maps"
              src={STUDIO_CONFIG.googleMapsEmbedUrl}
              className="h-full min-h-[320px] w-full border-0"
              allowFullScreen
              loading="lazy"
              referrerPolicy="strict-origin-when-cross-origin"
            />
          </RevealOnScroll>
        </div>
      </div>
    </section>
  );
}
