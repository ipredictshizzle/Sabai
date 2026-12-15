import { useEffect, useState } from 'react';
import { deleteReview, fetchReviews, saveReview, starsText, summarise, type Review } from '../lib/reviews';
import { timeLabel } from '../lib/chat';
import { Avatar } from './AccountSheet';
import { t, useLang } from '../i18n';

/** Read-only row of stars, e.g. ★★★★☆. */
export function Stars({ value, size = 15 }: { value: number; size?: number }) {
  useLang();
  return (
    <span className="stars" style={{ fontSize: size }} aria-label={t('{n} out of 5 stars', { n: starsText(value) })}>
      {[1, 2, 3, 4, 5].map((n) => (
        <span key={n} className={value >= n - 0.25 ? 'is-on' : value >= n - 0.75 ? 'is-half' : ''}>
          ★
        </span>
      ))}
    </span>
  );
}

const WORDS = ['', 'Not good', 'OK', 'Good', 'Great', 'Amazing'];

interface Props {
  place: { id: string; name: string };
  userId: string | null;
  onNeedSignIn: (reason: string) => void;
  onOpenProfile: (id: string) => void;
}

/** "⭐ Sabai reviews" on a place: average, your review (write / edit / delete) and everyone else's. */
export default function Reviews({ place, userId, onNeedSignIn, onOpenProfile }: Props) {
  useLang();
  const [reviews, setReviews] = useState<Review[] | null>(null);
  const [failed, setFailed] = useState(false);
  const [editing, setEditing] = useState(false);
  const [rating, setRating] = useState(0);
  const [body, setBody] = useState('');
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const load = () =>
    fetchReviews(place.id)
      .then((r) => {
        setReviews(r);
        setFailed(false);
      })
      .catch(() => setFailed(true));

  useEffect(() => {
    let live = true;
    fetchReviews(place.id)
      .then((r) => live && setReviews(r))
      .catch(() => live && setFailed(true));
    return () => {
      live = false;
    };
  }, [place.id]);

  const mine = reviews?.find((r) => r.user_id === userId) ?? null;
  const others = (reviews ?? []).filter((r) => r.user_id !== userId);
  const sum = summarise(reviews ?? []);

  function startWriting(stars = 0) {
    if (!userId) return onNeedSignIn(t('Sign in to rate {name}. It’s free.', { name: place.name }));
    setRating(stars || mine?.rating || 0);
    setBody(mine?.body ?? '');
    setError(null);
    setEditing(true);
  }

  async function save() {
    if (!userId || !rating) return;
    setBusy(true);
    setError(null);
    try {
      await saveReview(place, userId, rating, body);
      setEditing(false);
      await load();
    } catch (e) {
      setError((e as Error).message);
    } finally {
      setBusy(false);
    }
  }

  async function remove() {
    if (!mine || !window.confirm(t('Delete your review?'))) return;
    try {
      await deleteReview(mine.id);
      await load();
    } catch (e) {
      setError((e as Error).message);
    }
  }

  return (
    <section className="rv" aria-label={t('Sabai reviews')}>
      <div className="rv__head">
        <strong>⭐ {t('Sabai reviews')}</strong>
        {sum.count > 0 && (
          <span className="rv__avg">
            <b>{starsText(sum.avg)}</b> <Stars value={sum.avg} /> <small>({sum.count})</small>
          </span>
        )}
      </div>

      {failed && <p className="rv__empty">{t('Reviews couldn’t load. Check your connection.')}</p>}

      {editing ? (
        <div className="rv__form">
          <div className="rv__pick" role="radiogroup" aria-label={t('Your rating')}>
            {[1, 2, 3, 4, 5].map((n) => (
              <button key={n} role="radio" aria-checked={rating === n} aria-label={n > 1 ? t('{n} stars', { n }) : t('1 star')} className={rating >= n ? 'is-on' : ''} onClick={() => setRating(n)}>
                ★
              </button>
            ))}
            <span className="rv__word">{WORDS[rating] ? t(WORDS[rating]) : t('Tap the stars')}</span>
          </div>
          <textarea
            value={body}
            onChange={(e) => setBody(e.target.value.slice(0, 1000))}
            rows={3}
            placeholder={t('What was it like? Prices, tips, what to order… (optional)')}
            aria-label={t('Your review')}
          />
          {error && <p className="form-error">{error}</p>}
          <div className="rv__btns">
            <button className="btn btn--primary" disabled={!rating || busy} onClick={save}>
              {busy ? t('Saving…') : mine ? t('Update review') : t('Post review')}
            </button>
            <button className="btn btn--ghost" onClick={() => setEditing(false)}>
              {t('Cancel')}
            </button>
          </div>
        </div>
      ) : mine ? (
        <div className="rv__item rv__item--mine">
          <div className="rv__who">
            <span>{t('Your review')}</span>
            <Stars value={mine.rating} />
          </div>
          {mine.body && <p>{mine.body}</p>}
          <div className="rv__mine-btns">
            <button className="link-btn" onClick={() => startWriting()}>
              {t('Edit')}
            </button>
            <button className="link-btn" onClick={remove}>
              {t('Delete')}
            </button>
          </div>
        </div>
      ) : (
        reviews && (
          <div className="rv__cta">
            <span>{sum.count ? t('Been here? Add your rating:') : t('Be the first to rate {name}:', { name: place.name })}</span>
            <div className="rv__pick rv__pick--quick">
              {[1, 2, 3, 4, 5].map((n) => (
                <button key={n} aria-label={n > 1 ? t('Rate {n} stars', { n }) : t('Rate 1 star')} onClick={() => startWriting(n)}>
                  ★
                </button>
              ))}
            </div>
          </div>
        )
      )}

      {others.length > 0 && (
        <ul className="rv__list">
          {others.map((r) => (
            <li key={r.id} className="rv__item">
              <button className="rv__who" onClick={() => onOpenProfile(r.user_id)}>
                <Avatar profile={r.author} size={28} />
                <span>{r.author?.display_name ?? t('Someone')}</span>
                <Stars value={r.rating} size={13} />
                <small>{timeLabel(r.created_at)}</small>
              </button>
              {r.body && <p>{r.body}</p>}
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
