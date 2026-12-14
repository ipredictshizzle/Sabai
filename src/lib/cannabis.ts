// Licensed cannabis. Two sources only:
//  1. Sabai's Supabase table, where each row was checked against Thailand's official DTAM
//     Medical Cannabis GIS map (licence code + expiry).
//  2. Shops listed by the Sabai team (src/data/cannabisShops.ts).
// Nothing from general place search is ever shown in this category.

import { supabase } from './supabase';
import type { Zone } from '../data/phuketZones';
import { LISTED_CANNABIS_SHOPS } from '../data/cannabisShops';
import { distanceKm } from './places';
import type { Place } from './places';

interface ClinicRow {
  id: string;
  name: string;
  lat: number;
  lng: number;
  address: string | null;
  phone: string | null;
  website: string | null;
  dtam_establishment_code: string;
  licence_expires: string;
  verified_at: string;
}

export type ClinicResult = { places: Place[]; status: 'ok' | 'not-set-up' | 'error' };

function listedShops(zone: Zone): Place[] {
  return LISTED_CANNABIS_SHOPS.filter((s) =>
    zone.level === 'town' ? s.towns.includes(zone.id) : distanceKm(zone.center, [s.lng, s.lat]) <= zone.radiusKm * 1.5,
  ).map((s) => ({
    id: s.id,
    name: s.name,
    kind: s.kind,
    lng: s.lng,
    lat: s.lat,
    address: s.address,
    phone: s.phone,
    website: s.website,
    hours: s.hours,
    photos: s.photos,
    category: 'medical-cannabis' as const,
    source: 'sabai-listed' as const,
  }));
}

export async function getLicensedClinics(zone: Zone): Promise<ClinicResult> {
  const listed = listedShops(zone);
  const fromDb = await getCheckedClinics(zone);
  const places = [...fromDb.places, ...listed];
  return { places, status: fromDb.status === 'ok' || listed.length ? 'ok' : fromDb.status };
}

async function getCheckedClinics(zone: Zone): Promise<ClinicResult> {
  if (!supabase) return { places: [], status: 'not-set-up' };
  const { data, error } = await supabase
    .from('licensed_cannabis_clinics')
    .select('id,name,lat,lng,address,phone,website,dtam_establishment_code,licence_expires,verified_at')
    .eq('zone_id', zone.id);
  if (error) {
    // 42P01 / PGRST205 = table not created yet (migration not run).
    const missing = error.code === '42P01' || error.code === 'PGRST205' || /does not exist|schema cache/i.test(error.message);
    return { places: [], status: missing ? 'not-set-up' : 'error' };
  }
  const today = new Date().toISOString().slice(0, 10);
  const places = (data as ClinicRow[])
    .filter((r) => r.licence_expires >= today)
    .map<Place>((r) => ({
      id: `sabai:${r.id}`,
      name: r.name,
      category: 'medical-cannabis',
      kind: 'licensed medical cannabis clinic',
      lng: r.lng,
      lat: r.lat,
      address: r.address ?? undefined,
      phone: r.phone ?? undefined,
      website: r.website ?? undefined,
      source: 'sabai-verified',
      licence: { code: r.dtam_establishment_code, expires: r.licence_expires, verifiedAt: r.verified_at },
    }));
  return { places, status: 'ok' };
}
