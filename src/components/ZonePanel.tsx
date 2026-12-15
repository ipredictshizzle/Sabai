import { activeLand } from '../lib/land';
import { useEffect, useState } from 'react';
import { CATEGORY_COLORS, CATEGORY_ICONS, CATEGORY_LABELS, type Category, type Zone } from '../data/phuketZones';
import { cityOfZone, spotsInTown, zoneById } from '../data/cities';
import { distanceKm, type Place } from '../lib/places';
import { openState } from '../lib/hours';
import { fetchAreaPhotos, satellitePhoto, type Photo } from '../lib/photos';
import { townPhotos } from '../lib/localPhotos';
import PhotoStrip from './PhotoStrip';
import TelegramCard from './TelegramCard';
import { PlanRow } from './PlansSheet';
import type { Plan } from '../lib/plans';
import { fetchRatings, starsText, type RatingSummary } from '../lib/reviews';
import { t, useLang } from '../i18n';

export type ListState =
  | { status: 'loading' }
  | { status: 'ready'; places: Place[] }
  | { status: 'error'; message: string }
  | { status: 'clinics-not-set-up' };

interface Props {
  zone: Zone;
  category: Category;
  list: ListState;
  onCategory: (c: Category) => void;
  onSelectPlace: (p: Place) => void;
  onFlyTo: () => void;
  onOpenZone: (z: Zone) => void;
  onClose: () => void;
  plans: Plan[];
  onOpenPlan: (p: Plan) => void;
  onMakePlan: () => void;
}

function useAreaPhotos(zone: Zone) {
  const [photos, setPhotos] = useState<Photo[]>([]);
  useEffect(() => {
    let cancelled = false;
    const own = zone.level === 'town' ? townPhotos(zone.id) : [];
    setPhotos(own);
    fetchAreaPhotos(zone.id, zone.center, zone.radiusKm, zone.wiki).then((p) => {
      if (cancelled) return;
      // A town's own photos lead; live lookups (often shared with neighbours) follow.
      const rest = p.filter((x) => !own.some((o) => o.caption === x.caption || o.src === x.src));
      setPhotos([...own, ...rest]);
    });
    return () => {
      cancelled = true;
    };
  }, [zone]);
  return photos;
}

export default function ZonePanel({ zone, category, list, onCategory, onSelectPlace, onFlyTo, onOpenZone, onClose, plans, onOpenPlan, onMakePlan }: Props) {
  useLang();
  const town = zone.townId ? zoneById(zone.townId) : undefined;
  const spots = zone.level === 'town' ? spotsInTown(zone.id) : [];
  const photos = useAreaPhotos(zone);
  const fallback = satellitePhoto(zone.center[0], zone.center[1], zone.level === 'town' ? 13.5 : 15.5, t('{name} from above', { name: zone.name }));

  return (
    <div className="card sheet zone-panel" role="dialog" aria-label={zone.name}>
      <button className="card__close" onClick={onClose} aria-label={t('Close')}>
        ×
      </button>
      <PhotoStrip photos={photos} fallback={fallback}>
        {town ? (
          <button className="hero__crumb" onClick={() => onOpenZone(town)}>
            ← {town.name}
          </button>
        ) : (
          <span className="hero__crumb">{cityOfZone(zone.id)?.name ?? t('Thailand')}</span>
        )}
        <h2 className="hero__title">
          {zone.emoji && <span aria-hidden>{zone.emoji} </span>}
          {zone.name}
        </h2>
        {zone.vibes && (
          <div className="hero__vibes">
            {zone.vibes.map((v) => (
              <span key={v}>{v}</span>
            ))}
          </div>
        )}
      </PhotoStrip>

      <div className="card__body">
        <p className="zone-panel__blurb">{zone.blurb}</p>
        <div className="pill-row">
          <button className="pill-btn" onClick={onFlyTo}>
            🧭 {t('Look around in 3D')}
          </button>
          <button className="pill-btn pill-btn--hot" onClick={onMakePlan}>
            🙋 {t('Make a plan here')}
          </button>
        </div>

        {plans.length > 0 && (
          <section className="section">
            <h3 className="section__title">🔥 {t('Who’s going in {place}', { place: (zone.townId ? zoneById(zone.townId)?.name : zone.name) ?? zone.name })}</h3>
            <ul className="plan-list">
              {plans.slice(0, 3).map((p) => (
                <li key={p.id}>
                  <PlanRow plan={p} onOpen={() => onOpenPlan(p)} />
                </li>
              ))}
            </ul>
          </section>
        )}

        {spots.length > 0 && (
          <section className="section">
            <h3 className="section__title">📍 {t('Spots in {place}', { place: zone.name })}</h3>
            <div className="scroll-row">
              {spots.map((s) => (
                <button key={s.id} className="spot-chip" onClick={() => onOpenZone(s)}>
                  📍 {s.name}
                </button>
              ))}
            </div>
          </section>
        )}

        <section className="section">
          <h3 className="section__title">✨ {t('What are you in the mood for?')}</h3>
          <div className="scroll-row" role="tablist">
            {zone.categories.map((c) => (
              <button
                key={c}
                role="tab"
                aria-selected={c === category}
                className={`chip ${c === category ? 'is-active' : ''}`}
                style={
                  c === category
                    ? { background: CATEGORY_COLORS[c], borderColor: CATEGORY_COLORS[c] }
                    : { background: `${CATEGORY_COLORS[c]}14`, borderColor: `${CATEGORY_COLORS[c]}40`, color: CATEGORY_COLORS[c] }
                }
                onClick={() => onCategory(c)}
              >
                {t(CATEGORY_LABELS[c])}
              </button>
            ))}
          </div>
        </section>

        {category === 'medical-cannabis' && (
          <p className="notice notice--green">
            🌿 {t('Only licensed shops are listed.')}{' '}
            {activeLand().cannabisNote ??
              'Thai rules require a medical certificate or prescription to buy (the shop can arrange one). No smoking in public, and never take cannabis out of Thailand.'}
          </p>
        )}

        <PlaceList list={list} zone={zone} category={category} onSelectPlace={onSelectPlace} />

        <div className="section">
          <TelegramCard compact title={t('Going out in {place}? Ask on Telegram', { place: zone.name })} />
        </div>
      </div>
    </div>
  );
}

function PlaceList({ list, zone, category, onSelectPlace }: { list: ListState; zone: Zone; category: Category; onSelectPlace: (p: Place) => void }) {
  useLang();
  if (list.status === 'loading')
    return (
      <ul className="place-list" aria-busy="true">
        {[0, 1, 2, 3].map((i) => (
          <li key={i} className="place-row place-row--skeleton">
            <span className="place-row__icon" />
            <span className="place-row__text">
              <span />
              <span />
            </span>
          </li>
        ))}
      </ul>
    );
  if (list.status === 'error') return <p className="empty">{list.message}</p>;
  if (list.status === 'clinics-not-set-up' || (list.status === 'ready' && !list.places.length && category === 'medical-cannabis'))
    return <p className="empty">{t('No licensed shops listed in this area yet.')}</p>;
  if (!list.places.length) return <p className="empty">{t('Nothing listed here yet.')}</p>;
  return <ReadyList places={list.places} zone={zone} onSelectPlace={onSelectPlace} />;
}

function ReadyList({ places, zone, onSelectPlace }: { places: Place[]; zone: Zone; onSelectPlace: (p: Place) => void }) {
  useLang();
  const [ratings, setRatings] = useState<Map<string, RatingSummary>>(new Map());
  const key = places.map((p) => p.id).join(',');
  useEffect(() => {
    let live = true;
    fetchRatings(key.split(',')).then((r) => live && setRatings(r));
    return () => {
      live = false;
    };
  }, [key]);
  const list = { places };

  return (
    <>
      <p className="list-count">
        {list.places.length === 1 ? t('1 place') : t('{n} places', { n: list.places.length })}
      </p>
      <ul className="place-list">
        {list.places.map((p) => {
          const st = openState(p.hours);
          const km = distanceKm(zone.center, [p.lng, p.lat]);
          return (
            <li key={p.id}>
              <button className="place-row" onClick={() => onSelectPlace(p)}>
                <span className="place-row__icon" style={{ background: `${CATEGORY_COLORS[p.category]}1f`, color: CATEGORY_COLORS[p.category] }}>
                  {CATEGORY_ICONS[p.category]}
                </span>
                <span className="place-row__text">
                  <span className="place-row__name">{p.name}</span>
                  <span className="place-row__meta">
                    {ratings.get(p.id) && (
                      <span className="place-row__stars">
                        ★ {starsText(ratings.get(p.id)!.avg)} <small>({ratings.get(p.id)!.count})</small>
                      </span>
                    )}
                    {p.kind && <span className="place-row__kind">{p.kind}</span>}
                    {st && <span className={st.open ? 'is-open' : 'is-closed'}>{st.open ? t('Open') : t('Closed')}</span>}
                    {p.source !== 'mapbox' && <span className="tag tag--green">{p.licence ? t('DTAM licensed') : t('Sabai pick')}</span>}
                    {zone.level === 'town' && <span>{km < 1 ? `${Math.round(km * 1000)} m` : `${km.toFixed(1)} km`}</span>}
                  </span>
                </span>
                <span className="place-row__chev">›</span>
              </button>
            </li>
          );
        })}
      </ul>
    </>
  );
}
