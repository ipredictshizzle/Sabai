import { useEffect, useRef, useState } from 'react';
import { addComment, createPost, deleteComment, deletePost, fetchComments, fetchPosts, setLike, type Comment, type Post } from '../lib/posts';
import { acceptFollower, fetchPeople, follow, followState, removeFollower, unfollow, type Follow } from '../lib/follows';
import { answerRequest, type FriendRequest, type PublicProfile } from '../lib/social';
import type { Social } from '../lib/useSocial';
import type { Profile } from '../lib/auth';
import { timeLabel } from '../lib/chat';
import { CITIES, cityOfZone, townsOf, zoneById } from '../data/cities';
import { landById, landOf } from '../data/lands';
import { reportUrl } from '../config/contact';
import { Avatar } from './AccountSheet';
import { t, useLang } from '../i18n';

/* ---------------------------------- Feed ---------------------------------- */

type FeedMode = 'all' | 'following';

/** The social feed: everyone's public posts, or just the people you follow. */
export function FeedTab({
  userId,
  me,
  social,
  onOpenProfile,
  onNeedSignIn,
  onPeople,
}: {
  userId: string | null;
  me: Profile | null;
  social: Social;
  onOpenProfile: (id: string) => void;
  onNeedSignIn: (reason: string) => void;
  onPeople: () => void;
}) {
  useLang();
  const [mode, setMode] = useState<FeedMode>('all');
  const [posts, setPosts] = useState<Post[]>([]);
  const [status, setStatus] = useState<'loading' | 'ready' | 'error'>('loading');
  const [more, setMore] = useState(true);
  const followingKey = social.following.join(',');

  async function load(reset = true) {
    if (reset) setStatus('loading');
    try {
      const authors = mode === 'following' && userId ? [userId, ...social.following] : undefined;
      const page = await fetchPosts({ me: userId, authors, before: reset ? undefined : posts[posts.length - 1]?.created_at });
      setPosts((cur) => (reset ? page : [...cur, ...page]));
      setMore(page.length === 24);
      setStatus('ready');
    } catch {
      setStatus('error');
    }
  }

  useEffect(() => {
    load(true);
    // eslint-disable-next-line react-hooks/exhaustive-deps -- reload when the viewer, mode or follows change
  }, [userId, mode, followingKey]);

  const update = (p: Post, np: Post | null) => setPosts((cur) => (np ? cur.map((x) => (x.id === np.id ? np : x)) : cur.filter((x) => x.id !== p.id)));

  return (
    <div className="feed-tab">
      <div className="seg" role="tablist">
        <button role="tab" aria-selected={mode === 'all'} className={mode === 'all' ? 'is-on' : ''} onClick={() => setMode('all')}>
          🌍 {t('Everyone')}
        </button>
        <button
          role="tab"
          aria-selected={mode === 'following'}
          className={mode === 'following' ? 'is-on' : ''}
          onClick={() => (userId ? setMode('following') : onNeedSignIn(t('Sign in to follow people.')))}
        >
          ⭐ {t('Following')}
        </button>
      </div>

      {userId ? (
        <Composer userId={userId} me={me} onPosted={() => load(true)} />
      ) : (
        <button className="composer-stub" onClick={() => onNeedSignIn(t('Sign in to post.'))}>
          <span className="avatar avatar--initial" style={{ width: 38, height: 38, fontSize: 17 }}>
            ?
          </span>
          <span>{t('Share something from your trip…')}</span>
        </button>
      )}

      {status === 'loading' && <p className="profile__empty">{t('Loading posts…')}</p>}
      {status === 'error' && <p className="form-error">{t('Could not load posts right now.')}</p>}
      {status === 'ready' && posts.length === 0 && (
        <div className="hub__empty">
          <span className="hub__big">{mode === 'following' ? '⭐' : '🌅'}</span>
          <p>{mode === 'following' ? t('Nothing here yet. Follow people to see their posts.') : t('No posts yet. Be the first to share something from your trip!')}</p>
          {mode === 'following' && (
            <button className="btn btn--sunset" onClick={onPeople}>
              🔎 {t('Find people')}
            </button>
          )}
        </div>
      )}
      <ul className="feed">
        {posts.map((p) => (
          <PostCard key={p.id} post={p} userId={userId} onOpenProfile={onOpenProfile} onNeedSignIn={onNeedSignIn} onChange={(np) => update(p, np)} />
        ))}
      </ul>
      {more && posts.length > 0 && (
        <button className="btn btn--ghost" onClick={() => load(false)}>
          {t('Load more')}
        </button>
      )}
    </div>
  );
}

function placeLabel(p: Post): string {
  const town = zoneById(p.zone_id);
  if (town) {
    const city = cityOfZone(town.id);
    return city && city.name !== town.name ? `${town.name}, ${city.name}` : town.name;
  }
  return p.country_id ? t(landById(p.country_id).name) : '';
}

export function PostCard({
  post: p,
  userId,
  onOpenProfile,
  onNeedSignIn,
  onChange,
  openComments = false,
}: {
  post: Post;
  userId: string | null;
  onOpenProfile: (id: string) => void;
  onNeedSignIn: (reason: string) => void;
  onChange: (p: Post | null) => void;
  openComments?: boolean;
}) {
  useLang();
  const [showComments, setShowComments] = useState(openComments);
  const place = placeLabel(p);
  const mine = userId === p.author_id;

  async function like() {
    if (!userId) return onNeedSignIn(t('Sign in to like posts.'));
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
      <div className="post__head">
        <button className="post__author" onClick={() => onOpenProfile(p.author_id)}>
          <Avatar profile={p.author} size={38} />
          <span>
            <strong>{p.author?.display_name ?? t('Someone')}</strong>
            <small>
              {p.author?.username ? `@${p.author.username} · ` : ''}
              {timeLabel(p.created_at)}
              {p.visibility === 'followers' ? ` · 🔒 ${t('Followers')}` : ''}
            </small>
          </span>
        </button>
      </div>
      {p.caption && <p className={`post__text ${!p.image_url && p.caption.length < 90 ? 'post__text--big' : ''}`}>{p.caption}</p>}
      {p.image_url && <img className="post__img" src={p.image_url} alt={p.caption ?? t('Photo')} loading="lazy" onDoubleClick={() => !p.liked && like()} />}
      {place && <p className="post__place">📍 {place}</p>}
      <div className="post__foot">
        <button className={`like-btn ${p.liked ? 'is-on' : ''}`} onClick={like} aria-pressed={p.liked} aria-label={t('Like')}>
          {p.liked ? '❤️' : '🤍'} <span>{p.likes > 0 ? p.likes : ''}</span>
        </button>
        <button className="like-btn" onClick={() => setShowComments((v) => !v)} aria-expanded={showComments} aria-label={t('Comments')}>
          💬 <span>{p.comments > 0 ? p.comments : ''}</span>
        </button>
        <span className="post__spacer" />
        {mine ? (
          <button className="link-btn link-btn--danger" onClick={() => window.confirm(t('Delete this post?')) && deletePost(p).then(() => onChange(null))}>
            {t('Delete')}
          </button>
        ) : (
          <a className="link-btn post__report" href={reportUrl(`a post by ${p.author?.display_name ?? 'someone'}`, p.image_url ?? undefined)} target="_blank" rel="noreferrer">
            {t('Report')}
          </a>
        )}
      </div>
      {showComments && (
        <Comments post={p} userId={userId} onOpenProfile={onOpenProfile} onNeedSignIn={onNeedSignIn} onCount={(n) => n !== p.comments && onChange({ ...p, comments: n })} />
      )}
    </li>
  );
}

function Comments({
  post,
  userId,
  onOpenProfile,
  onNeedSignIn,
  onCount,
}: {
  post: Post;
  userId: string | null;
  onOpenProfile: (id: string) => void;
  onNeedSignIn: (reason: string) => void;
  onCount: (n: number) => void;
}) {
  useLang();
  const [list, setList] = useState<Comment[] | null>(null);
  const [text, setText] = useState('');
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    fetchComments(post.id)
      .then(setList)
      .catch((e) => setError((e as Error).message));
  }, [post.id]);

  async function send(e: React.FormEvent) {
    e.preventDefault();
    if (!userId) return onNeedSignIn(t('Sign in to comment.'));
    if (!text.trim()) return;
    setBusy(true);
    setError(null);
    try {
      const c = await addComment(post.id, text);
      const next = [...(list ?? []), c];
      setList(next);
      onCount(next.length);
      setText('');
    } catch (err) {
      setError((err as Error).message);
    } finally {
      setBusy(false);
    }
  }

  async function remove(c: Comment) {
    try {
      await deleteComment(c.id);
      const next = (list ?? []).filter((x) => x.id !== c.id);
      setList(next);
      onCount(next.length);
    } catch (err) {
      setError((err as Error).message);
    }
  }

  return (
    <div className="comments">
      {list === null && !error && <p className="comments__note">{t('Loading comments…')}</p>}
      {list && list.length === 0 && <p className="comments__note">{t('No comments yet.')}</p>}
      {list && list.length > 0 && (
        <ul>
          {list.map((c) => (
            <li key={c.id} className="comment">
              <button onClick={() => onOpenProfile(c.author_id)} aria-label={c.author?.display_name ?? t('Someone')}>
                <Avatar profile={c.author} size={28} />
              </button>
              <div className="comment__bubble">
                <strong>{c.author?.display_name ?? t('Someone')}</strong>
                <span>{c.body}</span>
                <small>
                  {timeLabel(c.created_at)}
                  {(userId === c.author_id || userId === post.author_id) && (
                    <button className="link-btn link-btn--danger" onClick={() => remove(c)}>
                      {t('Delete')}
                    </button>
                  )}
                </small>
              </div>
            </li>
          ))}
        </ul>
      )}
      <form className="comments__form" onSubmit={send}>
        <input maxLength={500} placeholder={userId ? t('Write a comment…') : t('Sign in to comment')} value={text} onChange={(e) => setText(e.target.value)} onFocus={() => !userId && onNeedSignIn(t('Sign in to comment.'))} />
        <button className="btn btn--sunset" disabled={busy || !text.trim()} type="submit">
          {t('Send')}
        </button>
      </form>
      {error && <p className="form-error">{error}</p>}
    </div>
  );
}

/** Write a post: text, an optional photo, a place and who can see it. */
function Composer({ userId, me, onPosted }: { userId: string; me: Profile | null; onPosted: () => void }) {
  useLang();
  const [open, setOpen] = useState(false);
  const [text, setText] = useState('');
  const [file, setFile] = useState<File | null>(null);
  const [preview, setPreview] = useState<string | null>(null);
  const [town, setTown] = useState('');
  const [visibility, setVisibility] = useState<'public' | 'followers'>('public');
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const fileRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (!file) return setPreview(null);
    const url = URL.createObjectURL(file);
    setPreview(url);
    return () => URL.revokeObjectURL(url);
  }, [file]);

  async function post() {
    if (!text.trim() && !file) return setError(t('Write something or add a photo.'));
    setBusy(true);
    setError(null);
    try {
      const city = cityOfZone(town || null);
      await createPost(userId, { file, caption: text, zoneId: town || null, countryId: city ? landOf(city) : null, visibility });
      setText('');
      setFile(null);
      setTown('');
      setOpen(false);
      onPosted();
    } catch (e) {
      setError((e as Error).message);
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className={`composer2 ${open ? 'is-open' : ''}`}>
      <div className="composer2__row">
        <Avatar profile={me} size={38} />
        <textarea
          maxLength={500}
          rows={open ? 3 : 1}
          placeholder={t('Share something from your trip…')}
          value={text}
          onFocus={() => setOpen(true)}
          onChange={(e) => setText(e.target.value)}
        />
      </div>
      {preview && (
        <div className="composer2__preview">
          <img src={preview} alt={t('Your photo')} />
          <button className="composer2__remove" onClick={() => setFile(null)} aria-label={t('Remove photo')}>
            ×
          </button>
        </div>
      )}
      {open && (
        <>
          <div className="composer2__opts">
            <button type="button" className="chip-btn" onClick={() => fileRef.current?.click()}>
              📷 {file ? t('Change photo') : t('Photo')}
            </button>
            <select aria-label={t('Where? (optional)')} value={town} onChange={(e) => setTown(e.target.value)}>
              <option value="">📍 {t('No place')}</option>
              {CITIES.map((c) => (
                <optgroup key={c.id} label={`${landById(landOf(c)).flag} ${c.name}`}>
                  {townsOf(c).map((tw) => (
                    <option key={tw.id} value={tw.id}>
                      {tw.name}
                    </option>
                  ))}
                </optgroup>
              ))}
            </select>
            <select aria-label={t('Who can see this?')} value={visibility} onChange={(e) => setVisibility(e.target.value as 'public' | 'followers')}>
              <option value="public">🌍 {t('Everyone')}</option>
              <option value="followers">🔒 {t('Followers only')}</option>
            </select>
          </div>
          {error && <p className="form-error">{error}</p>}
          <div className="composer2__btns">
            <button className="btn btn--ghost" onClick={() => (setOpen(false), setError(null))}>
              {t('Cancel')}
            </button>
            <button className="btn btn--sunset" disabled={busy || (!text.trim() && !file)} onClick={post}>
              {busy ? t('Posting…') : t('Post')}
            </button>
          </div>
          <p className="fine-print">{t('Only post photos you took, and ask people before posting them.')}</p>
        </>
      )}
      <input ref={fileRef} type="file" accept="image/*" hidden onChange={(e) => (setFile(e.target.files?.[0] ?? null), setOpen(true), (e.target.value = ''))} />
    </div>
  );
}

/* ------------------------------ Requests ---------------------------------- */

/** Friend requests and follow requests waiting for you, with accept / decline. */
export function RequestsList({ userId, social, onOpenProfile, compact = false }: { userId: string; social: Social; onOpenProfile: (id: string) => void; compact?: boolean }) {
  useLang();
  const [busy, setBusy] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  if (social.incoming.length === 0 && social.followRequests.length === 0) {
    return compact ? null : <p className="profile__empty">{t('No requests right now.')}</p>;
  }

  async function act(key: string, fn: () => Promise<unknown>) {
    setBusy(key);
    setError(null);
    try {
      await fn();
      await social.refresh();
    } catch (e) {
      setError((e as Error).message);
    } finally {
      setBusy(null);
    }
  }

  const row = (key: string, person: PublicProfile | null, line: string, note: string | null, accept: () => Promise<unknown>, decline: () => Promise<unknown>) => (
    <li key={key} className="req">
      <button className="person-row" onClick={() => person && onOpenProfile(person.id)}>
        <Avatar profile={person} size={42} />
        <span>
          <strong>{person?.display_name ?? t('Someone')}</strong>
          <small>
            {person?.username ? `@${person.username} · ` : ''}
            {line}
          </small>
        </span>
      </button>
      {note && <p className="request-reply">“{note}”</p>}
      <div className="req__btns">
        <button className="mini-btn mini-btn--go" disabled={busy === key} onClick={() => act(key, accept)}>
          ✓ {t('Accept')}
        </button>
        <button className="mini-btn" disabled={busy === key} onClick={() => act(key, decline)}>
          {t('Decline')}
        </button>
      </div>
    </li>
  );

  return (
    <section className="section requests">
      <h3 className="section__title">
        📨 {t('Requests')} <b className="dot-badge">{social.incoming.length + social.followRequests.length}</b>
      </h3>
      <ul className="req-list">
        {social.incoming.map((r: FriendRequest) =>
          row(`f-${r.id}`, r.from, t('wants to be friends'), r.message, () => answerRequest(r.id, true), () => answerRequest(r.id, false)),
        )}
        {social.followRequests.map((f: Follow) =>
          row(`w-${f.follower_id}`, f.follower, t('wants to follow you'), null, () => acceptFollower(userId, f.follower_id), () => removeFollower(userId, f.follower_id)),
        )}
      </ul>
      {error && <p className="form-error">{error}</p>}
    </section>
  );
}

/* ------------------------------ Follow button ------------------------------ */

export function FollowButton({
  userId,
  other,
  isPrivate,
  social,
  onNeedSignIn,
  small = false,
}: {
  userId: string | null;
  other: string;
  isPrivate: boolean;
  social: Social;
  onNeedSignIn: (reason: string) => void;
  small?: boolean;
}) {
  useLang();
  const [busy, setBusy] = useState(false);
  const state = followState(social.follows, userId, other);
  const followsYou = social.followers.some((f) => f.follower_id === other);

  async function click() {
    if (!userId) return onNeedSignIn(t('Sign in to follow people.'));
    setBusy(true);
    try {
      if (state === 'none') await follow(other);
      else if (state === 'requested' || window.confirm(t('Unfollow?'))) await unfollow(userId, other);
      await social.refresh();
    } catch (e) {
      window.alert((e as Error).message);
    } finally {
      setBusy(false);
    }
  }

  const label =
    state === 'following' ? `✓ ${t('Following')}` : state === 'requested' ? `⏳ ${t('Requested')}` : followsYou ? `➕ ${t('Follow back')}` : isPrivate ? `🔒 ${t('Ask to follow')}` : `➕ ${t('Follow')}`;
  return (
    <button className={`${small ? 'mini-btn' : 'btn'} ${state === 'none' ? (small ? 'mini-btn--go' : 'btn--sunset') : small ? '' : 'btn--ghost'}`} disabled={busy} onClick={click}>
      {label}
    </button>
  );
}

/* ------------------------------- Find people ------------------------------- */

/** Search everyone on Sabai by name or @username, and follow them. */
export function FindPeople({ userId, social, onOpenProfile, onNeedSignIn }: { userId: string | null; social: Social; onOpenProfile: (id: string) => void; onNeedSignIn: (reason: string) => void }) {
  useLang();
  const [query, setQuery] = useState('');
  const [people, setPeople] = useState<Awaited<ReturnType<typeof fetchPeople>> | null>(null);

  useEffect(() => {
    const id = window.setTimeout(() => {
      fetchPeople(userId, query)
        .then((list) => setPeople(list.filter((p) => !social.blocked.includes(p.id))))
        .catch(() => setPeople([]));
    }, query ? 300 : 0);
    return () => window.clearTimeout(id);
  }, [query, userId, social.blocked]);

  return (
    <section className="section">
      <h3 className="section__title">🔎 {t('Find people')}</h3>
      <input className="people-search" type="search" placeholder={t('Search names or @usernames')} autoCapitalize="none" autoCorrect="off" value={query} onChange={(e) => setQuery(e.target.value)} />
      {people === null ? (
        <p className="profile__empty">{t('Loading…')}</p>
      ) : people.length === 0 ? (
        <p className="profile__empty">{t('No one found.')}</p>
      ) : (
        <ul className="friend-list">
          {people.map((p) => (
            <li key={p.id}>
              <button className="person-row" onClick={() => onOpenProfile(p.id)}>
                <Avatar profile={p} size={40} />
                <span>
                  <strong>
                    {p.display_name} {p.is_private ? '🔒' : ''}
                  </strong>
                  <small>{[p.username ? `@${p.username}` : null, p.home_country].filter(Boolean).join(' · ') || t('On Sabai')}</small>
                </span>
              </button>
              <FollowButton small userId={userId} other={p.id} isPrivate={p.is_private} social={social} onNeedSignIn={onNeedSignIn} />
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
