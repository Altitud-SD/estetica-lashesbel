export type SlotStatus = 'available' | 'reserved' | 'blocked';

export interface TimeSlot {
  id: string;
  date: string;
  time: string;
  status: SlotStatus;
}

export interface BookingDraft {
  clientName: string;
  clientPhone: string;
  serviceId: string | null;
  selectedDate: string | null;
  selectedSlotId: string | null;
  notes: string;
}
