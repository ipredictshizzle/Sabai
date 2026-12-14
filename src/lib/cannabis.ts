// Licensed medical cannabis clinics. These come ONLY from Sabai's own Supabase table,
// where each row was checked by a person against Thailand's official DTAM
// Medical Cannabis GIS map (licence code + expiry). Nothing from general place
// search is ever shown in this category, because a listing there says nothing
// about whether a shop is licensed.

import { supabase } from './supabase';
import type { Zone } from '../data/phuketZones';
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

export async function getLicensedClinics(zone: Zone): Promise<ClinicResult> {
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
