// Friends, friend requests, blocks and usernames. Supabase row-level security decides who can see/change what.

import { supabase } from './supabase';
import type { Profile } from './auth';
import { t } from '../i18n';

export interface PublicProfile extends Profile {
  username: string | null;
}

export interface FriendRequest {
  id: string;
  from_id: string;
  to_id: string;
  status: 'pending' | 'accepted' | 'declined';
  message: string | null;
  reply: string | null;
  created_at: string;
  responded_at: string | null;
  from: PublicProfile | null;
  to: PublicProfile | null;
}

/** How you're connected to someone. */
export type Relation = 'none' | 'sent' | 'received' | 'friends' | 'blocked';

const P = 'id,display_name,avatar_url,username';
const REQ = `id,from_id,to_id,status,message,reply,created_at,responded_at,from:profiles!friend_requests_from_id_fkey(${P}),to:profiles!friend_requests_to_id_fkey(${P})`;

function db() {
  if (!supabase) throw new Error(t('Friends are not available right now.'));
  return supabase;
}

export async function fetchRequests(): Promise<FriendRequest[]> {
  if (!supabase) return [];
  const { data, error } = await supabase.from('friend_requests').select(REQ).order('created_at', { ascending: false }).limit(500);
  if (error) throw new Error(t('Could not load your friends.'));
  return (data ?? []) as unknown as FriendRequest[];
}

export async function fetchBlocked(): Promise<string[]> {
  if (!supabase) return [];
  const { data } = await supabase.from('blocks').select('blocked_id');
  return (data ?? []).map((r) => (r as { blocked_id: string }).blocked_id);
}

/** Split all your requests into friends, incoming and sent. */
export function sortRequests(all: FriendRequest[], me: string) {
  const friends: { profile: PublicProfile; request: FriendRequest }[] = [];
  const incoming: FriendRequest[] = [];
  const sent: FriendRequest[] = [];
  for (const r of all) {
    if (r.status === 'accepted') {
      const other = r.from_id === me ? r.to : r.from;
      if (other) friends.push({ profile: other, request: r });
    } else if (r.to_id === me && r.status === 'pending') incoming.push(r);
    else if (r.from_id === me) sent.push(r); // declined requests still look "sent" to the sender
  }
  friends.sort((a, b) => a.profile.display_name.localeCompare(b.profile.display_name));
  return { friends, incoming, sent };
}

export function relationTo(all: FriendRequest[], blocked: string[], me: string, other: string): { relation: Relation; request: FriendRequest | null } {
  if (blocked.includes(other)) return { relation: 'blocked', request: null };
  const r = all.find((x) => (x.from_id === me && x.to_id === other) || (x.from_id === other && x.to_id === me)) ?? null;
  if (!r) return { relation: 'none', request: null };
  if (r.status === 'accepted') return { relation: 'friends', request: r };
  if (r.from_id === me) return { relation: 'sent', request: r };
  return { relation: r.status === 'pending' ? 'received' : 'none', request: r };
}

export async function sendFriendRequest(to: string, message?: string) {
  const { error } = await db().from('friend_requests').insert({ to_id: to, message: message?.trim().slice(0, 200) || null });
  if (error) {
    if (/duplicate|unique/i.test(error.message)) throw new Error(t('You’ve already sent a request, or they’ve sent you one. Check your requests.'));
    if (/row-level/i.test(error.message)) throw new Error(t('You can’t add this person.'));
    throw new Error(t('Could not send the request. Please try again.'));
  }
}

export async function answerRequest(id: string, accept: boolean, reply?: string) {
  const { error } = await db()
    .from('friend_requests')
    .update({ status: accept ? 'accepted' : 'declined', reply: reply?.trim().slice(0, 200) || null, responded_at: new Date().toISOString() })
    .eq('id', id);
  if (error) throw new Error(t('Could not answer the request. Please try again.'));
}

/** Reply to a request without accepting or declining yet. */
export async function replyToRequest(id: string, reply: string) {
  const { error } = await db().from('friend_requests').update({ reply: reply.trim().slice(0, 200) || null }).eq('id', id);
  if (error) throw new Error(t('Could not send your reply.'));
}

/** Cancel a request you sent, or unfriend. */
export async function removeFriend(requestId: string) {
  const { error } = await db().from('friend_requests').delete().eq('id', requestId);
  if (error) throw new Error(t('Could not remove. Please try again.'));
}

export async function blockUser(me: string, other: string, all: FriendRequest[]) {
  const r = all.find((x) => (x.from_id === me && x.to_id === other) || (x.from_id === other && x.to_id === me));
  if (r) await db().from('friend_requests').delete().eq('id', r.id);
  const { error } = await db().from('blocks').insert({ blocked_id: other });
  if (error && !/duplicate/i.test(error.message)) throw new Error(t('Could not block. Please try again.'));
}

export async function unblockUser(other: string) {
  const { error } = await db().from('blocks').delete().eq('blocked_id', other);
  if (error) throw new Error(t('Could not unblock. Please try again.'));
}

export async function myFriendCode(): Promise<string | null> {
  if (!supabase) return null;
  const { data } = await supabase.rpc('my_friend_code');
  return (data as string | null) ?? null;
}

/** Find someone by "@username" or a friend code. Returns their profile or null. */
export async function findPerson(query: string): Promise<PublicProfile | null> {
  const q = query.trim();
  if (!q || !supabase) return null;
  const handle = q.replace(/^@/, '').toLowerCase();
  if (/^[a-z0-9_]{3,20}$/.test(handle)) {
    const { data } = await supabase.from('profiles').select(P).eq('username', handle).maybeSingle();
    if (data) return data as PublicProfile;
  }
  const code = q.replace(/[\s-]/g, '').toUpperCase();
  if (/^[A-Z0-9]{8}$/.test(code)) {
    const { data: id } = await supabase.rpc('find_by_friend_code', { code });
    if (id) {
      const { data } = await supabase.from('profiles').select(P).eq('id', id as string).maybeSingle();
      return (data as PublicProfile | null) ?? null;
    }
  }
  return null;
}

export function cleanUsername(raw: string): string | null {
  const v = raw.trim().replace(/^@/, '').toLowerCase();
  return /^[a-z0-9_]{3,20}$/.test(v) ? v : null;
}

/** Friend codes are shown as ABCD-EFGH so they're easy to read out. */
export function prettyCode(code: string) {
  return `${code.slice(0, 4)}-${code.slice(4)}`;
}
