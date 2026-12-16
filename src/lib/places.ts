// Live places from OpenStreetMap (via the free Overpass API), fetched in the visitor's
// browser and shown on the map. Results are kept in memory for the session only;
// Sabai's own data (reviews, plans, verified clinics) lives in Supabase.

import type { Category, Zone } from '../data/phuketZones';
import type { Photo } from './photos';

/** Overpass servers: the main one first, a community mirror if it's busy. */
const OVERPASS = ['https://overpass-api.de/api/interpreter', 'https://overpass.kumi.systems/api/interpreter', 'https://overpass.private.coffee/api/interpreter'];

/** Kinds of place behind each Sabai category (countries can swap them, e.g. temples → landmarks in Europe). */
export const PLACE_KINDS: Partial<Record<Category, string[]>> = {
  food: ['restaurant', 'cafe'],
  nightlife: ['bar', 'nightclub', 'pub'],
  fitness: ['martial_arts_studio', 'boxing_gym', 'fitness_center'],
  temples: ['buddhist_temple'],
  viewpoints: ['viewpoint'],
  beaches: ['beach'],
  rentals: ['car_rental', 'bike_rental', 'boat_rental'],
  activities: ['tourist_attraction', 'tours', 'market'],
  // 'medical-cannabis' is deliberately NOT here: it comes only from Sabai's verified list.
};

/** Each kind as OpenStreetMap tag filters (Overpass syntax). */
const KIND_TO_OSM: Record<string, string[]> = {
  restaurant: ['["amenity"~"^(restaurant|fast_food|food_court)$"]'],
  cafe: ['["amenity"~"^(cafe|ice_cream)$"]'],
  bar: ['["amenity"="bar"]'],
  pub: ['["amenity"~"^(pub|biergarten)$"]'],
  nightclub: ['["amenity"="nightclub"]'],
  karaoke_bar: ['["amenity"="karaoke_box"]', '["karaoke"="yes"]["amenity"]'],
  martial_arts_studio: ['["sport"~"martial_arts|muay_thai|karate|judo|taekwondo|kickboxing|jiu"]["leisure"]'],
  boxing_gym: ['["sport"~"boxing|muay_thai|kickboxing"]["leisure"]'],
  fitness_center: ['["leisure"="fitness_centre"]'],
  climbing_gym: ['["sport"="climbing"]["leisure"]'],
  yoga_studio: ['["sport"="yoga"]', '["amenity"="studio"]["studio"="yoga"]'],
  spa: ['["leisure"="spa"]', '["shop"="massage"]', '["amenity"="spa"]'],
  buddhist_temple: ['["amenity"="place_of_worship"]["religion"~"^(buddhist|hindu|shinto|taoist)$"]'],
  temple: ['["amenity"="place_of_worship"]["religion"~"^(buddhist|hindu|shinto|taoist|jain|sikh)$"]', '["historic"="temple"]'],
  place_of_worship: ['["amenity"="place_of_worship"]["building"~"^(church|cathedral|mosque|temple|shrine|chapel)$"]', '["amenity"="place_of_worship"]["wikidata"]'],
  church: ['["amenity"="place_of_worship"]["religion"="christian"]["wikidata"]', '["building"~"^(cathedral|basilica)$"]'],
  mosque: ['["amenity"="place_of_worship"]["religion"="muslim"]["wikidata"]'],
  historic_site: ['["historic"~"^(castle|fort|ruins|archaeological_site|palace|city_gate|monastery|manor)$"]'],
  monument: ['["historic"~"^(monument|memorial)$"]["wikidata"]'],
  museum: ['["tourism"~"^(museum|gallery)$"]'],
  theatre: ['["amenity"~"^(theatre|arts_centre|concert_hall)$"]'],
  viewpoint: ['["tourism"="viewpoint"]'],
  beach: ['["natural"="beach"]'],
  waterfall: ['["waterway"="waterfall"]'],
  surf_spot: ['["sport"="surfing"]', '["shop"="surf"]'],
  trailhead: ['["highway"="trailhead"]'],
  park: ['["leisure"~"^(park|nature_reserve)$"]["wikidata"]'],
  garden: ['["leisure"="garden"]["wikidata"]'],
  winery: ['["craft"="winery"]', '["shop"="wine"]["tourism"]'],
  car_rental: ['["amenity"="car_rental"]'],
  bike_rental: ['["amenity"~"^(bicycle_rental|motorcycle_rental|scooter_rental)$"]', '["shop"="motorcycle_rental"]', '["shop"="rental"]["rental"~"scooter|motorcycle|bicycle"]'],
  boat_rental: ['["amenity"="boat_rental"]', '["shop"~"^(boat_rental|jetski_rental)$"]'],
  scuba_diving_shop: ['["shop"="scuba_diving"]', '["sport"="scuba_diving"]["shop"]'],
  tourist_attraction: ['["tourism"~"^(attraction|theme_park|zoo|aquarium)$"]'],
  tours: ['["shop"="travel_agency"]["name"~"tour|trip|excursion",i]', '["tourism"="information"]["information"="office"]'],
  market: ['["amenity"="marketplace"]'],
};

export interface OpenPeriod {
  open: { day: number; time: string };
  close: { day: number; time: string };
}

export interface Place {
  id: string;
  name: string;
  category: Category;
  kind: string; // e.g. "italian restaurant"
  lng: number;
  lat: number;
  address?: string;
  phone?: string;
  website?: string;
  hours?: OpenPeriod[];
  source: 'osm' | 'sabai-verified' | 'sabai-listed';
  /** Photos supplied by the place (shown before the satellite view). */
  photos?: Photo[];
  licence?: { code: string; expires: string; verifiedAt: string };
}

interface OsmElement {
  type: 'node' | 'way' | 'relation';
  id: number;
  lat?: number;
  lon?: number;
  center?: { lat: number; lon: number };
  tags?: Record<string, string>;
}

const BLOCKED = /cannabis|dispensary|ganja|weed|kush|420|marijuana/i;

async function overpass(query: string): Promise<OsmElement[]> {
  const body = new URLSearchParams({ data: `[out:json][timeout:20];${query}` });
  let lastErr: unknown;
  for (const url of OVERPASS) {
    try {
      const res = await fetch(url, { method: 'POST', body });
      if (!res.ok) throw new Error(`Place search failed (${res.status})`);
      const data = (await res.json()) as { elements?: OsmElement[] };
      return data.elements ?? [];
    } catch (err) {
      lastErr = err;
    }
  }
  throw lastErr instanceof Error ? lastErr : new Error('Place search failed');
}

const DAYS = ['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa'];

/** Common OpenStreetMap opening_hours ("Mo-Fr 09:00-18:00; Sa 10:00-14:00", "24/7") as weekly periods. */
export function parseOpeningHours(raw?: string): OpenPeriod[] | undefined {
  if (!raw) return undefined;
  const s = raw.trim();
  if (s === '24/7') return [{ open: { day: 0, time: '0000' }, close: undefined as unknown as OpenPeriod['close'] }];
  const byDay = new Map<number, [string, string][]>();
  for (const rule of s.split(';').map((r) => r.trim()).filter(Boolean)) {
    if (/^(PH|SH)\b/.test(rule)) continue; // public / school holidays: can't know them here
    const m = rule.match(/^((?:(?:Mo|Tu|We|Th|Fr|Sa|Su)(?:-(?:Mo|Tu|We|Th|Fr|Sa|Su))?,?\s*)+)?\s*(off|closed|(?:\d{1,2}:\d{2}-\d{1,2}:\d{2}\+?,?\s*)+)$/);
    if (!m) return undefined; // something we don't understand: better no hours than wrong ones
    const days = new Set<number>();
    if (!m[1]) for (let d = 0; d < 7; d++) days.add(d);
    else
      for (const part of m[1].split(',').map((x) => x.trim()).filter(Boolean)) {
        const [a, b] = part.split('-').map((x) => DAYS.indexOf(x));
        if (b === undefined) days.add(a);
        else for (let d = a; ; d = (d + 1) % 7) { days.add(d); if (d === b) break; }
      }
    const times: [string, string][] = /off|closed/.test(m[2])
      ? []
      : m[2].split(',').map((x) => x.trim().replace('+', '')).filter(Boolean).map((x) => {
          const [o, c] = x.split('-').map((t) => t.padStart(5, '0').replace(':', ''));
          return [o, c] as [string, string];
        });
    for (const d of days) byDay.set(d, times); // later rules override earlier ones, as in OSM
  }
  const out: OpenPeriod[] = [];
  for (const [day, times] of byDay)
    for (const [o, c] of times) {
      const overnight = c <= o && c !== '2400';
      out.push({ open: { day, time: o }, close: { day: overnight ? (day + 1) % 7 : day, time: c === '2400' ? '2359' : c } });
    }
  return out.length ? out : undefined;
}

function kindOf(tags: Record<string, string>): string {
  const cuisine = tags.cuisine?.split(';')[0]?.replace(/_/g, ' ');
  const base = (tags.amenity ?? tags.tourism ?? tags.leisure ?? tags.shop ?? tags.natural ?? tags.historic ?? '').replace(/_/g, ' ');
  if (tags.sport && /martial|boxing|muay|yoga/.test(tags.sport)) return tags.sport.split(';')[0].replace(/_/g, ' ') + ' gym';
  if (base === 'place of worship') return `${tags.religion ?? ''} temple`.trim();
  return cuisine && /restaurant|fast food|cafe/.test(base) ? `${cuisine} ${base}` : base;
}

function address(tags: Record<string, string>): string | undefined {
  if (tags['addr:full']) return tags['addr:full'];
  const line = [tags['addr:housenumber'], tags['addr:street']].filter(Boolean).join(' ');
  const out = [line, tags['addr:city'] ?? tags['addr:suburb']].filter(Boolean).join(', ');
  return out || undefined;
}

function toPlace(el: OsmElement, category: Category): Place | null {
  const tags = el.tags ?? {};
  const name = tags['name:en'] || tags.name;
  const lat = el.lat ?? el.center?.lat;
  const lng = el.lon ?? el.center?.lon;
  if (!name || lat == null || lng == null) return null;
  if (BLOCKED.test(`${name} ${tags.shop ?? ''} ${tags.healthcare ?? ''}`)) return null;
  return {
    id: `osm:${el.type}/${el.id}`,
    name,
    category,
    kind: rentalKind(name, kindOf(tags)),
    lng,
    lat,
    address: address(tags),
    phone: tags.phone ?? tags['contact:phone'],
    website: tags.website ?? tags['contact:website'],
    hours: parseOpeningHours(tags.opening_hours),
    source: 'osm',
  };
}

/** Scooter rental shops are often filed as car rental: name them by what they rent. */
function rentalKind(name: string, kind: string): string {
  if (!/rental/i.test(kind)) return kind;
  if (/motor|bike|scooter|moto/i.test(name)) return 'Motorbike rental';
  if (/jet ?ski|boat|yacht|speedboat/i.test(name)) return 'Boat & jet ski rental';
  return kind;
}

const cache = new Map<string, Promise<Place[]>>();

function around(zone: Zone) {
  return `(around:${Math.round(zone.radiusKm * 1.15 * 1000)},${zone.center[1].toFixed(5)},${zone.center[0].toFixed(5)})`;
}

async function fetchCategory(zone: Zone, category: Category): Promise<Place[]> {
  const filters = [...new Set((PLACE_KINDS[category] ?? []).flatMap((k) => KIND_TO_OSM[k] ?? []))];
  if (!filters.length) return [];
  const q = `(${filters.map((f) => `nwr${f}["name"]${around(zone)};`).join('')});out center tags 80;`;
  return (await overpass(q)).map((el) => toPlace(el, category)).filter((p): p is Place => !!p);
}

function escapeRe(s: string) {
  return s.replace(/[\\^$.*+?()[\]{}|"]/g, '\\$&');
}

async function searchLandmark(zone: Zone, category: Category): Promise<Place[]> {
  const words = escapeRe(zone.name.split(/[(&,]/)[0].trim());
  const q = `(nwr["name"~"${words}",i]${around(zone)};nwr["name:en"~"${words}",i]${around(zone)};);out center tags 3;`;
  try {
    return (await overpass(q)).map((el) => toPlace(el, category)).filter((p): p is Place => !!p).slice(0, 3);
  } catch {
    return [];
  }
}

/** Guess a Sabai category from map type words (used for places tapped on the map). */
function guessCategory(cats: string[] = []): Category | null {
  const s = cats.join(' ').toLowerCase();
  if (BLOCKED.test(s)) return null; // never shown unless licence-verified
  if (/martial|boxing|gym|fitness|yoga|sport/.test(s)) return 'fitness';
  if (/\b(bar|pub|nightlife|nightclub|club|biergarten)\b/.test(s)) return 'nightlife';
  if (/temple|shrine|worship|buddhist|hindu|monastery/.test(s)) return 'temples';
  if (/viewpoint/.test(s)) return 'viewpoints';
  if (/beach/.test(s)) return 'beaches';
  if (/rental/.test(s)) return 'rentals';
  if (/restaurant|cafe|coffee|food|bakery|dessert|ice.cream/.test(s)) return 'food';
  return 'activities';
}

/**
 * Details for a point of interest tapped on the basemap: looks it up by name next to where it
 * was tapped. Returns null for anything Sabai won't show (e.g. unverified cannabis shops).
 */
export async function lookupMapPoi(name: string, lng: number, lat: number, hints: string[] = []): Promise<Place | null> {
  const hintWords = hints.filter(Boolean).map((h) => h.replace(/_/g, ' '));
  if (BLOCKED.test(name)) return null;
  let near: OsmElement | undefined;
  try {
    const n = escapeRe(name);
    const els = await overpass(`(nwr["name"="${n.replace(/\\/g, '')}"](around:120,${lat.toFixed(6)},${lng.toFixed(6)});nwr["name:en"="${n.replace(/\\/g, '')}"](around:120,${lat.toFixed(6)},${lng.toFixed(6)}););out center tags 5;`);
    near = els
      .map((el) => ({ el, d: distanceKm([lng, lat], [el.lon ?? el.center?.lon ?? 0, el.lat ?? el.center?.lat ?? 0]) }))
      .sort((a, b) => a.d - b.d)[0]?.el;
  } catch {
    // Search is busy: still show what the map itself knows.
  }
  const tags = near?.tags ?? {};
  const category = guessCategory([tags.amenity, tags.tourism, tags.leisure, tags.shop, tags.sport, tags.religion, ...hintWords].filter(Boolean) as string[]);
  if (!category) return null;
  const found = near && toPlace(near, category);
  if (found) return found;
  return { id: `map:${name}:${lng.toFixed(5)},${lat.toFixed(5)}`, name, category, kind: hintWords[1] ?? hintWords[0] ?? '', lng, lat, source: 'osm' };
}

export function distanceKm(a: [number, number], b: [number, number]) {
  const toRad = (d: number) => (d * Math.PI) / 180;
  const dLat = toRad(b[1] - a[1]);
  const dLng = toRad(b[0] - a[0]);
  const h = Math.sin(dLat / 2) ** 2 + Math.cos(toRad(a[1])) * Math.cos(toRad(b[1])) * Math.sin(dLng / 2) ** 2;
  return 2 * 6371 * Math.asin(Math.sqrt(h));
}

/** Places of one Sabai category inside a zone, nearest first, de-duplicated. */
export function getZonePlaces(zone: Zone, category: Category): Promise<Place[]> {
  const key = `${zone.id}:${category}`;
  const hit = cache.get(key);
  if (hit) return hit;
  const p = fetchCategory(zone, category)
    .then((list) => {
      const seen = new Set<string>();
      return list
        .filter((pl) => (seen.has(pl.id) ? false : (seen.add(pl.id), true)))
        .filter((pl) => distanceKm(zone.center, [pl.lng, pl.lat]) <= zone.radiusKm * 1.25)
        .sort((a, b) => distanceKm(zone.center, [a.lng, a.lat]) - distanceKm(zone.center, [b.lng, b.lat]));
    })
    // A spot that is itself the attraction (Promthep Cape, Big Buddha…) may have nothing
    // filed under the category: show the landmark itself.
    .then((list) => (list.length || zone.level !== 'spot' ? list : searchLandmark(zone, category)))
    .catch((err) => {
      cache.delete(key);
      throw err;
    });
  cache.set(key, p);
  return p;
}
