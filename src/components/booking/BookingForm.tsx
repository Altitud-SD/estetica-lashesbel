import { useMemo, useState, type FormEvent } from 'react';
import { CalendarDays, MessageCircle } from 'lucide-react';
import { toast } from 'sonner';
import { Button } from '@/components/ui';
import { useBooking, useWhatsApp } from '@/hooks';
import {
  cn,
  formatAppointmentDate,
  formatCompactAppointmentDate,
  formatPrice,
} from '@/utils';

export function BookingForm() {
  const { draft, services, slots, selectService, updateClientInfo } = useBooking();
  const { openWhatsApp } = useWhatsApp();
  const [isNameFocused, setIsNameFocused] = useState(false);
  const [isNotesFocused, setIsNotesFocused] = useState(false);

  const selectedService = useMemo(
    () => services.find((s) => s.id === draft.serviceId) ?? null,
    [services, draft.serviceId],
  );

  const selectedSlot = useMemo(
    () => slots.find((s) => s.id === draft.selectedSlotId) ?? null,
    [slots, draft.selectedSlotId],
  );

  const dateLabel = useMemo(
    () => (draft.selectedDate ? formatAppointmentDate(draft.selectedDate) : undefined),
    [draft.selectedDate],
  );

  const compactDateLabel = useMemo(
    () =>
      draft.selectedDate
        ? formatCompactAppointmentDate(draft.selectedDate)
        : undefined,
    [draft.selectedDate],
  );

  const isNameFloating = isNameFocused || draft.clientName.length > 0;
  const isNotesFloating = isNotesFocused || draft.notes.length > 0;

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (!selectedSlot || !dateLabel) {
      toast.error('Elegí un día y un horario disponible.');
      return;
    }

    const trimmedName = draft.clientName.trim();
    if (!trimmedName) {
      toast.error('Ingresá tu nombre.');
      return;
    }

    openWhatsApp({
      clientName: trimmedName,
      serviceName: selectedService?.name,
      dateLabel,
      timeLabel: selectedSlot.time,
      customNote: draft.notes.trim() || undefined,
    });

    toast.success('Abriendo WhatsApp con tu solicitud de turno.');
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="flex min-w-0 flex-1 flex-col justify-between gap-4 rounded-2xl border border-gold-dark/30 bg-gradient-emerald-radial p-5 text-ivory shadow-md sm:p-6"
    >
      <div className="space-y-3.5">
        <div className="flex h-7 items-center justify-between gap-2">
          <span className="shrink-0 text-xs font-medium uppercase tracking-wider text-gold">
            Tu solicitud
          </span>
          <span
            className={cn(
              'inline-flex h-7 w-[172px] shrink-0 items-center justify-center gap-1.5 rounded-full px-2.5 text-xs whitespace-nowrap transition-colors',
              selectedSlot && compactDateLabel
                ? 'bg-emerald-night/70 text-gold-light ring-1 ring-gold-dark/40'
                : 'bg-emerald-night/35 text-ivory/50 ring-1 ring-ivory/10',
            )}
          >
            <CalendarDays className="h-3.5 w-3.5 shrink-0" />
            <span className="truncate">
              {selectedSlot && compactDateLabel
                ? `${compactDateLabel} · ${selectedSlot.time} hs`
                : 'Sin horario'}
            </span>
          </span>
        </div>

        <div className="space-y-1.5">
          <label htmlFor="booking-service" className="block text-xs font-medium text-ivory/80">
            Servicio
          </label>
          <select
            id="booking-service"
            value={draft.serviceId ?? ''}
            onChange={(e) => selectService(e.target.value || null)}
            className="w-full rounded-xl border border-gold-dark/30 bg-emerald-night/80 px-3.5 py-2.5 text-sm text-ivory outline-none focus:border-gold"
          >
            {services.length === 0 && (
              <option value="">Sin servicios cargados</option>
            )}
            {services.map((service) => (
              <option key={service.id} value={service.id}>
                {service.name}
                {service.price > 0 ? ` · ${formatPrice(service.price)}` : ''}
              </option>
            ))}
          </select>
        </div>

        <div className="relative">
          <input
            id="booking-name"
            type="text"
            aria-required="true"
            value={draft.clientName}
            onFocus={() => setIsNameFocused(true)}
            onBlur={() => setIsNameFocused(false)}
            onChange={(e) => updateClientInfo({ clientName: e.target.value })}
            className="w-full rounded-xl border border-gold-dark/30 bg-emerald-night/80 px-3.5 pt-5 pb-2 text-sm text-ivory outline-none transition-colors focus:border-gold"
          />
          <label
            htmlFor="booking-name"
            className={cn(
              'pointer-events-none absolute left-3.5 transition-all duration-150',
              isNameFloating
                ? 'top-1.5 text-[11px] font-medium text-gold-light'
                : 'top-1/2 -translate-y-1/2 text-sm text-ivory/60',
            )}
          >
            Nombre <span className="text-ash">*</span>
          </label>
        </div>

        <div className="relative">
          <input
            id="booking-notes"
            type="text"
            value={draft.notes}
            onFocus={() => setIsNotesFocused(true)}
            onBlur={() => setIsNotesFocused(false)}
            onChange={(e) => updateClientInfo({ notes: e.target.value })}
            className="w-full rounded-xl border border-gold-dark/30 bg-emerald-night/80 px-3.5 pt-5 pb-2 text-sm text-ivory outline-none transition-colors focus:border-gold"
          />
          <label
            htmlFor="booking-notes"
            className={cn(
              'pointer-events-none absolute left-3.5 transition-all duration-150',
              isNotesFloating
                ? 'top-1.5 text-[11px] font-medium text-gold-light'
                : 'top-1/2 -translate-y-1/2 text-sm text-ivory/60',
            )}
          >
            Comentario adicional (opcional)
          </label>
        </div>
      </div>

      <div className="space-y-2 pt-1">
        <Button type="submit" variant="gold" className="w-full py-3">
          <MessageCircle className="h-4 w-4" />
          Solicitar turno por WhatsApp
        </Button>
        <p className="text-center text-[11px] text-ivory/65">
          El turno queda confirmado una vez coordinado por WhatsApp.
        </p>
      </div>
    </form>
  );
}
