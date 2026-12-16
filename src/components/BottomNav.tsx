// The slim bar along the bottom of the app: back to the globe, your chats, and contact & support.

import { useState } from 'react';
import Flag from './Flag';
import TelegramIcon from './TelegramIcon';
import { TelegramQrCard, type TgGroup } from './TelegramJoin';
import { FOUNDER_TELEGRAM, FOUNDER_TELEGRAM_URL, TELEGRAM_HANDLE, TELEGRAM_URL } from '../config/contact';
import { LANDS } from '../data/lands';
import { t, useLang } from '../i18n';

export type NavTab = 'globe' | 'chats' | 'contact';

interface Props {
  /** Which tab is "you are here": the globe when no sheet is open, chats while the chat hub is open. */
  active: NavTab | null;
  chatBadge: number;
  onGlobe: () => void;
  onChats: () => void;
  onContact: () => void;
}

export default function BottomNav({ active, chatBadge, onGlobe, onChats, onContact }: Props) {
  useLang();
  const tab = (id: NavTab, icon: string, label: string, onClick: () => void, badge = 0) => (
    <button className={`bnav__tab ${active === id ? 'bnav__tab--on' : ''}`} onClick={onClick} aria-current={active === id ? 'page' : undefined}>
      <span className="bnav__icon" aria-hidden>
        {icon}
        {badge > 0 && <b className="bnav__badge">{badge > 9 ? '9+' : badge}</b>}
      </span>
      <span className="bnav__label">{label}</span>
    </button>
  );
  return (
    <nav className="bnav" aria-label={t('Main menu')}>
      {tab('globe', '🌍', t('Globe'), onGlobe)}
      {tab('chats', '💬', t('Chats'), onChats, chatBadge)}
      {tab('contact', 'ℹ️', t('Contact'), onContact)}
    </nav>
  );
}

/** Every Sabai Telegram: the main channel, each country's own group, and the founder. */
export function ContactSheet({ onClose, current }: { onClose: () => void; current?: string }) {
  useLang();
  const [qr, setQr] = useState<TgGroup | null | 'main'>(null);
  const groups = LANDS.filter((l) => l.telegram).sort((a, b) => (a.id === current ? -1 : b.id === current ? 1 : 0));
  return (
    <>
    <div className="modal" role="dialog" aria-label={t('Contact & support')} onClick={onClose}>
      <div className="modal__card contact" onClick={(e) => e.stopPropagation()}>
        <button className="card__close" onClick={onClose} aria-label={t('Close')}>
          ×
        </button>
        <h2 className="contact__title">{t('Contact & support')}</h2>
        <p className="contact__lead">{t('Questions, feedback or a problem? Message us on Telegram. We usually reply within a day.')}</p>

        <a className="contact__row contact__row--main" href={FOUNDER_TELEGRAM_URL} target="_blank" rel="noreferrer">
          <span className="contact__ico">👋</span>
          <span className="contact__txt">
            <strong>{t('Message the founder')}</strong>
            <small>@{FOUNDER_TELEGRAM} · {t('Support, feedback and partnerships')}</small>
          </span>
          <span className="contact__go">→</span>
        </a>

        <p className="contact__label">{t('Sabai on Telegram')}</p>
        <div className="contact__row">
          <a className="contact__link" href={TELEGRAM_URL} target="_blank" rel="noreferrer">
            <span className="contact__ico contact__ico--tg">
              <TelegramIcon size={18} />
            </span>
            <span className="contact__txt">
              <strong>Sabai Paradise</strong>
              <small>{TELEGRAM_HANDLE} · {t('Main channel')}</small>
            </span>
          </a>
          <button className="contact__qr" onClick={() => setQr('main')} aria-label={t('Show QR code')}>
            ▦
          </button>
        </div>
        {groups.map((l) => {
          const name = l.id === 'uk' ? t('UK') : t(l.name);
          const g: TgGroup = {
            url: l.telegram!.url,
            handle: l.telegram!.handle,
            title: `Sabai ${name}`,
            text: t('Sabai’s group for {country}: meet people, ask questions and find out what’s on.', { country: name }),
          };
          return (
            <div className={`contact__row ${l.id === current ? 'contact__row--here' : ''}`} key={l.id}>
              <a className="contact__link" href={g.url} target="_blank" rel="noreferrer">
                <span className="contact__ico">
                  <Flag emoji={l.flag} size={20} />
                </span>
                <span className="contact__txt">
                  <strong>{g.title}</strong>
                  <small>
                    {g.handle}
                    {l.id === current ? ` · ${t('You’re here')}` : ''}
                  </small>
                </span>
              </a>
              <button className="contact__qr" onClick={() => setQr(g)} aria-label={t('Show QR code')}>
                ▦
              </button>
            </div>
          );
        })}
        <p className="contact__more">{t('More country groups are coming soon.')}</p>
      </div>
    </div>
    {qr && <TelegramQrCard group={qr === 'main' ? undefined : qr} onClose={() => setQr(null)} />}
    </>
  );
}
