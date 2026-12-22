import { useMemo } from 'react';
import { Clock } from 'lucide-react';
import { useBooking } from '@/hooks';
import { cn, formatAppointmentDate } from '@/utils';

export function TimeSlotGrid() {
  const { slots, draft, selectSlot, isLoadingSlots } = useBooking();

  const daySlots = useMemo(() => {
    if (!draft.selectedDate) return [];
    return slots.filter((slot) => slot.date === draft.selectedDate);
  }, [slots, draft.selectedDate]);

  const availableCount = useMemo(
    () => daySlots.filter((slot) => slot.status === 'available').length,
    [daySlots],
  );

  if (isLoadingSlots && slots.length === 0) {
    return (
      <div className="space-y-3">
        <div className="h-4 w-40 animate-pulse rounded bg-sand" />
        <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3">
          {Array.from({ length: 3 }).map((_, idx) => (
            <div key={idx} className="h-11 animate-pulse rounded-xl bg-sand" />
          ))}
        </div>
      </div>
    );
  }

  if (!draft.selectedDate) {
    return (
      <div className="rounded-xl border border-dashed border-stone bg-ivory/70 p-6 text-center text-sm text-muted">
        {slots.length === 0
          ? 'Por el momento no hay horarios cargados en la agenda.'
          : 'Seleccioná un día disponible en el calendario para ver los horarios.'}
      </div>
    );
  }

  return (
    <div className="min-w-0 space-y-3">
      <div className="min-h-[38px]">
        <h3 className="truncate text-sm font-semibold text-emerald-deep">
          {formatAppointmentDate(draft.selectedDate)}
        </h3>
        <p className="text-xs text-muted">
          {availableCount === 1
            ? '1 horario disponible'
            : `${availableCount} horarios disponibles`}
        </p>
      </div>

      {daySlots.length === 0 ? (
        <p className="rounded-xl border border-dashed border-stone bg-ivory/70 p-4 text-sm text-muted">
          No hay horarios cargados para este día.
        </p>
      ) : (
        <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3">
          {daySlots.map((slot) => {
            const isAvailable = slot.status === 'available';
            const isSelected = draft.selectedSlotId === slot.id;

            return (
              <button
                key={slot.id}
                type="button"
                disabled={!isAvailable}
                onClick={() => selectSlot(isSelected ? null : slot.id)}
                className={cn(
                  'flex h-10 items-center rounded-xl border px-3 text-sm font-medium tabular-nums transition-colors',
                  isAvailable ? 'justify-center' : 'justify-between',
                  isAvailable &&
                    !isSelected &&
                    'border-stone bg-ivory text-ink hover:border-gold-dark hover:bg-gold-tint/60 cursor-pointer',
                  isSelected &&
                    'border-gold-dark bg-emerald-deep text-gold-light shadow-sm cursor-pointer',
                  !isAvailable &&
                    'border-stone/60 bg-sand/70 text-ash cursor-not-allowed',
                )}
              >
                <span className="inline-flex items-center gap-1.5">
                  <Clock className="h-3.5 w-3.5 shrink-0 opacity-75" />
                  <span className={!isAvailable ? 'line-through' : undefined}>
                    {slot.time}
                  </span>
                </span>

                {!isAvailable && (
                  <span className="text-[11px] font-medium">Reservado</span>
                )}
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}
