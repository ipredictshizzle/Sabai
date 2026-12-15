import TelegramCard from './TelegramCard';

interface Props {
  onStart: () => void;
}

const STEPS = [
  { icon: '🌍', title: 'Pick a country', text: 'Spin the globe and tap a glowing country, then pick a place: Phuket, Bangkok, London, Amsterdam, Barcelona, Paris, Berlin, Kraków, Dubai, LA and more.' },
  { icon: '🏝️', title: 'Choose a town', text: 'Patong for parties, Chalong for Muay Thai, Bang Tao for beach clubs…' },
  { icon: '📍', title: 'Find things to do', text: 'Food, bars, gyms, beaches and viewpoints, with photos, opening hours and directions.' },
  { icon: '🙌', title: 'Meet people', text: 'See who’s going out tonight, join plans or post your own.' },
];

/** First-visit welcome: what Sabai is and how to use it, in four steps. */
export default function Welcome({ onStart }: Props) {
  return (
    <div className="welcome" role="dialog" aria-label="Welcome to Sabai">
      <div className="welcome__card">
        <div className="welcome__logo">
          Sabai<span>.</span>
        </div>
        <p className="welcome__tagline">Find things to do wherever you are, and people to do them with.</p>
        <p className="welcome__motto">Explore · Relax · Enjoy</p>
        <ol className="welcome__steps">
          {STEPS.map((s, i) => (
            <li key={s.title} style={{ animationDelay: `${0.15 + i * 0.1}s` }}>
              <span className="welcome__icon">{s.icon}</span>
              <span>
                <strong>{s.title}</strong>
                <small>{s.text}</small>
              </span>
            </li>
          ))}
        </ol>
        <button className="btn btn--sunset" onClick={onStart}>
          Start exploring →
        </button>
        <TelegramCard compact title="Join our Telegram community" />
      </div>
    </div>
  );
}
