import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { supabase } from './supabase';
import { fetchBlocked, fetchRequests, sortRequests, type FriendRequest, type PublicProfile } from './social';
import { fetchChats, isUnread, type ChatSummary } from './chat';
import { fetchFollows, type Follow } from './follows';

/** Your friends, requests, follows, blocks and chats, kept fresh (live on new messages and requests, every 30s otherwise). */
export function useSocial(userId: string | null) {
  const [requests, setRequests] = useState<FriendRequest[]>([]);
  const [blocked, setBlocked] = useState<string[]>([]);
  const [chats, setChats] = useState<ChatSummary[]>([]);
  const [follows, setFollows] = useState<Follow[]>([]);
  const [ready, setReady] = useState(false);
  const timer = useRef<number | null>(null);

  const refresh = useCallback(async () => {
    if (!userId) return;
    const [r, b, c, f] = await Promise.all([
      fetchRequests().catch(() => null),
      fetchBlocked().catch(() => null),
      fetchChats().catch(() => null),
      fetchFollows().catch(() => null),
    ]);
    if (r) setRequests(r);
    if (f) setFollows(f);
    if (b) setBlocked(b);
    if (c) setChats(c);
    setReady(true);
  }, [userId]);

  useEffect(() => {
    if (!userId) {
      setRequests([]);
      setBlocked([]);
      setChats([]);
      setFollows([]);
      setReady(false);
      return;
    }
    refresh();
    const every = window.setInterval(refresh, 30_000);
    const onFocus = () => refresh();
    window.addEventListener('focus', onFocus);
    // New messages anywhere you can read: refresh the chat list (debounced).
    const channel = supabase
      ?.channel(`inbox:${userId}`)
      .on('postgres_changes', { event: 'INSERT', schema: 'public', table: 'messages' }, () => {
        if (timer.current) window.clearTimeout(timer.current);
        timer.current = window.setTimeout(() => fetchChats().then(setChats).catch(() => {}), 600);
      })
      // Friend requests and follows: show new requests straight away (RLS only sends you your own rows).
      .on('postgres_changes', { event: '*', schema: 'public', table: 'friend_requests' }, () => {
        fetchRequests().then(setRequests).catch(() => {});
      })
      .on('postgres_changes', { event: '*', schema: 'public', table: 'follows' }, () => {
        fetchFollows().then(setFollows).catch(() => {});
      })
      .subscribe();
    return () => {
      window.clearInterval(every);
      window.removeEventListener('focus', onFocus);
      if (channel) supabase?.removeChannel(channel);
    };
  }, [userId, refresh]);

  const sorted = useMemo(() => (userId ? sortRequests(requests, userId) : { friends: [], incoming: [], sent: [] }), [requests, userId]);
  const unreadChats = userId ? chats.filter((c) => isUnread(c, userId)).length : 0;
  const followMeta = useMemo(() => {
    const following = follows.filter((f) => f.follower_id === userId && f.status === 'accepted').map((f) => f.followee_id);
    const followers = follows.filter((f) => f.followee_id === userId && f.status === 'accepted');
    const followRequests = follows.filter((f) => f.followee_id === userId && f.status === 'pending');
    return { following, followers, followRequests };
  }, [follows, userId]);
  // People you can message or add to groups: friends, plus people you follow who follow you back.
  const contacts = useMemo(() => {
    const out = new Map<string, PublicProfile>();
    for (const f of sorted.friends) out.set(f.profile.id, f.profile);
    const followerIds = new Set(followMeta.followers.map((f) => f.follower_id));
    for (const f of follows) if (f.follower_id === userId && f.status === 'accepted' && followerIds.has(f.followee_id) && f.followee) out.set(f.followee_id, f.followee);
    return [...out.values()].sort((a, b) => a.display_name.localeCompare(b.display_name));
  }, [sorted.friends, followMeta.followers, follows, userId]);
  const requestCount = sorted.incoming.length + followMeta.followRequests.length;

  return {
    requests,
    blocked,
    chats,
    follows,
    ready,
    refresh,
    ...sorted,
    ...followMeta,
    contacts,
    unreadChats,
    requestCount,
    badge: unreadChats + requestCount,
  };
}

export type Social = ReturnType<typeof useSocial>;
