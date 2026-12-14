// Opening-hours helpers. Mapbox periods use day 0 = Sunday … 6 = Saturday and
// local "HHMM" times, evaluated in the local time of the country you're looking at.

import type { OpenPeriod } from './places';
import { toLocal } from './land';

const DAY_MIN = 24 * 60;
const WEEK_MIN = 7 * DAY_MIN;

function thaiNow(now = new Date()) {
  const t = toLocal(now); // read UTC fields as local wall-clock time
  return { day: t.getUTCDay(), minutes: t.getUTCHours() * 60 + t.getUTCMinutes() };
}

function toMin(day: number, hhmm: string) {
  return day * DAY_MIN + Number(hhmm.slice(0, 2)) * 60 + Number(hhmm.slice(2, 4));
}

function fmt(hhmm: string) {
  return `${hhmm.slice(0, 2)}:${hhmm.slice(2, 4)}`;
}

export type OpenState = { open: boolean; label: string } | null;

/** Drop malformed periods. A period with an opening but no closing time means open 24 hours. */
function clean(periods: OpenPeriod[] | undefined): { list: OpenPeriod[]; always: boolean } {
  const list: OpenPeriod[] = [];
  let always = false;
  for (const p of periods ?? []) {
    if (!p?.open || typeof p.open.day !== 'number' || !p.open.time) continue;
    if (!p.close || typeof p.close.day !== 'number' || !p.close.time) {
      always = true;
      continue;
    }
    list.push(p);
  }
  return { list, always };
}

/** "Open · closes 23:00" / "Closed · opens 16:00" / null when unknown. */
export function openState(raw: OpenPeriod[] | undefined, now = new Date()): OpenState {
  const { list: periods, always } = clean(raw);
  if (always) return { open: true, label: 'Open 24 hours' };
  if (!periods.length) return null;
  const { day, minutes } = thaiNow(now);
  const nowMin = day * DAY_MIN + minutes;

  for (const p of periods) {
    const start = toMin(p.open.day, p.open.time);
    let end = toMin(p.close.day, p.close.time);
    if (end <= start) end += WEEK_MIN; // wraps past Saturday night
    for (const n of [nowMin, nowMin + WEEK_MIN]) {
      if (n >= start && n < end) return { open: true, label: `Open · closes ${fmt(p.close.time)}` };
    }
  }

  // Closed: find the next opening.
  let best: { wait: number; p: OpenPeriod } | null = null;
  for (const p of periods) {
    let wait = toMin(p.open.day, p.open.time) - nowMin;
    if (wait <= 0) wait += WEEK_MIN;
    if (!best || wait < best.wait) best = { wait, p };
  }
  if (!best) return { open: false, label: 'Closed' };
  const when = best.wait < DAY_MIN - minutes ? '' : best.wait < 2 * DAY_MIN - minutes ? ' tomorrow' : ` ${DAYS[best.p.open.day]}`;
  return { open: false, label: `Closed · opens${when} ${fmt(best.p.open.time)}` };
}

export const DAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

/** Week schedule lines, Monday first, e.g. ["Mon 11:00–23:00", "Tue Closed", …]. */
export function weekLines(raw: OpenPeriod[] | undefined): string[] {
  const { list: periods, always } = clean(raw);
  if (always) return ['Open 24 hours'];
  if (!periods.length) return [];
  return [1, 2, 3, 4, 5, 6, 0].map((d) => {
    const today = periods.filter((p) => p.open.day === d);
    const text = today.length ? today.map((p) => `${fmt(p.open.time)}–${fmt(p.close.time)}`).join(', ') : 'Closed';
    return `${DAYS[d]} ${text}`;
  });
}
