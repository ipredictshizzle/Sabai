import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { supabase } from './supabase';
import { fetchBlocked, fetchRequests, sortRequests, type FriendRequest } from './social';
import { fetchChats, isUnread, type ChatSummary } from './chat';

/** Your friends, requests, blocks and chats, kept fresh (live on new messages, every 30s otherwise). */
export function useSocial(userId: string | null) {
  const [requests, setRequests] = useState<FriendRequest[]>([]);
  const [blocked, setBlocked] = useState<string[]>([]);
  const [chats, setChats] = useState<ChatSummary[]>([]);
  const [ready, setReady] = useState(false);
  const timer = useRef<number | null>(null);

  const refresh = useCallback(async () => {
    if (!userId) return;
    const [r, b, c] = await Promise.all([fetchRequests().catch(() => null), fetchBlocked().catch(() => null), fetchChats().catch(() => null)]);
    if (r) setRequests(r);
    if (b) setBlocked(b);
    if (c) setChats(c);
    setReady(true);
  }, [userId]);

  useEffect(() => {
    if (!userId) {
      setRequests([]);
      setBlocked([]);
      setChats([]);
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
      .subscribe();
    return () => {
      window.clearInterval(every);
      window.removeEventListener('focus', onFocus);
      if (channel) supabase?.removeChannel(channel);
    };
  }, [userId, refresh]);

  const sorted = useMemo(() => (userId ? sortRequests(requests, userId) : { friends: [], incoming: [], sent: [] }), [requests, userId]);
  const unreadChats = userId ? chats.filter((c) => isUnread(c, userId)).length : 0;

  return { requests, blocked, chats, ready, refresh, ...sorted, unreadChats, badge: unreadChats + sorted.incoming.length };
}

export type Social = ReturnType<typeof useSocial>;
