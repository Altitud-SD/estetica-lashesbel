import { BrandLogo, Button } from '@/components';
import {
  BEFORE_AFTER_GALLERY_DATA,
  SERVICES_DATA,
  STUDIO_CONFIG,
  TESTIMONIALS_DATA,
} from '@/data';
import { useBooking } from '@/hooks';

export function HomePage() {
  const { slots } = useBooking();

  return (
    <div className="space-y-20 py-8">
      {/* Inicio / Portada */}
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

      {/* 1. Turnos */}
      <section id="turnos" className="space-y-3 border-t border-stone pt-12">
        <h2 className="text-2xl font-semibold text-emerald-deep">Turnos</h2>
        <p className="text-sm text-muted">
          Sección lista para calendario de turnos disponibles ({slots.length} horarios cargados) y confirmación por WhatsApp.
        </p>
      </section>

      {/* 2. Servicios */}
      <section id="servicios" className="space-y-3 border-t border-stone pt-12">
        <h2 className="text-2xl font-semibold text-emerald-deep">Servicios</h2>
        <p className="text-sm text-muted">
          Sección lista para mostrar técnicas, duración y precios ({SERVICES_DATA.length} servicios configurados).
        </p>
      </section>

      {/* 3. Experiencias (Resultados antes/después + Testimonios) */}
      <section id="experiencias" className="space-y-3 border-t border-stone pt-12">
        <h2 className="text-2xl font-semibold text-emerald-deep">Experiencias</h2>
        <p className="text-sm text-muted">
          Resultados reales antes/después ({BEFORE_AFTER_GALLERY_DATA.length}) y testimonios de clientas ({TESTIMONIALS_DATA.length}).
        </p>
      </section>

      {/* 4. Contacto */}
      <section id="contacto" className="space-y-3 border-t border-stone pt-12">
        <h2 className="text-2xl font-semibold text-emerald-deep">Contacto</h2>
        <p className="text-sm text-muted">
          Sección lista para ubicación, horarios ({STUDIO_CONFIG.openingHours}) y mensaje personalizado por WhatsApp.
        </p>
      </section>
    </div>
  );
}
