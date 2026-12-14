import type { Category } from '../data/phuketZones';
import { FilterIcon } from './FilterPanel';

export interface Mood {
  label: string;
  town: string;
  category: Category;
}

/** "What are you in the mood for?" → the best town for it, opened on that category. */
export const MOODS: Mood[] = [
  { label: '🎉 Party', town: 'patong', category: 'nightlife' },
  { label: '🏖️ Beaches', town: 'kata', category: 'beaches' },
  { label: '🌅 Sunsets', town: 'rawai', category: 'viewpoints' },
  { label: '🥊 Muay Thai', town: 'chalong', category: 'fitness' },
  { label: '🍜 Food', town: 'phuket-town', category: 'food' },
  { label: '🏝️ Beach clubs', town: 'bang-tao', category: 'nightlife' },
  { label: '🛕 Temples', town: 'chalong', category: 'temples' },
  { label: '🛵 Rent a bike', town: 'patong', category: 'rentals' },
  { label: '🌿 Cannabis', town: 'rawai', category: 'medical-cannabis' },
];

interface Props {
  onPick: (m: Mood) => void;
  onEvents: () => void;
  eventsLabel: string;
  onFilters: () => void;
  filtersOn: boolean;
  filterCount: number;
}

export default function MoodBar({ onPick, onEvents, eventsLabel, onFilters, filtersOn, filterCount }: Props) {
  return (
    <div className="mood-bar" role="toolbar" aria-label="What are you in the mood for?">
      <button className={`mood mood--filters ${filtersOn ? 'is-open' : ''}`} onClick={onFilters} aria-expanded={filtersOn}>
        <FilterIcon /> Filters
        {filterCount > 0 && <span className="mood__count">{filterCount}</span>}
      </button>
      <button className="mood mood--events" onClick={onEvents}>
        {eventsLabel}
      </button>
      {MOODS.map((m) => (
        <button key={m.label} className={`mood ${m.category === 'nightlife' && m.town === 'patong' ? 'mood--hot' : ''}`} onClick={() => onPick(m)}>
          {m.label}
        </button>
      ))}
    </div>
  );
}
