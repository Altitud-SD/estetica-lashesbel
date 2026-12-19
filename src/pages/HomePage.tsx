import {
  BrandLogo,
  Button,
  ExperienciasSection,
  ServicesSection,
  TurnosSection,
} from '@/components';
import { STUDIO_CONFIG } from '@/data';

export function HomePage() {
  return (
    <div className="space-y-20 py-8">
      <section id="inicio" className="space-y-6 pt-4">
        <div className="inline-flex items-center justify-center rounded-2xl bg-gradient-emerald-radial p-6 shadow-sm">
          <BrandLogo size="xl" showOrnament />
        </div>
        <div className="space-y-2">
          <h1 className="text-3xl font-semibold tracking-tight">{STUDIO_CONFIG.brandName}</h1>
          <p className="text-muted">{STUDIO_CONFIG.tagline}</p>
        </div>
        <div className="flex flex-wrap gap-3">
          <a href="#turnos">
            <Button>Reservar turno</Button>
          </a>
          <a href="#servicios">
            <Button variant="outline">Ver servicios</Button>
          </a>
        </div>
      </section>

      <TurnosSection />

      <ServicesSection />

      <ExperienciasSection />

      <section id="contacto" className="space-y-3 border-t border-stone pt-12">
        <h2 className="text-2xl font-semibold text-emerald-deep">Contacto</h2>
        <p className="text-sm text-muted">
          Sección lista para ubicación, horarios ({STUDIO_CONFIG.openingHours}) y mensaje personalizado por WhatsApp.
        </p>
      </section>
    </div>
  );
}
