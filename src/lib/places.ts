// Live places from the Mapbox Search Box API (category search), fetched in the
// visitor's browser and shown on the Mapbox map. Results are kept in memory for
// the session only; Sabai's own data (reviews, plans, verified clinics) lives in Supabase.

import type { Category, Zone } from '../data/phuketZones';
import { circlePolygon } from '../data/regions';
import type { Photo } from './photos';

const TOKEN = import.meta.env.VITE_MAPBOX_TOKEN as string;

/** Mapbox canonical category ids behind each Sabai category. */
export const MAPBOX_CATEGORIES: Partial<Record<Category, string[]>> = {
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
  source: 'mapbox' | 'sabai-verified' | 'sabai-listed';
  /** Photos supplied by the place (shown before the satellite view). */
  photos?: Photo[];
  licence?: { code: string; expires: string; verifiedAt: string };
}

interface MapboxFeature {
  geometry: { coordinates: [number, number] };
  properties: {
    mapbox_id: string;
    name: string;
    full_address?: string;
    address?: string;
    poi_category?: string[];
    metadata?: { phone?: string; website?: string; open_hours?: { periods?: OpenPeriod[] } };
  };
}

function zoneBbox(zone: Zone): string {
  const ring = circlePolygon(zone.center, zone.radiusKm * 1.15, 16);
  const lngs = ring.map((p) => p[0]);
  const lats = ring.map((p) => p[1]);
  return [Math.min(...lngs), Math.min(...lats), Math.max(...lngs), Math.max(...lats)].map((n) => n.toFixed(5)).join(',');
}

const GENERIC = new Set(['food', 'food and drink', 'services', 'sports', 'nightlife', 'outdoors', 'tourist attraction', 'place of worship', 'gym']);

function describe(cats: string[] = []): string {
  return cats.find((c) => !GENERIC.has(c)) ?? cats[0] ?? '';
}

/** Mapbox calls most scooter shops "car rental"; name them by what they rent. */
function rentalKind(name: string, kind: string): string {
  if (!/rental/i.test(kind)) return kind;
  if (/motor|bike|scooter|moto/i.test(name)) return 'Motorbike rental';
  if (/jet ?ski|boat|yacht|speedboat/i.test(name)) return 'Boat & jet ski rental';
  return kind;
}

const cache = new Map<string, Promise<Place[]>>();

async function fetchCategory(mapboxId: string, zone: Zone, category: Category): Promise<Place[]> {
  const params = new URLSearchParams({
    access_token: TOKEN,
    language: 'en',
    limit: '25',
    bbox: zoneBbox(zone),
    proximity: zone.center.join(','),
  });
  const res = await fetch(`https://api.mapbox.com/search/searchbox/v1/category/${mapboxId}?${params}`);
  if (!res.ok) throw new Error(`Place search failed (${res.status})`);
  const data = (await res.json()) as { features?: MapboxFeature[] };
  return (data.features ?? []).map((f) => toPlace(f, category));
}

function toPlace(f: MapboxFeature, category: Category): Place {
  return {
    id: f.properties.mapbox_id,
    name: f.properties.name,
    category,
    kind: rentalKind(f.properties.name, describe(f.properties.poi_category)),
    lng: f.geometry.coordinates[0],
    lat: f.geometry.coordinates[1],
    address: f.properties.full_address ?? f.properties.address,
    phone: f.properties.metadata?.phone,
    website: f.properties.metadata?.website,
    hours: f.properties.metadata?.open_hours?.periods,
    source: 'mapbox',
  };
}

async function searchLandmark(zone: Zone, category: Category): Promise<Place[]> {
  const params = new URLSearchParams({
    access_token: TOKEN,
    q: zone.name,
    language: 'en',
    limit: '3',
    types: 'poi',
    bbox: zoneBbox(zone),
    proximity: zone.center.join(','),
  });
  const res = await fetch(`https://api.mapbox.com/search/searchbox/v1/forward?${params}`);
  if (!res.ok) return [];
  const data = (await res.json()) as { features?: MapboxFeature[] };
  return (data.features ?? []).map((f) => toPlace(f, category));
}

/** Guess a Sabai category from Mapbox POI category names (used for places tapped on the map). */
function guessCategory(cats: string[] = []): Category | null {
  const s = cats.join(' ').toLowerCase();
  if (/cannabis|dispensary/.test(s)) return null; // never shown unless licence-verified
  if (/martial|boxing|gym|fitness|yoga|sport/.test(s)) return 'fitness';
  if (/\b(bar|pub|nightlife|nightclub|club)\b/.test(s)) return 'nightlife';
  if (/temple|shrine|worship/.test(s)) return 'temples';
  if (/viewpoint/.test(s)) return 'viewpoints';
  if (/beach/.test(s)) return 'beaches';
  if (/rental/.test(s)) return 'rentals';
  if (/restaurant|cafe|coffee|food|bakery|dessert/.test(s)) return 'food';
  return 'activities';
}

/**
 * Details for a point of interest tapped on the basemap: looks it up by name next to where it
 * was tapped. Returns null for anything Sabai won't show (e.g. unverified cannabis shops).
 */
export async function lookupMapPoi(name: string, lng: number, lat: number, hints: string[] = []): Promise<Place | null> {
  const params = new URLSearchParams({
    access_token: TOKEN,
    q: name,
    language: 'en',
    limit: '5',
    types: 'poi',
    proximity: `${lng},${lat}`,
    bbox: [lng - 0.01, lat - 0.01, lng + 0.01, lat + 0.01].map((n) => n.toFixed(5)).join(','),
  });
  const res = await fetch(`https://api.mapbox.com/search/searchbox/v1/forward?${params}`);
  if (!res.ok) throw new Error(`Place lookup failed (${res.status})`);
  const data = (await res.json()) as { features?: MapboxFeature[] };
  const near = (data.features ?? [])
    .map((f) => ({ f, d: distanceKm([lng, lat], f.geometry.coordinates) }))
    .filter((x) => x.d < 0.35)
    .sort((a, b) => a.d - b.d)[0]?.f;
  const hintWords = hints.map((h) => h.replace(/_/g, ' '));
  const category = guessCategory([...(near?.properties.poi_category ?? []), ...hintWords]);
  if (!category) return null;
  if (near) return toPlace(near, category);
  // Not in the search index: still show what the map knows.
  return { id: `map:${name}:${lng.toFixed(5)},${lat.toFixed(5)}`, name, category, kind: describe(hintWords.slice(1)), lng, lat, source: 'mapbox' };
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
  const ids = MAPBOX_CATEGORIES[category] ?? [];
  const p = Promise.all(ids.map((id) => fetchCategory(id, zone, category)))
    .then((lists) => {
      const seen = new Set<string>();
      return lists
        .flat()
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
