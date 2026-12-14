import { CATEGORY_LABELS, type Zone } from '../data/phuketZones';

interface Props {
  zone: Zone;
  onFlyTo: () => void;
  onClose: () => void;
}

export default function ZonePanel({ zone, onFlyTo, onClose }: Props) {
  return (
    <div className="card zone-panel" role="dialog" aria-label={zone.name}>
      <button className="card__close" onClick={onClose} aria-label="Close">
        ×
      </button>
      <div className="card__body">
        <span className="zone-panel__area">{zone.area}</span>
        <h2>{zone.name}</h2>
        <p>{zone.blurb}</p>
        <div className="chips">
          {zone.categories.map((c) => (
            <span key={c} className={`chip chip--${c}`}>
              {CATEGORY_LABELS[c]}
            </span>
          ))}
        </div>
        {zone.samples.length > 0 && (
          <ul className="zone-panel__samples">
            {zone.samples.map((p) => (
              <li key={p.name}>
                <span>{p.name}</span>
                <small>{CATEGORY_LABELS[p.category]}</small>
              </li>
            ))}
          </ul>
        )}
        {zone.categories.includes('medical-cannabis') && (
          <p className="zone-panel__note">
            🌿 Only government-licensed medical cannabis clinics will be listed. A prescription is required in Thailand.
          </p>
        )}
        <p className="zone-panel__note">Full listings with photos, ratings and directions are coming soon.</p>
        <button className="btn btn--primary" onClick={onFlyTo}>
          Look around {zone.name}
        </button>
      </div>
    </div>
  );
}
