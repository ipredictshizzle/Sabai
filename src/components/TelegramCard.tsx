import { TELEGRAM_HANDLE, TELEGRAM_URL } from '../config/contact';
import { activeLand } from '../lib/land';
import TelegramIcon from './TelegramIcon';
import { t, useLang } from '../i18n';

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
  useLang();
  const land = activeLand();
  const name = t(land.name);
  const own = land.telegram;
  const thai = land.id === 'thailand';
  const url = own?.url ?? TELEGRAM_URL;
  const handle = own?.handle ?? TELEGRAM_HANDLE;
  const scope = own ? `Sabai ${name}` : thai ? t('all of Thailand') : t('message the Sabai team');
  const body =
    text ??
    (own
      ? t('Sabai’s group for {country}: meet people, ask questions and find out what’s on.', { country: name })
      : thai
        ? t('Sabai Paradise, for all of Thailand: meet people, ask questions, find out what’s on and message the Sabai team.')
        : t('Questions about {country}? Message the Sabai team on Telegram. A {country} group is coming soon.', { country: name }));
  return (
    <a className={`tg-card ${compact ? 'tg-card--compact' : ''}`} href={url} target="_blank" rel="noreferrer">
      <span className="tg-card__icon">
        <TelegramIcon size={compact ? 18 : 22} />
      </span>
      <span className="tg-card__text">
        <strong>{t(title)}</strong>
        {!compact && <small>{body}</small>}
        <small className="tg-card__handle">{handle} · {scope}</small>
      </span>
      <span className="tg-card__go" aria-hidden>
        {t('Join')} →
      </span>
    </a>
  );
}
