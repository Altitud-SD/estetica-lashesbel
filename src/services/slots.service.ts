import { addDays, format } from 'date-fns';
import { AVAILABLE_SLOTS_DATA } from '@/data';
import type { SlotStatus, TimeSlot } from '@/types';
import { normalizeGoogleSheetsCsvUrl, normalizeHeader, parseCsv } from '@/utils';

const HORIZON_DAYS = 15;

const AVAILABLE_TOKENS = new Set(['', 'disponible']);
const CLOSED_TOKENS = new Set(['cerrado']);
const BASE_TOKENS = new Set(['base', 'todos', 'siempre', 'habitual']);
const ALL_DAY_TOKENS = new Set(['todo']);

const WEEKDAY_MAP: Record<string, number> = {
  domingo: 0,
  lunes: 1,
  martes: 2,
  miercoles: 3,
  jueves: 4,
  viernes: 5,
  sabado: 6,
};

type ParsedSlotAction = SlotStatus | 'remove';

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

function parseTimeList(raw: string): string[] {
  return raw
    .split(',')
    .map((part) => normalizeTime(part))
    .filter((time): time is string => time !== null);
}

function extractWeekday(dateToken: string): number | null {
  const cleaned = dateToken.replace(/^base\s+/, '').trim();
  return cleaned in WEEKDAY_MAP ? WEEKDAY_MAP[cleaned] : null;
}

function normalizeAction(rawStatus: string): ParsedSlotAction {
  const normalized = normalizeHeader(rawStatus);
  if (CLOSED_TOKENS.has(normalized)) return 'remove';
  if (AVAILABLE_TOKENS.has(normalized)) return 'available';
  return 'reserved';
}

function applyAction(
  map: Map<string, SlotStatus>,
  time: string,
  action: ParsedSlotAction,
) {
  if (action === 'remove') {
    map.delete(time);
  } else {
    map.set(time, action);
  }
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
  const nowTime = format(today, 'HH:mm');

  const baseSlots = new Map<string, ParsedSlotAction>();
  const weekdayClosed = new Set<number>();
  const weekdaySlots = new Map<number, Map<string, ParsedSlotAction>>();
  const closedDates = new Set<string>();
  const dateOverrides = new Map<string, Map<string, ParsedSlotAction>>();

  for (const row of rows) {
    const rawDate = row[dateIdx] ?? '';
    const rawTime = row[timeIdx] ?? '';
    const dateToken = normalizeHeader(rawDate);
    const timeToken = normalizeHeader(rawTime);
    const rawStatus = statusIdx !== -1 ? (row[statusIdx] ?? '') : '';
    const action = normalizeAction(rawStatus);
    const isAllDay = ALL_DAY_TOKENS.has(timeToken);
    const times = isAllDay ? [] : parseTimeList(rawTime);

    if (BASE_TOKENS.has(dateToken)) {
      for (const time of times) {
        baseSlots.set(time, action);
      }
      continue;
    }

    const weekday = extractWeekday(dateToken);
    if (weekday !== null) {
      if (isAllDay && action === 'remove') {
        weekdayClosed.add(weekday);
      } else {
        const dayMap = weekdaySlots.get(weekday) ?? new Map<string, ParsedSlotAction>();
        for (const time of times) {
          dayMap.set(time, action);
        }
        weekdaySlots.set(weekday, dayMap);
      }
      continue;
    }

    const isoDate = normalizeDate(rawDate, today);
    if (!isoDate || isoDate < todayIso) continue;

    if (isAllDay && action === 'remove') {
      closedDates.add(isoDate);
      continue;
    }

    if (times.length === 0) continue;
    const dayMap = dateOverrides.get(isoDate) ?? new Map<string, ParsedSlotAction>();
    for (const time of times) {
      dayMap.set(time, action);
    }
    dateOverrides.set(isoDate, dayMap);
  }

  const generatedByDate = new Map<string, Map<string, SlotStatus>>();
  const hasRecurringRules = baseSlots.size > 0 || weekdaySlots.size > 0;

  if (hasRecurringRules) {
    for (let offset = 0; offset < HORIZON_DAYS; offset++) {
      const targetDate = addDays(today, offset);
      const isoDate = format(targetDate, 'yyyy-MM-dd');
      const weekday = targetDate.getDay();

      if (closedDates.has(isoDate) || weekdayClosed.has(weekday)) {
        continue;
      }

      const dayMap = new Map<string, SlotStatus>();
      for (const [time, action] of baseSlots) {
        applyAction(dayMap, time, action);
      }

      const weekdayRules = weekdaySlots.get(weekday);
      if (weekdayRules) {
        for (const [time, action] of weekdayRules) {
          applyAction(dayMap, time, action);
        }
      }

      const overrides = dateOverrides.get(isoDate);
      if (overrides) {
        for (const [time, action] of overrides) {
          applyAction(dayMap, time, action);
        }
      }

      if (dayMap.size > 0) {
        generatedByDate.set(isoDate, dayMap);
      }
    }
  }

  for (const [isoDate, overrides] of dateOverrides) {
    if (hasRecurringRules && generatedByDate.has(isoDate)) continue;
    if (closedDates.has(isoDate)) continue;

    const dayMap = generatedByDate.get(isoDate) ?? new Map<string, SlotStatus>();
    for (const [time, action] of overrides) {
      applyAction(dayMap, time, action);
    }
    if (dayMap.size > 0) {
      generatedByDate.set(isoDate, dayMap);
    }
  }

  const result: TimeSlot[] = [];
  for (const [date, dayMap] of generatedByDate) {
    for (const [time, status] of dayMap) {
      if (date === todayIso && time <= nowTime) continue;
      result.push({
        id: `${date}-${time}`,
        date,
        time,
        status,
      });
    }
  }

  return result.sort((a, b) =>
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
