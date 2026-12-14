import { format } from 'date-fns';
import { AVAILABLE_SLOTS_DATA } from '@/data';
import type { SlotStatus, TimeSlot } from '@/types';
import { normalizeGoogleSheetsCsvUrl, parseCsv } from '@/utils';

const AVAILABLE_TOKENS = new Set(['', 'disponible', 'available', 'libre', 'si', 'sí']);
const BLOCKED_TOKENS = new Set(['pendiente', 'bloqueado', 'blocked', 'pausado']);

function normalizeDate(raw: string, today: Date): string | null {
  const value = raw.trim();
  if (/^\d{4}-\d{2}-\d{2}$/.test(value)) {
    return value;
  }

  const fullMatch = value.match(/^(\d{1,2})[/-](\d{1,2})[/-](\d{4})$/);
  if (fullMatch) {
    const day = fullMatch[1].padStart(2, '0');
    const month = fullMatch[2].padStart(2, '0');
    const year = fullMatch[3];
    return `${year}-${month}-${day}`;
  }

  const shortMatch = value.match(/^(\d{1,2})[/-](\d{1,2})$/);
  if (shortMatch) {
    const dayNum = Number(shortMatch[1]);
    const monthNum = Number(shortMatch[2]);
    if (dayNum < 1 || dayNum > 31 || monthNum < 1 || monthNum > 12) return null;

    const currentYear = today.getFullYear();
    const currentMonth = today.getMonth() + 1;
    const year = monthNum < currentMonth ? currentYear + 1 : currentYear;

    const day = String(dayNum).padStart(2, '0');
    const month = String(monthNum).padStart(2, '0');
    return `${year}-${month}-${day}`;
  }

  return null;
}

function normalizeTime(raw: string): string | null {
  const match = raw.trim().match(/^(\d{1,2}):(\d{2})/);
  if (!match) return null;
  const hours = Number(match[1]);
  const minutes = Number(match[2]);
  if (hours < 0 || hours > 23 || minutes < 0 || minutes > 59) return null;
  return `${String(hours).padStart(2, '0')}:${String(minutes).padStart(2, '0')}`;
}

function normalizeStatus(raw: string): SlotStatus {
  const normalized = raw.trim().toLowerCase();
  if (AVAILABLE_TOKENS.has(normalized)) return 'available';
  if (BLOCKED_TOKENS.has(normalized)) return 'blocked';
  return 'reserved';
}

export function parseSlotsCsv(csvText: string): TimeSlot[] {
  const { headers, rows } = parseCsv(csvText);
  if (headers.length === 0 || rows.length === 0) return [];

  const dateIdx = headers.findIndex((h) => ['fecha', 'date', 'dia'].includes(h));
  const timeIdx = headers.findIndex((h) => ['hora', 'time', 'horario'].includes(h));
  const statusIdx = headers.findIndex((h) => ['estado', 'status', 'disponible'].includes(h));

  if (dateIdx === -1 || timeIdx === -1) return [];

  const today = new Date();
  const todayIso = format(today, 'yyyy-MM-dd');
  const parsed: TimeSlot[] = [];

  for (const row of rows) {
    const date = normalizeDate(row[dateIdx] ?? '', today);
    const time = normalizeTime(row[timeIdx] ?? '');
    if (!date || !time || date < todayIso) continue;

    const status = statusIdx !== -1 ? normalizeStatus(row[statusIdx] ?? '') : 'available';
    parsed.push({
      id: `${date}-${time}`,
      date,
      time,
      status,
    });
  }

  return parsed.sort((a, b) =>
    a.date === b.date ? a.time.localeCompare(b.time) : a.date.localeCompare(b.date),
  );
}

export async function fetchSlots(): Promise<TimeSlot[]> {
  const rawUrl = import.meta.env.VITE_SLOTS_CSV_URL?.trim();
  if (!rawUrl) {
    return AVAILABLE_SLOTS_DATA;
  }

  const response = await fetch(normalizeGoogleSheetsCsvUrl(rawUrl), {
    cache: 'no-store',
  });
  if (!response.ok) {
    throw new Error(`No se pudo leer Google Sheets (${response.status})`);
  }

  const csvText = await response.text();
  return parseSlotsCsv(csvText);
}
