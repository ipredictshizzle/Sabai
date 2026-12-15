// Follows (public accounts: instant; private accounts: a request they accept), private profiles,
// profile numbers and the people you can message. Supabase row-level security enforces the rules.

import { supabase } from './supabase';
import type { PublicProfile } from './social';
import { t } from '../i18n';

export interface Follow {
  follower_id: string;
  followee_id: string;
  status: 'pending' | 'accepted';
  created_at: string;
  follower: PublicProfile | null;
  followee: PublicProfile | null;
}

export interface ProfileStats {
  posts: number;
  followers: number;
  following: number;
  friends: number;
}

const P = 'id,display_name,avatar_url,username';
const SELECT = `follower_id,followee_id,status,created_at,follower:profiles!follows_follower_id_fkey(${P}),followee:profiles!follows_followee_id_fkey(${P})`;

function db() {
  if (!supabase) throw new Error(t('Not available right now.'));
  return supabase;
}

/** Everyone you follow and everyone who follows you (or asked to). */
export async function fetchFollows(): Promise<Follow[]> {
  if (!supabase) return [];
  const { data, error } = await supabase.from('follows').select(SELECT).order('created_at', { ascending: false }).limit(1000);
  if (error) throw new Error(t('Could not load who you follow.'));
  return (data ?? []) as unknown as Follow[];
}

export async function follow(id: string) {
  const { error } = await db().from('follows').insert({ followee_id: id });
  if (error && !/duplicate/i.test(error.message)) throw new Error(t('Could not follow. Please try again.'));
}

/** Unfollow someone, or cancel a follow request. */
export async function unfollow(me: string, id: string) {
  const { error } = await db().from('follows').delete().eq('follower_id', me).eq('followee_id', id);
  if (error) throw new Error(t('Could not unfollow. Please try again.'));
}

export async function acceptFollower(me: string, id: string) {
  const { error } = await db().from('follows').update({ status: 'accepted' }).eq('follower_id', id).eq('followee_id', me);
  if (error) throw new Error(t('Could not accept. Please try again.'));
}

/** Decline a follow request, or remove a follower. */
export async function removeFollower(me: string, id: string) {
  const { error } = await db().from('follows').delete().eq('follower_id', id).eq('followee_id', me);
  if (error) throw new Error(t('Could not remove. Please try again.'));
}

export async function setPrivate(me: string, value: boolean) {
  const { error } = await db().from('profiles').update({ is_private: value }).eq('id', me);
  if (error) throw new Error(t('Could not save. Please try again.'));
}

export async function profileStats(id: string): Promise<ProfileStats | null> {
  if (!supabase) return null;
  const { data } = await supabase.rpc('profile_stats', { uid: id });
  const row = (Array.isArray(data) ? data[0] : data) as Record<keyof ProfileStats, number | string> | null;
  if (!row) return null;
  return { posts: Number(row.posts), followers: Number(row.followers), following: Number(row.following), friends: Number(row.friends) };
}

/** Friends and people you follow who follow you back: the people you can message or add to groups. */
export async function fetchContacts(): Promise<PublicProfile[]> {
  if (!supabase) return [];
  const { data } = await supabase.rpc('my_contacts');
  return (data ?? []) as PublicProfile[];
}

/** People to discover: newest profiles that aren't you. */
export async function fetchPeople(me: string | null, query = ''): Promise<(PublicProfile & { bio: string | null; home_country: string | null; is_private: boolean })[]> {
  if (!supabase) return [];
  let q = supabase.from('profiles').select(`${P},bio,home_country,is_private`).order('created_at', { ascending: false }).limit(40);
  if (me) q = q.neq('id', me);
  const clean = query.trim().replace(/^@/, '').replace(/[%_,()]/g, '');
  if (clean) q = q.or(`display_name.ilike.%${clean}%,username.ilike.%${clean}%`);
  const { data } = await q;
  return (data ?? []) as (PublicProfile & { bio: string | null; home_country: string | null; is_private: boolean })[];
}

export type FollowState = 'none' | 'requested' | 'following';

export function followState(all: Follow[], me: string | null, other: string): FollowState {
  if (!me) return 'none';
  const f = all.find((x) => x.follower_id === me && x.followee_id === other);
  return !f ? 'none' : f.status === 'accepted' ? 'following' : 'requested';
}

export function followsMe(all: Follow[], me: string | null, other: string): boolean {
  return Boolean(me && all.some((x) => x.follower_id === other && x.followee_id === me && x.status === 'accepted'));
}
