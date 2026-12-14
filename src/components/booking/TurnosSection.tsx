import { RefreshCw } from 'lucide-react';
import { useBooking } from '@/hooks';
import { cn } from '@/utils';
import { BookingCalendar } from './BookingCalendar';
import { BookingForm } from './BookingForm';
import { TimeSlotGrid } from './TimeSlotGrid';

export function TurnosSection() {
  const { isLoadingSlots, slotsError, refreshSlots } = useBooking();

  return (
    <section id="turnos" className="space-y-8 border-t border-stone pt-12">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div className="space-y-2">
          <span className="inline-block text-xs font-semibold uppercase tracking-widest text-gold-dark">
            Agenda online
          </span>
          <h2 className="text-2xl font-semibold tracking-tight text-emerald-deep sm:text-3xl">
            Turnos disponibles
          </h2>
          <p className="max-w-xl text-sm text-muted">
            Elegí un día y horario libre y enviá tu solicitud personalizada por WhatsApp sin registrarte.
          </p>
        </div>

        <button
          type="button"
          onClick={() => void refreshSlots()}
          disabled={isLoadingSlots}
          title="Actualizar horarios disponibles"
          className="inline-flex items-center gap-1.5 rounded-full border border-stone bg-ivory px-3.5 py-1.5 text-xs font-medium text-emerald-deep transition-colors hover:border-gold-dark hover:bg-gold-tint cursor-pointer disabled:opacity-50"
        >
          <RefreshCw className={cn('h-3.5 w-3.5', isLoadingSlots && 'animate-spin')} />
          Actualizar horarios
        </button>
      </div>

      {slotsError && (
        <div className="rounded-xl border border-gold-dark/40 bg-gold-tint px-4 py-3 text-xs text-emerald-deep">
          {slotsError}
        </div>
      )}

      <div className="grid gap-6 lg:grid-cols-12">
        <div className="space-y-6 rounded-2xl border border-stone bg-white/75 p-5 shadow-xs sm:p-6 lg:col-span-7">
          <BookingCalendar />
          <div className="border-t border-stone pt-5">
            <TimeSlotGrid />
          </div>
        </div>

        <div className="lg:col-span-5">
          <BookingForm />
        </div>
      </div>
    </section>
  );
}
