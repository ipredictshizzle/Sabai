import { useMemo, useState } from 'react';
import { BUDGETS, WHATS, fitsBudget, priceLabel, type BudgetId, type Idea, type WhatId } from '../data/ideas';
import { eventDates, upcomingEvents, type SabaiEvent } from '../data/events';
import { eventCityId, zoneById, type City } from '../data/cities';
import { ideaThumb } from '../lib/localPhotos';
import { t, useLang } from '../i18n';

export interface Filters {
  what: WhatId[];
  budget: BudgetId;
}

export const NO_FILTERS: Filters = { what: [], budget: 'any' };

const KEY = 'sabai:filters';

export function loadFilters(): Filters {
  try {
    const f = JSON.parse(localStorage.getItem(KEY) ?? 'null') as Filters | null;
    if (f && Array.isArray(f.what) && BUDGETS.some((b) => b.id === f.budget)) {
      return { what: f.what.filter((w) => WHATS.some((x) => x.id === w)), budget: f.budget };
    }
  } catch {
    /* storage blocked */
  }
  return NO_FILTERS;
}

export function saveFilters(f: Filters) {
  try {
    localStorage.setItem(KEY, JSON.stringify(f));
  } catch {
    /* storage blocked */
  }
}

export function filterCount(f: Filters) {
  return f.what.length + (f.budget === 'any' ? 0 : 1);
}

/** The three-line "filters" icon. */
export function FilterIcon({ size = 16 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round">
      <path d="M3 6h18M6 12h12M10 18h4" />
    </svg>
  );
}

interface Props {
  city: City;
  filters: Filters;
  onChange: (f: Filters) => void;
  onPickIdea: (i: Idea) => void;
  onPickEvent: (e: SabaiEvent) => void;
  onClose: () => void;
}

/** Drop-down under the ☰ Filters button: what you want to do + budget → matching things to do in the current city. */
export default function FilterPanel({ city, filters, onChange, onPickIdea, onPickEvent, onClose }: Props) {
  useLang();
  const { what, budget } = filters;

  const ideas = useMemo(
    () => city.ideas.filter((i) => (what.length === 0 || what.includes(i.what)) && fitsBudget(i.price, budget)),
    [city, what, budget],
  );
  const events = useMemo(() => (what.includes('events') ? upcomingEvents().filter((e) => eventCityId(e) === city.id).slice(0, 6) : []), [city, what]);
  // Only offer what this city has (cannabis only where licensed shops are listed).
  const whats = WHATS.filter((w) => w.id === 'events' || city.ideas.some((i) => i.what === w.id));

  const toggle = (id: WhatId) => onChange({ ...filters, what: what.includes(id) ? what.filter((w) => w !== id) : [...what, id] });

  const total = ideas.length + events.length;

  return (
    <div className="filters" role="dialog" aria-label={t('Filters')}>
      <div className="filters__head">
        <strong>
          <FilterIcon size={18} /> {t('Filters')}
        </strong>
        {filterCount(filters) > 0 && (
          <button className="filters__clear" onClick={() => onChange(NO_FILTERS)}>
            {t('Clear all')}
          </button>
        )}
        <button className="filters__close" onClick={onClose} aria-label={t('Close filters')}>
          ✕
        </button>
      </div>

      <div className="filters__body">
        <p className="filters__label">{t('What do you want to do?')}</p>
        <div className="filters__chips">
          {whats.map((w) => (
            <button key={w.id} className={`fchip ${what.includes(w.id) ? 'is-on' : ''}`} aria-pressed={what.includes(w.id)} onClick={() => toggle(w.id)}>
              {t(w.label)}
            </button>
          ))}
        </div>

        <label className="filters__label" htmlFor="f-budget">
          {t('Budget per person')}
        </label>
        <select id="f-budget" className="filters__select" value={budget} onChange={(e) => onChange({ ...filters, budget: e.target.value as BudgetId })}>
          {BUDGETS.map((b) => (
            <option key={b.id} value={b.id}>
              {b.id === 'any' ? '💸 ' : b.id === 'free' ? '🆓 ' : '฿ '}
              {t(b.label)}
            </option>
          ))}
        </select>

        <p className="filters__count">
          {total === 0 ? t('Nothing matches. Try a bigger budget or fewer filters.') : total === 1 ? t('1 idea in {city}', { city: city.name }) : t('{n} ideas in {city}', { n: total, city: city.name })}
        </p>

        <ul className="filters__results">
          {events.map((e) => (
            <li key={e.id}>
              <button className="fidea" onClick={() => onPickEvent(e)}>
                <span className="fidea__emoji">{e.emoji}</span>
                <span className="fidea__text">
                  <strong>{e.name}</strong>
                  <small>
                    {eventDates(e)} · {e.where}
                  </small>
                </span>
                <span className="fidea__price">{t('Event')}</span>
              </button>
            </li>
          ))}
          {ideas.map((i) => (
            <li key={i.id}>
              <button className="fidea" onClick={() => onPickIdea(i)}>
                <IdeaThumb idea={i} />
                <span className="fidea__text">
                  <strong>{i.name}</strong>
                  <small>
                    📍 {zoneById(i.zone)?.name ?? city.name} · {i.note}
                  </small>
                </span>
                <span className={`fidea__price ${i.price?.[1] === 0 ? 'is-free' : ''}`}>{t(priceLabel(i))}</span>
              </button>
            </li>
          ))}
        </ul>
        <p className="filters__fine">{t('Typical prices per person, to help you plan. Always check before you go.')}</p>
      </div>
    </div>
  );
}

/** A small photo of the idea (the landmark itself, or the town it's in), with its emoji on top. */
function IdeaThumb({ idea }: { idea: { id: string; zone: string; emoji: string } }) {
  const src = ideaThumb(idea, (z) => zoneById(z)?.townId);
  const [broken, setBroken] = useState(false);
  if (!src || broken) return <span className="fidea__emoji">{idea.emoji}</span>;
  return (
    <span className="fidea__thumb">
      <img src={src} alt="" loading="lazy" referrerPolicy="no-referrer" onError={() => setBroken(true)} />
      <span>{idea.emoji}</span>
    </span>
  );
}
