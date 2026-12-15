import { useEffect, useMemo, useRef, useState } from 'react';
import { landById } from '../data/lands';
import { LANDS } from '../data/lands';
import type { Idea } from '../data/ideas';
import type { City } from '../data/cities';
import type { Place } from '../lib/places';
import { regionPhotos } from '../lib/localPhotos';
import {
  DEFAULT_SURPRISE,
  VIBES,
  buildTrip,
  matchingCities,
  money,
  pickCity,
  slotLabel,
  vibeLabel,
  tripRestaurants,
  type SurpriseFilters,
  type Trip,
} from '../lib/surprise';
import { t, useLang } from '../i18n';

interface Props {
  /** Land id when opened inside a country; undefined = anywhere in the world. */
  country?: string;
  onClose: () => void;
  onGo: (cityId: string) => void;
  onOpenIdea: (cityId: string, idea: Idea) => void;
  onOpenPlace: (cityId: string, place: Place) => void;
  /** Send the trip (or a vote between several) to a group chat. */
  onShare: (trips: Trip[]) => void;
}

const KEY = 'sabai:surprise';
function loadFilters(country?: string): SurpriseFilters {
  try {
    const f = { ...DEFAULT_SURPRISE, ...JSON.parse(localStorage.getItem(KEY) ?? '{}') };
    return { ...f, country };
  } catch {
    return { ...DEFAULT_SURPRISE, country };
  }
}

const DAYS: { id: SurpriseFilters['days']; label: string }[] = [
  { id: 1, label: 'Day trip' },
  { id: 2, label: 'Weekend' },
  { id: 4, label: '4 days' },
];

export default function SurpriseSheet({ country, onClose, onGo, onOpenIdea, onOpenPlace, onShare }: Props) {
  useLang();
  const [filters, setFilters] = useState<SurpriseFilters>(() => loadFilters(country));
  const [trip, setTrip] = useState<Trip | null>(null);
  const [spinning, setSpinning] = useState<string | null>(null);
  const [food, setFood] = useState<Record<number, Place[]>>({});
  const timers = useRef<number[]>([]);
  const land = country ? landById(country) : undefined;

  useEffect(() => {
    try {
      const { country: _c, ...rest } = filters;
      void _c;
      localStorage.setItem(KEY, JSON.stringify(rest));
    } catch {
      /* private mode */
    }
  }, [filters]);
  useEffect(() => () => timers.current.forEach(clearTimeout), []);

  const matches = useMemo(() => matchingCities(filters), [filters]);
  const set = (p: Partial<SurpriseFilters>) => setFilters((f) => ({ ...f, ...p }));
  const toggleVibe = (v: SurpriseFilters['vibes'][number]) =>
    set({ vibes: filters.vibes.includes(v) ? filters.vibes.filter((x) => x !== v) : [...filters.vibes, v] });

  /** Slot-machine reveal, then the trip. */
  const spin = (f: SurpriseFilters) => {
    const city = pickCity(f, trip?.city.id);
    if (!city) return;
    const names = (matches.length ? matches.map((m) => m.city) : [city]).map(cityLabel);
    setTrip(null);
    setFood({});
    timers.current.forEach(clearTimeout);
    timers.current = [];
    const steps = 14;
    for (let i = 0; i < steps; i++) {
      const delay = 60 + i * i * 7;
      timers.current.push(window.setTimeout(() => setSpinning(names[(i * 7 + Math.floor(Math.random() * names.length)) % names.length]), delay));
    }
    timers.current.push(
      window.setTimeout(() => {
        setSpinning(null);
        const next = buildTrip(city, f);
        setTrip(next);
        tripRestaurants(next).then(setFood);
      }, 60 + steps * steps * 7 + 150),
    );
  };

  const anything = () => spin({ ...DEFAULT_SURPRISE, days: filters.days, country });

  return (
    <div className="card sheet surprise" role="dialog" aria-label={t('Surprise Travels')}>
      <button className="card__close" onClick={onClose} aria-label={t('Close')}>
        ×
      </button>

      {spinning !== null && (
        <div className="surprise__spin" aria-live="polite">
          <span className="surprise__dice" aria-hidden>
            🎲
          </span>
          <strong>{spinning}</strong>
          <small>{t('Finding your trip…')}</small>
        </div>
      )}

      {spinning === null && !trip && (
        <div className="surprise__pick">
          <div className="surprise__hero">
            <span className="surprise__dice" aria-hidden>
              🎲
            </span>
            <h2>{t('Surprise Travels')}</h2>
            <p>{land ? t('A random trip somewhere in {country}, planned for you.', { country: t(land.name) }) : t('A random country, a random city and a trip planned for you.')}</p>
          </div>

          <button className="btn btn--sunset surprise__go" onClick={anything}>
            {t('🎲 Surprise me with anything')}
          </button>

          <h3 className="surprise__label">{t('Or tell us what you’re into')}</h3>
          {!country && (
            <div className="surprise__seg" role="group" aria-label={t('Weather')}>
              {(
                [
                  ['any', '🌍 Any weather'],
                  ['hot', '🌴 Hot & sunny'],
                  ['cool', '🧣 Cool & cosy'],
                ] as const
              ).map(([id, label]) => (
                <button key={id} className={filters.climate === id ? 'is-on' : ''} onClick={() => set({ climate: id })}>
                  {t(label)}
                </button>
              ))}
            </div>
          )}
          <div className="surprise__chips">
            {VIBES.map((v) => (
              <button key={v.id} className={`fchip ${filters.vibes.includes(v.id) ? 'is-on' : ''}`} aria-pressed={filters.vibes.includes(v.id)} onClick={() => toggleVibe(v.id)}>
                {vibeLabel(v)}
              </button>
            ))}
          </div>
          <div className="surprise__row">
            <div className="surprise__seg" role="group" aria-label={t('Trip length')}>
              {DAYS.map((d) => (
                <button key={d.id} className={filters.days === d.id ? 'is-on' : ''} onClick={() => set({ days: d.id })}>
                  {t(d.label)}
                </button>
              ))}
            </div>
            {!country && (
              <div className="surprise__seg" role="group" aria-label={t('Budget')}>
                {(
                  [
                    ['any', 'Any budget'],
                    ['budget', '💸 Cheap'],
                    ['treat', '✨ Treat me'],
                  ] as const
                ).map(([id, label]) => (
                  <button key={id} className={filters.budget === id ? 'is-on' : ''} onClick={() => set({ budget: id })}>
                    {t(label)}
                  </button>
                ))}
              </div>
            )}
          </div>
          <p className="surprise__count">
            {matches.length
              ? t(matches.length > 1 ? '{n} places match' : '{n} place matches', { n: matches.length })
              : t('Nothing matches all of that: try fewer choices.')}
          </p>
          <button className="btn btn--sunset surprise__go" disabled={!matches.length} onClick={() => spin(filters)}>
            {t('🎲 Surprise me')}
          </button>
          {matches.length > 1 && (
            <button className="link-btn surprise__vote" onClick={() => onShare(pickSome(filters, 3))}>
              {t('🗳️ Let a group vote between {n} surprise trips', { n: 3 })}
            </button>
          )}
          {!country && <p className="surprise__note">{t('Live in {n} countries and counting.', { n: LANDS.length })}</p>}
        </div>
      )}

      {spinning === null && trip && <TripView trip={trip} food={food} onGo={onGo} onOpenIdea={onOpenIdea} onOpenPlace={onOpenPlace} onAgain={() => spin(filters)} onBack={() => setTrip(null)} onShare={() => onShare([trip])} />}
    </div>
  );
}

type DayItem = { kind: 'idea'; slot: string; idea: Idea } | { kind: 'food'; slot: string; place: Place };

/** Morning, lunch, afternoon, dinner, evening. */
function dayItems(stops: Trip['days'][number]['stops'], food: Place[]): DayItem[] {
  const out: DayItem[] = [];
  stops.forEach((s, i) => {
    out.push({ kind: 'idea', slot: s.slot, idea: s.idea });
    const meal = food[i];
    if (meal && i < 2) out.push({ kind: 'food', slot: i === 0 ? 'Lunch' : 'Dinner', place: meal });
  });
  return out;
}

function cityLabel(c: City) {
  const l = landById(c.country ?? 'thailand');
  return `${l.flag} ${c.name}`;
}

function pickSome(f: SurpriseFilters, n: number): Trip[] {
  const out: Trip[] = [];
  const seen = new Set<string>();
  for (let i = 0; i < 30 && out.length < n; i++) {
    const c = pickCity(f);
    if (c && !seen.has(c.id)) {
      seen.add(c.id);
      out.push(buildTrip(c, f));
    }
  }
  return out;
}

function TripView({
  trip,
  food,
  onGo,
  onOpenIdea,
  onOpenPlace,
  onAgain,
  onBack,
  onShare,
}: {
  trip: Trip;
  food: Record<number, Place[]>;
  onGo: (id: string) => void;
  onOpenIdea: (cityId: string, i: Idea) => void;
  onOpenPlace: (cityId: string, p: Place) => void;
  onAgain: () => void;
  onBack: () => void;
  onShare: () => void;
}) {
  useLang();
  const land = landById(trip.country);
  const photo = regionPhotos(trip.city.id)[0]?.src ?? (trip.city as { fallbackPhotos?: string[] }).fallbackPhotos?.[0];
  return (
    <div className="surprise__trip">
      <div className="surprise__cover" style={photo ? { backgroundImage: `linear-gradient(180deg, rgba(15,10,35,.05) 30%, rgba(15,10,35,.8) 100%), url("${photo}")` } : undefined}>
        <span className="surprise__tag">{t('🎲 You’re going to…')}</span>
        <h2>
          {trip.city.name} <span>{land.flag}</span>
        </h2>
        <p>
          {t(land.name)} · {trip.days.length === 1 ? t('Day trip') : t('{n} days', { n: trip.days.length })} ·{' '}
          {t('activities about {price}', { price: money(trip.country, trip.cost) })}
        </p>
      </div>
      <div className="surprise__actions">
        <button className="btn btn--sunset" onClick={() => onGo(trip.city.id)}>
          {t('✈️ Take me there')}
        </button>
        <button className="btn btn--ghost" onClick={onAgain}>
          {t('🎲 Spin again')}
        </button>
      </div>
      {trip.days.map((d) => (
        <section key={d.day} className="surprise__day">
          <h3>
            {t('Day {n}', { n: d.day })}
            {d.area && <small> · {d.area.name}</small>}
          </h3>
          <ol>
            {dayItems(d.stops, food[d.day] ?? []).map((item) =>
              item.kind === 'idea' ? (
                <li key={item.idea.id}>
                  <button onClick={() => onOpenIdea(trip.city.id, item.idea)}>
                    <span className="surprise__slot">{slotLabel(item.slot)}</span>
                    <span className="surprise__emoji" aria-hidden>
                      {item.idea.emoji}
                    </span>
                    <span className="surprise__what">
                      <strong>{item.idea.name}</strong>
                      <small>{item.idea.note}</small>
                    </span>
                    {item.idea.price && <span className="surprise__price">{money(trip.country, item.idea.price)}</span>}
                  </button>
                </li>
              ) : (
                <li key={item.place.id} className="surprise__food">
                  <button onClick={() => onOpenPlace(trip.city.id, item.place)}>
                    <span className="surprise__slot">{slotLabel(item.slot)}</span>
                    <span className="surprise__emoji" aria-hidden>
                      🍽️
                    </span>
                    <span className="surprise__what">
                      <strong>{item.place.name}</strong>
                      <small>{item.place.kind}</small>
                    </span>
                  </button>
                </li>
              ),
            )}
          </ol>
        </section>
      ))}
      <div className="surprise__actions">
        <button className="btn btn--ghost" onClick={onShare}>
          {t('👥 Send to a group chat')}
        </button>
        <button className="btn btn--ghost" onClick={onBack}>
          {t('⚙️ Change what I’m into')}
        </button>
      </div>
      <p className="surprise__note">{t('Prices are rough guides per person. Restaurants come from the map; check opening hours before you go.')}</p>
    </div>
  );
}
