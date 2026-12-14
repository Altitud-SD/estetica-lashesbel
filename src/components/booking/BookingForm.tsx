import { useMemo, type FormEvent } from 'react';
import { CalendarDays, MessageCircle, Sparkles } from 'lucide-react';
import { toast } from 'sonner';
import { Button } from '@/components/ui';
import { useBooking, useWhatsApp } from '@/hooks';
import { buildWhatsAppMessageText, formatAppointmentDate, formatPrice } from '@/utils';

export function BookingForm() {
  const { draft, services, slots, selectService, updateClientInfo } = useBooking();
  const { openWhatsApp } = useWhatsApp();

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

  const previewMessage = useMemo(
    () =>
      buildWhatsAppMessageText({
        clientName: draft.clientName.trim() || undefined,
        serviceName: selectedService?.name,
        dateLabel,
        timeLabel: selectedSlot?.time,
        customNote: draft.notes.trim() || undefined,
      }),
    [draft.clientName, draft.notes, selectedService, dateLabel, selectedSlot],
  );

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (!selectedSlot || !dateLabel) {
      toast.error('Elegí primero un día y un horario disponible.');
      return;
    }

    const trimmedName = draft.clientName.trim();
    if (!trimmedName) {
      toast.error('Ingresá tu nombre para personalizar el mensaje.');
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
      className="flex h-full flex-col justify-between gap-5 rounded-2xl border border-gold-dark/30 bg-gradient-emerald-radial p-6 text-ivory shadow-md"
    >
      <div className="space-y-4">
        <div className="flex items-center justify-between gap-2">
          <span className="inline-flex items-center gap-1.5 text-xs font-medium uppercase tracking-wider text-gold">
            <Sparkles className="h-3.5 w-3.5" />
            Tu reserva
          </span>
          {selectedSlot && dateLabel && (
            <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-night/70 px-3 py-1 text-xs text-gold-light ring-1 ring-gold-dark/40">
              <CalendarDays className="h-3.5 w-3.5" />
              {dateLabel} · {selectedSlot.time} hs
            </span>
          )}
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
            {services.map((service) => (
              <option key={service.id} value={service.id}>
                {service.name}
                {service.price > 0 ? ` · ${formatPrice(service.price)}` : ''}
              </option>
            ))}
          </select>
        </div>

        <div className="space-y-1.5">
          <label htmlFor="booking-name" className="block text-xs font-medium text-ivory/80">
            Tu nombre
          </label>
          <input
            id="booking-name"
            type="text"
            placeholder="Ej: Valentina Pérez"
            value={draft.clientName}
            onChange={(e) => updateClientInfo({ clientName: e.target.value })}
            className="w-full rounded-xl border border-gold-dark/30 bg-emerald-night/80 px-3.5 py-2.5 text-sm text-ivory placeholder:text-ivory/40 outline-none focus:border-gold"
          />
        </div>

        <div className="space-y-1.5">
          <label htmlFor="booking-notes" className="block text-xs font-medium text-ivory/80">
            Mensaje o detalle adicional (opcional)
          </label>
          <textarea
            id="booking-notes"
            rows={2}
            placeholder="Ej: Es mi primera vez, busco un efecto natural..."
            value={draft.notes}
            onChange={(e) => updateClientInfo({ notes: e.target.value })}
            className="w-full resize-none rounded-xl border border-gold-dark/30 bg-emerald-night/80 px-3.5 py-2 text-sm text-ivory placeholder:text-ivory/40 outline-none focus:border-gold"
          />
        </div>

        <div className="space-y-1.5">
          <p className="text-xs font-medium text-ivory/75">Vista previa del mensaje:</p>
          <pre className="whitespace-pre-wrap rounded-xl border border-ivory/10 bg-emerald-night/60 p-3 font-sans text-xs leading-relaxed text-ivory/85">
            {previewMessage}
          </pre>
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
