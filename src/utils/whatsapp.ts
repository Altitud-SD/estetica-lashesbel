import type { WhatsAppMessagePayload } from '@/types';

export function buildWhatsAppMessageText(payload: WhatsAppMessagePayload): string {
  const greeting = payload.clientName
    ? `Hola! Soy ${payload.clientName} y quiero solicitar un turno en LashesBel.`
    : 'Hola! Quiero consultar por un turno en LashesBel.';

  const lines = [greeting];

  if (payload.serviceName) lines.push(`• Servicio: ${payload.serviceName}`);
  if (payload.dateLabel) lines.push(`• Día: ${payload.dateLabel}`);
  if (payload.timeLabel) lines.push(`• Horario: ${payload.timeLabel} hs`);
  if (payload.customNote) lines.push(`• Comentario: ${payload.customNote}`);

  return lines.join('\n');
}

export function buildWhatsAppUrl(
  phoneNumber: string,
  payload: WhatsAppMessagePayload,
): string {
  const cleanPhone = phoneNumber.replace(/\D/g, '');
  const message = encodeURIComponent(buildWhatsAppMessageText(payload));
  return `https://wa.me/${cleanPhone}?text=${message}`;
}
