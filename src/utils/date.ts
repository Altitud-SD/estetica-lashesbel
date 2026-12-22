import { format, parseISO } from 'date-fns';
import { es } from 'date-fns/locale';

export function formatAppointmentDate(isoDate: string): string {
  const formatted = format(parseISO(isoDate), "EEEE d 'de' MMMM", { locale: es });
  return formatted.charAt(0).toUpperCase() + formatted.slice(1);
}

export function formatCompactAppointmentDate(isoDate: string): string {
  const formatted = format(parseISO(isoDate), 'EEE dd/MM', { locale: es }).replace('.', '');
  return formatted.charAt(0).toUpperCase() + formatted.slice(1);
}

export function toIsoDate(date: Date): string {
  return format(date, 'yyyy-MM-dd');
}
