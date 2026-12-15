import { useEffect, useRef, useState } from 'react';
import Flag from './Flag';
import type { Social } from '../lib/useSocial';
import { answerRequest, findPerson, myFriendCode, prettyCode, removeFriend, replyToRequest, type FriendRequest, type PublicProfile } from '../lib/social';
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
import { createPost, deletePost, fetchPosts, setLike, type Post } from '../lib/posts';
import { CITIES, LIVE_LANDS, cityOfZone, townsOf, zoneById } from '../data/cities';
import { Avatar } from './AccountSheet';
import TelegramJoin from './TelegramJoin';
import { TELEGRAM_URL, reportUrl } from '../config/contact';
import { LANDS, landById } from '../data/lands';
import { TripBubble, PollBubble, SurpriseComposer, collectVotes } from './TripChat';
import { parseMessage } from '../lib/tripShare';

export type HubTab = 'chats' | 'friends' | 'photos';

interface Props {
  userId: string | null;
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

/** Sabai's social side: chats (friends, groups, public country chat), friends and photos. */
export default function SocialHub({ userId, social, tab, onTab, chatId, onChat, onOpenProfile, onNeedSignIn, onClose, share, onShared, onOpenCity }: Props) {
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
    <div className="hub" role="dialog" aria-label="Social">
      {chatId && userId ? (
        <ChatView key={chatId} chatId={chatId} userId={userId} social={social} onBack={() => onChat(null)} onOpenProfile={onOpenProfile} onOpenCity={onOpenCity} />
      ) : (
        <>
          <header className="hub__head">
            <h2>Sabai social</h2>
            <button className="card__close" onClick={onClose} aria-label="Close">
              ×
            </button>
            <nav className="hub__tabs" role="tablist">
              <button role="tab" aria-selected={tab === 'chats'} className={tab === 'chats' ? 'is-on' : ''} onClick={() => onTab('chats')}>
                💬 Chats{social.unreadChats > 0 && <b className="dot-badge">{social.unreadChats}</b>}
              </button>
              <button role="tab" aria-selected={tab === 'friends'} className={tab === 'friends' ? 'is-on' : ''} onClick={() => onTab('friends')}>
                👥 Friends{social.incoming.length > 0 && <b className="dot-badge">{social.incoming.length}</b>}
              </button>
              <button role="tab" aria-selected={tab === 'photos'} className={tab === 'photos' ? 'is-on' : ''} onClick={() => onTab('photos')}>
                📸 Photos
              </button>
            </nav>
          </header>
          <div className="hub__body">
            {tab === 'photos' ? (
              <PhotosTab userId={userId} onOpenProfile={onOpenProfile} onNeedSignIn={onNeedSignIn} />
            ) : !userId ? (
              <div className="hub__signin">
                <span className="hub__big">{tab === 'chats' ? '💬' : '👥'}</span>
                <h3>{tab === 'chats' ? 'Chat with friends and travellers' : 'Add friends on Sabai'}</h3>
                <p>Sign in to add friends, send messages, make group chats and join the public chats for each country.</p>
                <button className="btn btn--sunset" onClick={() => onNeedSignIn('Sign in to add friends and chat.')}>
                  Sign in
                </button>
                <TelegramJoin />
              </div>
            ) : tab === 'chats' ? (
              <>
                {share && (
                  <div className="share-banner">
                    <span>
                      📤 Pick a chat to send your <strong>{share.label}</strong> to, or make a new group.
                    </span>
                    <button className="mini-btn" onClick={onShared}>
                      Cancel
                    </button>
                  </div>
                )}
                {shareError && <p className="form-error">{shareError}</p>}
                <ChatsTab userId={userId} social={social} onChat={openChat} onFriends={() => onTab('friends')} />
              </>
            ) : (
              <FriendsTab userId={userId} social={social} onOpenProfile={onOpenProfile} onChat={onChat} />
            )}
          </div>
        </>
      )}
    </div>
  );
}

/* ---------------------------------- Chats --------------------------------- */

function ChatsTab({ userId, social, onChat, onFriends }: { userId: string; social: Social; onChat: (id: string) => void; onFriends: () => void }) {
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [newGroup, setNewGroup] = useState(false);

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

  if (newGroup) return <NewGroup social={social} onCancel={() => setNewGroup(false)} onCreated={(id) => onChat(id)} />;

  return (
    <>
      {LANDS.filter((l) => LIVE_LANDS.has(l.id)).map((l) => (
        <button key={l.id} className="public-chat" onClick={() => openCountry(l.id)} disabled={busy}>
          <Flag emoji={l.flag} size={30} className="public-chat__flag" />
          <span className="public-chat__text">
            <strong>{l.name} public chat</strong>
            <small>Everyone on Sabai in {l.id === 'uk' ? 'the UK' : l.name}. Ask questions, find people to go out with.</small>
          </span>
          <span aria-hidden="true">›</span>
        </button>
      ))}
      {error && <p className="form-error">{error}</p>}

      <div className="hub__row">
        <h3 className="section__title">Your chats</h3>
        <button className="mini-btn" onClick={() => (social.friends.length ? setNewGroup(true) : onFriends())}>
          ＋ New group
        </button>
      </div>
      {social.chats.length === 0 ? (
        <div className="hub__empty">
          <p>No chats yet. Add friends, then tap 💬 Message on their profile, or make a group.</p>
          <button className="btn btn--ghost" onClick={onFriends}>
            👥 Find friends
          </button>
        </div>
      ) : (
        <ul className="chat-list">
          {social.chats.map((c) => (
            <ChatRow key={c.id} chat={c} userId={userId} onOpen={() => onChat(c.id)} />
          ))}
        </ul>
      )}
      <TelegramJoin small label="Sabai Paradise on Telegram" />
    </>
  );
}

function ChatRow({ chat, userId, onOpen }: { chat: ChatSummary; userId: string; onOpen: () => void }) {
  const { title, others } = chatLabel(chat, userId);
  const unread = isUnread(chat, userId);
  const sender = chat.last_sender === userId ? 'You: ' : chat.kind === 'group' ? `${(chat.members ?? []).find((m) => m.id === chat.last_sender)?.display_name ?? ''}: ` : '';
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
          <small>{chat.last_body ? `${sender}${parseMessage(chat.last_body).text}` : 'Say hi 👋'}</small>
        </span>
        <span className="chat-row__meta">
          {chat.last_body && <small>{timeLabel(chat.last_message_at)}</small>}
          {unread && <b className="unread-dot" aria-label="Unread" />}
        </span>
      </button>
    </li>
  );
}

function NewGroup({ social, onCancel, onCreated }: { social: Social; onCancel: () => void; onCreated: (id: string) => void }) {
  const [title, setTitle] = useState('');
  const [picked, setPicked] = useState<string[]>([]);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function create() {
    if (!picked.length) return setError('Pick at least one friend.');
    setBusy(true);
    setError(null);
    try {
      const names = social.friends.filter((f) => picked.includes(f.profile.id)).map((f) => f.profile.display_name);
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
        ‹ Back
      </button>
      <h3>New group chat</h3>
      <label htmlFor="ng-title">Group name</label>
      <input id="ng-title" maxLength={60} placeholder="e.g. Patong Saturday crew" value={title} onChange={(e) => setTitle(e.target.value)} />
      <label>Add friends ({picked.length})</label>
      <ul className="pick-list">
        {social.friends.map(({ profile: f }) => (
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
        {busy ? 'Making group…' : 'Make group 👥'}
      </button>
    </div>
  );
}

function ChatView({ chatId, userId, social, onBack, onOpenProfile, onOpenCity }: { chatId: string; userId: string; social: Social; onBack: () => void; onOpenProfile: (id: string) => void; onOpenCity?: (cityId: string) => void }) {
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
  const inLand = chatLand.id === 'uk' ? 'the UK' : chatLand.name;
  const label = conv ? (isCountry ? { title: `${chatLand.name} public chat`, others: [] } : chatLabel(conv, userId)) : { title: 'Chat', others: [] };
  const other = conv?.kind === 'dm' ? label.others[0] : null;

  return (
    <div className="chat">
      <header className="chat__head">
        <button className="chat__back" onClick={onBack} aria-label="Back to chats">
          ‹
        </button>
        <button className="chat__who" onClick={() => other && onOpenProfile(other.id)} disabled={!other}>
          {isCountry ? <Flag emoji={chatLand.flag} size={26} className="chat__flag" /> : other ? <Avatar profile={other} size={36} /> : <span className="chat__flag">👥</span>}
          <span>
            <strong>{label.title}</strong>
            <small>{isCountry ? `Public · everyone in ${inLand}` : conv?.kind === 'group' ? `${conv.members?.length ?? 0} people` : other?.username ? `@${other.username}` : 'Friend'}</small>
          </span>
        </button>
        {conv && !isCountry && (
          <button className="chat__menu-btn" onClick={() => setMenu((m) => !m)} aria-label="Chat options">
            ⋯
          </button>
        )}
        {menu && conv && (
          <div className="chat__menu">
            {conv.kind === 'group' && (
              <button onClick={() => (setAdding(true), setMenu(false))}>➕ Add friends</button>
            )}
            {conv.kind === 'group' &&
              (conv.members ?? []).map((m) => (
                <button key={m.id} onClick={() => onOpenProfile(m.id)}>
                  👤 {m.display_name}
                </button>
              ))}
            {other && <button onClick={() => onOpenProfile(other.id)}>👤 View profile</button>}
            <button
              className="danger"
              onClick={() => {
                if (!window.confirm(conv.kind === 'group' ? 'Leave this group?' : 'Remove this chat from your list?')) return;
                leaveChat(chatId, userId).then(() => social.refresh().then(onBack));
              }}
            >
              {conv.kind === 'group' ? '🚪 Leave group' : '🗑️ Delete chat'}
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
            Be kind and stay safe: meet in busy public places and never share your address. See something wrong?{' '}
            <a href={TELEGRAM_URL} target="_blank" rel="noreferrer">
              Tell us on Telegram
            </a>
            .
          </p>
        )}
        {convError && <p className="form-error">{convError}</p>}
        {hasMore && messages.length >= 60 && (
          <button className="mini-btn chat__older" onClick={() => ((atBottom.current = false), loadOlder())}>
            Load older messages
          </button>
        )}
        {status === 'loading' && <p className="chat__empty">Loading…</p>}
        {status === 'ready' && messages.length === 0 && <p className="chat__empty">No messages yet. Say hi 👋</p>}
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
                  <button className="msg__avatar" onClick={() => onOpenProfile(m.sender_id)} aria-label={`${p?.display_name ?? 'Someone'}’s profile`} style={{ visibility: showName ? 'visible' : 'hidden' }}>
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
                      Delete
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
          placeholder={isCountry ? `Message everyone in ${inLand}…` : 'Message…'}
          value={text}
          onChange={(e) => setText(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === 'Enter' && !e.shiftKey && !('ontouchstart' in window)) {
              e.preventDefault();
              e.currentTarget.form?.requestSubmit();
            }
          }}
        />
        <button className="chat__send" type="submit" disabled={sending || !text.trim()} aria-label="Send">
          ➤
        </button>
      </form>
      {error && <p className="form-error chat__error">{error}</p>}
    </div>
  );
}

function AddToGroup({ conv, social, onDone }: { conv: { id: string; members: PublicProfile[] | null }; social: Social; onDone: () => void }) {
  const inGroup = new Set((conv.members ?? []).map((m) => m.id));
  const options = social.friends.filter((f) => !inGroup.has(f.profile.id));
  const [picked, setPicked] = useState<string[]>([]);
  const [error, setError] = useState<string | null>(null);
  return (
    <div className="chat__add">
      {options.length === 0 ? (
        <p>All your friends are already in this group.</p>
      ) : (
        <ul className="pick-list">
          {options.map(({ profile: f }) => (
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
          Add {picked.length || ''}
        </button>
        <button className="btn btn--ghost" onClick={onDone}>
          Cancel
        </button>
      </div>
    </div>
  );
}

/* --------------------------------- Friends -------------------------------- */

function FriendsTab({ userId, social, onOpenProfile, onChat }: { userId: string; social: Social; onOpenProfile: (id: string) => void; onChat: (id: string) => void }) {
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
      <form className="find-friend" onSubmit={search}>
        <label htmlFor="ff-q">Add a friend</label>
        <div className="find-friend__row">
          <input id="ff-q" placeholder="@username or friend code" autoCapitalize="none" autoCorrect="off" spellCheck={false} value={query} onChange={(e) => setQuery(e.target.value)} />
          <button className="btn btn--sunset" type="submit">
            Find
          </button>
        </div>
        {found === 'searching' && <p className="find-friend__note">Looking…</p>}
        {found === 'none' && <p className="find-friend__note">No one found. Check the @username or code, or tap people in a plan’s “going” list.</p>}
        {found && typeof found === 'object' && (
          <button type="button" className="person-row" onClick={() => onOpenProfile(found.id)}>
            <Avatar profile={found} size={44} />
            <span>
              <strong>{found.display_name}</strong>
              {found.username && <small>@{found.username}</small>}
            </span>
            <span className="mini-btn">Open profile ›</span>
          </button>
        )}
      </form>

      <div className="my-code">
        <span>
          <small>Your friend code</small>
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
            {copied ? '✓ Copied' : 'Copy'}
          </button>
        )}
        <button className="mini-btn" onClick={() => onOpenProfile(userId)}>
          My profile
        </button>
      </div>

      {social.incoming.length > 0 && (
        <section className="section">
          <h3 className="section__title">📨 Friend requests ({social.incoming.length})</h3>
          <ul className="req-list">
            {social.incoming.map((r) => (
              <IncomingRequest key={r.id} request={r} social={social} onOpenProfile={onOpenProfile} />
            ))}
          </ul>
        </section>
      )}

      <section className="section">
        <h3 className="section__title">👥 Friends ({social.friends.length})</h3>
        {social.friends.length === 0 ? (
          <p className="profile__empty">No friends yet. Share your @username or friend code, or join a plan and add the people you meet.</p>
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
          <h3 className="section__title">⏳ Sent requests</h3>
          <ul className="req-list">
            {social.sent.map((r) => (
              <li key={r.id} className="req">
                <button className="person-row" onClick={() => r.to && onOpenProfile(r.to.id)}>
                  <Avatar profile={r.to} size={36} />
                  <span>
                    <strong>{r.to?.display_name}</strong>
                    <small>Waiting for them to accept</small>
                  </span>
                </button>
                {r.reply && (
                  <p className="request-reply">
                    <strong>They replied:</strong> {r.reply}
                  </p>
                )}
                <button className="link-btn" onClick={() => removeFriend(r.id).then(social.refresh)}>
                  Cancel
                </button>
              </li>
            ))}
          </ul>
        </section>
      )}
      <TelegramJoin small label="Sabai Paradise on Telegram" />
    </>
  );
}

function IncomingRequest({ request: r, social, onOpenProfile }: { request: FriendRequest; social: Social; onOpenProfile: (id: string) => void }) {
  const [replying, setReplying] = useState(false);
  const [reply, setReply] = useState(r.reply ?? '');
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function act(fn: () => Promise<void>) {
    setBusy(true);
    setError(null);
    try {
      await fn();
      await social.refresh();
    } catch (e) {
      setError((e as Error).message);
    } finally {
      setBusy(false);
    }
  }

  return (
    <li className="req">
      <button className="person-row" onClick={() => r.from && onOpenProfile(r.from.id)}>
        <Avatar profile={r.from} size={44} />
        <span>
          <strong>{r.from?.display_name}</strong>
          <small>{r.from?.username ? `@${r.from.username} · ` : ''}wants to be friends</small>
        </span>
      </button>
      {r.message && <p className="request-reply">“{r.message}”</p>}
      {r.reply && !replying && (
        <p className="request-reply request-reply--mine">
          <strong>You replied:</strong> {r.reply}
        </p>
      )}
      {replying ? (
        <div className="request-note">
          <textarea maxLength={200} rows={2} placeholder="Write a reply…" value={reply} onChange={(e) => setReply(e.target.value)} />
          <div className="two-btns">
            <button className="btn btn--sunset" disabled={busy || !reply.trim()} onClick={() => act(() => replyToRequest(r.id, reply)).then(() => setReplying(false))}>
              Send reply
            </button>
            <button className="btn btn--ghost" onClick={() => setReplying(false)}>
              Cancel
            </button>
          </div>
        </div>
      ) : (
        <div className="req__btns">
          <button className="mini-btn mini-btn--go" disabled={busy} onClick={() => act(() => answerRequest(r.id, true, reply))}>
            ✓ Accept
          </button>
          <button className="mini-btn" disabled={busy} onClick={() => act(() => answerRequest(r.id, false, reply))}>
            Decline
          </button>
          <button className="mini-btn" disabled={busy} onClick={() => setReplying(true)}>
            ↩ Reply
          </button>
        </div>
      )}
      {error && <p className="form-error">{error}</p>}
    </li>
  );
}

/* --------------------------------- Photos --------------------------------- */

function PhotosTab({ userId, onOpenProfile, onNeedSignIn }: { userId: string | null; onOpenProfile: (id: string) => void; onNeedSignIn: (reason: string) => void }) {
  const [posts, setPosts] = useState<Post[]>([]);
  const [status, setStatus] = useState<'loading' | 'ready' | 'error'>('loading');
  const [more, setMore] = useState(true);
  const [composing, setComposing] = useState(false);

  async function load(reset = true) {
    try {
      const page = await fetchPosts({ me: userId, before: reset ? undefined : posts[posts.length - 1]?.created_at });
      setPosts((cur) => (reset ? page : [...cur, ...page]));
      setMore(page.length === 24);
      setStatus('ready');
    } catch {
      setStatus('error');
    }
  }

  useEffect(() => {
    load(true);
    // eslint-disable-next-line react-hooks/exhaustive-deps -- reload when the viewer changes
  }, [userId]);

  if (composing && userId)
    return (
      <PostComposer
        userId={userId}
        onCancel={() => setComposing(false)}
        onPosted={() => {
          setComposing(false);
          load(true);
        }}
      />
    );

  return (
    <>
      <button className="btn btn--sunset post-cta" onClick={() => (userId ? setComposing(true) : onNeedSignIn('Sign in to post photos.'))}>
        📷 Post a photo
      </button>
      {status === 'loading' && <p className="profile__empty">Loading photos…</p>}
      {status === 'error' && <p className="form-error">Could not load photos right now.</p>}
      {status === 'ready' && posts.length === 0 && (
        <div className="hub__empty">
          <span className="hub__big">🌅</span>
          <p>No photos yet. Be the first to share a moment from your trip!</p>
        </div>
      )}
      <ul className="feed">
        {posts.map((p) => (
          <PostCard
            key={p.id}
            post={p}
            userId={userId}
            onOpenProfile={onOpenProfile}
            onNeedSignIn={onNeedSignIn}
            onChange={(np) => setPosts((cur) => (np ? cur.map((x) => (x.id === np.id ? np : x)) : cur.filter((x) => x.id !== p.id)))}
          />
        ))}
      </ul>
      {more && posts.length > 0 && (
        <button className="btn btn--ghost" onClick={() => load(false)}>
          Load more
        </button>
      )}
    </>
  );
}

export function PostCard({
  post: p,
  userId,
  onOpenProfile,
  onNeedSignIn,
  onChange,
}: {
  post: Post;
  userId: string | null;
  onOpenProfile: (id: string) => void;
  onNeedSignIn: (reason: string) => void;
  onChange: (p: Post | null) => void;
}) {
  const town = zoneById(p.zone_id);
  async function like() {
    if (!userId) return onNeedSignIn('Sign in to like photos.');
    const next = { ...p, liked: !p.liked, likes: p.likes + (p.liked ? -1 : 1) };
    onChange(next);
    try {
      await setLike(p.id, next.liked, userId);
    } catch {
      onChange(p);
    }
  }
  return (
    <li className="post">
      <button className="post__author" onClick={() => onOpenProfile(p.author_id)}>
        <Avatar profile={p.author} size={34} />
        <span>
          <strong>{p.author?.display_name ?? 'Someone'}</strong>
          <small>
            {town ? `📍 ${town.name}, ${cityOfZone(town.id)?.name ?? 'Thailand'} · ` : ''}
            {timeLabel(p.created_at)}
          </small>
        </span>
      </button>
      <img className="post__img" src={p.image_url} alt={p.caption ?? 'Photo'} loading="lazy" onDoubleClick={() => !p.liked && like()} />
      <div className="post__foot">
        <button className={`like-btn ${p.liked ? 'is-on' : ''}`} onClick={like} aria-pressed={p.liked}>
          {p.liked ? '❤️' : '🤍'} {p.likes > 0 ? p.likes : ''}
        </button>
        {userId === p.author_id && (
          <button className="link-btn link-btn--danger" onClick={() => window.confirm('Delete this photo?') && deletePost(p).then(() => onChange(null))}>
            Delete
          </button>
        )}
        {userId !== p.author_id && (
          <a className="link-btn link-btn--danger post__report" href={reportUrl(`a photo by ${p.author?.display_name ?? 'someone'}`, p.image_url)} target="_blank" rel="noreferrer">
            Report
          </a>
        )}
      </div>
      {p.caption && (
        <p className="post__caption">
          <strong>{p.author?.display_name}</strong> {p.caption}
        </p>
      )}
    </li>
  );
}

function PostComposer({ userId, onCancel, onPosted }: { userId: string; onCancel: () => void; onPosted: () => void }) {
  const [file, setFile] = useState<File | null>(null);
  const [preview, setPreview] = useState<string | null>(null);
  const [caption, setCaption] = useState('');
  const [town, setTown] = useState('');
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const fileRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (!file) return;
    const url = URL.createObjectURL(file);
    setPreview(url);
    return () => URL.revokeObjectURL(url);
  }, [file]);

  async function post() {
    if (!file) return setError('Pick a photo first.');
    setBusy(true);
    setError(null);
    try {
      await createPost(userId, file, caption, town || null);
      onPosted();
    } catch (e) {
      setError((e as Error).message);
      setBusy(false);
    }
  }

  return (
    <div className="composer">
      <button className="link-btn" onClick={onCancel}>
        ‹ Back
      </button>
      <h3>Post a photo</h3>
      <button className="composer__pick" onClick={() => fileRef.current?.click()}>
        {preview ? <img src={preview} alt="Your photo" /> : <span>📷 Tap to choose a photo</span>}
      </button>
      <input ref={fileRef} type="file" accept="image/*" hidden onChange={(e) => setFile(e.target.files?.[0] ?? null)} />
      <label htmlFor="pc-cap">Caption</label>
      <textarea id="pc-cap" maxLength={500} rows={3} placeholder="Sunset at Promthep with the crew 🌅" value={caption} onChange={(e) => setCaption(e.target.value)} />
      <label htmlFor="pc-town">Where? (optional)</label>
      <select id="pc-town" value={town} onChange={(e) => setTown(e.target.value)}>
        <option value="">No place</option>
        {CITIES.map((c) => (
          <optgroup key={c.id} label={c.name}>
            {townsOf(c).map((t) => (
              <option key={t.id} value={t.id}>
                {t.emoji} {t.name}
              </option>
            ))}
          </optgroup>
        ))}
      </select>
      {error && <p className="form-error">{error}</p>}
      <button className="btn btn--sunset" disabled={busy || !file} onClick={post}>
        {busy ? 'Posting…' : 'Post photo'}
      </button>
      <p className="fine-print">Photos are public. Only post photos you took, and ask people before posting them.</p>
    </div>
  );
}
