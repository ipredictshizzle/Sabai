import { useEffect, useState } from 'react';
import { PHUKET_ZONES, type Zone } from '../data/phuketZones';
import { REGIONS, type Region } from '../data/regions';
import { satellitePhoto } from '../lib/photos';
import { inWindow, type Plan } from '../lib/plans';
import { AvatarStack } from './PlansSheet';

const TOWNS = PHUKET_ZONES.filter((z) => z.level === 'town');

let coverCache: Promise<Record<string, string>> | null = null;

/** One cover photo per town, from Wikipedia, in a single request. */
function fetchTownCovers(): Promise<Record<string, string>> {
  if (coverCache) return coverCache;
  const byTitle = new Map<string, string>();
  for (const t of TOWNS) if (t.wiki?.[0]) byTitle.set(t.wiki[0], t.id);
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
  coverCache = fetch(`https://en.wikipedia.org/w/api.php?${qs}`)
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
  return coverCache;
}

function useTownCovers() {
  const [covers, setCovers] = useState<Record<string, string>>({});
  useEffect(() => {
    fetchTownCovers().then(setCovers);
  }, []);
  return covers;
}

/** Bottom of the Phuket map: tonight's plans + swipeable town cards. */
export function PhuketDeck({ plans, onOpenTown, onOpenPlans, onMakePlan }: { plans: Plan[]; onOpenTown: (z: Zone) => void; onOpenPlans: () => void; onMakePlan: () => void }) {
  const covers = useTownCovers();
  const tonight = plans.filter((p) => inWindow(p, 'tonight'));
  const people = [...new Map(tonight.flatMap((p) => p.going).map((g) => [g.id, g])).values()];
  return (
    <div className="deck">
      <div className="deck__bar">
        <button className="tonight-pill" onClick={onOpenPlans}>
          <span className="tonight-pill__live" aria-hidden />
          <span className="tonight-pill__text">
            <strong>Tonight in Phuket</strong>
            <small>{tonight.length ? `${tonight.length} plan${tonight.length > 1 ? 's' : ''} · ${people.length} going` : 'See who’s going out'}</small>
          </span>
          {people.length > 0 && <AvatarStack people={people} max={3} size={22} />}
        </button>
        <button className="plan-fab" onClick={onMakePlan} aria-label="Make a plan">
          ＋ <span>Plan</span>
        </button>
      </div>
      <div className="deck__cards" role="list" aria-label="Towns in Phuket">
        {TOWNS.map((t) => {
          const n = plans.filter((p) => p.zone_id === t.id && inWindow(p, 'upcoming')).length;
          const img = covers[t.id] ?? satellitePhoto(t.center[0], t.center[1], 13, '').src;
          return (
            <button key={t.id} role="listitem" className="town-card" onClick={() => onOpenTown(t)}>
              <span className="town-card__img" style={{ backgroundImage: `url("${img}")` }} />
              <span className="town-card__shade" />
              {n > 0 && <span className="town-card__badge">🔥 {n}</span>}
              <span className="town-card__text">
                <strong>
                  {t.emoji} {t.name}
                </strong>
                <small>{t.vibes?.slice(0, 2).join(' · ')}</small>
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}

/** Bottom of the Thailand map: where you can go. */
export function CountryDeck({ onOpenRegion }: { onOpenRegion: (r: Region) => void }) {
  return (
    <div className="deck deck--country">
      <div className="deck__hint">
        <span className="guide__hand">👆</span> Pick a place to explore
      </div>
      <div className="deck__cards" role="list" aria-label="Places in Thailand">
        {REGIONS.map((r) => (
          <button key={r.id} role="listitem" className={`town-card region-tile ${r.status === 'live' ? 'region-tile--live' : ''}`} onClick={() => onOpenRegion(r)}>
            <span className="town-card__img" style={r.fallbackPhotos[0] ? { backgroundImage: `url("${r.fallbackPhotos[0]}")` } : { background: 'linear-gradient(135deg,#7b5cff,#ff6b9a)' }} />
            <span className="town-card__shade" />
            <span className={`town-card__badge ${r.status === 'live' ? 'town-card__badge--live' : 'town-card__badge--soon'}`}>{r.status === 'live' ? '● Live now' : 'Coming soon'}</span>
            <span className="town-card__text">
              <strong>{r.name}</strong>
              <small>{r.status === 'live' ? 'Tap to explore →' : r.tagline.split(/[,.]/)[0]}</small>
            </span>
          </button>
        ))}
      </div>
    </div>
  );
}
