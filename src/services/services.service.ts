import { SERVICES_DATA } from '@/data';
import type { LashService, ServiceCategory } from '@/types';
import { normalizeGoogleSheetsCsvUrl, normalizeHeader, parseCsv } from '@/utils';

const CATEGORY_MAP: Record<string, ServiceCategory> = {
  extensiones: 'extensiones',
  extension: 'extensiones',
  pestanas: 'extensiones',
  volumen: 'extensiones',
  clasicas: 'extensiones',
  lifting: 'lifting',
  cejas: 'cejas',
  perfilado: 'cejas',
  laminado: 'cejas',
  mantenimiento: 'mantenimiento',
  service: 'mantenimiento',
  retoque: 'mantenimiento',
  combo: 'combos',
  combos: 'combos',
  promo: 'combos',
};

const TRUTHY_TOKENS = new Set(['si', 'sí', 'true', '1', 'x', 'destacado']);
const INACTIVE_TOKENS = new Set(['no', 'oculto', 'inactivo', 'pausado', 'false', '0']);

function toSlug(value: string): string {
  return value
    .trim()
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');
}

function normalizePrice(raw: string): number {
  const cleaned = raw.replace(/[^\d.,]/g, '').trim();
  if (!cleaned) return 0;

  if (/^\d{1,3}(\.\d{3})+(,\d+)?$/.test(cleaned)) {
    return Number(cleaned.replace(/\./g, '').replace(',', '.')) || 0;
  }

  if (/^\d{1,3}(,\d{3})+(\.\d+)?$/.test(cleaned)) {
    return Number(cleaned.replace(/,/g, '')) || 0;
  }

  return Number(cleaned.replace(',', '.')) || 0;
}

function normalizeCategory(raw: string): {
  category: ServiceCategory;
  categoryLabel?: string;
} {
  const trimmed = raw.trim();
  if (!trimmed) return { category: 'extensiones' };

  const normalized = normalizeHeader(trimmed);
  for (const [token, category] of Object.entries(CATEGORY_MAP)) {
    if (normalized.includes(token)) {
      return { category, categoryLabel: trimmed };
    }
  }

  return { category: 'otros', categoryLabel: trimmed };
}

export function parseServicesCsv(csvText: string): LashService[] {
  const { headers, rows } = parseCsv(csvText);
  if (headers.length === 0 || rows.length === 0) return [];

  const nameIdx = headers.findIndex((h) =>
    ['nombre', 'servicio', 'name', 'titulo'].includes(h),
  );
  if (nameIdx === -1) return [];

  const categoryIdx = headers.findIndex((h) => ['categoria', 'category', 'tipo'].includes(h));
  const priceIdx = headers.findIndex((h) => ['precio', 'price', 'valor', 'importe'].includes(h));
  const featuredIdx = headers.findIndex((h) => ['destacado', 'featured'].includes(h));
  const activeIdx = headers.findIndex((h) => ['activo', 'estado', 'visible'].includes(h));

  const parsed: LashService[] = [];

  rows.forEach((row, index) => {
    const name = (row[nameIdx] ?? '').trim();
    if (!name) return;

    if (activeIdx !== -1) {
      const activeRaw = normalizeHeader(row[activeIdx] ?? '');
      if (INACTIVE_TOKENS.has(activeRaw)) return;
    }

    const { category, categoryLabel } = normalizeCategory(
      categoryIdx !== -1 ? (row[categoryIdx] ?? '') : '',
    );
    const slug = toSlug(name) || `servicio-${index + 1}`;
    const price = priceIdx !== -1 ? normalizePrice(row[priceIdx] ?? '') : 0;
    const featured =
      featuredIdx !== -1
        ? TRUTHY_TOKENS.has(normalizeHeader(row[featuredIdx] ?? ''))
        : false;

    parsed.push({
      id: `srv-${slug}-${index + 1}`,
      slug,
      name,
      category,
      categoryLabel,
      price,
      featured,
    });
  });

  return parsed;
}

export async function fetchServices(): Promise<LashService[]> {
  const rawUrl = import.meta.env.VITE_SERVICES_CSV_URL?.trim();
  if (!rawUrl) {
    return SERVICES_DATA;
  }

  const response = await fetch(normalizeGoogleSheetsCsvUrl(rawUrl), {
    cache: 'no-store',
  });
  if (!response.ok) {
    throw new Error(`No se pudieron leer los servicios (${response.status})`);
  }

  const csvText = await response.text();
  return parseServicesCsv(csvText);
}
