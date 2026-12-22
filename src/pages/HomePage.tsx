import {
  BookingWorkShowcase,
  ContactSection,
  ExperienciasSection,
  HeroSection,
  ServicesSection,
  TurnosSection,
} from '@/components';

export function HomePage() {
  return (
    <div>
      <HeroSection />

      <div className="mx-auto w-full max-w-6xl space-y-20 px-4 py-12">
        <TurnosSection />

        <BookingWorkShowcase />

        <ServicesSection />

        <ExperienciasSection />

        <ContactSection />
      </div>
    </div>
  );
}
