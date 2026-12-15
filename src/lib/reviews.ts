// Sabai reviews: 1–5 stars and an optional comment, one per person per place.
// Table `reviews` (migration 0002): public read, you write/edit/delete only your own.

import { supabase } from './supabase';
import { t } from '../i18n';

export interface Review {
  id: string;
  place_id: string;
  place_name: string;
  user_id: string;
  rating: number;
  body: string | null;
  created_at: string;
  author: { id: string; display_name: string; avatar_url: string | null; username: string | null } | null;
}

export interface RatingSummary {
  avg: number;
  count: number;
}

const SELECT = 'id, place_id, place_name, user_id, rating, body, created_at, author:profiles!reviews_user_id_fkey(id, display_name, avatar_url, username)';

export async function fetchReviews(placeId: string): Promise<Review[]> {
  if (!supabase) return [];
  const { data, error } = await supabase.from('reviews').select(SELECT).eq('place_id', placeId).order('created_at', { ascending: false }).limit(50);
  if (error) throw error;
  return (data ?? []) as unknown as Review[];
}

/** Average stars for many places at once (for list rows). */
export async function fetchRatings(placeIds: string[]): Promise<Map<string, RatingSummary>> {
  const out = new Map<string, RatingSummary>();
  if (!supabase || placeIds.length === 0) return out;
  const { data, error } = await supabase.from('reviews').select('place_id, rating').in('place_id', placeIds.slice(0, 150)).limit(2000);
  if (error) return out;
  for (const r of data ?? []) {
    const s = out.get(r.place_id) ?? { avg: 0, count: 0 };
    s.avg = (s.avg * s.count + r.rating) / (s.count + 1);
    s.count += 1;
    out.set(r.place_id, s);
  }
  return out;
}

export function summarise(reviews: Review[]): RatingSummary {
  if (!reviews.length) return { avg: 0, count: 0 };
  return { avg: reviews.reduce((a, r) => a + r.rating, 0) / reviews.length, count: reviews.length };
}

export async function saveReview(place: { id: string; name: string }, userId: string, rating: number, body: string) {
  if (!supabase) throw new Error(t('Reviews are not available right now.'));
  const text = body.trim().slice(0, 1000);
  const { error } = await supabase
    .from('reviews')
    .upsert({ place_id: place.id, place_name: place.name.slice(0, 200), user_id: userId, rating, body: text || null }, { onConflict: 'place_id,user_id' });
  if (error) throw new Error(t('Could not save your review. Please try again.'));
}

export async function deleteReview(id: string) {
  if (!supabase) return;
  const { error } = await supabase.from('reviews').delete().eq('id', id);
  if (error) throw new Error(t('Could not delete your review.'));
}

export function starsText(avg: number) {
  return avg.toFixed(1).replace(/\.0$/, '');
}
