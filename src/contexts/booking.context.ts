import { createContext } from 'react';
import type { BookingDraft, LashService, TimeSlot } from '@/types';

export interface BookingContextValue {
  draft: BookingDraft;
  services: LashService[];
  slots: TimeSlot[];
  isLoadingSlots: boolean;
  isLoadingServices: boolean;
  slotsError: string | null;
  servicesError: string | null;
  selectService: (serviceId: string | null) => void;
  selectDate: (isoDate: string | null) => void;
  selectSlot: (slotId: string | null) => void;
  updateClientInfo: (
    fields: Partial<Pick<BookingDraft, 'clientName' | 'clientPhone' | 'notes'>>,
  ) => void;
  resetDraft: () => void;
}

export const BookingContext = createContext<BookingContextValue | undefined>(
  undefined,
);
