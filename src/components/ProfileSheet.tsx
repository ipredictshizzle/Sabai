import { useEffect, useRef, useState } from 'react';
import type { Profile } from '../lib/auth';
import { cleanInstagram, fetchProfile, fetchProfilePlans, hereLabel, profileUrl, updateProfile, uploadAvatar, type FullProfile, type ProfilePlan } from '../lib/profiles';
import { whenLabel } from '../lib/plans';
import { zoneById } from '../data/phuketZones';
import { ORIGIN_NAMES, originFlag } from '../data/origins';
import { Avatar } from './AccountSheet';
import { TELEGRAM_URL } from '../config/contact';

interface Props {
  profileId: string;
  userId: string | null;
  onClose: () => void;
  onOpenPlan: (planId: string) => void;
  /** Your own profile changed (name or photo), so the top bar can update. */
  onSaved?: (p: Profile) => void;
}

/** Anyone's public profile; your own has an "Edit profile" button. */
export default function ProfileSheet({ profileId, userId, onClose, onOpenPlan, onSaved }: Props) {
  const [profile, setProfile] = useState<FullProfile | null | 'loading'>('loading');
  const [plans, setPlans] = useState<ProfilePlan[]>([]);
  const [editing, setEditing] = useState(false);
  const [copied, setCopied] = useState(false);
  const mine = userId === profileId;

  useEffect(() => {
    let cancelled = false;
    setProfile('loading');
    fetchProfile(profileId).then((p) => !cancelled && setProfile(p));
    fetchProfilePlans(profileId).then((p) => !cancelled && setPlans(p));
    return () => {
      cancelled = true;
    };
  }, [profileId]);

  async function share() {
    const url = profileUrl(profileId);
    const title = profile && profile !== 'loading' ? `${profile.display_name} on Sabai` : 'Sabai';
    if (navigator.share) {
      try {
        await navigator.share({ title, url });
        return;
      } catch {
        /* cancelled */
      }
    }
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      /* blocked */
    }
  }

  return (
    <div className="modal" role="dialog" aria-label="Profile" onClick={onClose}>
      <div className="modal__card profile" onClick={(e) => e.stopPropagation()}>
        <button className="card__close" onClick={onClose} aria-label="Close">
          ×
        </button>
        {profile === 'loading' ? (
          <p className="profile__loading">Loading profile…</p>
        ) : !profile ? (
          <p className="profile__loading">This profile isn’t available.</p>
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
              <h2>{profile.display_name}</h2>
              <div className="profile__chips">
                {profile.home_country && (
                  <span className="chip-soft">
                    {originFlag(profile.home_country)} From {profile.home_country}
                  </span>
                )}
                {hereLabel(profile.here_until) && <span className="chip-soft chip-soft--sun">🏝️ {hereLabel(profile.here_until)}</span>}
              </div>
              {profile.bio && <p className="profile__bio">{profile.bio}</p>}
              {profile.instagram && (
                <a className="profile__ig" href={`https://instagram.com/${profile.instagram}`} target="_blank" rel="noreferrer">
                  📸 @{profile.instagram}
                </a>
              )}
              {mine && !profile.bio && !profile.home_country && (
                <p className="profile__nudge">Add a photo, where you’re from and how long you’re here, so people know who they’re meeting.</p>
              )}
            </div>

            <div className="profile__actions">
              {mine && (
                <button className="btn btn--sunset" onClick={() => setEditing(true)}>
                  ✏️ Edit profile
                </button>
              )}
              <button className="share-btn" onClick={share}>
                {copied ? '✓ Link copied' : '🔗 Share profile'}
              </button>
            </div>

            <section className="section">
              <h3 className="section__title">🙌 {mine ? 'Your plans' : 'Going to'}</h3>
              {plans.length === 0 ? (
                <p className="profile__empty">{mine ? 'No plans yet. Post one or join one from “Tonight in Phuket”.' : 'No upcoming plans right now.'}</p>
              ) : (
                <ul className="profile__plans">
                  {plans.map((p) => (
                    <li key={p.id}>
                      <button onClick={() => onOpenPlan(p.id)}>
                        <span className="profile__plan-emoji">{zoneById(p.zone_id)?.emoji ?? '🙋'}</span>
                        <span className="profile__plan-text">
                          <strong>{p.title}</strong>
                          <small>
                            {whenLabel(p.starts_at)} · {p.place_name ?? zoneById(p.zone_id)?.name ?? 'Phuket'}
                            {p.created_by === profileId ? ' · Organiser' : ''}
                          </small>
                        </span>
                        <span aria-hidden="true">›</span>
                      </button>
                    </li>
                  ))}
                </ul>
              )}
            </section>

            {!mine && (
              <p className="fine-print">
                Meet in busy public places. Problem with this person?{' '}
                <a href={TELEGRAM_URL} target="_blank" rel="noreferrer">
                  Tell us on Telegram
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

function EditProfile({ profile, onCancel, onSaved }: { profile: FullProfile; onCancel: () => void; onSaved: (p: FullProfile) => void }) {
  const [name, setName] = useState(profile.display_name);
  const [from, setFrom] = useState(profile.home_country ?? '');
  const [until, setUntil] = useState(profile.here_until ?? '');
  const [bio, setBio] = useState(profile.bio ?? '');
  const [ig, setIg] = useState(profile.instagram ?? '');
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
    if (!display_name) return setError('Please add your name.');
    const instagram = ig.trim() ? cleanInstagram(ig) : null;
    if (ig.trim() && !instagram) return setError('That Instagram name doesn’t look right. Use letters, numbers, dots or underscores.');
    const edit = {
      display_name,
      bio: bio.trim().slice(0, 300) || null,
      home_country: from.trim().slice(0, 60) || null,
      here_until: until || null,
      instagram,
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
      <h2>Edit profile</h2>
      <div className="profile-edit__photo">
        <Avatar profile={{ id: profile.id, display_name: name || profile.display_name, avatar_url: photo }} size={88} />
        <button type="button" className="btn btn--ghost" disabled={busy !== 'idle'} onClick={() => fileRef.current?.click()}>
          {busy === 'photo' ? 'Uploading…' : photo ? '📷 Change photo' : '📷 Add a photo'}
        </button>
        <input ref={fileRef} type="file" accept="image/*" hidden onChange={pickPhoto} />
      </div>

      <label htmlFor="pe-name">Name</label>
      <input id="pe-name" maxLength={40} value={name} onChange={(e) => setName(e.target.value)} required />

      <label htmlFor="pe-from">Where are you from?</label>
      <input id="pe-from" list="pe-origins" maxLength={60} placeholder="e.g. England" value={from} onChange={(e) => setFrom(e.target.value)} />
      <datalist id="pe-origins">
        {ORIGIN_NAMES.map((n) => (
          <option key={n} value={n} />
        ))}
      </datalist>

      <label htmlFor="pe-until">In Phuket until</label>
      <div className="profile-edit__row">
        <input id="pe-until" type="date" min={today} value={until} onChange={(e) => setUntil(e.target.value)} />
        {until && (
          <button type="button" className="link-btn" onClick={() => setUntil('')}>
            I live here
          </button>
        )}
      </div>

      <label htmlFor="pe-bio">About you</label>
      <textarea id="pe-bio" maxLength={300} rows={3} placeholder="Into Muay Thai, sunsets and finding the best khao soi…" value={bio} onChange={(e) => setBio(e.target.value)} />
      <small className="profile-edit__count">{bio.length}/300</small>

      <label htmlFor="pe-ig">Instagram (optional)</label>
      <input id="pe-ig" maxLength={60} placeholder="@yourname" value={ig} onChange={(e) => setIg(e.target.value)} />

      {error && <p className="form-error">{error}</p>}
      <button className="btn btn--sunset" type="submit" disabled={busy !== 'idle'}>
        {busy === 'saving' ? 'Saving…' : 'Save profile'}
      </button>
      <button type="button" className="link-btn" onClick={onCancel}>
        Cancel
      </button>
      <p className="fine-print">Your profile is public: anyone on Sabai can see it. Don’t add your phone number or address.</p>
    </form>
  );
}
