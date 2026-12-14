// Countries you can fly into on Sabai (the "country" view). Everything that differs per
// country lives here: camera, time zone, currency and budget bands, and how map categories
// are labelled (temples in Thailand, landmarks in Europe).

import type { Category } from './phuketZones';
import type { WhatId } from './ideas';

export type BudgetId = 'any' | 'free' | 'low' | 'mid' | 'high' | 'top';

export interface Land {
  id: string;
  name: string;
  /** ISO 3166-1 code in Mapbox's country boundaries. */
  iso: string;
  flag: string;
  /** The camera can't wander outside this box in the country view. [[w, s], [e, n]] */
  bounds: [[number, number], [number, number]];
  /** Camera on phones (narrow screens). */
  phoneCamera: { center: [number, number]; zoom: number };
  /** IANA time zone: the map light, "Tonight" and event days follow it. */
  tz: string;
  camera: { center: [number, number]; zoom: number; pitch: number; bearing: number };
  currency: {
    /** Formats a whole amount, e.g. ฿1,500 / £15 / 40 zł. */
    format: (n: number) => string;
    budgets: { id: BudgetId; label: string; range: [number, number] }[];
  };
  /** Category labels/icons that differ from the Thai defaults. */
  categoryLabels?: Partial<Record<Category, string>>;
  categoryIcons?: Partial<Record<Category, string>>;
  /** Mapbox category ids that differ from the Thai defaults. */
  mapboxCategories?: Partial<Record<Category, string[]>>;
  /** Filter-menu labels that differ from the defaults. */
  whatLabels?: Partial<Record<WhatId, string>>;
}

const num = (n: number) => n.toLocaleString('en-GB');

const EUROPE: Pick<Land, 'categoryLabels' | 'categoryIcons' | 'mapboxCategories'> = {
  categoryLabels: {
    food: '🍽️ Food',
    nightlife: '🍺 Pubs & bars',
    activities: '🎟️ Things to do',
    fitness: '🏋️ Fitness',
    temples: '🏰 Landmarks',
    viewpoints: '🌄 Views & parks',
    rentals: '🚲 Bike & car hire',
  },
  categoryIcons: { food: '🍽️', nightlife: '🍺', activities: '🎟️', fitness: '🏋️', temples: '🏰', viewpoints: '🌄', rentals: '🚲' },
  mapboxCategories: {
    nightlife: ['pub', 'bar', 'nightclub'],
    fitness: ['fitness_center', 'climbing_gym', 'boxing_gym'],
    temples: ['historic_site', 'monument', 'museum', 'church'],
    viewpoints: ['viewpoint', 'park', 'trailhead'],
    rentals: ['bike_rental', 'car_rental'],
    activities: ['tourist_attraction', 'museum', 'market', 'theatre'],
  },
};

const EUROPE_WHATS: Partial<Record<WhatId, string>> = {
  temples: '🏰 Castles & landmarks',
  bike: '🚲 Hire a bike or car',
  food: '🍽️ Food',
  sunsets: '🌄 Views & parks',
  trips: '🚌 Tours & day trips',
  chill: '💆 Spa & chill',
  party: '🍻 Pubs & nights out',
};

export const LANDS: Land[] = [
  {
    id: 'thailand',
    name: 'Thailand',
    iso: 'TH',
    flag: '🇹🇭',
    bounds: [[95.0, 3.5], [108.0, 22.5]],
    phoneCamera: { center: [100.1, 10.8], zoom: 4.7 },
    tz: 'Asia/Bangkok',
    camera: { center: [100.5, 12.4], zoom: 5.3, pitch: 40, bearing: 0 },
    currency: {
      format: (n) => `฿${num(n)}`,
      budgets: [
        { id: 'any', label: 'Any budget', range: [0, Infinity] },
        { id: 'free', label: 'Free', range: [0, 0] },
        { id: 'low', label: 'Under ฿500', range: [1, 500] },
        { id: 'mid', label: '฿500 – 1,500', range: [500, 1500] },
        { id: 'high', label: '฿1,500 – 3,500', range: [1500, 3500] },
        { id: 'top', label: '฿3,500+', range: [3500, Infinity] },
      ],
    },
  },
  {
    id: 'uk',
    name: 'United Kingdom',
    iso: 'GB',
    flag: '🇬🇧',
    bounds: [[-11.0, 49.0], [3.5, 61.5]],
    phoneCamera: { center: [-3.2, 53.6], zoom: 4.3 },
    tz: 'Europe/London',
    camera: { center: [-3.0, 54.2], zoom: 4.9, pitch: 35, bearing: 0 },
    currency: {
      format: (n) => `£${num(n)}`,
      budgets: [
        { id: 'any', label: 'Any budget', range: [0, Infinity] },
        { id: 'free', label: 'Free', range: [0, 0] },
        { id: 'low', label: 'Under £10', range: [1, 10] },
        { id: 'mid', label: '£10 – 30', range: [10, 30] },
        { id: 'high', label: '£30 – 75', range: [30, 75] },
        { id: 'top', label: '£75+', range: [75, Infinity] },
      ],
    },
    ...EUROPE,
    whatLabels: EUROPE_WHATS,
  },
  {
    id: 'poland',
    name: 'Poland',
    iso: 'PL',
    flag: '🇵🇱',
    bounds: [[13.0, 48.0], [25.5, 56.0]],
    phoneCamera: { center: [19.2, 52.3], zoom: 4.8 },
    tz: 'Europe/Warsaw',
    camera: { center: [19.3, 52.6], zoom: 5.4, pitch: 35, bearing: 0 },
    currency: {
      format: (n) => `${num(n)} zł`,
      budgets: [
        { id: 'any', label: 'Any budget', range: [0, Infinity] },
        { id: 'free', label: 'Free', range: [0, 0] },
        { id: 'low', label: 'Under 50 zł', range: [1, 50] },
        { id: 'mid', label: '50 – 150 zł', range: [50, 150] },
        { id: 'high', label: '150 – 350 zł', range: [150, 350] },
        { id: 'top', label: '350 zł+', range: [350, Infinity] },
      ],
    },
    ...EUROPE,
    whatLabels: { ...EUROPE_WHATS, temples: '⛪ Old Town & landmarks', party: '🍻 Bars & nights out' },
  },
];

/** The country a region/city belongs to (default Thailand). */
export const landOf = (x: { country?: string } | null | undefined): string => x?.country ?? 'thailand';

export const landById = (id: string | null | undefined): Land => LANDS.find((l) => l.id === id) ?? LANDS[0];

/** Today's date (YYYY-MM-DD) in a time zone. */
export function localDate(tz: string, now = new Date()): string {
  return new Intl.DateTimeFormat('en-CA', { timeZone: tz, year: 'numeric', month: '2-digit', day: '2-digit' }).format(now);
}

/** Hours (0–24, fractional) in a time zone. */
export function localHour(tz: string, now = new Date()): number {
  const parts = new Intl.DateTimeFormat('en-GB', { timeZone: tz, hour: '2-digit', minute: '2-digit', hourCycle: 'h23' }).formatToParts(now);
  const h = Number(parts.find((p) => p.type === 'hour')?.value ?? 0);
  const m = Number(parts.find((p) => p.type === 'minute')?.value ?? 0);
  return h + m / 60;
}
