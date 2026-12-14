import { TELEGRAM_HANDLE, TELEGRAM_URL } from '../config/contact';
import TelegramIcon from './TelegramIcon';

interface Props {
  title?: string;
  text?: string;
  compact?: boolean;
}

/** "Join us on Telegram": the community chat and the way to contact the Sabai team. */
export default function TelegramCard({
  title = 'Join Sabai on Telegram',
  text = 'Meet people, ask questions, find out what’s on and message the Sabai team.',
  compact = false,
}: Props) {
  return (
    <a className={`tg-card ${compact ? 'tg-card--compact' : ''}`} href={TELEGRAM_URL} target="_blank" rel="noreferrer">
      <span className="tg-card__icon">
        <TelegramIcon size={compact ? 18 : 22} />
      </span>
      <span className="tg-card__text">
        <strong>{title}</strong>
        {!compact && <small>{text}</small>}
        <small className="tg-card__handle">{TELEGRAM_HANDLE}</small>
      </span>
      <span className="tg-card__go" aria-hidden>
        Join →
      </span>
    </a>
  );
}
