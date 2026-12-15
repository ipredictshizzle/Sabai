import type { Country } from '../data/countries';
import Flag from './Flag';
import { COUNTRIES } from '../data/countries';
import { useEffect, useState } from 'react';
import { TELEGRAM_URL } from '../config/contact';
import { fetchPlacePhotos } from '../lib/photos';
import { countryPhotos, regionPhotos } from '../lib/localPhotos';
import { REGIONS } from '../data/regions';
import { landOf } from '../data/lands';
import { t, useLang } from '../i18n';

const LIVE_COUNT = COUNTRIES.filter((c) => c.live).length;

/** Quick facts for a country on the globe. Thailand is live; the rest are coming soon. */
export default function CountryCard({ country: c, onEnter, onClose }: { country: Country; onEnter: () => void; onClose: () => void }) {
  useLang();
  const name = t(c.name);
  const own = REGIONS.filter((r) => landOf(r) === c.id && r.status === 'live').flatMap((r) => {
    const ph = regionPhotos(r.id)[0];
    return ph ? [{ place: r.name, src: ph.src }] : [];
  });
  // Stored landmark photos, so every country has its own pictures even before it goes live.
  countryPhotos(c.id).forEach((p) => own.length < 6 && own.push({ place: p.caption ?? c.name, src: p.src }));
  const [photos, setPhotos] = useState<{ place: string; src: string }[]>(own);
  useEffect(() => {
    let live = true;
    setPhotos(own);
    if (own.length >= 2) return;
    fetchPlacePhotos(c.topPlaces).then((p) => live && p.length && setPhotos([...own, ...p.filter((x) => !own.some((o) => o.place === x.place))]));
    return () => {
      live = false;
    };
  }, [c]);
  return (
    <div className="card sheet country-card" role="dialog" aria-label={name}>
      <button className="card__close" onClick={onClose} aria-label={t('Close')}>
        ×
      </button>
      <div
        className={`country-card__hero ${c.live ? 'country-card__hero--live' : ''} ${photos[0] ? 'country-card__hero--photo' : ''}`}
        style={photos[0] ? { backgroundImage: `linear-gradient(180deg, rgba(15,17,26,.15) 0%, rgba(15,17,26,.75) 100%), url("${photos[0].src}")` } : undefined}
      >
        <Flag emoji={c.flag} size={34} className="country-card__flag" />
        <span className={`country-card__status ${c.live ? 'is-live' : ''}`}>{c.live ? `● ${t('Live on Sabai')}` : t('Coming soon')}</span>
        <h2>{name}</h2>
        <p>{c.knownFor}</p>
      </div>
      {photos.length > 1 && (
        <div className="country-photos" role="list" aria-label={t('Photos of {country}', { country: name })}>
          {photos.slice(1).map((p) => (
            <figure key={p.place} role="listitem">
              <img src={p.src} alt={p.place} loading="lazy" />
              <figcaption>{p.place}</figcaption>
            </figure>
          ))}
        </div>
      )}
      <div className="card__body">
        {c.live ? (
          <button className="btn btn--sunset country-card__cta" onClick={onEnter}>
            {t('Explore {country}', { country: name })} →
          </button>
        ) : (
          <p className="notice country-card__soon">
            <strong>🚧 {t('{country} is coming soon', { country: name })}</strong>
            <span>
              {t('We’re live in {n} countries so far.', { n: LIVE_COUNT })}{' '}
              <a href={TELEGRAM_URL} target="_blank" rel="noreferrer">
                {t('Join our Telegram')}
              </a>{' '}
              {t('to hear when {country} goes live.', { country: name })}
            </span>
          </p>
        )}
        <dl className="facts-grid">
          <div>
            <dt>📍 {t('Most visited')}</dt>
            <dd>{c.topPlaces.join(' · ')}</dd>
          </div>
          <div>
            <dt>⭐ {t('Must-see')}</dt>
            <dd>
              <ul>
                {c.mustSee.map((m) => (
                  <li key={m}>{m}</li>
                ))}
              </ul>
            </dd>
          </div>
          <div className="facts-grid__row">
            <div>
              <dt>🌤️ {t('Best time')}</dt>
              <dd>{c.bestTime}</dd>
            </div>
            <div>
              <dt>💰 {t('Money')}</dt>
              <dd>{c.money}</dd>
            </div>
          </div>
          <div>
            <dt>🗣️ {t('Language')}</dt>
            <dd>{c.language}</dd>
          </div>
          {c.goodToKnow?.length ? (
            <div className="facts-grid__notes">
              <dt>ℹ️ {t('Good to know')}</dt>
              <dd>
                <ul>
                  {c.goodToKnow.map((g) => (
                    <li key={g}>{g}</li>
                  ))}
                </ul>
              </dd>
            </div>
          ) : null}
        </dl>
      </div>
    </div>
  );
}

/** Bottom of the globe: Thailand first, then the rest (coming soon). */
export function WorldDeck({ onOpen }: { onOpen: (c: Country) => void }) {
  useLang();
  return (
    <div className="deck deck--world">
      <div className="deck__hint">
        <span className="guide__hand">👆</span> {t('Pick a country to start')}
      </div>
      <div className="deck__cards" role="list" aria-label={t('Countries')}>
        {[...COUNTRIES.filter((c) => c.live), ...COUNTRIES.filter((c) => !c.live)].map((c) => (
          <button key={c.id} role="listitem" className={`country-tile ${c.live ? 'country-tile--live' : ''}`} onClick={() => onOpen(c)}>
            <Flag emoji={c.flag} size={22} className="country-tile__flag" />
            <span className="country-tile__text">
              <strong>{t(c.name)}</strong>
              <small>{c.live ? `● ${t('Live now')}` : t('Coming soon')}</small>
            </span>
          </button>
        ))}
      </div>
    </div>
  );
}
