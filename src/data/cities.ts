// Every live city on Sabai. Phuket is the template: each city has towns + spots (zones),
// "in the mood for" shortcuts, and things to do with prices for the ☰ Filters menu.
// To add a city: write its zones file in ./cities, its ideas in cityIdeas.ts, add it here,
// and set its region in regions.ts to status 'live' with a camera.

import { PHUKET_ZONES, type Category, type Zone } from './phuketZones';
import { SAMUI_ZONES } from './cities/samui';
import { BANGKOK_ZONES } from './cities/bangkok';
import { PATTAYA_ZONES } from './cities/pattaya';
import { CHIANGMAI_ZONES } from './cities/chiangmai';
import { KRABI_ZONES } from './cities/krabi';
import { IDEAS as PHUKET_IDEAS, type Idea } from './ideas';
import { ABROAD_CITIES } from './countries/live';
import { BANGKOK_IDEAS, CHIANGMAI_IDEAS, KRABI_IDEAS, PATTAYA_IDEAS, SAMUI_IDEAS } from './cityIdeas';

export interface Mood {
  label: string;
  town: string;
  category: Category;
}

export interface City {
  /** Same id as its region in regions.ts. */
  id: string;
  name: string;
  zones: Zone[];
  moods: Mood[];
  ideas: Idea[];
  /** Country id (see lands.ts). Default 'thailand'. Prices in `ideas` are in this country's currency. */
  country?: string;
  /** IANA time zone, when the city's differs from its country's (e.g. New York vs LA). */
  tz?: string;
  /** Licensed cannabis is listed here (only where Sabai has verified shops). */
  cannabis?: boolean;
}

export const CITIES: City[] = [
  {
    id: 'phuket',
    name: 'Phuket',
    zones: PHUKET_ZONES,
    cannabis: true,
    ideas: PHUKET_IDEAS,
    moods: [
      { label: '🎉 Party', town: 'patong', category: 'nightlife' },
      { label: '🏖️ Beaches', town: 'kata', category: 'beaches' },
      { label: '🌅 Sunsets', town: 'rawai', category: 'viewpoints' },
      { label: '🥊 Muay Thai', town: 'chalong', category: 'fitness' },
      { label: '🍜 Food', town: 'phuket-town', category: 'food' },
      { label: '🏝️ Beach clubs', town: 'bang-tao', category: 'nightlife' },
      { label: '🛕 Temples', town: 'chalong', category: 'temples' },
      { label: '🛵 Rent a bike', town: 'patong', category: 'rentals' },
      { label: '🌿 Cannabis', town: 'rawai', category: 'medical-cannabis' },
    ],
  },
  {
    id: 'samui',
    name: 'Koh Samui',
    zones: SAMUI_ZONES,
    ideas: SAMUI_IDEAS,
    moods: [
      { label: '🎉 Party', town: 'chaweng', category: 'nightlife' },
      { label: '🏖️ Beaches', town: 'chaweng', category: 'beaches' },
      { label: '🌅 Sunsets', town: 'lipa-noi', category: 'viewpoints' },
      { label: '🍜 Food', town: 'bophut', category: 'food' },
      { label: '🛕 Temples', town: 'big-buddha-samui', category: 'temples' },
      { label: '🥊 Muay Thai', town: 'lamai', category: 'fitness' },
      { label: '💦 Waterfalls', town: 'na-muang', category: 'viewpoints' },
      { label: '🛵 Rent a bike', town: 'chaweng', category: 'rentals' },
      { label: '🌿 Cannabis', town: 'big-buddha-samui', category: 'medical-cannabis' },
    ],
  },
  {
    id: 'bangkok',
    name: 'Bangkok',
    zones: BANGKOK_ZONES,
    ideas: BANGKOK_IDEAS,
    moods: [
      { label: '🎉 Party', town: 'sukhumvit', category: 'nightlife' },
      { label: '🛕 Temples', town: 'rattanakosin', category: 'temples' },
      { label: '🍢 Street food', town: 'chinatown-bkk', category: 'food' },
      { label: '🌃 Rooftop bars', town: 'silom', category: 'nightlife' },
      { label: '🎒 Khao San', town: 'khao-san', category: 'nightlife' },
      { label: '🥊 Muay Thai', town: 'rattanakosin', category: 'fitness' },
      { label: '🛍️ Malls', town: 'siam', category: 'activities' },
      { label: '🚤 River', town: 'riverside', category: 'activities' },
      { label: '🌿 Cannabis', town: 'sukhumvit', category: 'medical-cannabis' },
    ],
  },
  {
    id: 'pattaya',
    name: 'Pattaya',
    zones: PATTAYA_ZONES,
    ideas: PATTAYA_IDEAS,
    moods: [
      { label: '🎉 Party', town: 'south-pattaya', category: 'nightlife' },
      { label: '🏖️ Beaches', town: 'jomtien', category: 'beaches' },
      { label: '🏝️ Koh Larn', town: 'koh-larn', category: 'beaches' },
      { label: '🌅 Sunsets', town: 'pratumnak', category: 'viewpoints' },
      { label: '🛕 Temples', town: 'naklua', category: 'temples' },
      { label: '🍢 Night market', town: 'thepprasit', category: 'food' },
      { label: '🥊 Muay Thai', town: 'thepprasit', category: 'fitness' },
      { label: '🛵 Rent a bike', town: 'central-pattaya', category: 'rentals' },
    ],
  },
  {
    id: 'chiangmai',
    name: 'Chiang Mai',
    zones: CHIANGMAI_ZONES,
    ideas: CHIANGMAI_IDEAS,
    moods: [
      { label: '🛕 Temples', town: 'cm-old-city', category: 'temples' },
      { label: '⛰️ Mountains', town: 'doi-suthep', category: 'viewpoints' },
      { label: '🍜 Food', town: 'cm-old-city', category: 'food' },
      { label: '☕ Cafés', town: 'nimman', category: 'food' },
      { label: '🍸 Bars', town: 'nimman', category: 'nightlife' },
      { label: '🐘 Elephants', town: 'mae-rim', category: 'activities' },
      { label: '🏮 Night market', town: 'night-bazaar', category: 'food' },
      { label: '🛵 Rent a bike', town: 'cm-old-city', category: 'rentals' },
    ],
  },
  {
    id: 'krabi',
    name: 'Krabi',
    zones: KRABI_ZONES,
    ideas: KRABI_IDEAS,
    moods: [
      { label: '🏖️ Beaches', town: 'ao-nang', category: 'beaches' },
      { label: '🧗 Railay', town: 'railay', category: 'beaches' },
      { label: '🏝️ Phi Phi', town: 'phi-phi', category: 'beaches' },
      { label: '🎉 Party', town: 'phi-phi', category: 'nightlife' },
      { label: '🚤 Island trips', town: 'ao-nang', category: 'activities' },
      { label: '🛕 Temples', town: 'krabi-town', category: 'temples' },
      { label: '🐢 Koh Lanta', town: 'koh-lanta', category: 'beaches' },
      { label: '🛵 Rent a bike', town: 'ao-nang', category: 'rentals' },
    ],
  },
  ...ABROAD_CITIES,
];

/** Countries with at least one live city. */
export const LIVE_LANDS = new Set(CITIES.map((c) => c.country ?? 'thailand'));

export const ALL_ZONES: Zone[] = CITIES.flatMap((c) => c.zones);

const ZONE_CITY = new Map<string, City>();
for (const c of CITIES) for (const z of c.zones) ZONE_CITY.set(z.id, c);

export const cityById = (id: string | null | undefined): City | undefined => CITIES.find((c) => c.id === id);
export const zoneById = (id: string | null | undefined): Zone | undefined => (id ? ALL_ZONES.find((z) => z.id === id) : undefined);
export const spotsInTown = (townId: string) => ALL_ZONES.filter((s) => s.townId === townId);
/** Which city a town/spot id belongs to (plans, posts and events store zone ids). */
export const cityOfZone = (zoneId: string | null | undefined): City | undefined => (zoneId ? ZONE_CITY.get(zoneId) : undefined);
export const townsOf = (city: City) => city.zones.filter((z) => z.level === 'town');

/** The city an event belongs to: its own `city`, else the city of its town, else Phuket. */
export function eventCityId(e: { city?: string; town: string | null }): string {
  return e.city ?? cityOfZone(e.town)?.id ?? 'phuket';
}
