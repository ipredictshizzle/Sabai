// Public profiles: anyone can open one; you can only edit your own (enforced by Supabase RLS).

import { supabase } from './supabase';
import type { Profile } from './auth';
import { dateLocale, t } from '../i18n';

export interface FullProfile extends Profile {
  bio: string | null;
  home_country: string | null;
  here_until: string | null; // yyyy-mm-dd
  username: string | null;
  created_at: string;
  is_private?: boolean;
}

export interface ProfilePlan {
  id: string;
  title: string;
  starts_at: string;
  zone_id: string;
  place_name: string | null;
  created_by: string;
}

export interface ProfileEdit {
  display_name: string;
  bio: string | null;
  home_country: string | null;
  here_until: string | null;
  username: string | null;
}

const HOUR = 3600_000;

export async function fetchProfile(id: string): Promise<FullProfile | null> {
  if (!supabase) return null;
  const { data } = await supabase
    .from('profiles')
    .select('id,display_name,avatar_url,bio,home_country,here_until,username,created_at,is_private')
    .eq('id', id)
    .maybeSingle();
  return (data as FullProfile | null) ?? null;
}

/** Plans this person is going to (including ones they organise), soonest first. */
export async function fetchProfilePlans(id: string): Promise<ProfilePlan[]> {
  if (!supabase) return [];
  const { data } = await supabase
    .from('plan_attendees')
    .select('plan:plans!inner(id,title,starts_at,zone_id,place_name,created_by)')
    .eq('user_id', id)
    .gte('plan.starts_at', new Date(Date.now() - 3 * HOUR).toISOString())
    .limit(30);
  const rows = (data ?? []) as unknown as { plan: ProfilePlan | null }[];
  return rows
    .map((r) => r.plan)
    .filter((p): p is ProfilePlan => Boolean(p))
    .sort((a, b) => a.starts_at.localeCompare(b.starts_at));
}

export async function updateProfile(userId: string, edit: ProfileEdit) {
  if (!supabase) throw new Error(t('Profiles are not available right now.'));
  const { error } = await supabase.from('profiles').update(edit).eq('id', userId);
  if (error) {
    if (/duplicate|unique/i.test(error.message)) throw new Error(t('That @username is taken. Try another one.'));
    throw new Error(t('Could not save your profile. Please try again.'));
  }
}

/** Shrink a photo to a 512px square WebP in the browser, so uploads are small and fast. */
async function squareWebp(file: File): Promise<Blob> {
  const bitmap = await createImageBitmap(file);
  const side = Math.min(bitmap.width, bitmap.height);
  const size = Math.min(512, side);
  const canvas = document.createElement('canvas');
  canvas.width = canvas.height = size;
  const ctx = canvas.getContext('2d');
  if (!ctx) throw new Error(t('Could not read that photo.'));
  ctx.drawImage(bitmap, (bitmap.width - side) / 2, (bitmap.height - side) / 2, side, side, 0, 0, size, size);
  bitmap.close();
  const blob = await new Promise<Blob | null>((res) => canvas.toBlob(res, 'image/webp', 0.85));
  if (blob) return blob;
  // Some browsers can't make WebP: fall back to JPEG.
  const jpg = await new Promise<Blob | null>((res) => canvas.toBlob(res, 'image/jpeg', 0.85));
  if (!jpg) throw new Error(t('Could not read that photo.'));
  return jpg;
}

/** Upload a new profile photo to your own folder and point your profile at it. Returns the new URL. */
export async function uploadAvatar(userId: string, file: File): Promise<string> {
  if (!supabase) throw new Error(t('Photos are not available right now.'));
  if (!file.type.startsWith('image/')) throw new Error(t('Please choose a photo.'));
  let blob: Blob;
  try {
    blob = await squareWebp(file);
  } catch {
    throw new Error(t('Could not read that photo. Try a JPG or PNG.'));
  }
  const ext = blob.type === 'image/webp' ? 'webp' : 'jpg';
  const path = `${userId}/avatar-${Date.now()}.${ext}`;
  const bucket = supabase.storage.from('avatars');
  const { error } = await bucket.upload(path, blob, { contentType: blob.type, cacheControl: '31536000' });
  if (error) throw new Error(t('Could not upload your photo. Please try again.'));
  const url = bucket.getPublicUrl(path).data.publicUrl;
  const { error: saveError } = await supabase.from('profiles').update({ avatar_url: url }).eq('id', userId);
  if (saveError) throw new Error(t('Could not save your photo. Please try again.'));
  // Tidy up older photos (best effort).
  const { data: old } = await bucket.list(userId);
  const stale = (old ?? []).map((o) => `${userId}/${o.name}`).filter((p) => p !== path);
  if (stale.length) await bucket.remove(stale);
  return url;
}

export function profileUrl(id: string) {
  return `${window.location.origin}${import.meta.env.BASE_URL}?profile=${id}`;
}

/** "In Thailand until 3 Jan" / "Left Thailand" style label, or null. */
export function hereLabel(hereUntil: string | null, place?: string): string | null {
  if (!hereUntil) return null;
  const today = new Date(Date.now() + 7 * HOUR).toISOString().slice(0, 10);
  const d = new Date(`${hereUntil}T00:00:00Z`);
  const label = d.toLocaleDateString(dateLocale(), { day: 'numeric', month: 'short', timeZone: 'UTC', ...(d.getUTCFullYear() !== new Date().getUTCFullYear() ? { year: 'numeric' } : {}) });
  if (hereUntil < today) return place ? t('Was in {place} until {date}', { place, date: label }) : t('Stayed until {date}', { date: label });
  return place ? t('In {place} until {date}', { place, date: label }) : t('Here until {date}', { date: label });
}
