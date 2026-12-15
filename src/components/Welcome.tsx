import TelegramCard from './TelegramCard';
import { t, useLang } from '../i18n';

interface Props {
  onStart: () => void;
}

const STEPS = [
  { icon: '🌍', title: 'Pick a country', text: 'Spin the globe and tap a glowing country, then pick a place: Phuket, Bangkok, London, Amsterdam, Barcelona, Paris, Berlin, Kraków, Moscow, Dubai, LA and more.' },
  { icon: '🏝️', title: 'Choose a town', text: 'Chiang Mai for temples, Krabi for islands, Edinburgh for castles, Venice for canals, Santorini for sunsets…' },
  { icon: '📍', title: 'Find things to do', text: 'Food, bars, gyms, beaches and viewpoints, with photos, opening hours and directions.' },
  { icon: '🙌', title: 'Meet people', text: 'See who’s going out tonight, join plans or post your own.' },
];

/** First-visit welcome: what Sabai is and how to use it, in four steps. */
export default function Welcome({ onStart }: Props) {
  useLang();
  return (
    <div className="welcome" role="dialog" aria-label={t('Welcome to Sabai')}>
      <div className="welcome__card">
        <div className="welcome__logo">
          Sabai<span>.</span>
        </div>
        <p className="welcome__tagline">{t('Find things to do wherever you are, and people to do them with.')}</p>
        <p className="welcome__motto">{t('Explore · Relax · Enjoy')}</p>
        <p className="welcome__label">{t('How Sabai works')}</p>
        <ol className="welcome__steps">
          {STEPS.map((s, i) => (
            <li key={s.title} style={{ animationDelay: `${0.15 + i * 0.1}s` }}>
              <span className="welcome__icon">{s.icon}</span>
              <span>
                <strong>{t(s.title)}</strong>
                <small>{t(s.text)}</small>
              </span>
            </li>
          ))}
        </ol>
        <p className="welcome__hint">👇 {t('Tap the green button to start')}</p>
        <button className="btn btn--go" onClick={onStart}>
          {t('Start exploring')} →
        </button>
        <TelegramCard compact title={t('Join our Telegram community')} />
      </div>
    </div>
  );
}
