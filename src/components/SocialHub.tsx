import { useEffect, useRef, useState } from 'react';
import Flag from './Flag';
import type { Social } from '../lib/useSocial';
import { findPerson, myFriendCode, prettyCode, removeFriend, type PublicProfile } from '../lib/social';
import {
  addToGroup,
  chatLabel,
  countryChatId,
  createGroup,
  deleteMessage,
  fetchConversation,
  isUnread,
  leaveChat,
  markRead,
  sendMessage,
  startDm,
  timeLabel,
  useMessages,
  type ChatSummary,
} from '../lib/chat';
import { LIVE_LANDS, cityById } from '../data/cities';
import type { Profile } from '../lib/auth';
import { FeedTab, FindPeople, RequestsList } from './Feed';
export { PostCard } from './Feed';
import { Avatar } from './AccountSheet';
import TelegramJoin from './TelegramJoin';
import { TELEGRAM_URL } from '../config/contact';
import { LANDS, landById, landOf } from '../data/lands';
import { TripBubble, PollBubble, SurpriseComposer, collectVotes } from './TripChat';
import { parseMessage } from '../lib/tripShare';
import { t, useLang } from '../i18n';

/** A chat-list preview line in the viewer's language (trip/poll/vote cards are sent in English). */
function previewText(body: string): string {
  const parsed = parseMessage(body);
  if (parsed.kind === 'text') return parsed.text;
  const place = (c: string) => {
    const city = cityById(c);
    return `${city?.name ?? c} ${landById(landOf(city)).flag}`;
  };
  if (parsed.kind === 'trip') return `🎲 ${t('Surprise trip')}: ${place(parsed.trip.c)}`;
  if (parsed.kind === 'poll') return `🗳️ ${t('Vote: where should we go?')} ${parsed.poll.o.map((o) => place(o.c)).join(' / ')}`;
  return `🗳️ ${t('Voted')}`;
}

export type HubTab = 'feed' | 'chats' | 'friends';

interface Props {
  userId: string | null;
  /** Your profile (for the post box). */
  me?: Profile | null;
  social: Social;
  tab: HubTab;
  onTab: (t: HubTab) => void;
  /** An open chat (conversation id), or null for the list. */
  chatId: string | null;
  onChat: (id: string | null) => void;
  onOpenProfile: (id: string) => void;
  onNeedSignIn: (reason: string) => void;
  onClose: () => void;
  /** A trip or vote waiting to be sent: the next chat you pick gets it. */
  share?: { body: string; label: string } | null;
  onShared?: () => void;
  /** Open a city on the map (from a trip card). */
  onOpenCity?: (cityId: string) => void;
}

/** Sabai's social side: the feed, chats (DMs, groups, public country chats) and people (requests, friends, follows). */
export default function SocialHub({ userId, me = null, social, tab, onTab, chatId, onChat, onOpenProfile, onNeedSignIn, onClose, share, onShared, onOpenCity }: Props) {
  useLang();
  const [shareError, setShareError] = useState<string | null>(null);
  // With something to share, opening a chat sends it there first.
  const openChat = async (id: string | null) => {
    if (id && share) {
      try {
        await sendMessage(id, share.body);
        onShared?.();
      } catch (e) {
        setShareError((e as Error).message);
        return;
      }
    }
    onChat(id);
  };
  return (
    <div className="hub" role="dialog" aria-label={t('Social')}>
      {chatId && userId ? (
        <ChatView key={chatId} chatId={chatId} userId={userId} social={social} onBack={() => onChat(null)} onOpenProfile={onOpenProfile} onOpenCity={onOpenCity} />
      ) : (
        <>
          <header className="hub__head">
            <h2>{t('Sabai social')}</h2>
            <button className="card__close" onClick={onClose} aria-label={t('Close')}>
              ×
            </button>
            <nav className="hub__tabs" role="tablist">
              <button role="tab" aria-selected={tab === 'feed'} className={tab === 'feed' ? 'is-on' : ''} onClick={() => onTab('feed')}>
                🏠 {t('Feed')}
              </button>
              <button role="tab" aria-selected={tab === 'chats'} className={tab === 'chats' ? 'is-on' : ''} onClick={() => onTab('chats')}>
                💬 {t('Chats')}{social.unreadChats > 0 && <b className="dot-badge">{social.unreadChats}</b>}
              </button>
              <button role="tab" aria-selected={tab === 'friends'} className={tab === 'friends' ? 'is-on' : ''} onClick={() => onTab('friends')}>
                👥 {t('People')}{social.requestCount > 0 && <b className="dot-badge">{social.requestCount}</b>}
              </button>
            </nav>
          </header>
          <div className="hub__body">
            {tab === 'feed' ? (
              <FeedTab userId={userId} me={me} social={social} onOpenProfile={onOpenProfile} onNeedSignIn={onNeedSignIn} onPeople={() => onTab('friends')} />
            ) : !userId ? (
              <div className="hub__signin">
                <span className="hub__big">{tab === 'chats' ? '💬' : '👥'}</span>
                <h3>{tab === 'chats' ? t('Chat with friends and travellers') : t('Add friends on Sabai')}</h3>
                <p>{t('Sign in to add friends, send messages, make group chats and join the public chats for each country.')}</p>
                <button className="btn btn--sunset" onClick={() => onNeedSignIn(t('Sign in to add friends and chat.'))}>
                  {t('Sign in')}
                </button>
                <TelegramJoin />
              </div>
            ) : tab === 'chats' ? (
              <>
                {share && (
                  <div className="share-banner">
                    <span>
                      📤 {t('Pick a chat to send your {item} to, or make a new group.')
                        .split('{item}')
                        .map((part, i) => (i === 0 ? part : [<strong key={i}>{share.label}</strong>, part]))}
                    </span>
                    <button className="mini-btn" onClick={onShared}>
                      {t('Cancel')}
                    </button>
                  </div>
                )}
                {shareError && <p className="form-error">{shareError}</p>}
                <ChatsTab userId={userId} social={social} onChat={openChat} onFriends={() => onTab('friends')} />
              </>
            ) : (
              <FriendsTab userId={userId} social={social} onOpenProfile={onOpenProfile} onChat={onChat} onNeedSignIn={onNeedSignIn} />
            )}
          </div>
        </>
      )}
    </div>
  );
}

/* ---------------------------------- Chats --------------------------------- */

function ChatsTab({ userId, social, onChat, onFriends }: { userId: string; social: Social; onChat: (id: string) => void; onFriends: () => void }) {
  useLang();
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [newGroup, setNewGroup] = useState<false | 'dm' | 'group'>(false);

  async function openCountry(id: string) {
    setBusy(true);
    setError(null);
    try {
      onChat(await countryChatId(id));
    } catch (e) {
      setError((e as Error).message);
    } finally {
      setBusy(false);
    }
  }

  if (newGroup === 'dm') return <NewMessage social={social} onCancel={() => setNewGroup(false)} onOpen={(id) => onChat(id)} />;
  if (newGroup) return <NewGroup social={social} onCancel={() => setNewGroup(false)} onCreated={(id) => onChat(id)} />;

  return (
    <>
      {LANDS.filter((l) => LIVE_LANDS.has(l.id)).map((l) => (
        <button key={l.id} className="public-chat" onClick={() => openCountry(l.id)} disabled={busy}>
          <Flag emoji={l.flag} size={30} className="public-chat__flag" />
          <span className="public-chat__text">
            <strong>{t('{country} public chat', { country: t(l.name) })}</strong>
            <small>{t('Everyone on Sabai in {place}. Ask questions, find people to go out with.', { place: l.id === 'uk' ? t('the UK') : t(l.name) })}</small>
          </span>
          <span aria-hidden="true">›</span>
        </button>
      ))}
      {error && <p className="form-error">{error}</p>}

      <div className="hub__row">
        <h3 className="section__title">{t('Your chats')}</h3>
        <span className="hub__row-btns">
          <button className="mini-btn mini-btn--go" onClick={() => (social.contacts.length ? setNewGroup('dm') : onFriends())}>
            ✉️ {t('New message')}
          </button>
          <button className="mini-btn" onClick={() => (social.contacts.length ? setNewGroup('group') : onFriends())}>
            ＋ {t('New group')}
          </button>
        </span>
      </div>
      {social.chats.length === 0 ? (
        <div className="hub__empty">
          <p>{t('No chats yet. Add friends or follow people who follow you back, then message them or make a group.')}</p>
          <button className="btn btn--ghost" onClick={onFriends}>
            👥 {t('Find people')}
          </button>
        </div>
      ) : (
        <ul className="chat-list">
          {social.chats.map((c) => (
            <ChatRow key={c.id} chat={c} userId={userId} onOpen={() => onChat(c.id)} />
          ))}
        </ul>
      )}
      <TelegramJoin small label={t('Sabai Paradise on Telegram')} />
    </>
  );
}

function ChatRow({ chat, userId, onOpen }: { chat: ChatSummary; userId: string; onOpen: () => void }) {
  useLang();
  const { title, others } = chatLabel(chat, userId);
  const unread = isUnread(chat, userId);
  const sender = chat.last_sender === userId ? `${t('You')}: ` : chat.kind === 'group' ? `${(chat.members ?? []).find((m) => m.id === chat.last_sender)?.display_name ?? ''}: ` : '';
  return (
    <li>
      <button className={`chat-row ${unread ? 'is-unread' : ''}`} onClick={onOpen}>
        {chat.kind === 'group' ? (
          <span className="group-avatar">
            {others.slice(0, 2).map((o) => (
              <Avatar key={o.id} profile={o} size={30} />
            ))}
          </span>
        ) : (
          <Avatar profile={others[0] ?? null} size={46} />
        )}
        <span className="chat-row__text">
          <strong>
            {chat.kind === 'group' && '👥 '}
            {title}
          </strong>
          <small>{chat.last_body ? `${sender}${previewText(chat.last_body)}` : `${t('Say hi')} 👋`}</small>
        </span>
        <span className="chat-row__meta">
          {chat.last_body && <small>{timeLabel(chat.last_message_at)}</small>}
          {unread && <b className="unread-dot" aria-label={t('Unread')} />}
        </span>
      </button>
    </li>
  );
}

function NewMessage({ social, onCancel, onOpen }: { social: Social; onCancel: () => void; onOpen: (id: string) => void }) {
  useLang();
  const [busy, setBusy] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  async function open(id: string) {
    setBusy(id);
    setError(null);
    try {
      onOpen(await startDm(id));
    } catch (e) {
      setError((e as Error).message);
      setBusy(null);
    }
  }
  return (
    <div className="new-group">
      <button className="link-btn" onClick={onCancel}>
        ‹ {t('Back')}
      </button>
      <h3>{t('New message')}</h3>
      <p className="fine-print">{t('You can message friends, and people you follow who follow you back.')}</p>
      <ul className="friend-list">
        {social.contacts.map((f) => (
          <li key={f.id}>
            <button className="person-row" disabled={busy === f.id} onClick={() => open(f.id)}>
              <Avatar profile={f} size={40} />
              <span>
                <strong>{f.display_name}</strong>
                {f.username && <small>@{f.username}</small>}
              </span>
              <span className="mini-btn mini-btn--go">💬</span>
            </button>
          </li>
        ))}
      </ul>
      {error && <p className="form-error">{error}</p>}
    </div>
  );
}

function NewGroup({ social, onCancel, onCreated }: { social: Social; onCancel: () => void; onCreated: (id: string) => void }) {
  useLang();
  const [title, setTitle] = useState('');
  const [picked, setPicked] = useState<string[]>([]);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function create() {
    if (!picked.length) return setError(t('Pick at least one person.'));
    setBusy(true);
    setError(null);
    try {
      const names = social.contacts.filter((f) => picked.includes(f.id)).map((f) => f.display_name);
      const id = await createGroup(title.trim() || names.slice(0, 3).join(', '), picked);
      await social.refresh();
      onCreated(id);
    } catch (e) {
      setError((e as Error).message);
      setBusy(false);
    }
  }

  return (
    <div className="new-group">
      <button className="link-btn" onClick={onCancel}>
        ‹ {t('Back')}
      </button>
      <h3>{t('New group chat')}</h3>
      <label htmlFor="ng-title">{t('Group name')}</label>
      <input id="ng-title" maxLength={60} placeholder={t('e.g. Patong Saturday crew')} value={title} onChange={(e) => setTitle(e.target.value)} />
      <label>{t('Add people ({n})', { n: picked.length })}</label>
      <ul className="pick-list">
        {social.contacts.map((f) => (
          <li key={f.id}>
            <label className={picked.includes(f.id) ? 'is-on' : ''}>
              <input type="checkbox" checked={picked.includes(f.id)} onChange={(e) => setPicked((p) => (e.target.checked ? [...p, f.id] : p.filter((x) => x !== f.id)))} />
              <Avatar profile={f} size={34} />
              <span>
                {f.display_name}
                {f.username && <small>@{f.username}</small>}
              </span>
            </label>
          </li>
        ))}
      </ul>
      {error && <p className="form-error">{error}</p>}
      <button className="btn btn--sunset" disabled={busy} onClick={create}>
        {busy ? t('Making group…') : `${t('Make group')} 👥`}
      </button>
    </div>
  );
}

function ChatView({ chatId, userId, social, onBack, onOpenProfile, onOpenCity }: { chatId: string; userId: string; social: Social; onBack: () => void; onOpenProfile: (id: string) => void; onOpenCity?: (cityId: string) => void }) {
  useLang();
  const [conv, setConv] = useState<Awaited<ReturnType<typeof fetchConversation>> | null>(null);
  const [convError, setConvError] = useState<string | null>(null);
  const { messages, status, hasMore, loadOlder, addLocal, removeLocal } = useMessages(chatId);
  const [text, setText] = useState('');
  const [sending, setSending] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [picked, setPicked] = useState<number | null>(null);
  const [menu, setMenu] = useState(false);
  const [adding, setAdding] = useState(false);
  const listRef = useRef<HTMLDivElement>(null);
  const atBottom = useRef(true);
  const people = useRef(new Map<string, PublicProfile>());

  useEffect(() => {
    fetchConversation(chatId)
      .then(setConv)
      .catch((e) => setConvError((e as Error).message));
  }, [chatId]);

  // People we know about (members, friends) for names/avatars; strangers in the public chat get looked up.
  for (const m of conv?.members ?? []) people.current.set(m.id, m);
  for (const f of social.friends) people.current.set(f.profile.id, f.profile);
  const [, force] = useState(0);
  useEffect(() => {
    const missing = [...new Set(messages.map((m) => m.sender_id))].filter((id) => !people.current.has(id));
    if (!missing.length) return;
    import('../lib/supabase').then(({ supabase }) =>
      supabase
        ?.from('profiles')
        .select('id,display_name,avatar_url,username')
        .in('id', missing)
        .then(({ data }) => {
          for (const p of (data ?? []) as PublicProfile[]) people.current.set(p.id, p);
          force((n) => n + 1);
        }),
    );
  }, [messages]);

  // Stick to the bottom as messages arrive; mark as read.
  useEffect(() => {
    const el = listRef.current;
    if (el && atBottom.current) el.scrollTop = el.scrollHeight;
    if (conv && conv.kind !== 'country') markRead(chatId, userId).then(() => social.refresh());
    // eslint-disable-next-line react-hooks/exhaustive-deps -- only when messages change
  }, [messages.length, conv]);

  async function send(e: React.FormEvent) {
    e.preventDefault();
    if (!text.trim()) return;
    setSending(true);
    setError(null);
    try {
      atBottom.current = true;
      addLocal(await sendMessage(chatId, text));
      setText('');
    } catch (err) {
      setError((err as Error).message);
    } finally {
      setSending(false);
    }
  }

  const blocked = new Set(social.blocked);
  const votes = collectVotes(messages.filter((m) => !blocked.has(m.sender_id)));
  async function post(body: string) {
    setError(null);
    try {
      atBottom.current = true;
      addLocal(await sendMessage(chatId, body));
    } catch (err) {
      setError((err as Error).message);
    }
  }
  const isCountry = conv?.kind === 'country';
  const chatLand = landById(conv?.country_id);
  const inLand = chatLand.id === 'uk' ? t('the UK') : t(chatLand.name);
  const label = conv ? (isCountry ? { title: t('{country} public chat', { country: t(chatLand.name) }), others: [] } : chatLabel(conv, userId)) : { title: t('Chat'), others: [] };
  const other = conv?.kind === 'dm' ? label.others[0] : null;

  return (
    <div className="chat">
      <header className="chat__head">
        <button className="chat__back" onClick={onBack} aria-label={t('Back to chats')}>
          ‹
        </button>
        <button className="chat__who" onClick={() => other && onOpenProfile(other.id)} disabled={!other}>
          {isCountry ? <Flag emoji={chatLand.flag} size={26} className="chat__flag" /> : other ? <Avatar profile={other} size={36} /> : <span className="chat__flag">👥</span>}
          <span>
            <strong>{label.title}</strong>
            <small>{isCountry ? t('Public · everyone in {place}', { place: inLand }) : conv?.kind === 'group' ? t('{n} people', { n: conv.members?.length ?? 0 }) : other?.username ? `@${other.username}` : t('Friend')}</small>
          </span>
        </button>
        {conv && !isCountry && (
          <button className="chat__menu-btn" onClick={() => setMenu((m) => !m)} aria-label={t('Chat options')}>
            ⋯
          </button>
        )}
        {menu && conv && (
          <div className="chat__menu">
            {conv.kind === 'group' && (
              <button onClick={() => (setAdding(true), setMenu(false))}>➕ {t('Add friends')}</button>
            )}
            {conv.kind === 'group' &&
              (conv.members ?? []).map((m) => (
                <button key={m.id} onClick={() => onOpenProfile(m.id)}>
                  👤 {m.display_name}
                </button>
              ))}
            {other && <button onClick={() => onOpenProfile(other.id)}>👤 {t('View profile')}</button>}
            <button
              className="danger"
              onClick={() => {
                if (!window.confirm(conv.kind === 'group' ? t('Leave this group?') : t('Remove this chat from your list?'))) return;
                leaveChat(chatId, userId).then(() => social.refresh().then(onBack));
              }}
            >
              {conv.kind === 'group' ? `🚪 ${t('Leave group')}` : `🗑️ ${t('Delete chat')}`}
            </button>
          </div>
        )}
      </header>

      {adding && conv && (
        <AddToGroup
          conv={conv}
          social={social}
          onDone={() => {
            setAdding(false);
            fetchConversation(chatId).then(setConv);
          }}
        />
      )}

      <div
        className="chat__list"
        ref={listRef}
        onScroll={(e) => {
          const el = e.currentTarget;
          atBottom.current = el.scrollHeight - el.scrollTop - el.clientHeight < 60;
        }}
      >
        {isCountry && (
          <p className="chat__notice">
            {t('Be kind and stay safe: meet in busy public places and never share your address. See something wrong?')}{' '}
            <a href={TELEGRAM_URL} target="_blank" rel="noreferrer">
              {t('Tell us on Telegram')}
            </a>
            .
          </p>
        )}
        {convError && <p className="form-error">{convError}</p>}
        {hasMore && messages.length >= 60 && (
          <button className="mini-btn chat__older" onClick={() => ((atBottom.current = false), loadOlder())}>
            {t('Load older messages')}
          </button>
        )}
        {status === 'loading' && <p className="chat__empty">{t('Loading…')}</p>}
        {status === 'ready' && messages.length === 0 && <p className="chat__empty">{t('No messages yet. Say hi')} 👋</p>}
        {messages
          .filter((m) => !blocked.has(m.sender_id) && parseMessage(m.body).kind !== 'vote')
          .map((m, i, all) => {
            const mine = m.sender_id === userId;
            const parsed = parseMessage(m.body);
            const p = people.current.get(m.sender_id) ?? null;
            const showName = !mine && conv?.kind !== 'dm' && all[i - 1]?.sender_id !== m.sender_id;
            return (
              <div key={m.id} className={`msg ${mine ? 'msg--mine' : ''}`}>
                {!mine && conv?.kind !== 'dm' && (
                  <button className="msg__avatar" onClick={() => onOpenProfile(m.sender_id)} aria-label={t('{name}’s profile', { name: p?.display_name ?? t('Someone') })} style={{ visibility: showName ? 'visible' : 'hidden' }}>
                    <Avatar profile={p} size={28} />
                  </button>
                )}
                <div className="msg__bubble" onClick={() => setPicked(picked === m.id ? null : m.id)}>
                  {showName && (
                    <button className="msg__name" onClick={() => onOpenProfile(m.sender_id)}>
                      {p?.display_name ?? '…'}
                    </button>
                  )}
                  {parsed.kind === 'trip' ? (
                    <TripBubble trip={parsed.trip} onOpenCity={onOpenCity} />
                  ) : parsed.kind === 'poll' ? (
                    <PollBubble poll={parsed.poll} votes={votes.get(parsed.poll.id)} me={userId} people={people.current} onVote={post} onOpenCity={onOpenCity} />
                  ) : (
                    <span className="msg__body">{m.body}</span>
                  )}
                  <small className="msg__time">{timeLabel(m.created_at)}</small>
                  {mine && picked === m.id && (
                    <button
                      className="msg__delete"
                      onClick={(e) => {
                        e.stopPropagation();
                        deleteMessage(m.id).then(() => removeLocal(m.id));
                      }}
                    >
                      {t('Delete')}
                    </button>
                  )}
                </div>
              </div>
            );
          })}
      </div>

      <form className="chat__composer" onSubmit={send}>
        {!isCountry && <SurpriseComposer onPost={post} />}
        <textarea
          rows={1}
          maxLength={1000}
          placeholder={isCountry ? t('Message everyone in {place}…', { place: inLand }) : t('Message…')}
          value={text}
          onChange={(e) => setText(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === 'Enter' && !e.shiftKey && !('ontouchstart' in window)) {
              e.preventDefault();
              e.currentTarget.form?.requestSubmit();
            }
          }}
        />
        <button className="chat__send" type="submit" disabled={sending || !text.trim()} aria-label={t('Send')}>
          ➤
        </button>
      </form>
      {error && <p className="form-error chat__error">{error}</p>}
    </div>
  );
}

function AddToGroup({ conv, social, onDone }: { conv: { id: string; members: PublicProfile[] | null }; social: Social; onDone: () => void }) {
  useLang();
  const inGroup = new Set((conv.members ?? []).map((m) => m.id));
  const options = social.contacts.filter((f) => !inGroup.has(f.id));
  const [picked, setPicked] = useState<string[]>([]);
  const [error, setError] = useState<string | null>(null);
  return (
    <div className="chat__add">
      {options.length === 0 ? (
        <p>{t('Everyone you can add is already in this group.')}</p>
      ) : (
        <ul className="pick-list">
          {options.map((f) => (
            <li key={f.id}>
              <label className={picked.includes(f.id) ? 'is-on' : ''}>
                <input type="checkbox" checked={picked.includes(f.id)} onChange={(e) => setPicked((p) => (e.target.checked ? [...p, f.id] : p.filter((x) => x !== f.id)))} />
                <Avatar profile={f} size={30} />
                <span>{f.display_name}</span>
              </label>
            </li>
          ))}
        </ul>
      )}
      {error && <p className="form-error">{error}</p>}
      <div className="two-btns">
        <button
          className="btn btn--sunset"
          disabled={!picked.length}
          onClick={() =>
            addToGroup(conv.id, picked)
              .then(onDone)
              .catch((e) => setError((e as Error).message))
          }
        >
          {t('Add')} {picked.length || ''}
        </button>
        <button className="btn btn--ghost" onClick={onDone}>
          {t('Cancel')}
        </button>
      </div>
    </div>
  );
}

/* --------------------------------- Friends -------------------------------- */

function FriendsTab({ userId, social, onOpenProfile, onChat, onNeedSignIn }: { userId: string; social: Social; onOpenProfile: (id: string) => void; onChat: (id: string) => void; onNeedSignIn: (reason: string) => void }) {
  useLang();
  const [query, setQuery] = useState('');
  const [found, setFound] = useState<PublicProfile | null | 'none' | 'searching'>(null);
  const [code, setCode] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    myFriendCode().then(setCode);
  }, []);

  async function search(e: React.FormEvent) {
    e.preventDefault();
    if (!query.trim()) return;
    setFound('searching');
    const p = await findPerson(query).catch(() => null);
    setFound(p && p.id !== userId ? p : 'none');
  }

  async function message(id: string) {
    try {
      onChat(await startDm(id));
    } catch (e) {
      setError((e as Error).message);
    }
  }

  return (
    <>
      <RequestsList userId={userId} social={social} onOpenProfile={onOpenProfile} compact />
      <form className="find-friend" onSubmit={search}>
        <label htmlFor="ff-q">{t('Add a friend')}</label>
        <div className="find-friend__row">
          <input id="ff-q" placeholder={t('@username or friend code')} autoCapitalize="none" autoCorrect="off" spellCheck={false} value={query} onChange={(e) => setQuery(e.target.value)} />
          <button className="btn btn--sunset" type="submit">
            {t('Find')}
          </button>
        </div>
        {found === 'searching' && <p className="find-friend__note">{t('Looking…')}</p>}
        {found === 'none' && <p className="find-friend__note">{t('No one found. Check the @username or code, or tap people in a plan’s “going” list.')}</p>}
        {found && typeof found === 'object' && (
          <button type="button" className="person-row" onClick={() => onOpenProfile(found.id)}>
            <Avatar profile={found} size={44} />
            <span>
              <strong>{found.display_name}</strong>
              {found.username && <small>@{found.username}</small>}
            </span>
            <span className="mini-btn">{t('Open profile')} ›</span>
          </button>
        )}
      </form>

      <div className="my-code">
        <span>
          <small>{t('Your friend code')}</small>
          <strong>{code ? prettyCode(code) : '…'}</strong>
        </span>
        {code && (
          <button
            className="mini-btn"
            onClick={() =>
              navigator.clipboard
                ?.writeText(code)
                .then(() => (setCopied(true), window.setTimeout(() => setCopied(false), 2000)))
                .catch(() => {})
            }
          >
            {copied ? `✓ ${t('Copied')}` : t('Copy')}
          </button>
        )}
        <button className="mini-btn" onClick={() => onOpenProfile(userId)}>
          {t('My profile')}
        </button>
      </div>

      <section className="section">
        <h3 className="section__title">👥 {t('Friends ({n})', { n: social.friends.length })}</h3>
        {social.friends.length === 0 ? (
          <p className="profile__empty">{t('No friends yet. Share your @username or friend code, or join a plan and add the people you meet.')}</p>
        ) : (
          <ul className="friend-list">
            {social.friends.map(({ profile: f }) => (
              <li key={f.id}>
                <button className="person-row" onClick={() => onOpenProfile(f.id)}>
                  <Avatar profile={f} size={40} />
                  <span>
                    <strong>{f.display_name}</strong>
                    {f.username && <small>@{f.username}</small>}
                  </span>
                </button>
                <button className="mini-btn" onClick={() => message(f.id)}>
                  💬
                </button>
              </li>
            ))}
          </ul>
        )}
        {error && <p className="form-error">{error}</p>}
      </section>

      {social.sent.length > 0 && (
        <section className="section">
          <h3 className="section__title">⏳ {t('Sent requests')}</h3>
          <ul className="req-list">
            {social.sent.map((r) => (
              <li key={r.id} className="req">
                <button className="person-row" onClick={() => r.to && onOpenProfile(r.to.id)}>
                  <Avatar profile={r.to} size={36} />
                  <span>
                    <strong>{r.to?.display_name}</strong>
                    <small>{t('Waiting for them to accept')}</small>
                  </span>
                </button>
                {r.reply && (
                  <p className="request-reply">
                    <strong>{t('They replied:')}</strong> {r.reply}
                  </p>
                )}
                <button className="link-btn" onClick={() => removeFriend(r.id).then(social.refresh)}>
                  {t('Cancel')}
                </button>
              </li>
            ))}
          </ul>
        </section>
      )}
      <FindPeople userId={userId} social={social} onOpenProfile={onOpenProfile} onNeedSignIn={onNeedSignIn} />
      <TelegramJoin small label={t('Sabai Paradise on Telegram')} />
    </>
  );
}
