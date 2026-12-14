import { useCallback, useEffect, useMemo, useState, type ReactNode } from 'react';
import { AVAILABLE_SLOTS_DATA, SERVICES_DATA } from '@/data';
import { fetchServices, fetchSlots } from '@/services';
import type { BookingDraft, LashService, TimeSlot } from '@/types';
import { BookingContext } from './booking.context';

function findFirstAvailableDate(slots: TimeSlot[]): string | null {
  return slots.find((slot) => slot.status === 'available')?.date ?? null;
}

const HAS_SLOTS_CSV = Boolean(import.meta.env.VITE_SLOTS_CSV_URL?.trim());
const HAS_SERVICES_CSV = Boolean(import.meta.env.VITE_SERVICES_CSV_URL?.trim());

const INITIAL_SERVICES = HAS_SERVICES_CSV ? [] : SERVICES_DATA;

const INITIAL_DRAFT: BookingDraft = {
  clientName: '',
  clientPhone: '',
  serviceId: INITIAL_SERVICES[0]?.id ?? null,
  selectedDate: null,
  selectedSlotId: null,
  notes: '',
};

export function BookingProvider({ children }: { children: ReactNode }) {
  const [draft, setDraft] = useState<BookingDraft>(INITIAL_DRAFT);
  const [slots, setSlots] = useState<TimeSlot[]>(AVAILABLE_SLOTS_DATA);
  const [services, setServices] = useState<LashService[]>(INITIAL_SERVICES);
  const [isLoadingSlots, setIsLoadingSlots] = useState(HAS_SLOTS_CSV);
  const [isLoadingServices, setIsLoadingServices] = useState(HAS_SERVICES_CSV);
  const [slotsError, setSlotsError] = useState<string | null>(null);
  const [servicesError, setServicesError] = useState<string | null>(null);

  const applySlotsResult = useCallback((loadedSlots: TimeSlot[]) => {
    setSlots(loadedSlots);
    setDraft((prev) => {
      const hasDateInSlots =
        prev.selectedDate !== null &&
        loadedSlots.some((slot) => slot.date === prev.selectedDate);
      const nextDate = hasDateInSlots
        ? prev.selectedDate
        : findFirstAvailableDate(loadedSlots);
      const nextSlotId =
        prev.selectedSlotId &&
        loadedSlots.some(
          (slot) => slot.id === prev.selectedSlotId && slot.status === 'available',
        )
          ? prev.selectedSlotId
          : null;
      return { ...prev, selectedDate: nextDate, selectedSlotId: nextSlotId };
    });
  }, []);

  const applyServicesResult = useCallback((loadedServices: LashService[]) => {
    setServices(loadedServices);
    setDraft((prev) => {
      const hasCurrent =
        prev.serviceId !== null &&
        loadedServices.some((service) => service.id === prev.serviceId);
      return {
        ...prev,
        serviceId: hasCurrent ? prev.serviceId : (loadedServices[0]?.id ?? null),
      };
    });
  }, []);

  useEffect(() => {
    if (!HAS_SLOTS_CSV) return;

    let cancelled = false;
    fetchSlots()
      .then((loadedSlots) => {
        if (!cancelled) {
          setSlotsError(null);
          applySlotsResult(loadedSlots);
        }
      })
      .catch((error: unknown) => {
        if (!cancelled) {
          setSlotsError(
            error instanceof Error
              ? error.message
              : 'No pudimos actualizar los turnos disponibles.',
          );
        }
      })
      .finally(() => {
        if (!cancelled) setIsLoadingSlots(false);
      });

    return () => {
      cancelled = true;
    };
  }, [applySlotsResult]);

  useEffect(() => {
    if (!HAS_SERVICES_CSV) return;

    let cancelled = false;
    fetchServices()
      .then((loadedServices) => {
        if (!cancelled) {
          setServicesError(null);
          applyServicesResult(loadedServices);
        }
      })
      .catch((error: unknown) => {
        if (!cancelled) {
          setServicesError(
            error instanceof Error
              ? error.message
              : 'No pudimos cargar los servicios.',
          );
        }
      })
      .finally(() => {
        if (!cancelled) setIsLoadingServices(false);
      });

    return () => {
      cancelled = true;
    };
  }, [applyServicesResult]);

  const refreshSlots = useCallback(async () => {
    setIsLoadingSlots(true);
    setSlotsError(null);
    try {
      const loadedSlots = await fetchSlots();
      applySlotsResult(loadedSlots);
    } catch (error) {
      setSlotsError(
        error instanceof Error
          ? error.message
          : 'No pudimos actualizar los turnos disponibles.',
      );
    } finally {
      setIsLoadingSlots(false);
    }
  }, [applySlotsResult]);

  const refreshServices = useCallback(async () => {
    setIsLoadingServices(true);
    setServicesError(null);
    try {
      const loadedServices = await fetchServices();
      applyServicesResult(loadedServices);
    } catch (error) {
      setServicesError(
        error instanceof Error
          ? error.message
          : 'No pudimos cargar los servicios.',
      );
    } finally {
      setIsLoadingServices(false);
    }
  }, [applyServicesResult]);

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
    setDraft({
      ...INITIAL_DRAFT,
      serviceId: services[0]?.id ?? null,
      selectedDate: findFirstAvailableDate(slots),
    });
  }, [services, slots]);

  const value = useMemo(
    () => ({
      draft,
      services,
      slots,
      isLoadingSlots,
      isLoadingServices,
      slotsError,
      servicesError,
      refreshSlots,
      refreshServices,
      selectService,
      selectDate,
      selectSlot,
      updateClientInfo,
      resetDraft,
    }),
    [
      draft,
      services,
      slots,
      isLoadingSlots,
      isLoadingServices,
      slotsError,
      servicesError,
      refreshSlots,
      refreshServices,
      selectService,
      selectDate,
      selectSlot,
      updateClientInfo,
      resetDraft,
    ],
  );

  return <BookingContext.Provider value={value}>{children}</BookingContext.Provider>;
}
