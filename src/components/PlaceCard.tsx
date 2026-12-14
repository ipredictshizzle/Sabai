import { useState } from 'react';
import { CATEGORY_LABELS } from '../data/phuketZones';
import type { Place } from '../lib/places';
import { openState, weekLines } from '../lib/hours';
import { getMyLocation, getRoute, googleMapsUrl, type Route } from '../lib/directions';

interface Props {
  place: Place;
  onBack: () => void;
  onRoute: (route: Route | null) => void;
}

export default function PlaceCard({ place, onBack, onRoute }: Props) {
  const [routeState, setRouteState] = useState<{ status: 'idle' | 'loading' } | { status: 'done'; route: Route } | { status: 'error'; message: string }>({
    status: 'idle',
  });
  const st = openState(place.hours);
  const week = weekLines(place.hours);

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
    <div className="card place-card" role="dialog" aria-label={place.name}>
      <button className="card__close" onClick={onBack} aria-label="Back to list">
        ‹
      </button>
      <div className="card__body">
        <span className="zone-panel__area">{CATEGORY_LABELS[place.category]}</span>
        <h2>{place.name}</h2>
        <p className="place-card__kind">{place.kind}</p>
        {st && <p className={`place-card__open ${st.open ? 'is-open' : 'is-closed'}`}>{st.label}</p>}

        {place.licence && (
          <div className="licence">
            <strong>Licensed medical cannabis clinic</strong>
            <span>DTAM code {place.licence.code}</span>
            <span>Licence valid until {place.licence.expires}</span>
            <span>Checked on the official DTAM map {place.licence.verifiedAt.slice(0, 10)}</span>
            <span>A prescription is required.</span>
          </div>
        )}

        <div className="place-card__actions">
          <button className="btn btn--primary" onClick={showRoute} disabled={routeState.status === 'loading'}>
            {routeState.status === 'loading' ? 'Finding route…' : 'Route from me'}
          </button>
          <a className="btn btn--ghost" href={googleMapsUrl(place.lat, place.lng)} target="_blank" rel="noreferrer">
            Open in Google Maps
          </a>
        </div>
        {routeState.status === 'done' && (
          <p className="place-card__route">
            🚗 About {routeState.route.minutes} min · {routeState.route.km} km by road
          </p>
        )}
        {routeState.status === 'error' && <p className="place-card__route">{routeState.message}</p>}

        <dl className="place-card__facts">
          {place.address && (
            <>
              <dt>Address</dt>
              <dd>{place.address}</dd>
            </>
          )}
          {place.phone && (
            <>
              <dt>Phone</dt>
              <dd>
                <a href={`tel:${place.phone}`}>{place.phone}</a>
              </dd>
            </>
          )}
          {place.website && (
            <>
              <dt>Website</dt>
              <dd>
                <a href={place.website} target="_blank" rel="noreferrer">
                  {place.website.replace(/^https?:\/\/(www\.)?/, '').replace(/\/$/, '')}
                </a>
              </dd>
            </>
          )}
        </dl>

        {week.length > 0 && (
          <details className="place-card__hours">
            <summary>Opening hours</summary>
            <ul>
              {week.map((l) => (
                <li key={l}>{l}</li>
              ))}
            </ul>
          </details>
        )}

        <div className="place-card__reviews">
          <strong>Reviews & ratings</strong>
          <span>Sabai reviews open when sign-in arrives. Be the first to rate {place.name}.</span>
        </div>
        <p className="place-card__source">
          {place.source === 'mapbox' ? 'Place info © Mapbox. Details can change; check before you go.' : 'Verified by Sabai.'}
        </p>
      </div>
    </div>
  );
}
