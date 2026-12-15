import { useState } from 'react';
import { CATEGORY_ICONS, type Category } from '../data/phuketZones';
import { cityOfZone, zoneById } from '../data/cities';
import type { Profile } from '../lib/auth';
import { deletePlan, inWindow, joinPlan, leavePlan, planUrl, shareText, whenLabel, type Plan, type PlanWindow } from '../lib/plans';
import { TELEGRAM_URL } from '../config/contact';
import { Avatar } from './AccountSheet';
import TelegramIcon from './TelegramIcon';
import { shareStory } from '../lib/storyCard';
import { t, useLang } from '../i18n';

interface Props {
  cityName: string;
  plans: Plan[];
  status: 'loading' | 'ready' | 'error';
  userId: string | null;
  selected: Plan | null;
  onSelect: (plan: Plan | null) => void;
  onMakePlan: () => void;
  onChanged: () => void;
  onNeedSignIn: () => void;
  onOpenProfile: (id: string) => void;
  onClose: () => void;
}

const TABS: { id: PlanWindow; emoji: string; label: string }[] = [
  { id: 'tonight', emoji: '🌙', label: 'Tonight' },
  { id: 'weekend', emoji: '🎉', label: 'This weekend' },
  { id: 'upcoming', emoji: '📅', label: 'All upcoming' },
];

export function planEmoji(p: Plan) {
  if (p.category && p.category in CATEGORY_ICONS) return CATEGORY_ICONS[p.category as Category];
  const s = p.title.toLowerCase();
  if (/drink|beer|bar|party|club|night/.test(s)) return '🍻';
  if (/dinner|lunch|food|eat|brunch|breakfast/.test(s)) return '🍜';
  if (/muay|box|gym|train|run|yoga|fit/.test(s)) return '🥊';
  if (/beach|swim|surf/.test(s)) return '🏖️';
  if (/sunset|view/.test(s)) return '🌅';
  if (/bike|ride|trip|tour|island|boat/.test(s)) return '🛵';
  if (/coffee|cafe|café/.test(s)) return '☕';
  return zoneById(p.zone_id)?.emoji ?? '🙋';
}

export function AvatarStack({ people, max = 5, size = 28 }: { people: Profile[]; max?: number; size?: number }) {
  const shown = people.slice(0, max);
  return (
    <span className="avatar-stack">
      {shown.map((p) => (
        <span key={p.id} className="avatar-stack__item" title={p.display_name}>
          <Avatar profile={p} size={size} />
        </span>
      ))}
      {people.length > max && <span className="avatar-stack__more">+{people.length - max}</span>}
    </span>
  );
}

export default function PlansSheet({ cityName, plans, status, userId, selected, onSelect, onMakePlan, onChanged, onNeedSignIn, onOpenProfile, onClose }: Props) {
  useLang();
  const [tab, setTab] = useState<PlanWindow>('tonight');
  const counts = Object.fromEntries(TABS.map((tb) => [tb.id, plans.filter((p) => inWindow(p, tb.id)).length])) as Record<PlanWindow, number>;
  const list = plans.filter((p) => inWindow(p, tab));

  if (selected) return <PlanDetail plan={selected} userId={userId} onBack={() => onSelect(null)} onChanged={onChanged} onNeedSignIn={onNeedSignIn} onOpenProfile={onOpenProfile} />;

  return (
    <div className="card sheet plans-sheet" role="dialog" aria-label={t('Who’s going')}>
      <button className="card__close" onClick={onClose} aria-label={t('Close')}>
        ×
      </button>
      <div className="plans-sheet__hero">
        <span className="plans-sheet__kicker">{cityName} · {t('Who’s going')}</span>
        <h2>{t('Find your people')} 🙌</h2>
        <p>{t('Join a plan, or post your own and let others come along.')}</p>
        <button className="btn btn--white" onClick={onMakePlan}>
          ＋ {t('Make a plan')}
        </button>
      </div>
      <div className="card__body">
        <div className="scroll-row" role="tablist">
          {TABS.map((tb) => (
            <button key={tb.id} role="tab" aria-selected={tab === tb.id} className={`chip ${tab === tb.id ? 'is-active' : ''}`} onClick={() => setTab(tb.id)}>
              {tb.emoji} {t(tb.label)}
              {counts[tb.id] > 0 && <span className="chip__count">{counts[tb.id]}</span>}
            </button>
          ))}
        </div>

        {status === 'loading' && <p className="empty">{t('Loading plans…')}</p>}
        {status === 'error' && <p className="empty">{t('Could not load plans right now. Check your connection.')}</p>}
        {status === 'ready' && list.length === 0 && (
          <div className="plans-empty">
            <div className="plans-empty__emoji">🌴</div>
            <strong>{tab === 'tonight' ? t('No plans tonight yet') : tab === 'weekend' ? t('Nothing posted for the weekend yet') : t('No plans yet')}</strong>
            <span>{t('Be the first. Post a plan and people can join you.')}</span>
            <button className="btn btn--sunset" onClick={onMakePlan}>
              ＋ {t('Make the first plan')}
            </button>
          </div>
        )}
        <ul className="plan-list">
          {list.map((p) => (
            <li key={p.id}>
              <PlanRow plan={p} onOpen={() => onSelect(p)} mine={Boolean(userId && p.going.some((g) => g.id === userId))} />
            </li>
          ))}
        </ul>

        <a className="tg-inline" href={TELEGRAM_URL} target="_blank" rel="noreferrer">
          <TelegramIcon size={16} /> {t('Chat with everyone on Sabai Paradise, our Telegram for all of Thailand')}
        </a>
      </div>
    </div>
  );
}

export function PlanRow({ plan, onOpen, mine }: { plan: Plan; onOpen: () => void; mine?: boolean }) {
  useLang();
  const town = zoneById(plan.zone_id);
  const full = plan.max_people != null && plan.going.length >= plan.max_people;
  return (
    <button className="plan-row" onClick={onOpen}>
      <span className="plan-row__emoji">{planEmoji(plan)}</span>
      <span className="plan-row__body">
        <span className="plan-row__when">{whenLabel(plan.starts_at)}</span>
        <span className="plan-row__title">{plan.title}</span>
        <span className="plan-row__where">
          📍 {plan.place_name ? `${plan.place_name}, ` : ''}
          {town?.name ?? t('Thailand')}
        </span>
        <span className="plan-row__going">
          <AvatarStack people={plan.going} size={24} />
          <span>
            {t('{n} going', { n: plan.going.length })}
            {plan.max_people ? ` · ${full ? t('full') : t('{n} spots left', { n: plan.max_people - plan.going.length })}` : ''}
          </span>
          {mine && <span className="tag tag--green">{t('You’re in')}</span>}
        </span>
      </span>
    </button>
  );
}

function PlanDetail({ plan, userId, onBack, onChanged, onNeedSignIn, onOpenProfile }: { plan: Plan; userId: string | null; onBack: () => void; onChanged: () => void; onNeedSignIn: () => void; onOpenProfile: (id: string) => void }) {
  useLang();
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);
  const [story, setStory] = useState<'idle' | 'making' | 'downloaded'>('idle');
  const town = zoneById(plan.zone_id);
  const going = Boolean(userId && plan.going.some((g) => g.id === userId));
  const mine = userId === plan.created_by;
  const full = plan.max_people != null && plan.going.length >= plan.max_people;
  const url = planUrl(plan.id);
  const text = shareText(plan);

  async function act(fn: () => Promise<void>) {
    setBusy(true);
    setError(null);
    try {
      await fn();
      onChanged();
    } catch (e) {
      setError((e as Error).message);
    } finally {
      setBusy(false);
    }
  }

  async function storyCard() {
    setStory('making');
    try {
      const r = await shareStory({
        emoji: planEmoji(plan),
        title: plan.title,
        when: whenLabel(plan.starts_at),
        where: [plan.place_name, town?.name, cityOfZone(plan.zone_id)?.name].filter(Boolean).join(', '),
        going: plan.going.length,
        url,
      });
      setStory(r === 'downloaded' ? 'downloaded' : 'idle');
    } catch {
      setStory('idle');
    }
  }

  async function share() {
    if (navigator.share) {
      try {
        await navigator.share({ title: plan.title, text, url });
        return;
      } catch {
        /* cancelled: fall through to copy */
      }
    }
    try {
      await navigator.clipboard.writeText(`${text} ${url}`);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      /* clipboard blocked */
    }
  }

  return (
    <div className="card sheet plan-detail" role="dialog" aria-label={plan.title}>
      <button className="card__close card__close--back" onClick={onBack} aria-label={t('Back to plans')}>
        ‹
      </button>
      <div className="plan-detail__hero">
        <span className="plan-detail__emoji">{planEmoji(plan)}</span>
        <span className="plans-sheet__kicker">{whenLabel(plan.starts_at)}</span>
        <h2>{plan.title}</h2>
        <p>
          📍 {plan.place_name ? `${plan.place_name}, ` : ''}
          {town?.name ?? t('Thailand')}
        </p>
      </div>
      <div className="card__body">
        {plan.details && <p className="plan-detail__details">{plan.details}</p>}

        <section className="section">
          <h3 className="section__title">
            🙌 {plan.max_people ? t('{n} going of {max}', { n: plan.going.length, max: plan.max_people }) : t('{n} going', { n: plan.going.length })}
          </h3>
          <ul className="people">
            {plan.going.map((p) => (
              <li key={p.id}>
                <button className="people__btn" onClick={() => onOpenProfile(p.id)} aria-label={t('Open {name}’s profile', { name: p.display_name })}>
                  <Avatar profile={p} size={36} />
                  <span>
                    {p.display_name}
                    {p.id === plan.created_by && <small>{t('Organiser')}</small>}
                    {p.id === userId && p.id !== plan.created_by && <small>{t('You')}</small>}
                  </span>
                  <span className="people__chev" aria-hidden="true">›</span>
                </button>
              </li>
            ))}
          </ul>
        </section>

        {error && <p className="form-error">{error}</p>}
        {!userId ? (
          <button className="btn btn--sunset" onClick={onNeedSignIn}>
            {t('Sign in to join')} 🙋
          </button>
        ) : going && !mine ? (
          <button className="btn btn--ghost" disabled={busy} onClick={() => act(() => leavePlan(plan.id, userId))}>
            {t('You’re going')} ✓ · {t('Leave plan')}
          </button>
        ) : !going ? (
          <button className="btn btn--sunset" disabled={busy || full} onClick={() => act(() => joinPlan(plan.id, userId))}>
            {full ? t('This plan is full') : busy ? t('Joining…') : `${t('I’m in!')} 🙋`}
          </button>
        ) : (
          <p className="notice notice--green">
            <strong>🎉 {t('It’s your plan')}</strong>
            <span>{t('Share it so people can join you.')}</span>
          </p>
        )}

        <div className="share-row">
          <button className="share-btn" onClick={share}>
            {copied ? `✓ ${t('Link copied')}` : `🔗 ${t('Share')}`}
          </button>
          <a className="share-btn share-btn--tg" href={`https://t.me/share/url?url=${encodeURIComponent(url)}&text=${encodeURIComponent(text)}`} target="_blank" rel="noreferrer">
            <TelegramIcon size={15} /> Telegram
          </a>
          <a className="share-btn share-btn--wa" href={`https://wa.me/?text=${encodeURIComponent(`${text} ${url}`)}`} target="_blank" rel="noreferrer">
            💬 WhatsApp
          </a>
        </div>
        <button className="story-btn" onClick={storyCard} disabled={story === 'making'}>
          📸 {story === 'making' ? t('Making your picture…') : story === 'downloaded' ? t('Saved! Post it to your story') : t('Share to Instagram / TikTok story')}
        </button>

        {mine && (
          <button
            className="link-btn link-btn--danger"
            disabled={busy}
            onClick={() => {
              if (window.confirm(t('Delete this plan for everyone?'))) act(() => deletePlan(plan.id)).then(onBack);
            }}
          >
            {t('Delete plan')}
          </button>
        )}
        <p className="fine-print">
          {t('Meet in busy public places. Something wrong with this plan?')}{' '}
          <a href={TELEGRAM_URL} target="_blank" rel="noreferrer">
            {t('Tell us on Telegram')}
          </a>
          .
        </p>
      </div>
    </div>
  );
}
