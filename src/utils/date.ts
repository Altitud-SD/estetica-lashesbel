import { format, parseISO } from 'date-fns';
import { es } from 'date-fns/locale';

/** Formatea una fecha ISO (YYYY-MM-DD) a formato legible en español. */
export function formatAppointmentDate(isoDate: string): string {
  return format(parseISO(isoDate), "EEEE d 'de' MMMM", { locale: es });
}
