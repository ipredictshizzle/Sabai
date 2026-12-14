import type { Mood } from '../data/cities';
import { FilterIcon } from './FilterPanel';

interface Props {
  moods: Mood[];
  onPick: (m: Mood) => void;
  onEvents: () => void;
  eventsLabel: string;
  onFilters: () => void;
  filtersOn: boolean;
  filterCount: number;
}

export default function MoodBar({ moods, onPick, onEvents, eventsLabel, onFilters, filtersOn, filterCount }: Props) {
  return (
    <div className="mood-bar" role="toolbar" aria-label="What are you in the mood for?">
      <button className={`mood mood--filters ${filtersOn ? 'is-open' : ''}`} onClick={onFilters} aria-expanded={filtersOn}>
        <FilterIcon /> Filters
        {filterCount > 0 && <span className="mood__count">{filterCount}</span>}
      </button>
      <button className="mood mood--events" onClick={onEvents}>
        {eventsLabel}
      </button>
      {moods.map((m) => (
        <button key={m.label} className={`mood ${m === moods[0] ? 'mood--hot' : ''}`} onClick={() => onPick(m)}>
          {m.label}
        </button>
      ))}
    </div>
  );
}
