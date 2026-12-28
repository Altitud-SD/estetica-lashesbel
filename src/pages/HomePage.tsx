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

      <div className="mx-auto w-full max-w-6xl space-y-12 px-4 py-8 sm:space-y-14 sm:py-10">
        <TurnosSection />

        <BookingWorkShowcase />

        <ServicesSection />

        <ExperienciasSection />

        <ContactSection />
      </div>
    </div>
  );
}
