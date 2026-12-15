import type { Mood } from '../data/cities';
import { FilterIcon } from './FilterPanel';
import { t, useLang } from '../i18n';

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
  useLang();
  return (
    <div className="mood-bar" role="toolbar" aria-label={t('What are you in the mood for?')}>
      <button className={`mood mood--filters ${filtersOn ? 'is-open' : ''}`} onClick={onFilters} aria-expanded={filtersOn}>
        <FilterIcon /> {t('Filters')}
        {filterCount > 0 && <span className="mood__count">{filterCount}</span>}
      </button>
      <button className="mood mood--events" onClick={onEvents}>
        {eventsLabel}
      </button>
      {moods.map((m) => (
        <button key={m.label} className={`mood ${m === moods[0] ? 'mood--hot' : ''}`} onClick={() => onPick(m)}>
          {t(m.label)}
        </button>
      ))}
    </div>
  );
}
