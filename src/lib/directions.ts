// Routes from the visitor's location to a place, via the Mapbox Directions API.
import { activeLand } from './land';
import { t } from '../i18n';

const TOKEN = import.meta.env.VITE_MAPBOX_TOKEN as string;

export interface Route {
  geometry: GeoJSON.LineString;
  minutes: number;
  km: number;
}

export function getMyLocation(): Promise<[number, number]> {
  return new Promise((resolve, reject) => {
    if (!navigator.geolocation) return reject(new Error('Location is not available on this device.'));
    navigator.geolocation.getCurrentPosition(
      (pos) => resolve([pos.coords.longitude, pos.coords.latitude]),
      () => reject(new Error('Allow location access to see the route from where you are.')),
      { enableHighAccuracy: true, timeout: 10000 },
    );
  });
}

export async function getRoute(from: [number, number], to: [number, number]): Promise<Route> {
  const coords = `${from.join(',')};${to.join(',')}`;
  const url = `https://api.mapbox.com/directions/v5/mapbox/driving/${coords}?geometries=geojson&overview=full&access_token=${TOKEN}`;
  const res = await fetch(url);
  if (!res.ok) throw new Error(t('Could not get a route right now.'));
  const data = await res.json();
  const r = data.routes?.[0];
  if (!r) throw new Error(t('No route found to this place.'));
  return { geometry: r.geometry, minutes: Math.round(r.duration / 60), km: Math.round(r.distance / 100) / 10 };
}

/** Opens Google Maps directions to the place (app on phones, website elsewhere). */
export function googleMapsUrl(lat: number, lng: number) {
  return `https://www.google.com/maps/dir/?api=1&destination=${lat},${lng}`;
}

/** Google Maps page for a place by name (photos, menu, reviews), near its location. */
export function googlePlaceUrl(name: string, address?: string) {
  const q = address ? `${name}, ${address}` : `${name}, ${activeLand().name}`;
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(q)}`;
}
