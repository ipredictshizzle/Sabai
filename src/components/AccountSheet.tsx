import { useEffect, useState } from 'react';
import type { Session } from '@supabase/supabase-js';
import { getAuthProviders, sendEmailLink, signInWithGoogle, signOut, updateDisplayName, type Profile } from '../lib/auth';
import TelegramCard from './TelegramCard';
import TelegramJoin from './TelegramJoin';
import { t, useLang } from '../i18n';
import type { Social } from '../lib/useSocial';
import type { HubTab } from './SocialHub';
import { RequestsList } from './Feed';

interface Props {
  session: Session | null;
  profile: Profile | null;
  onProfile: (p: Profile) => void;
  onClose: () => void;
  onOpenProfile?: (id: string) => void;
  /** Open the social hub on a tab (feed, chats, people). */
  onOpenHub?: (tab: HubTab) => void;
  social?: Social;
  /** Why we're asking, e.g. "Sign in to join plans". */
  reason?: string | null;
}

/** Sign in (Google or email link) or, when signed in, your profile. */
export default function AccountSheet({ session, profile, onProfile, onClose, reason, onOpenProfile, onOpenHub, social }: Props) {
  useLang();
  return (
    <div className="modal" role="dialog" aria-label={session ? t('Your account') : t('Sign in')} onClick={onClose}>
      <div className="modal__card" onClick={(e) => e.stopPropagation()}>
        <button className="card__close" onClick={onClose} aria-label={t('Close')}>
          ×
        </button>
        {session ? <SignedIn session={session} profile={profile} onProfile={onProfile} onOpenProfile={onOpenProfile} onOpenHub={onOpenHub} social={social} /> : <SignIn reason={reason} />}
        <TelegramCard />
        <div className="account__qr">
          <TelegramJoin small label={t('Show Telegram QR code')} />
        </div>
      </div>
    </div>
  );
}

function SignIn({ reason }: { reason?: string | null }) {
  useLang();
  const [email, setEmail] = useState('');
  const [state, setState] = useState<{ status: 'idle' | 'sending' | 'sent' } | { status: 'error'; message: string }>({ status: 'idle' });
  const [google, setGoogle] = useState<boolean | null>(null);

  useEffect(() => {
    getAuthProviders().then((p) => setGoogle(p.google));
  }, []);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setState({ status: 'sending' });
    try {
      await sendEmailLink(email.trim());
      setState({ status: 'sent' });
    } catch (err) {
      setState({ status: 'error', message: (err as Error).message });
    }
  }

  async function withGoogle() {
    try {
      await signInWithGoogle();
    } catch (err) {
      setState({ status: 'error', message: (err as Error).message });
    }
  }

  if (state.status === 'sent')
    return (
      <div className="account">
        <div className="account__big">📬</div>
        <h2>{t('Check your email')}</h2>
        <p>
          {t('We sent a sign-in link to')} <strong>{email}</strong>. {t('Open it on this device and you’ll come straight back here, signed in.')}
        </p>
        <button className="link-btn" onClick={() => setState({ status: 'idle' })}>
          {t('Use a different email')}
        </button>
      </div>
    );

  return (
    <div className="account">
      <div className="account__big">👋</div>
      <h2>{t('Join Sabai')}</h2>
      <p>{reason ? t(reason) : t('Sign in to see who’s going out, join plans and leave reviews. It’s free.')}</p>

      {google !== false && (
        <button className="btn btn--google" onClick={withGoogle} disabled={google === null}>
          <GoogleG /> {t('Continue with Google')}
        </button>
      )}
      {google !== false && <div className="divider">{t('or')}</div>}

      <form onSubmit={submit} className="email-form">
        <label htmlFor="sabai-email">{t('Email')}</label>
        <input
          id="sabai-email"
          type="email"
          required
          autoComplete="email"
          inputMode="email"
          placeholder="you@example.com"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
        <button className="btn btn--sunset" type="submit" disabled={state.status === 'sending'}>
          {state.status === 'sending' ? t('Sending…') : t('Email me a sign-in link')}
        </button>
      </form>
      {state.status === 'error' && <p className="form-error">{state.message}</p>}
      <p className="fine-print">
        {t('No password needed. By signing in you agree to our')}{' '}
        <a href={`${import.meta.env.BASE_URL}terms.html`} target="_blank" rel="noreferrer">
          {t('terms')}
        </a>{' '}
        {t('and')}{' '}
        <a href={`${import.meta.env.BASE_URL}privacy.html`} target="_blank" rel="noreferrer">
          {t('privacy policy')}
        </a>
        .
      </p>
    </div>
  );
}

function SignedIn({
  session,
  profile,
  onProfile,
  onOpenProfile,
  onOpenHub,
  social,
}: {
  session: Session;
  profile: Profile | null;
  onProfile: (p: Profile) => void;
  onOpenProfile?: (id: string) => void;
  onOpenHub?: (tab: HubTab) => void;
  social?: Social;
}) {
  useLang();
  const [name, setName] = useState(profile?.display_name ?? '');
  const [saved, setSaved] = useState<'idle' | 'saving' | 'saved' | string>('idle');
  useEffect(() => setName(profile?.display_name ?? ''), [profile]);

  async function save(e: React.FormEvent) {
    e.preventDefault();
    const trimmed = name.trim().slice(0, 40);
    if (!trimmed) return;
    setSaved('saving');
    try {
      await updateDisplayName(session.user.id, trimmed);
      onProfile({ id: session.user.id, display_name: trimmed, avatar_url: profile?.avatar_url ?? null });
      setSaved('saved');
    } catch (err) {
      setSaved((err as Error).message);
    }
  }

  return (
    <div className="account">
      <Avatar profile={profile} size={64} />
      <h2>{profile?.display_name ?? t('You’re signed in')}</h2>
      <p>{session.user.email}</p>
      {onOpenProfile && (
        <button className="btn btn--sunset" onClick={() => onOpenProfile(session.user.id)}>
          👤 {t('My profile')}
        </button>
      )}
      {onOpenHub && (
        <div className="me-grid">
          <button onClick={() => onOpenHub('feed')}>
            <span>🏠</span>
            {t('Feed')}
          </button>
          <button onClick={() => onOpenHub('chats')}>
            <span>💬</span>
            {t('Chats')}
            {social && social.unreadChats > 0 && <b className="dot-badge">{social.unreadChats}</b>}
          </button>
          <button onClick={() => onOpenHub('friends')}>
            <span>👥</span>
            {t('People')}
            {social && social.requestCount > 0 && <b className="dot-badge">{social.requestCount}</b>}
          </button>
        </div>
      )}
      {social && onOpenProfile && <RequestsList userId={session.user.id} social={social} onOpenProfile={onOpenProfile} compact />}
      <form onSubmit={save} className="email-form">
        <label htmlFor="sabai-name">{t('Your name on Sabai')}</label>
        <input id="sabai-name" maxLength={40} value={name} onChange={(e) => setName(e.target.value)} />
        <button className="btn btn--ghost" type="submit" disabled={saved === 'saving'}>
          {saved === 'saving' ? t('Saving…') : saved === 'saved' ? t('Saved ✓') : t('Save name')}
        </button>
      </form>
      {saved !== 'idle' && saved !== 'saving' && saved !== 'saved' && <p className="form-error">{saved}</p>}
      <button className="link-btn" onClick={() => signOut()}>
        {t('Sign out')}
      </button>
    </div>
  );
}

export function Avatar({ profile, size = 34 }: { profile: Profile | null; size?: number }) {
  const initial = (profile?.display_name ?? '?').trim().charAt(0).toUpperCase();
  const [broken, setBroken] = useState<string | null>(null);
  const url = profile?.avatar_url;
  return url && broken !== url ? (
    <img className="avatar" src={url} alt="" width={size} height={size} referrerPolicy="no-referrer" onError={() => setBroken(url)} />
  ) : (
    <span className="avatar avatar--initial" style={{ width: size, height: size, fontSize: size * 0.45 }}>
      {initial}
    </span>
  );
}

function GoogleG() {
  return (
    <svg width="18" height="18" viewBox="0 0 48 48" aria-hidden="true">
      <path fill="#FFC107" d="M43.6 20.5H42V20H24v8h11.3C33.7 32.7 29.2 36 24 36c-6.6 0-12-5.4-12-12s5.4-12 12-12c3.1 0 5.8 1.2 7.9 3.1l5.7-5.7C34 6.1 29.3 4 24 4 12.9 4 4 12.9 4 24s8.9 20 20 20 20-8.9 20-20c0-1.3-.1-2.4-.4-3.5z" />
      <path fill="#FF3D00" d="m6.3 14.7 6.6 4.8C14.7 15.1 19 12 24 12c3.1 0 5.8 1.2 7.9 3.1l5.7-5.7C34 6.1 29.3 4 24 4 16.3 4 9.7 8.3 6.3 14.7z" />
      <path fill="#4CAF50" d="M24 44c5.2 0 9.9-2 13.4-5.2l-6.2-5.2C29.2 35.1 26.7 36 24 36c-5.2 0-9.6-3.3-11.3-8l-6.5 5C9.5 39.6 16.2 44 24 44z" />
      <path fill="#1976D2" d="M43.6 20.5H42V20H24v8h11.3c-.8 2.2-2.2 4.2-4.1 5.6l6.2 5.2C37 39.2 44 34 44 24c0-1.3-.1-2.4-.4-3.5z" />
    </svg>
  );
}
