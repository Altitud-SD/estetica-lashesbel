import type { WhatsAppMessagePayload } from '@/types';

/** Construye un enlace wa.me con mensaje personalizado codificado. */
export function buildWhatsAppUrl(
  phoneNumber: string,
  payload: WhatsAppMessagePayload,
): string {
  const cleanPhone = phoneNumber.replace(/\D/g, '');
  const lines = ['Hola! Quiero consultar por un turno en LashesBel.'];

  if (payload.clientName) lines.push(`Nombre: ${payload.clientName}`);
  if (payload.serviceName) lines.push(`Servicio: ${payload.serviceName}`);
  if (payload.dateLabel) lines.push(`Fecha: ${payload.dateLabel}`);
  if (payload.timeLabel) lines.push(`Horario: ${payload.timeLabel}`);
  if (payload.customNote) lines.push(`Consulta: ${payload.customNote}`);

  const message = encodeURIComponent(lines.join('\n'));
  return `https://wa.me/${cleanPhone}?text=${message}`;
}
