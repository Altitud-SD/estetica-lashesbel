import { useMemo, useState } from 'react';
import { parseISO } from 'date-fns';
import { DayPicker } from 'react-day-picker';
import { es } from 'react-day-picker/locale';
import { useBooking } from '@/hooks';
import { toIsoDate } from '@/utils';

export function BookingCalendar() {
  const { slots, draft, selectDate } = useBooking();

  const availableDateKeys = useMemo(() => {
    const keys = new Set<string>();
    for (const slot of slots) {
      if (slot.status === 'available') {
        keys.add(slot.date);
      }
    }
    return keys;
  }, [slots]);

  const selectedDay = useMemo(
    () => (draft.selectedDate ? parseISO(draft.selectedDate) : undefined),
    [draft.selectedDate],
  );

  const [browsedMonth, setBrowsedMonth] = useState<Date | undefined>(undefined);
  const displayedMonth = browsedMonth ?? selectedDay ?? new Date();

  return (
    <div className="space-y-4">
      <div className="lash-daypicker flex justify-center sm:justify-start">
        <DayPicker
          mode="single"
          locale={es}
          month={displayedMonth}
          onMonthChange={setBrowsedMonth}
          selected={selectedDay}
          onSelect={(day) => selectDate(day ? toIsoDate(day) : null)}
          disabled={(day) => !availableDateKeys.has(toIsoDate(day))}
          modifiers={{
            available: (day) => availableDateKeys.has(toIsoDate(day)),
          }}
          modifiersClassNames={{
            available: 'rdp-available',
          }}
          showOutsideDays={false}
        />
      </div>

      <div className="flex flex-wrap items-center gap-4 border-t border-stone pt-3 text-xs text-muted">
        <span className="inline-flex items-center gap-1.5">
          <span className="h-2.5 w-2.5 rounded-full bg-sage-mist ring-1 ring-emerald-deep/30" />
          Con turnos disponibles
        </span>
        <span className="inline-flex items-center gap-1.5">
          <span className="h-2.5 w-2.5 rounded-full bg-emerald-deep ring-1 ring-gold-dark" />
          Día seleccionado
        </span>
      </div>
    </div>
  );
}
