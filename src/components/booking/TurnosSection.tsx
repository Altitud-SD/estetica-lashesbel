import { RevealOnScroll } from '@/components/ui';
import { useBooking } from '@/hooks';
import { BookingCalendar } from './BookingCalendar';
import { BookingForm } from './BookingForm';
import { TimeSlotGrid } from './TimeSlotGrid';

export function TurnosSection() {
  const { slotsError } = useBooking();

  return (
    <section id="turnos" className="space-y-8 pt-4">
      <RevealOnScroll className="space-y-2">
        <span className="inline-block text-xs font-semibold uppercase tracking-widest text-gold-dark">
          Agenda online
        </span>
        <h2 className="text-2xl font-semibold tracking-tight text-emerald-deep sm:text-3xl">
          Turnos disponibles
        </h2>
        <p className="max-w-xl text-sm text-muted">
          Elegí un día y horario y enviá tu solicitud por WhatsApp.
        </p>
      </RevealOnScroll>

      {slotsError && (
        <div className="rounded-xl border border-gold-dark/40 bg-gold-tint px-4 py-3 text-xs text-emerald-deep">
          {slotsError}
        </div>
      )}

      <div className="grid items-stretch gap-6 lg:grid-cols-12">
        <RevealOnScroll
          delay={0.08}
          className="grid min-w-0 items-start gap-6 rounded-2xl border border-stone bg-white/80 p-5 shadow-xs sm:p-6 md:grid-cols-[auto_1fr] lg:col-span-7"
        >
          <BookingCalendar />
          <TimeSlotGrid />
        </RevealOnScroll>

        <RevealOnScroll
          delay={0.18}
          className="flex min-w-0 flex-col lg:col-span-5"
        >
          <BookingForm />
        </RevealOnScroll>
      </div>
    </section>
  );
}
