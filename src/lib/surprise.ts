// Surprise Travels: picks a random city (optionally matching what you're into) and builds a
// day-by-day trip from Sabai's ideas, with restaurants found on the map near each day's area.

import { CITIES, zoneById, type City } from '../data/cities';
import { REGIONS } from '../data/regions';
import { landById, landOf } from '../data/lands';
import type { Idea, WhatId } from '../data/ideas';
import type { Zone } from '../data/phuketZones';
import { getZonePlaces, type Place } from './places';
import { t } from '../i18n';

export type Climate = 'any' | 'hot' | 'cool';
export type Vibe = 'party' | 'beach' | 'culture' | 'food' | 'nature' | 'sport' | 'shopping' | 'chill';
export type Budget = 'any' | 'budget' | 'treat';

export interface SurpriseFilters {
  climate: Climate;
  vibes: Vibe[];
  days: 1 | 2 | 4;
  budget: Budget;
  /** Only this country (land id), or anywhere. */
  country?: string;
}

export const VIBES: { id: Vibe; label: string; whats: WhatId[] }[] = [
  { id: 'party', label: '🎉 Partying', whats: ['party'] },
  { id: 'beach', label: '🏖️ Beaches', whats: ['beach'] },
  { id: 'culture', label: '🏛️ Culture & history', whats: ['temples', 'museums'] },
  { id: 'food', label: '🍜 Foodie', whats: ['food', 'markets'] },
  { id: 'nature', label: '⛰️ Nature & views', whats: ['hiking', 'sunsets', 'trips'] },
  { id: 'sport', label: '⚽ Sport & fights', whats: ['football', 'muaythai'] },
  { id: 'shopping', label: '🛍️ Markets & shopping', whats: ['markets'] },
  { id: 'chill', label: '💆 Chill & spa', whats: ['chill', 'sunsets'] },
];

export const DEFAULT_SURPRISE: SurpriseFilters = { climate: 'any', vibes: [], days: 2, budget: 'any' };

/** Rough feel of the weather most of the year. */
const HOT = new Set(['phuket', 'samui', 'bangkok', 'pattaya', 'chiangmai', 'krabi', 'dubai', 'la', 'miami', 'orlando', 'vegas', 'seville', 'malaga', 'lisbon', 'algarve', 'ibiza', 'barcelona', 'madrid', 'nice', 'rome', 'naples', 'antalya', 'bodrum', 'canggu', 'ubud', 'uluwatu', 'nusapenida', 'gili', 'hcmc', 'hoian', 'riviera-maya', 'oaxaca', 'sydney', 'cairns', 'goldcoast', 'cairo', 'luxor', 'hurghada', 'kualalumpur', 'penang', 'langkawi', 'singapore', 'manila', 'cebu', 'elnido', 'coron', 'boracay', 'siemreap', 'phnompenh', 'kampot', 'kohrong', 'luangprabang', 'vangvieng', 'vientiane', 'delhi', 'jaipur', 'goa', 'mumbai', 'iguazu', 'rio', 'salvador', 'cartagena', 'santamarta', 'chitwan', 'colombo', 'southcoast', 'sigiriya', 'galapagos', 'lafortuna', 'manuelantonio', 'guanacaste', 'male', 'maafushi', 'ari']);
/** Cheap to visit for most travellers. */
const BUDGET = new Set(['thailand', 'poland', 'portugal', 'turkey', 'indonesia', 'vietnam', 'mexico', 'egypt', 'malaysia', 'philippines', 'cambodia', 'laos', 'india', 'peru', 'bolivia', 'colombia', 'nepal', 'srilanka', 'ecuador']);
/** Places people go to splash out. */
const TREAT = new Set(['dubai', 'ibiza', 'nice', 'la', 'nyc', 'vegas', 'miami', 'london', 'paris', 'amsterdam', 'munich', 'venice', 'naples', 'bodrum', 'sydney', 'singapore', 'ari']);

/** Ideas that are never part of a random trip. */
const SKIP: WhatId[] = ['cannabis', 'events'];
/** Ideas whose note says the place is shut right now never go in a surprise trip. */
const CLOSED = /^Closed (for|now)|Closed now until/;

function vibeOf(i: Idea): Vibe[] {
  return VIBES.filter((v) => v.whats.includes(i.what)).map((v) => v.id);
}

export function cityVibes(c: City): Vibe[] {
  const count = new Map<Vibe, number>();
  for (const i of c.ideas) for (const v of vibeOf(i)) count.set(v, (count.get(v) ?? 0) + 1);
  return VIBES.filter((v) => (count.get(v.id) ?? 0) >= (v.id === 'beach' || v.id === 'sport' ? 2 : 3)).map((v) => v.id);
}

export function cityClimate(c: City): 'hot' | 'cool' {
  return HOT.has(c.id) ? 'hot' : 'cool';
}

function liveCities(): City[] {
  const live = new Set(REGIONS.filter((r) => r.status === 'live').map((r) => r.id));
  return CITIES.filter((c) => live.has(c.id) && c.ideas.length >= 6);
}

/** Cities that fit the filters, best matches first (score = vibes matched). */
export function matchingCities(f: SurpriseFilters): { city: City; score: number }[] {
  return liveCities()
    .filter((c) => !f.country || landOf(c) === f.country)
    .filter((c) => f.climate === 'any' || cityClimate(c) === f.climate)
    .filter((c) => f.budget === 'any' || (f.budget === 'budget' ? BUDGET.has(landOf(c)) : TREAT.has(c.id)))
    .map((c) => {
      const v = cityVibes(c);
      return { city: c, score: f.vibes.filter((x) => v.includes(x)).length };
    })
    .filter((x) => !f.vibes.length || x.score > 0)
    .sort((a, b) => b.score - a.score);
}

const rand = <T,>(xs: T[]): T => xs[Math.floor(Math.random() * xs.length)];

function shuffle<T>(xs: T[]): T[] {
  const a = [...xs];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

/** Picks a city: weighted towards the best matches, with a little randomness. */
export function pickCity(f: SurpriseFilters, avoid?: string): City | null {
  let list = matchingCities(f);
  if (list.length > 1 && avoid) list = list.filter((x) => x.city.id !== avoid);
  if (!list.length) return null;
  const top = list[0].score;
  const best = list.filter((x) => x.score >= Math.max(1, top - 1) || top === 0);
  return rand(best.length ? best : list).city;
}

export type Slot = 'Morning' | 'Afternoon' | 'Evening';

export interface TripStop {
  slot: Slot;
  idea: Idea;
}

export interface TripDay {
  day: number;
  stops: TripStop[];
  /** Area the day is centred on (restaurants are found here). */
  area: Zone | undefined;
}

export interface Trip {
  city: City;
  country: string;
  days: TripDay[];
  /** Activities' price range, in the country's currency. */
  cost: [number, number];
  filters: SurpriseFilters;
}

const EVENING: WhatId[] = ['party', 'sunsets', 'food', 'muaythai', 'football', 'markets', 'chill'];
const DAYTIME: WhatId[] = ['temples', 'museums', 'beach', 'hiking', 'trips', 'bike', 'markets', 'food', 'football'];

function townOf(i: Idea): Zone | undefined {
  const z = zoneById(i.zone);
  return z?.townId ? zoneById(z.townId) : z;
}

export function buildTrip(city: City, f: SurpriseFilters): Trip {
  const wanted = new Set(f.vibes.flatMap((v) => VIBES.find((x) => x.id === v)!.whats));
  const pool = shuffle(city.ideas.filter((i) => !SKIP.includes(i.what) && !CLOSED.test(i.note)))
    // Things you're into first, then the rest.
    .sort((a, b) => Number(wanted.has(b.what)) - Number(wanted.has(a.what)));
  const used = new Set<string>();
  const take = (ok: (i: Idea) => boolean) => {
    const i = pool.find((x) => !used.has(x.id) && ok(x)) ?? pool.find((x) => !used.has(x.id));
    if (i) used.add(i.id);
    return i;
  };
  const days: TripDay[] = [];
  for (let d = 1; d <= f.days; d++) {
    const stops: TripStop[] = [];
    const morning = take((i) => DAYTIME.includes(i.what) && !['party'].includes(i.what));
    if (morning) stops.push({ slot: 'Morning', idea: morning });
    const area = morning ? townOf(morning) : undefined;
    // Afternoon: something nearby if we can.
    const afternoon = take((i) => DAYTIME.includes(i.what) && (!area || townOf(i)?.id === area.id)) ?? take(() => true);
    if (afternoon) stops.push({ slot: 'Afternoon', idea: afternoon });
    const evening = take((i) => EVENING.includes(i.what));
    if (evening) stops.push({ slot: 'Evening', idea: evening });
    if (!stops.length) break;
    days.push({ day: d, stops, area: area ?? (stops[0] ? townOf(stops[0].idea) : undefined) });
  }
  const prices = days.flatMap((d) => d.stops.map((s) => s.idea.price ?? [0, 0]));
  const cost: [number, number] = [prices.reduce((a, p) => a + p[0], 0), prices.reduce((a, p) => a + p[1], 0)];
  return { city, country: landOf(city), days, cost, filters: f };
}

/** A couple of restaurants near each day's area (Mapbox), picked at random from the nearest. */
export async function tripRestaurants(trip: Trip): Promise<Record<number, Place[]>> {
  const out: Record<number, Place[]> = {};
  await Promise.all(
    trip.days.map(async (d) => {
      if (!d.area) return;
      try {
        const list = await getZonePlaces(d.area, 'food');
        out[d.day] = shuffle(list.slice(0, 12)).slice(0, 2);
      } catch {
        out[d.day] = [];
      }
    }),
  );
  return out;
}

export function money(country: string, [a, b]: [number, number]) {
  const f = landById(country).currency.format;
  if (!b) return t('Free');
  return a === b ? f(a) : `${f(a)} – ${f(b)}`;
}

/** Short text version (for sharing in chats). */
export function tripSummary(trip: Trip): string {
  const land = landById(trip.country);
  const n = trip.days.length;
  const what = trip.days
    .flatMap((d) => d.stops.map((s) => s.idea.name))
    .slice(0, 4)
    .join(', ');
  return t(n > 1 ? '{flag} {city}, {country}: {n} days of {what}…' : '{flag} {city}, {country}: {n} day of {what}…', {
    flag: land.flag,
    city: trip.city.name,
    country: t(land.name),
    n,
    what,
  });
}

/** Label for a vibe chip, translated at display time. */
export function vibeLabel(v: { label: string }): string {
  return t(v.label);
}

/** Time-of-day slot label (Morning, Lunch, Afternoon, Dinner, Evening), translated. */
export function slotLabel(slot: string): string {
  return t(slot);
}
