// The country you're currently looking at. Switching it relabels map categories
// (temples → landmarks in Europe), swaps currency and budget bands in the Filters menu,
// changes which Mapbox categories are searched, and moves "local time" to that country.
// App calls setActiveLand() whenever the city changes.

import { CATEGORY_ICONS, CATEGORY_LABELS, type Category } from '../data/phuketZones';
import { BUDGETS, WHATS, type WhatId } from '../data/ideas';
import { MAPBOX_CATEGORIES } from './places';
import { landById, type Land } from '../data/lands';

// Thai defaults, copied on first use (not at import time: ideas.ts imports this file).
let base: {
  labels: Record<Category, string>;
  icons: Record<Category, string>;
  mapbox: Partial<Record<Category, string[]>>;
  whats: Record<WhatId, string>;
} | null = null;

let active: Land = landById('thailand');

export const activeLand = () => active;

// The open city's own time zone, for countries that span several (the USA).
let cityTz: string | null = null;
export function setActiveCityTz(tz: string | null | undefined) {
  cityTz = tz ?? null;
}
/** Time zone of what you're looking at: the city's if it has its own, else the country's. */
export const activeTz = () => cityTz ?? active.tz;

export function setActiveLand(id: string | null | undefined) {
  const land = landById(id);
  if (land === active) return;
  active = land;
  base ??= {
    labels: { ...CATEGORY_LABELS },
    icons: { ...CATEGORY_ICONS },
    mapbox: { ...MAPBOX_CATEGORIES },
    whats: Object.fromEntries(WHATS.map((w) => [w.id, w.label])) as Record<WhatId, string>,
  };
  const BASE_LABELS = base.labels, BASE_ICONS = base.icons, BASE_MAPBOX = base.mapbox, BASE_WHATS = base.whats;
  for (const k of Object.keys(BASE_LABELS) as Category[]) {
    CATEGORY_LABELS[k] = land.categoryLabels?.[k] ?? BASE_LABELS[k];
    CATEGORY_ICONS[k] = land.categoryIcons?.[k] ?? BASE_ICONS[k];
    const mb = land.mapboxCategories?.[k] ?? BASE_MAPBOX[k];
    if (mb) MAPBOX_CATEGORIES[k] = mb;
  }
  for (const w of WHATS) w.label = land.whatLabels?.[w.id] ?? BASE_WHATS[w.id];
  BUDGETS.splice(0, BUDGETS.length, ...land.currency.budgets);
}

export const formatMoney = (n: number) => active.currency.format(n);

/** Milliseconds to add to a UTC instant to get wall-clock time in `tz` (handles summer time). */
export function tzOffsetMs(tz: string, at = new Date()): number {
  const parts = new Intl.DateTimeFormat('en-US', {
    timeZone: tz,
    hourCycle: 'h23',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
  }).formatToParts(at);
  const g = (t: string) => Number(parts.find((p) => p.type === t)?.value ?? 0);
  const wall = Date.UTC(g('year'), g('month') - 1, g('day'), g('hour'), g('minute'), g('second'));
  return wall - Math.floor(at.getTime() / 1000) * 1000;
}

/** Offset of the active country's time zone at an instant. */
export const localOffsetMs = (at = new Date()) => tzOffsetMs(activeTz(), at);

/** A Date whose UTC fields read as the active country's wall-clock time. */
export const toLocal = (d: Date) => new Date(d.getTime() + localOffsetMs(d));

/** Wall-clock (y, m, d, h, min) in the active country → real instant. */
export function fromLocal(y: number, m: number, d: number, h = 0, min = 0): Date {
  const guess = Date.UTC(y, m, d, h, min);
  return new Date(guess - localOffsetMs(new Date(guess)));
}

/** Today's date (YYYY-MM-DD) in the active country. */
export const localToday = (now = new Date()) => toLocal(now).toISOString().slice(0, 10);
