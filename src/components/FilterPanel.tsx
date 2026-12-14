import { useMemo } from 'react';
import { BUDGETS, WHATS, fitsBudget, priceLabel, type BudgetId, type Idea, type WhatId } from '../data/ideas';
import { eventDates, upcomingEvents, type SabaiEvent } from '../data/events';
import { eventCityId, zoneById, type City } from '../data/cities';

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
    <div className="filters" role="dialog" aria-label="Filters">
      <div className="filters__head">
        <strong>
          <FilterIcon size={18} /> Filters
        </strong>
        {filterCount(filters) > 0 && (
          <button className="filters__clear" onClick={() => onChange(NO_FILTERS)}>
            Clear all
          </button>
        )}
        <button className="filters__close" onClick={onClose} aria-label="Close filters">
          ✕
        </button>
      </div>

      <div className="filters__body">
        <p className="filters__label">What do you want to do?</p>
        <div className="filters__chips">
          {whats.map((w) => (
            <button key={w.id} className={`fchip ${what.includes(w.id) ? 'is-on' : ''}`} aria-pressed={what.includes(w.id)} onClick={() => toggle(w.id)}>
              {w.label}
            </button>
          ))}
        </div>

        <label className="filters__label" htmlFor="f-budget">
          Budget per person
        </label>
        <select id="f-budget" className="filters__select" value={budget} onChange={(e) => onChange({ ...filters, budget: e.target.value as BudgetId })}>
          {BUDGETS.map((b) => (
            <option key={b.id} value={b.id}>
              {b.id === 'any' ? '💸 ' : b.id === 'free' ? '🆓 ' : '฿ '}
              {b.label}
            </option>
          ))}
        </select>

        <p className="filters__count">
          {total === 0 ? 'Nothing matches. Try a bigger budget or fewer filters.' : `${total} ${total === 1 ? 'idea' : 'ideas'} in ${city.name}`}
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
                <span className="fidea__price">Event</span>
              </button>
            </li>
          ))}
          {ideas.map((i) => (
            <li key={i.id}>
              <button className="fidea" onClick={() => onPickIdea(i)}>
                <span className="fidea__emoji">{i.emoji}</span>
                <span className="fidea__text">
                  <strong>{i.name}</strong>
                  <small>
                    📍 {zoneById(i.zone)?.name ?? city.name} · {i.note}
                  </small>
                </span>
                <span className={`fidea__price ${i.price?.[1] === 0 ? 'is-free' : ''}`}>{priceLabel(i)}</span>
              </button>
            </li>
          ))}
        </ul>
        <p className="filters__fine">Typical prices per person, to help you plan. Always check before you go.</p>
      </div>
    </div>
  );
}
