import type { Category } from '../data/phuketZones';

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

export default function MoodBar({ onPick, onEvents, eventsLabel }: { onPick: (m: Mood) => void; onEvents: () => void; eventsLabel: string }) {
  return (
    <div className="mood-bar" role="toolbar" aria-label="What are you in the mood for?">
      <button className="mood mood--events" onClick={onEvents}>
        {eventsLabel}
      </button>
      {MOODS.map((m) => (
        <button key={m.label} className="mood" onClick={() => onPick(m)}>
          {m.label}
        </button>
      ))}
    </div>
  );
}
