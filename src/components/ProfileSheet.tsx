import { useEffect, useRef, useState } from 'react';
import Flag from './Flag';
import type { Profile } from '../lib/auth';
import { fetchProfile, fetchProfilePlans, hereLabel, profileUrl, updateProfile, uploadAvatar, type FullProfile, type ProfilePlan } from '../lib/profiles';
import { answerRequest, blockUser, cleanUsername, myFriendCode, prettyCode, relationTo, removeFriend, sendFriendRequest, unblockUser } from '../lib/social';
import { startDm } from '../lib/chat';
import { fetchPosts, type Post } from '../lib/posts';
import { followState, followsMe, profileStats, setPrivate, type ProfileStats } from '../lib/follows';
import { FollowButton, PostCard, RequestsList } from './Feed';
import type { Social } from '../lib/useSocial';
import { whenLabel } from '../lib/plans';
import { zoneById } from '../data/cities';
import { ORIGIN_NAMES, originFlag } from '../data/origins';
import { Avatar } from './AccountSheet';
import TelegramJoin from './TelegramJoin';
import { TELEGRAM_URL, reportUrl } from '../config/contact';
import { t, useLang } from '../i18n';

interface Props {
  profileId: string;
  userId: string | null;
  social: Social;
  onClose: () => void;
  onOpenPlan: (planId: string) => void;
  /** Open a chat (after "Message"). */
  onOpenChat: (conversationId: string) => void;
  onOpenPost?: (post: Post) => void;
  onNeedSignIn: (reason: string) => void;
  /** Your own profile changed (name or photo), so the top bar can update. */
  onSaved?: (p: Profile) => void;
}

/** Anyone's public profile; your own has "Edit profile", your @username and friend code. */
export default function ProfileSheet({ profileId, userId, social, onClose, onOpenPlan, onOpenChat, onNeedSignIn, onSaved }: Props) {
  useLang();
  const [profile, setProfile] = useState<FullProfile | null | 'loading'>('loading');
  const [plans, setPlans] = useState<ProfilePlan[]>([]);
  const [posts, setPosts] = useState<Post[]>([]);
  const [editing, setEditing] = useState(false);
  const [copied, setCopied] = useState<string | null>(null);
  const [code, setCode] = useState<string | null>(null);
  const [stats, setStats] = useState<ProfileStats | null>(null);
  const [tab, setTab] = useState<'posts' | 'plans'>('posts');
  const [privBusy, setPrivBusy] = useState(false);
  const mine = userId === profileId;
  const followKey = social.follows.length + ':' + social.following.join(',');

  useEffect(() => {
    let cancelled = false;
    setProfile('loading');
    fetchProfile(profileId).then((p) => !cancelled && setProfile(p));
    fetchProfilePlans(profileId).then((p) => !cancelled && setPlans(p));
    fetchPosts({ me: userId, author: profileId, limit: 30 })
      .then((p) => !cancelled && setPosts(p))
      .catch(() => {});
    return () => {
      cancelled = true;
    };
  }, [profileId, userId, followKey]);

  useEffect(() => {
    let cancelled = false;
    profileStats(profileId).then((st) => !cancelled && setStats(st));
    return () => {
      cancelled = true;
    };
  }, [profileId, followKey, posts.length]);

  async function togglePrivate(p: FullProfile) {
    setPrivBusy(true);
    try {
      await setPrivate(p.id, !p.is_private);
      setProfile({ ...p, is_private: !p.is_private });
    } catch (e) {
      window.alert((e as Error).message);
    } finally {
      setPrivBusy(false);
    }
  }

  useEffect(() => {
    if (mine) myFriendCode().then(setCode);
  }, [mine]);

  async function copy(text: string, what: string) {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(what);
      window.setTimeout(() => setCopied(null), 2000);
    } catch {
      /* blocked */
    }
  }

  async function share() {
    const url = profileUrl(profileId);
    const title = profile && profile !== 'loading' ? t('{name} on Sabai', { name: profile.display_name }) : 'Sabai';
    if (navigator.share) {
      try {
        await navigator.share({ title, url });
        return;
      } catch {
        /* cancelled */
      }
    }
    copy(url, 'link');
  }

  return (
    <div className="modal" role="dialog" aria-label={t('Profile')} onClick={onClose}>
      <div className="modal__card profile" onClick={(e) => e.stopPropagation()}>
        <button className="card__close" onClick={onClose} aria-label={t('Close')}>
          ×
        </button>
        {profile === 'loading' ? (
          <p className="profile__loading">{t('Loading profile…')}</p>
        ) : !profile ? (
          <p className="profile__loading">{t('This profile isn’t available.')}</p>
        ) : editing ? (
          <EditProfile
            profile={profile}
            onCancel={() => setEditing(false)}
            onSaved={(p) => {
              setProfile(p);
              setEditing(false);
              onSaved?.({ id: p.id, display_name: p.display_name, avatar_url: p.avatar_url });
            }}
          />
        ) : (
          <>
            <div className="profile__hero">
              <Avatar profile={profile} size={96} />
              <h2>
                {profile.display_name} {profile.is_private && <span title={t('Private account')}>🔒</span>}
              </h2>
              {profile.username && (
                <button className="profile__handle" onClick={() => copy(`@${profile.username}`, 'handle')} title={t('Copy @username')}>
                  @{profile.username} {copied === 'handle' ? `✓ ${t('copied')}` : ''}
                </button>
              )}
              <div className="profile__chips">
                {profile.home_country && (
                  <span className="chip-soft">
                    <Flag emoji={originFlag(profile.home_country)} size={14} /> {t('From {country}', { country: profile.home_country })}
                  </span>
                )}
                {hereLabel(profile.here_until) && <span className="chip-soft chip-soft--sun">🏝️ {hereLabel(profile.here_until)}</span>}
              </div>
              {profile.bio && <p className="profile__bio">{profile.bio}</p>}
              {mine && (!profile.username || !profile.home_country) && (
                <p className="profile__nudge">{t('Pick an @username and add where you’re from, so friends can find you.')}</p>
              )}
              <div className="profile__stats">
                <span>
                  <strong>{stats?.posts ?? '–'}</strong>
                  <small>{t('Posts')}</small>
                </span>
                <span>
                  <strong>{stats?.followers ?? '–'}</strong>
                  <small>{t('Followers')}</small>
                </span>
                <span>
                  <strong>{stats?.following ?? '–'}</strong>
                  <small>{t('Following')}</small>
                </span>
                <span>
                  <strong>{stats?.friends ?? '–'}</strong>
                  <small>{t('Friends')}</small>
                </span>
              </div>
            </div>

            {mine && userId && <RequestsList userId={userId} social={social} onOpenProfile={() => {}} compact />}
            {mine ? (
              <div className="profile__actions">
                <label className="toggle-row">
                  <span>
                    <strong>🔒 {t('Private account')}</strong>
                    <small>{profile.is_private ? t('Only followers you accept see your posts.') : t('Anyone can see your public posts. Turn on to approve followers.')}</small>
                  </span>
                  <input type="checkbox" role="switch" checked={Boolean(profile.is_private)} disabled={privBusy} onChange={() => togglePrivate(profile)} />
                </label>
                <div className="add-me">
                  <span className="add-me__title">👋 {t('How friends add you')}</span>
                  <div className="add-me__row">
                    <span>
                      <small>{t('Username')}</small>
                      <strong>{profile.username ? `@${profile.username}` : t('Not set yet')}</strong>
                    </span>
                    {profile.username && (
                      <button className="mini-btn" onClick={() => copy(`@${profile.username}`, 'handle2')}>
                        {copied === 'handle2' ? '✓' : t('Copy')}
                      </button>
                    )}
                  </div>
                  <div className="add-me__row">
                    <span>
                      <small>{t('Friend code')}</small>
                      <strong className="add-me__code">{code ? prettyCode(code) : '…'}</strong>
                    </span>
                    {code && (
                      <button className="mini-btn" onClick={() => copy(code, 'code')}>
                        {copied === 'code' ? '✓' : t('Copy')}
                      </button>
                    )}
                  </div>
                </div>
                <button className="btn btn--sunset" onClick={() => setEditing(true)}>
                  ✏️ {t('Edit profile')}
                </button>
                <button className="share-btn" onClick={share}>
                  {copied === 'link' ? `✓ ${t('Link copied')}` : `🔗 ${t('Share my profile')}`}
                </button>
              </div>
            ) : (
              <FriendButtons
                other={profile}
                canMessage={Boolean(userId && followState(social.follows, userId, profile.id) === 'following' && followsMe(social.follows, userId, profile.id))}
                userId={userId}
                social={social}
                onOpenChat={onOpenChat}
                onNeedSignIn={onNeedSignIn}
                share={share}
                copied={copied === 'link'}
              />
            )}


            <div className="seg profile__tabs" role="tablist">
              <button role="tab" aria-selected={tab === 'posts'} className={tab === 'posts' ? 'is-on' : ''} onClick={() => setTab('posts')}>
                📝 {t('Posts')}
              </button>
              <button role="tab" aria-selected={tab === 'plans'} className={tab === 'plans' ? 'is-on' : ''} onClick={() => setTab('plans')}>
                🙌 {mine ? t('Your plans') : t('Going to')}
              </button>
            </div>

            {tab === 'posts' ? (
              <section className="section">
                {posts.length === 0 ? (
                  profile.is_private && !mine && followState(social.follows, userId, profile.id) !== 'following' && relationTo(social.requests, social.blocked, userId ?? '', profile.id).relation !== 'friends' ? (
                    <div className="hub__empty">
                      <span className="hub__big">🔒</span>
                      <p>{t('This account is private. Follow them to see their posts.')}</p>
                    </div>
                  ) : (
                    <p className="profile__empty">{mine ? t('You haven’t posted yet. Open 💬 → Feed to share something.') : t('No posts yet.')}</p>
                  )
                ) : (
                  <ul className="feed">
                    {posts.map((p) => (
                      <PostCard
                        key={p.id}
                        post={p}
                        userId={userId}
                        onOpenProfile={() => {}}
                        onNeedSignIn={onNeedSignIn}
                        onChange={(np) => setPosts((cur) => (np ? cur.map((x) => (x.id === np.id ? np : x)) : cur.filter((x) => x.id !== p.id)))}
                      />
                    ))}
                  </ul>
                )}
              </section>
            ) : (
            <section className="section">
              {plans.length === 0 ? (
                <p className="profile__empty">{mine ? t('No plans yet. Post one or join one from the “Tonight” feed.') : t('No upcoming plans right now.')}</p>
              ) : (
                <ul className="profile__plans">
                  {plans.map((p) => (
                    <li key={p.id}>
                      <button onClick={() => onOpenPlan(p.id)}>
                        <span className="profile__plan-emoji">{zoneById(p.zone_id)?.emoji ?? '🙋'}</span>
                        <span className="profile__plan-text">
                          <strong>{p.title}</strong>
                          <small>
                            {whenLabel(p.starts_at)} · {p.place_name ?? zoneById(p.zone_id)?.name ?? t('Thailand')}
                            {p.created_by === profileId ? ` · ${t('Organiser')}` : ''}
                          </small>
                        </span>
                        <span aria-hidden="true">›</span>
                      </button>
                    </li>
                  ))}
                </ul>
              )}
            </section>
            )}

            <TelegramJoin />

            {!mine && (
              <p className="fine-print">
                {t('Meet in busy public places. Problem with this person?')}{' '}
                <a href={TELEGRAM_URL} target="_blank" rel="noreferrer">
                  {t('Tell us on Telegram')}
                </a>
                .
              </p>
            )}
          </>
        )}
      </div>
    </div>
  );
}

function FriendButtons({
  other,
  canMessage,
  userId,
  social,
  onOpenChat,
  onNeedSignIn,
  share,
  copied,
}: {
  other: FullProfile;
  canMessage: boolean;
  userId: string | null;
  social: Social;
  onOpenChat: (id: string) => void;
  onNeedSignIn: (reason: string) => void;
  share: () => void;
  copied: boolean;
}) {
  useLang();
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [note, setNote] = useState('');
  const [writing, setWriting] = useState(false);
  const { relation, request } = userId ? relationTo(social.requests, social.blocked, userId, other.id) : { relation: 'none' as const, request: null };

  async function act(fn: () => Promise<unknown>) {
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

  async function message() {
    setBusy(true);
    try {
      onOpenChat(await startDm(other.id));
    } catch (e) {
      setError((e as Error).message);
    } finally {
      setBusy(false);
    }
  }

  const shareBtn = (
    <button className="share-btn" onClick={share}>
      {copied ? `✓ ${t('Link copied')}` : `🔗 ${t('Share profile')}`}
    </button>
  );

  const followRow = (
    <div className="two-btns">
      <FollowButton userId={userId} other={other.id} isPrivate={Boolean(other.is_private)} social={social} onNeedSignIn={onNeedSignIn} />
      {(relation === 'friends' || canMessage) && (
        <button className="btn btn--ghost" disabled={busy} onClick={message}>
          💬 {t('Message')}
        </button>
      )}
    </div>
  );

  if (!userId)
    return (
      <div className="profile__actions">
        {followRow}
        <button className="btn btn--ghost" onClick={() => onNeedSignIn(t('Sign in to add friends and chat.'))}>
          ➕ {t('Add friend')}
        </button>
        {shareBtn}
      </div>
    );

  return (
    <div className="profile__actions">
      {relation !== 'blocked' && followRow}
      {relation === 'friends' && <span className="friends-tag">✓ {t('Friends')}</span>}
      {relation === 'none' &&
        (writing ? (
          <div className="request-note">
            <textarea maxLength={200} rows={2} placeholder={t('Say hi to {name} (optional)', { name: other.display_name })} value={note} onChange={(e) => setNote(e.target.value)} />
            <button className="btn btn--sunset" disabled={busy} onClick={() => act(() => sendFriendRequest(other.id, note)).then(() => setWriting(false))}>
              {busy ? t('Sending…') : t('Send friend request')}
            </button>
          </div>
        ) : (
          <button className="btn btn--ghost" onClick={() => setWriting(true)}>
            ➕ {t('Add friend')}
          </button>
        ))}
      {relation === 'sent' && request && (
        <>
          <span className="friends-tag friends-tag--wait">⏳ {t('Friend request sent')}</span>
          {request.reply && (
            <p className="request-reply">
              <strong>{t('{name} replied:', { name: other.display_name })}</strong> {request.reply}
            </p>
          )}
          <button className="link-btn" disabled={busy} onClick={() => act(() => removeFriend(request.id))}>
            {t('Cancel request')}
          </button>
        </>
      )}
      {relation === 'received' && request && (
        <>
          {request.message && <p className="request-reply">“{request.message}”</p>}
          <div className="two-btns">
            <button className="btn btn--sunset" disabled={busy} onClick={() => act(() => answerRequest(request.id, true))}>
              ✓ {t('Accept')}
            </button>
            <button className="btn btn--ghost" disabled={busy} onClick={() => act(() => answerRequest(request.id, false))}>
              {t('Decline')}
            </button>
          </div>
        </>
      )}
      {relation === 'blocked' && (
        <>
          <span className="friends-tag friends-tag--blocked">🚫 {t('You blocked {name}', { name: other.display_name })}</span>
          <button className="link-btn" disabled={busy} onClick={() => act(() => unblockUser(other.id))}>
            {t('Unblock')}
          </button>
        </>
      )}
      {error && <p className="form-error">{error}</p>}
      {shareBtn}
      {relation !== 'blocked' && (
        <div className="profile__danger">
          {relation === 'friends' && request && (
            <button
              className="link-btn"
              disabled={busy}
              onClick={() => window.confirm(t('Remove {name} from your friends?', { name: other.display_name })) && act(() => removeFriend(request.id))}
            >
              {t('Unfriend')}
            </button>
          )}
          <button
            className="link-btn link-btn--danger"
            disabled={busy}
            onClick={() =>
              window.confirm(t('Block {name}? They won’t be able to message you or send you friend requests.', { name: other.display_name })) &&
              act(() => blockUser(userId, other.id, social.requests))
            }
          >
            {t('Block')}
          </button>
          <a className="link-btn link-btn--danger" href={reportUrl(`${other.display_name}${other.username ? ` (@${other.username})` : ''}`, profileUrl(other.id))} target="_blank" rel="noreferrer">
            {t('Report')}
          </a>
        </div>
      )}
    </div>
  );
}

function EditProfile({ profile, onCancel, onSaved }: { profile: FullProfile; onCancel: () => void; onSaved: (p: FullProfile) => void }) {
  useLang();
  const [name, setName] = useState(profile.display_name);
  const [handle, setHandle] = useState(profile.username ?? '');
  const [from, setFrom] = useState(profile.home_country ?? '');
  const [until, setUntil] = useState(profile.here_until ?? '');
  const [bio, setBio] = useState(profile.bio ?? '');
  const [photo, setPhoto] = useState(profile.avatar_url);
  const [busy, setBusy] = useState<'idle' | 'photo' | 'saving'>('idle');
  const [error, setError] = useState<string | null>(null);
  const fileRef = useRef<HTMLInputElement>(null);
  const today = new Date(Date.now() + 7 * 3600_000).toISOString().slice(0, 10);

  async function pickPhoto(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;
    setBusy('photo');
    setError(null);
    try {
      setPhoto(await uploadAvatar(profile.id, file));
    } catch (err) {
      setError((err as Error).message);
    } finally {
      setBusy('idle');
    }
  }

  async function save(e: React.FormEvent) {
    e.preventDefault();
    const display_name = name.trim().slice(0, 40);
    if (!display_name) return setError(t('Please add your name.'));
    const username = handle.trim() ? cleanUsername(handle) : null;
    if (handle.trim() && !username) return setError(t('Usernames are 3–20 letters, numbers or underscores (no spaces).'));
    const edit = {
      display_name,
      username,
      bio: bio.trim().slice(0, 300) || null,
      home_country: from.trim().slice(0, 60) || null,
      here_until: until || null,
    };
    setBusy('saving');
    setError(null);
    try {
      await updateProfile(profile.id, edit);
      onSaved({ ...profile, ...edit, avatar_url: photo });
    } catch (err) {
      setError((err as Error).message);
      setBusy('idle');
    }
  }

  return (
    <form className="profile-edit" onSubmit={save}>
      <h2>{t('Edit profile')}</h2>
      <div className="profile-edit__photo">
        <Avatar profile={{ id: profile.id, display_name: name || profile.display_name, avatar_url: photo }} size={88} />
        <button type="button" className="btn btn--ghost" disabled={busy !== 'idle'} onClick={() => fileRef.current?.click()}>
          {busy === 'photo' ? t('Uploading…') : photo ? `📷 ${t('Change photo')}` : `📷 ${t('Add a photo')}`}
        </button>
        <input ref={fileRef} type="file" accept="image/*" hidden onChange={pickPhoto} />
      </div>

      <label htmlFor="pe-name">{t('Name')}</label>
      <input id="pe-name" maxLength={40} value={name} onChange={(e) => setName(e.target.value)} required />

      <label htmlFor="pe-handle">{t('Username (how friends find you)')}</label>
      <div className="handle-input">
        <span>@</span>
        <input
          id="pe-handle"
          maxLength={21}
          placeholder={t('yourname')}
          autoCapitalize="none"
          autoCorrect="off"
          spellCheck={false}
          value={handle}
          onChange={(e) => setHandle(e.target.value.replace(/^@/, '').toLowerCase().replace(/[^a-z0-9_]/g, ''))}
        />
      </div>

      <label htmlFor="pe-from">{t('Where are you from?')}</label>
      <input id="pe-from" list="pe-origins" maxLength={60} placeholder={t('e.g. England')} value={from} onChange={(e) => setFrom(e.target.value)} />
      <datalist id="pe-origins">
        {ORIGIN_NAMES.map((n) => (
          <option key={n} value={n} />
        ))}
      </datalist>

      <label htmlFor="pe-until">{t('Here until')}</label>
      <div className="profile-edit__row">
        <input id="pe-until" type="date" min={today} value={until} onChange={(e) => setUntil(e.target.value)} />
        {until && (
          <button type="button" className="link-btn" onClick={() => setUntil('')}>
            {t('I live here')}
          </button>
        )}
      </div>

      <label htmlFor="pe-bio">{t('About you')}</label>
      <textarea id="pe-bio" maxLength={300} rows={3} placeholder={t('Into Muay Thai, sunsets and finding the best khao soi…')} value={bio} onChange={(e) => setBio(e.target.value)} />
      <small className="profile-edit__count">{bio.length}/300</small>

      {error && <p className="form-error">{error}</p>}
      <button className="btn btn--sunset" type="submit" disabled={busy !== 'idle'}>
        {busy === 'saving' ? t('Saving…') : t('Save profile')}
      </button>
      <button type="button" className="link-btn" onClick={onCancel}>
        {t('Cancel')}
      </button>
      <TelegramJoin small label={t('Join Sabai Paradise on Telegram')} />
      <p className="fine-print">{t('Your profile is public: anyone on Sabai can see it. Don’t add your phone number or address.')}</p>
    </form>
  );
}
