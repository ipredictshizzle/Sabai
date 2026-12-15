// Chats: private messages between friends, group chats and one public chat per country.
// New messages arrive live through Supabase Realtime.

import { useEffect, useRef, useState } from 'react';
import { supabase } from './supabase';
import type { PublicProfile } from './social';
import { dateLocale, t } from '../i18n';

export interface ChatSummary {
  id: string;
  kind: 'dm' | 'group' | 'country';
  title: string | null;
  last_message_at: string;
  last_read_at: string;
  last_body: string | null;
  last_sender: string | null;
  members: PublicProfile[] | null;
}

export interface Message {
  id: number;
  conversation_id: string;
  sender_id: string;
  body: string;
  created_at: string;
}

function db() {
  if (!supabase) throw new Error(t('Chat is not available right now.'));
  return supabase;
}

export async function fetchChats(): Promise<ChatSummary[]> {
  if (!supabase) return [];
  const { data, error } = await supabase.rpc('my_chats');
  if (error) throw new Error(t('Could not load your chats.'));
  return (data ?? []) as ChatSummary[];
}

export function isUnread(c: ChatSummary, me: string) {
  return c.last_sender !== me && c.last_body != null && c.last_message_at > c.last_read_at;
}

/** Title and picture for a chat, from your point of view. */
export function chatLabel(c: Pick<ChatSummary, 'kind' | 'title' | 'members'>, me: string): { title: string; others: PublicProfile[] } {
  const others = (c.members ?? []).filter((m) => m.id !== me);
  if (c.kind === 'group') return { title: c.title ?? others.map((o) => o.display_name).join(', '), others };
  return { title: others[0]?.display_name ?? t('Chat'), others };
}

export async function startDm(friendId: string): Promise<string> {
  const { data, error } = await db().rpc('start_dm', { other: friendId });
  if (error) throw new Error(/friends/i.test(error.message) ? t('You can only message friends.') : t('Could not open the chat.'));
  return data as string;
}

export async function createGroup(title: string, memberIds: string[]): Promise<string> {
  const { data, error } = await db().rpc('create_group', { group_title: title, member_ids: memberIds });
  if (error) throw new Error(error.message.includes('friends') ? error.message : t('Could not make the group.'));
  return data as string;
}

export async function addToGroup(conv: string, memberIds: string[]) {
  const { error } = await db().rpc('add_to_group', { conv, member_ids: memberIds });
  if (error) throw new Error(t('Could not add them to the group.'));
}

export async function countryChatId(country: string): Promise<string> {
  const { data, error } = await db().rpc('country_chat', { country });
  if (error) throw new Error(t('Could not open the public chat.'));
  return data as string;
}

export async function fetchConversation(id: string): Promise<Pick<ChatSummary, 'id' | 'kind' | 'title' | 'members'> & { country_id: string | null }> {
  const { data, error } = await db()
    .from('conversations')
    .select('id,kind,title,country_id,conversation_members(profile:profiles(id,display_name,avatar_url,username))')
    .eq('id', id)
    .single();
  if (error || !data) throw new Error(t('Could not open this chat.'));
  const d = data as unknown as { id: string; kind: ChatSummary['kind']; title: string | null; country_id: string | null; conversation_members: { profile: PublicProfile }[] };
  return { id: d.id, kind: d.kind, title: d.title, country_id: d.country_id, members: d.conversation_members.map((m) => m.profile) };
}

export async function fetchMessages(conv: string, before?: number): Promise<Message[]> {
  let q = db().from('messages').select('id,conversation_id,sender_id,body,created_at').eq('conversation_id', conv).order('id', { ascending: false }).limit(60);
  if (before) q = q.lt('id', before);
  const { data, error } = await q;
  if (error) throw new Error(t('Could not load messages.'));
  return ((data ?? []) as Message[]).reverse();
}

export async function sendMessage(conv: string, body: string): Promise<Message> {
  const text = body.trim().slice(0, 1000);
  const { data, error } = await db().from('messages').insert({ conversation_id: conv, body: text }).select('id,conversation_id,sender_id,body,created_at').single();
  if (error) throw new Error(/row-level/i.test(error.message) ? t('You can’t send messages here (you need to be friends).') : t('Message not sent. Please try again.'));
  return data as Message;
}

export async function deleteMessage(id: number) {
  const { error } = await db().from('messages').delete().eq('id', id);
  if (error) throw new Error(t('Could not delete the message.'));
}

export async function markRead(conv: string, me: string) {
  if (!supabase) return;
  await supabase.from('conversation_members').update({ last_read_at: new Date().toISOString() }).eq('conversation_id', conv).eq('user_id', me);
}

export async function leaveChat(conv: string, me: string) {
  const { error } = await db().from('conversation_members').delete().eq('conversation_id', conv).eq('user_id', me);
  if (error) throw new Error(t('Could not leave the chat.'));
}

/** Live messages for one chat (plus older ones when you scroll up). */
export function useMessages(conv: string | null) {
  const [messages, setMessages] = useState<Message[]>([]);
  const [status, setStatus] = useState<'loading' | 'ready' | 'error'>('loading');
  const [hasMore, setHasMore] = useState(true);
  const convRef = useRef(conv);
  convRef.current = conv;

  useEffect(() => {
    if (!conv || !supabase) return;
    let alive = true;
    setMessages([]);
    setStatus('loading');
    fetchMessages(conv)
      .then((m) => {
        if (!alive) return;
        setMessages(m);
        setHasMore(m.length === 60);
        setStatus('ready');
      })
      .catch(() => alive && setStatus('error'));
    const channel = supabase
      .channel(`chat:${conv}`)
      .on('postgres_changes', { event: 'INSERT', schema: 'public', table: 'messages', filter: `conversation_id=eq.${conv}` }, (p) => {
        const m = p.new as Message;
        setMessages((cur) => (cur.some((x) => x.id === m.id) ? cur : [...cur, m]));
      })
      .on('postgres_changes', { event: 'DELETE', schema: 'public', table: 'messages' }, (p) => {
        const id = (p.old as { id?: number }).id;
        if (id) setMessages((cur) => cur.filter((x) => x.id !== id));
      })
      .subscribe();
    return () => {
      alive = false;
      supabase?.removeChannel(channel);
    };
  }, [conv]);

  async function loadOlder() {
    if (!conv || !messages.length) return;
    const older = await fetchMessages(conv, messages[0].id);
    if (convRef.current !== conv) return;
    setHasMore(older.length === 60);
    setMessages((cur) => [...older, ...cur]);
  }

  function addLocal(m: Message) {
    setMessages((cur) => (cur.some((x) => x.id === m.id) ? cur : [...cur, m]));
  }
  function removeLocal(id: number) {
    setMessages((cur) => cur.filter((x) => x.id !== id));
  }

  return { messages, status, hasMore, loadOlder, addLocal, removeLocal };
}

export function timeLabel(iso: string) {
  const d = new Date(iso);
  const now = new Date();
  const loc = dateLocale();
  const time = d.toLocaleTimeString(loc, { hour: 'numeric', minute: '2-digit' });
  return d.toDateString() === now.toDateString() ? time : `${d.toLocaleDateString(loc, { day: 'numeric', month: 'short' })} ${time}`;
}
