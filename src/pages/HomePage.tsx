import {
  BookingWorkShowcase,
  ExperienciasSection,
  HeroSection,
  ServicesSection,
  TurnosSection,
} from '@/components';
import { STUDIO_CONFIG } from '@/data';

export function HomePage() {
  return (
    <div>
      <HeroSection />

      <div className="mx-auto w-full max-w-6xl space-y-20 px-4 py-12">
        <TurnosSection />

        <BookingWorkShowcase />

        <ServicesSection />

        <ExperienciasSection />

        <section id="contacto" className="space-y-3 pt-6">
          <h2 className="text-2xl font-semibold text-emerald-deep">Contacto</h2>
          <p className="text-sm text-muted">
            Sección lista para ubicación, horarios ({STUDIO_CONFIG.openingHours}) y mensaje personalizado por WhatsApp.
          </p>
        </section>
      </div>
    </div>
  );
}
