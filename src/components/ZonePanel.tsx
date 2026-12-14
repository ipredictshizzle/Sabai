import { CATEGORY_LABELS, type Category, type Zone } from '../data/phuketZones';
import type { Place } from '../lib/places';
import { openState } from '../lib/hours';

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
  onClose: () => void;
}

export default function ZonePanel({ zone, category, list, onCategory, onSelectPlace, onFlyTo, onClose }: Props) {
  return (
    <div className="card zone-panel" role="dialog" aria-label={zone.name}>
      <button className="card__close" onClick={onClose} aria-label="Close">
        ×
      </button>
      <div className="card__body">
        <span className="zone-panel__area">{zone.area}</span>
        <h2>{zone.name}</h2>
        <p>{zone.blurb}</p>
        <button className="btn btn--ghost" onClick={onFlyTo}>
          Look around in 3D
        </button>
        <div className="chips" role="tablist">
          {zone.categories.map((c) => (
            <button
              key={c}
              role="tab"
              aria-selected={c === category}
              className={`chip chip--${c} ${c === category ? 'is-active' : ''}`}
              onClick={() => onCategory(c)}
            >
              {CATEGORY_LABELS[c]}
            </button>
          ))}
        </div>

        {category === 'medical-cannabis' && (
          <p className="zone-panel__note">
            🌿 Only clinics we have checked on Thailand's official DTAM licence map are shown. Cannabis in Thailand is
            medical-only: you need a prescription, and bringing it into or out of the country is illegal.
          </p>
        )}

        <PlaceList list={list} category={category} onSelectPlace={onSelectPlace} />
      </div>
    </div>
  );
}

function PlaceList({ list, category, onSelectPlace }: { list: ListState; category: Category; onSelectPlace: (p: Place) => void }) {
  if (list.status === 'loading') return <p className="zone-panel__status">Finding places…</p>;
  if (list.status === 'error') return <p className="zone-panel__status">{list.message}</p>;
  if (list.status === 'clinics-not-set-up' || (list.status === 'ready' && !list.places.length && category === 'medical-cannabis'))
    return <p className="zone-panel__status">No licensed clinics verified in this area yet.</p>;
  if (!list.places.length) return <p className="zone-panel__status">Nothing listed here yet.</p>;

  return (
    <ul className="place-list">
      {list.places.map((p) => {
        const st = openState(p.hours);
        return (
          <li key={p.id}>
            <button onClick={() => onSelectPlace(p)}>
              <span className="place-list__name">{p.name}</span>
              <span className="place-list__meta">
                <span className="place-list__kind">{p.kind}</span>
                {st && <span className={st.open ? 'is-open' : 'is-closed'}>{st.open ? 'Open' : 'Closed'}</span>}
                {p.licence && <span className="is-open">Licensed</span>}
              </span>
            </button>
          </li>
        );
      })}
    </ul>
  );
}
