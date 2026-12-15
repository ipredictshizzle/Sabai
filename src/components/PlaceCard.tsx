import { activeLand } from '../lib/land';
import { useState } from 'react';
import { CATEGORY_COLORS, CATEGORY_LABELS } from '../data/phuketZones';
import type { Place } from '../lib/places';
import { openState, weekLines } from '../lib/hours';
import { getMyLocation, getRoute, googlePlaceUrl, type Route } from '../lib/directions';
import { satellitePhoto } from '../lib/photos';
import PhotoStrip from './PhotoStrip';
import TelegramCard from './TelegramCard';
import { PlanRow } from './PlansSheet';
import type { Plan } from '../lib/plans';
import Reviews from './Reviews';
import { t, useLang } from '../i18n';

interface Props {
  place: Place;
  onBack: () => void;
  onRoute: (route: Route | null) => void;
  plans: Plan[];
  onOpenPlan: (p: Plan) => void;
  onMakePlan: () => void;
  userId: string | null;
  onNeedSignIn: (reason: string) => void;
  onOpenProfile: (id: string) => void;
}

const prettyUrl = (u: string) => u.replace(/^https?:\/\/(www\.)?/, '').replace(/\/$/, '');

export default function PlaceCard({ place, onBack, onRoute, plans, onOpenPlan, onMakePlan, userId, onNeedSignIn, onOpenProfile }: Props) {
  useLang();
  const [routeState, setRouteState] = useState<{ status: 'idle' | 'loading' } | { status: 'done'; route: Route } | { status: 'error'; message: string }>({
    status: 'idle',
  });
  const st = openState(place.hours);
  const week = weekLines(place.hours);
  const color = CATEGORY_COLORS[place.category];
  const photos = [...(place.photos ?? []), satellitePhoto(place.lng, place.lat, 17.4, t('Exact location'))];
  const google = googlePlaceUrl(place.name, place.address);

  async function showRoute() {
    setRouteState({ status: 'loading' });
    try {
      const from = await getMyLocation();
      const route = await getRoute(from, [place.lng, place.lat]);
      setRouteState({ status: 'done', route });
      onRoute(route);
    } catch (e) {
      setRouteState({ status: 'error', message: (e as Error).message });
      onRoute(null);
    }
  }

  return (
    <div className="card sheet place-card" role="dialog" aria-label={place.name}>
      <button className="card__close card__close--back" onClick={onBack} aria-label={t('Back to list')}>
        ‹
      </button>
      <PhotoStrip photos={photos}>
        <span className="hero__crumb" style={{ background: color }}>
          {t(CATEGORY_LABELS[place.category])}
        </span>
      </PhotoStrip>

      <div className="card__body">
        <h2 className="place-card__name">{place.name}</h2>
        <div className="place-card__sub">
          {place.kind && <span className="place-card__kind">{place.kind}</span>}
          {st && <span className={`status ${st.open ? 'status--open' : 'status--closed'}`}>{st.label}</span>}
        </div>

        {place.source === 'sabai-listed' && (
          <div className="notice notice--green">
            <strong>🌿 {t('Sabai pick')}</strong>
            <span>{t('A licensed shop listed by the Sabai team.')} {activeLand().cannabisNote ?? 'Thai rules require a medical certificate or prescription to buy; ask the shop.'}</span>
          </div>
        )}
        {place.licence && (
          <div className="notice notice--green">
            <strong>🌿 {t('DTAM licensed clinic')}</strong>
            <span>
              {t('Licence {code}, valid until {expires}. Checked on the official DTAM map {date}. A prescription is required.', {
                code: place.licence.code,
                expires: place.licence.expires,
                date: place.licence.verifiedAt.slice(0, 10),
              })}
            </span>
          </div>
        )}

        <div className="actions">
          <button className="action" onClick={showRoute} disabled={routeState.status === 'loading'}>
            <span className="action__icon action__icon--primary">🚗</span>
            {routeState.status === 'loading' ? t('Finding…') : t('Route')}
          </button>
          <a className="action" href={google} target="_blank" rel="noreferrer">
            <span className="action__icon">📷</span>
            {t('Photos & menu')}
          </a>
          {place.phone && (
            <a className="action" href={`tel:${place.phone}`}>
              <span className="action__icon">📞</span>
              {t('Call')}
            </a>
          )}
          {place.website && (
            <a className="action" href={place.website} target="_blank" rel="noreferrer">
              <span className="action__icon">🌐</span>
              {t('Website')}
            </a>
          )}
        </div>

        <button className="go-here" onClick={onMakePlan}>
          <span className="go-here__emoji">🙋</span>
          <span>
            <strong>{t('I’m going here')}</strong>
            <small>{t('Make a plan so others can join you')}</small>
          </span>
          <span aria-hidden>›</span>
        </button>
        {plans.length > 0 && (
          <section className="section">
            <h3 className="section__title">🔥 {t('Who’s going here')}</h3>
            <ul className="plan-list">
              {plans.map((p) => (
                <li key={p.id}>
                  <PlanRow plan={p} onOpen={() => onOpenPlan(p)} />
                </li>
              ))}
            </ul>
          </section>
        )}

        {routeState.status === 'done' && (
          <p className="route-result">
            {t('About')} <strong>{t('{n} min', { n: routeState.route.minutes })}</strong> · {t('{n} km by road', { n: routeState.route.km })}
          </p>
        )}
        {routeState.status === 'error' && <p className="route-result route-result--error">{routeState.message}</p>}

        <ul className="facts">
          {place.address && (
            <li>
              <span>📍</span>
              <span>{place.address}</span>
            </li>
          )}
          {place.phone && (
            <li>
              <span>📞</span>
              <a href={`tel:${place.phone}`}>{place.phone}</a>
            </li>
          )}
          {place.website && (
            <li>
              <span>🌐</span>
              <a href={place.website} target="_blank" rel="noreferrer">
                {prettyUrl(place.website)}
              </a>
            </li>
          )}
        </ul>

        {week.length > 0 && (
          <details className="hours">
            <summary>🕒 {t('Opening hours')}</summary>
            <ul>
              {week.map((l) => (
                <li key={l}>{l}</li>
              ))}
            </ul>
          </details>
        )}

        <a className="google-link" href={google} target="_blank" rel="noreferrer">
          <span>
            <strong>{t('See photos, menu & reviews')}</strong>
            <small>{t('Opens {name} on Google Maps', { name: place.name })}</small>
          </span>
          <span aria-hidden>↗</span>
        </a>

        <Reviews place={place} userId={userId} onNeedSignIn={onNeedSignIn} onOpenProfile={onOpenProfile} />
        <div className="section">
          <TelegramCard compact title={t('Been here? Tell us on Telegram')} />
        </div>
        <p className="source-note">
          {place.source === 'mapbox' ? t('Place info © Mapbox. Details can change; check before you go.') : t('Listed by Sabai.')}
        </p>
      </div>
    </div>
  );
}
