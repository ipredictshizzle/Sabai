// "Who's going" plans: someone posts where and when, others join.
// Times are shown and entered in the local time of the country you're looking at (see land.ts).

import { useCallback, useEffect, useState } from 'react';
import { supabase } from './supabase';
import type { Profile } from './auth';
import { fromLocal, toLocal } from './land';
import { dateLocale, t } from '../i18n';

export interface Plan {
  id: string;
  title: string;
  details: string | null;
  zone_id: string;
  category: string | null;
  place_id: string | null;
  place_name: string | null;
  lat: number | null;
  lng: number | null;
  starts_at: string;
  max_people: number | null;
  created_by: string;
  creator: Profile | null;
  going: Profile[];
}

export interface NewPlan {
  title: string;
  details?: string;
  zone_id: string;
  category?: string | null;
  place_id?: string | null;
  place_name?: string | null;
  lat?: number | null;
  lng?: number | null;
  starts_at: string;
  max_people?: number | null;
}

const HOUR = 3600 * 1000;
const DAY = 24 * HOUR;

// Plan times are in the local time of the country you're looking at (see lib/land.ts).
const thai = toLocal;
const fromThai = fromLocal;

/** "2026-12-14T21:00" (Thai time) → ISO instant. */
export function thaiInputToIso(value: string): string {
  const [date, time = '00:00'] = value.split('T');
  const [y, m, d] = date.split('-').map(Number);
  const [h, min] = time.split(':').map(Number);
  return fromThai(y, m - 1, d, h, min).toISOString();
}

/** ISO instant → "2026-12-14T21:00" in Thai time, for <input type="datetime-local">. */
export function isoToThaiInput(iso: string): string {
  return thai(new Date(iso)).toISOString().slice(0, 16);
}

/** Quick picks for the plan form. */
export function quickTimes(now = new Date()): { label: string; iso: string }[] {
  const w = thai(now);
  const y = w.getUTCFullYear();
  const m = w.getUTCMonth();
  const d = w.getUTCDate();
  const out: { label: string; iso: string }[] = [];
  const inOneHour = new Date(Math.ceil((now.getTime() + HOUR) / (30 * 60 * 1000)) * 30 * 60 * 1000);
  out.push({ label: 'In an hour', iso: inOneHour.toISOString() });
  const tonight = fromThai(y, m, d, 20);
  if (tonight.getTime() > now.getTime() + 30 * 60 * 1000) out.push({ label: 'Tonight 8pm', iso: tonight.toISOString() });
  out.push({ label: 'Tomorrow 10am', iso: fromThai(y, m, d + 1, 10).toISOString() });
  out.push({ label: 'Tomorrow 8pm', iso: fromThai(y, m, d + 1, 20).toISOString() });
  const toSat = (6 - w.getUTCDay() + 7) % 7 || 7;
  if (toSat > 1) out.push({ label: 'Saturday 8pm', iso: fromThai(y, m, d + toSat, 20).toISOString() });
  return out;
}

/** "Tonight · 9:00 pm", "Tomorrow · 10:00 am", "Sat 20 Dec · 8:00 pm" (Thai time), in the active language. */
export function whenLabel(iso: string, now = new Date()): string {
  const w = thai(new Date(iso));
  const n = thai(now);
  const dayIndex = (x: Date) => Math.floor(Date.UTC(x.getUTCFullYear(), x.getUTCMonth(), x.getUTCDate()) / DAY);
  const diff = dayIndex(w) - dayIndex(n);
  const h = w.getUTCHours();
  const loc = dateLocale();
  // `w` holds local wall-clock time in its UTC fields, so format it as UTC.
  const time = w.toLocaleTimeString(loc, { hour: 'numeric', minute: '2-digit', timeZone: 'UTC', ...(loc === 'en-GB' ? { hour12: true } : {}) });
  const start = new Date(iso).getTime();
  if (start <= now.getTime() && start > now.getTime() - 3 * HOUR) return t('Happening now · started {time}', { time });
  let day: string;
  if (diff === 0) day = h >= 17 || h < 5 ? t('Tonight') : t('Today');
  else if (diff === 1 && h < 5 && n.getUTCHours() >= 17) day = t('Tonight');
  else if (diff === 1) day = t('Tomorrow');
  else day = w.toLocaleDateString(loc, { weekday: 'short', day: 'numeric', month: 'short', timeZone: 'UTC' }).replace(',', '');
  return `${day} · ${time}`;
}

export type PlanWindow = 'tonight' | 'weekend' | 'upcoming';

/** Is a plan in "Tonight" (until 6am), "This weekend" (Fri–Sun) or just upcoming? */
export function inWindow(p: Plan, w: PlanWindow, now = new Date()): boolean {
  const start = new Date(p.starts_at).getTime();
  if (start < now.getTime() - 3 * HOUR) return false;
  if (w === 'upcoming') return true;
  const n = thai(now);
  const y = n.getUTCFullYear();
  const m = n.getUTCMonth();
  const d = n.getUTCDate();
  if (w === 'tonight') {
    const end = n.getUTCHours() < 6 ? fromThai(y, m, d, 6) : fromThai(y, m, d + 1, 6);
    return start < end.getTime();
  }
  const dow = n.getUTCDay(); // 0 Sun … 6 Sat
  const toFri = dow === 0 ? -2 : dow === 6 ? -1 : 5 - dow;
  const toMon = dow === 0 ? 1 : 8 - dow;
  const from = fromThai(y, m, d + toFri, 0).getTime();
  const to = fromThai(y, m, d + toMon, 6).getTime();
  return start >= from && start < to;
}

const SELECT =
  'id,title,details,zone_id,category,place_id,place_name,lat,lng,starts_at,max_people,created_by,' +
  'creator:profiles!plans_created_by_fkey(id,display_name,avatar_url),' +
  'plan_attendees(joined_at,profile:profiles(id,display_name,avatar_url))';

interface Row extends Omit<Plan, 'going'> {
  plan_attendees: { joined_at: string; profile: Profile | null }[];
}

function toPlan(r: Row): Plan {
  const going = [...(r.plan_attendees ?? [])]
    .sort((a, b) => a.joined_at.localeCompare(b.joined_at))
    .map((a) => a.profile)
    .filter((x): x is Profile => Boolean(x));
  return {
    id: r.id,
    title: r.title,
    details: r.details,
    zone_id: r.zone_id,
    category: r.category,
    place_id: r.place_id,
    place_name: r.place_name,
    lat: r.lat,
    lng: r.lng,
    starts_at: r.starts_at,
    max_people: r.max_people,
    created_by: r.created_by,
    creator: r.creator,
    going,
  };
}

/** Upcoming plans (started up to 3 hours ago, up to 60 days ahead), soonest first. */
export async function fetchPlans(): Promise<Plan[]> {
  if (!supabase) return [];
  const now = Date.now();
  const { data, error } = await supabase
    .from('plans')
    .select(SELECT)
    .gte('starts_at', new Date(now - 3 * HOUR).toISOString())
    .lt('starts_at', new Date(now + 60 * DAY).toISOString())
    .order('starts_at')
    .limit(300);
  if (error) throw new Error(t('Could not load plans right now.'));
  return ((data ?? []) as unknown as Row[]).map(toPlan);
}

export async function fetchPlan(id: string): Promise<Plan | null> {
  if (!supabase) return null;
  const { data } = await supabase.from('plans').select(SELECT).eq('id', id).maybeSingle();
  return data ? toPlan(data as unknown as Row) : null;
}

function friendly(message: string, fallback: string) {
  if (/full/i.test(message)) return t('Sorry, this plan is full.');
  if (/plans_not_in_past/i.test(message)) return t('Pick a time that hasn’t passed yet.');
  if (/JWT|auth/i.test(message)) return t('Please sign in again.');
  return fallback;
}

export async function createPlan(p: NewPlan): Promise<string> {
  if (!supabase) throw new Error(t('Plans are not available right now.'));
  const { data, error } = await supabase.from('plans').insert(p).select('id').single();
  if (error) throw new Error(friendly(error.message, t('Could not post your plan. Please try again.')));
  return (data as { id: string }).id;
}

export async function joinPlan(planId: string, userId: string) {
  if (!supabase) return;
  const { error } = await supabase.from('plan_attendees').insert({ plan_id: planId, user_id: userId });
  if (error && !/duplicate/i.test(error.message)) throw new Error(friendly(error.message, t('Could not join. Please try again.')));
}

export async function leavePlan(planId: string, userId: string) {
  if (!supabase) return;
  const { error } = await supabase.from('plan_attendees').delete().eq('plan_id', planId).eq('user_id', userId);
  if (error) throw new Error(t('Could not leave. Please try again.'));
}

export async function deletePlan(planId: string) {
  if (!supabase) return;
  const { error } = await supabase.from('plans').delete().eq('id', planId);
  if (error) throw new Error(t('Could not delete the plan. Please try again.'));
}

/** Link that opens Sabai straight on this plan. */
export function planUrl(id: string) {
  return `${window.location.origin}${import.meta.env.BASE_URL}?plan=${id}`;
}

export function shareText(p: Plan) {
  const vars = { title: p.title, when: whenLabel(p.starts_at), place: p.place_name ?? '' };
  return p.place_name
    ? t('{title} · {when} at {place}. Who’s coming? Join on Sabai:', vars)
    : t('{title} · {when}. Who’s coming? Join on Sabai:', vars);
}

/** Loads plans once, refreshes on demand and every 2 minutes while the app is open. */
export function usePlans() {
  const [plans, setPlans] = useState<Plan[]>([]);
  const [status, setStatus] = useState<'loading' | 'ready' | 'error'>('loading');
  const refresh = useCallback(async () => {
    try {
      setPlans(await fetchPlans());
      setStatus('ready');
    } catch {
      setStatus((s) => (s === 'ready' ? s : 'error'));
    }
  }, []);
  useEffect(() => {
    refresh();
    const t = window.setInterval(refresh, 120_000);
    return () => window.clearInterval(t);
  }, [refresh]);
  return { plans, status, refresh };
}
