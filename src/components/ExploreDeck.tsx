import { useEffect, useMemo, useState } from 'react';
import type { Zone } from '../data/phuketZones';
import { townsOf, type City } from '../data/cities';
import { REGIONS, type Region } from '../data/regions';
import { landOf } from '../data/lands';
import { satellitePhoto } from '../lib/photos';
import { regionPhotos, townPhoto } from '../lib/localPhotos';
import { inWindow, type Plan } from '../lib/plans';
import { AvatarStack } from './PlansSheet';
import { t, useLang } from '../i18n';

const coverCache = new Map<string, Promise<Record<string, string>>>();

/** One cover photo per town, from Wikipedia, in a single request. */
function fetchTownCovers(towns: Zone[]): Promise<Record<string, string>> {
  const key = towns.map((t) => t.id).join(',');
  const hit = coverCache.get(key);
  if (hit) return hit;
  const byTitle = new Map<string, string>();
  for (const t of towns) if (t.wiki?.[0]) byTitle.set(t.wiki[0], t.id);
  const qs = new URLSearchParams({
    action: 'query',
    format: 'json',
    origin: '*',
    redirects: '1',
    prop: 'pageimages',
    piprop: 'thumbnail',
    pithumbsize: '500',
    titles: [...byTitle.keys()].join('|'),
  });
  const p = fetch(`https://en.wikipedia.org/w/api.php?${qs}`)
    .then((r) => (r.ok ? r.json() : Promise.reject(r.status)))
    .then((d) => {
      // Follow redirects/normalisation back to the title we asked for.
      const alias = new Map<string, string>();
      for (const n of [...(d.query?.normalized ?? []), ...(d.query?.redirects ?? [])] as { from: string; to: string }[]) alias.set(n.to, alias.get(n.from) ?? n.from);
      const out: Record<string, string> = {};
      for (const pg of Object.values(d.query?.pages ?? {}) as { title: string; thumbnail?: { source: string } }[]) {
        const asked = alias.get(pg.title) ?? pg.title;
        const id = byTitle.get(asked);
        if (id && pg.thumbnail?.source && /\.jpe?g/i.test(pg.thumbnail.source)) out[id] = pg.thumbnail.source;
      }
      return out;
    })
    .catch(() => ({}));
  coverCache.set(key, p);
  return p;
}

function useTownCovers(towns: Zone[]) {
  const [covers, setCovers] = useState<Record<string, string>>({});
  useEffect(() => {
    let live = true;
    fetchTownCovers(towns).then((c) => live && setCovers(c));
    return () => {
      live = false;
    };
  }, [towns]);
  return covers;
}

/** Bottom of a city map: tonight's plans + swipeable town cards. */
export function CityDeck({ city, plans, onOpenTown, onOpenPlans, onMakePlan }: { city: City; plans: Plan[]; onOpenTown: (z: Zone) => void; onOpenPlans: () => void; onMakePlan: () => void }) {
  useLang();
  const TOWNS = useMemo(() => townsOf(city), [city]);
  const covers = useTownCovers(TOWNS);
  const tonight = plans.filter((p) => inWindow(p, 'tonight'));
  const people = [...new Map(tonight.flatMap((p) => p.going).map((g) => [g.id, g])).values()];
  return (
    <div className="deck">
      <div className="deck__bar">
        <button className="tonight-pill" onClick={onOpenPlans}>
          <span className="tonight-pill__live" aria-hidden />
          <span className="tonight-pill__text">
            <strong>{t('Tonight in {city}', { city: city.name })}</strong>
            <small>{tonight.length ? t(tonight.length > 1 ? '{n} plans · {going} going' : '1 plan · {going} going', { n: tonight.length, going: people.length }) : t('See who’s going out')}</small>
          </span>
          {people.length > 0 && <AvatarStack people={people} max={3} size={22} />}
        </button>
        <button className="plan-fab" onClick={onMakePlan} aria-label={t('Make a plan')}>
          ＋ <span>{t('Plan')}</span>
        </button>
      </div>
      <div className="deck__cards" role="list" aria-label={t('Towns in {city}', { city: city.name })}>
        {TOWNS.map((town) => {
          const n = plans.filter((p) => p.zone_id === town.id && inWindow(p, 'upcoming')).length;
          const img = townPhoto(town.id)?.src ?? covers[town.id] ?? satellitePhoto(town.center[0], town.center[1], 13, '').src;
          return (
            <button key={town.id} role="listitem" className="town-card" onClick={() => onOpenTown(town)}>
              <span className="town-card__img" style={{ backgroundImage: `url("${img}")` }} />
              <span className="town-card__shade" />
              {n > 0 && <span className="town-card__badge">🔥 {n}</span>}
              <span className="town-card__text">
                <strong>
                  {town.emoji} {town.name}
                </strong>
                <small>{town.vibes?.slice(0, 2).join(' · ')}</small>
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}

/** Bottom of a country map: where you can go. */
export function CountryDeck({ countryId, onOpenRegion }: { countryId: string; onOpenRegion: (r: Region) => void }) {
  useLang();
  return (
    <div className="deck deck--country">
      <div className="deck__hint">
        <span className="guide__hand">👆</span> {t('Pick a place to explore')}
      </div>
      <div className="deck__cards" role="list" aria-label={t('Places to explore')}>
        {REGIONS.filter((r) => landOf(r) === countryId).map((r) => {
          const cover = regionPhotos(r.id)[0]?.src ?? r.fallbackPhotos[0];
          return (
          <button key={r.id} role="listitem" className={`town-card region-tile ${r.status === 'live' ? 'region-tile--live' : ''}`} onClick={() => onOpenRegion(r)}>
            <span className="town-card__img" style={cover ? { backgroundImage: `url("${cover}")` } : { background: 'linear-gradient(135deg,#7b5cff,#ff6b9a)' }} />
            <span className="town-card__shade" />
            <span className={`town-card__badge ${r.status === 'live' ? 'town-card__badge--live' : 'town-card__badge--soon'}`}>{r.status === 'live' ? `● ${t('Live now')}` : t('Coming soon')}</span>
            <span className="town-card__text">
              <strong>{r.name}</strong>
              <small>{r.status === 'live' ? `${t('Tap to explore')} →` : r.tagline.split(/[,.]/)[0]}</small>
            </span>
          </button>
          );
        })}
      </div>
    </div>
  );
}
