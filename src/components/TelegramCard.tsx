import { TELEGRAM_HANDLE, TELEGRAM_URL } from '../config/contact';
import { activeLand } from '../lib/land';
import TelegramIcon from './TelegramIcon';

interface Props {
  title?: string;
  text?: string;
  compact?: boolean;
}

/** "Join us on Telegram": the community chat and the way to contact the Sabai team. */
export default function TelegramCard({
  title = 'Join Sabai on Telegram',
  text,
  compact = false,
}: Props) {
  const land = activeLand();
  const own = land.telegram;
  const thai = land.id === 'thailand';
  const url = own?.url ?? TELEGRAM_URL;
  const handle = own?.handle ?? TELEGRAM_HANDLE;
  const scope = own ? `Sabai ${land.name}` : thai ? 'all of Thailand' : 'message the Sabai team';
  const body =
    text ??
    (own
      ? `Sabai’s group for ${land.name}: meet people, ask questions and find out what’s on.`
      : thai
        ? 'Sabai Paradise, for all of Thailand: meet people, ask questions, find out what’s on and message the Sabai team.'
        : `Questions about ${land.name}? Message the Sabai team on Telegram. A ${land.name} group is coming soon.`);
  return (
    <a className={`tg-card ${compact ? 'tg-card--compact' : ''}`} href={url} target="_blank" rel="noreferrer">
      <span className="tg-card__icon">
        <TelegramIcon size={compact ? 18 : 22} />
      </span>
      <span className="tg-card__text">
        <strong>{title}</strong>
        {!compact && <small>{body}</small>}
        <small className="tg-card__handle">{handle} · {scope}</small>
      </span>
      <span className="tg-card__go" aria-hidden>
        Join →
      </span>
    </a>
  );
}
