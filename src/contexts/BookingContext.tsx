import { useCallback, useMemo, useState, type ReactNode } from 'react';
import { AVAILABLE_SLOTS_DATA, SERVICES_DATA } from '@/data';
import type { BookingDraft } from '@/types';
import { BookingContext } from './booking.context';

const INITIAL_DRAFT: BookingDraft = {
  clientName: '',
  clientPhone: '',
  serviceId: null,
  selectedDate: null,
  selectedSlotId: null,
  notes: '',
};

export function BookingProvider({ children }: { children: ReactNode }) {
  const [draft, setDraft] = useState<BookingDraft>(INITIAL_DRAFT);

  const selectService = useCallback((serviceId: string | null) => {
    setDraft((prev) => ({ ...prev, serviceId }));
  }, []);

  const selectDate = useCallback((selectedDate: string | null) => {
    setDraft((prev) => ({ ...prev, selectedDate, selectedSlotId: null }));
  }, []);

  const selectSlot = useCallback((selectedSlotId: string | null) => {
    setDraft((prev) => ({ ...prev, selectedSlotId }));
  }, []);

  const updateClientInfo = useCallback(
    (fields: Partial<Pick<BookingDraft, 'clientName' | 'clientPhone' | 'notes'>>) => {
      setDraft((prev) => ({ ...prev, ...fields }));
    },
    [],
  );

  const resetDraft = useCallback(() => {
    setDraft(INITIAL_DRAFT);
  }, []);

  const value = useMemo(
    () => ({
      draft,
      services: SERVICES_DATA,
      slots: AVAILABLE_SLOTS_DATA,
      selectService,
      selectDate,
      selectSlot,
      updateClientInfo,
      resetDraft,
    }),
    [draft, selectService, selectDate, selectSlot, updateClientInfo, resetDraft],
  );

  return <BookingContext.Provider value={value}>{children}</BookingContext.Provider>;
}
