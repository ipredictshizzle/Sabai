// Google Places (New) in the visitor's browser: photos (shop fronts, food, rooms), the Google star
// rating and a few recent Google reviews for the place card that's open. Needs a browser API key
// (VITE_GOOGLE_PLACES_KEY, restricted to the site's domain). Without a key this does nothing.
// Google's terms: show the content with attribution and don't store it, so results live in memory
// for this visit only.

import type { Photo } from './photos';

const KEY = (import.meta.env.VITE_GOOGLE_PLACES_KEY as string | undefined) ?? '';

export const hasGoogle = Boolean(KEY);

export interface GoogleReview {
  author: string;
  authorPhoto?: string;
  authorUrl?: string;
  rating: number;
  text: string;
  when: string;
}

export interface GoogleInfo {
  rating: number | null;
  count: number;
  photos: Photo[];
  reviews: GoogleReview[];
  mapsUrl: string | null;
}

interface Attribution {
  displayName?: string;
  uri?: string;
  photoUri?: string;
}

interface GPlace {
  id: string;
  rating?: number;
  userRatingCount?: number;
  googleMapsUri?: string;
  photos?: { name: string; authorAttributions?: Attribution[] }[];
  reviews?: {
    rating?: number;
    text?: { text?: string };
    originalText?: { text?: string };
    relativePublishTimeDescription?: string;
    authorAttribution?: Attribution;
  }[];
}

const FIELDS = ['places.id', 'places.rating', 'places.userRatingCount', 'places.googleMapsUri', 'places.photos', 'places.reviews'].join(',');
const cache = new Map<string, Promise<GoogleInfo | null>>();

function photoUrl(name: string, width = 960) {
  return `https://places.googleapis.com/v1/${name}/media?maxWidthPx=${width}&key=${KEY}`;
}

/** Find the place on Google by name near its pin, then return its photos, rating and reviews. */
export function googleInfo(place: { id: string; name: string; lng: number; lat: number; address?: string }, lang = 'en'): Promise<GoogleInfo | null> {
  if (!KEY) return Promise.resolve(null);
  const cacheKey = `${place.id}|${lang}`;
  const hit = cache.get(cacheKey);
  if (hit) return hit;
  const p = fetch('https://places.googleapis.com/v1/places:searchText', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', 'X-Goog-Api-Key': KEY, 'X-Goog-FieldMask': FIELDS },
    body: JSON.stringify({
      textQuery: place.name,
      languageCode: lang,
      maxResultCount: 1,
      locationBias: { circle: { center: { latitude: place.lat, longitude: place.lng }, radius: 250 } },
    }),
  })
    .then((r) => (r.ok ? r.json() : Promise.reject(r.status)))
    .then((d: { places?: GPlace[] }): GoogleInfo | null => {
      const g = d.places?.[0];
      if (!g) return null;
      return {
        rating: g.rating ?? null,
        count: g.userRatingCount ?? 0,
        mapsUrl: g.googleMapsUri ?? null,
        photos: (g.photos ?? []).slice(0, 6).map((ph) => {
          const by = ph.authorAttributions?.[0];
          return { src: photoUrl(ph.name), credit: by?.displayName ? `Google · ${by.displayName}` : 'Google', link: by?.uri };
        }),
        reviews: (g.reviews ?? [])
          .filter((r) => (r.text?.text ?? r.originalText?.text ?? '').trim())
          .slice(0, 5)
          .map((r) => ({
            author: r.authorAttribution?.displayName ?? 'Google user',
            authorPhoto: r.authorAttribution?.photoUri,
            authorUrl: r.authorAttribution?.uri,
            rating: r.rating ?? 0,
            text: (r.text?.text ?? r.originalText?.text ?? '').trim(),
            when: r.relativePublishTimeDescription ?? '',
          })),
      };
    })
    .catch(() => null);
  cache.set(cacheKey, p);
  return p;
}
