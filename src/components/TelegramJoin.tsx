import { useEffect, useState } from 'react';
import QRCode from 'qrcode';
import { FOUNDER_TELEGRAM, FOUNDER_TELEGRAM_URL, TELEGRAM_HANDLE, TELEGRAM_URL } from '../config/contact';
import TelegramIcon from './TelegramIcon';
import { t, useLang } from '../i18n';

/** A Telegram button that opens a card with a QR code for the Sabai Paradise channel and the founder's handle. */
export default function TelegramJoin({ label = 'Join Sabai Paradise on Telegram', small = false }: { label?: string; small?: boolean }) {
  useLang();
  const [open, setOpen] = useState(false);
  return (
    <>
      <button type="button" className={`tg-join ${small ? 'tg-join--small' : ''}`} onClick={() => setOpen(true)}>
        <span className="tg-join__icon">
          <TelegramIcon size={small ? 16 : 20} />
        </span>
        <span>{t(label)}</span>
      </button>
      {open && <TelegramQrCard onClose={() => setOpen(false)} />}
    </>
  );
}

/** A Telegram group other than the main channel (e.g. Sabai UK), shown in the same QR card. */
export interface TgGroup {
  url: string;
  handle: string;
  title: string;
  text: string;
}

export function TelegramQrCard({ onClose, group }: { onClose: () => void; group?: TgGroup }) {
  useLang();
  const [qr, setQr] = useState<string | null>(null);
  const url = group?.url ?? TELEGRAM_URL;
  const handle = group?.handle ?? TELEGRAM_HANDLE;
  useEffect(() => {
    QRCode.toDataURL(url, { width: 520, margin: 1, color: { dark: '#14172b', light: '#ffffff' } })
      .then(setQr)
      .catch(() => setQr(null));
  }, [url]);
  return (
    <div className="modal tg-modal" role="dialog" aria-label={group ? group.title : t('Sabai Paradise on Telegram')} onClick={onClose}>
      <div className="modal__card tg-qr" onClick={(e) => e.stopPropagation()}>
        <button className="card__close" onClick={onClose} aria-label={t('Close')}>
          ×
        </button>
        <span className="tg-qr__badge">
          <TelegramIcon size={30} />
        </span>
        <h2>{group ? group.title : 'Sabai Paradise'}</h2>
        <p>{group ? group.text : t('Our Telegram channel for all of Thailand: what’s on, meet-ups, deals and news from Phuket to Bangkok, Pattaya and the islands. Scan with your phone camera or tap below.')}</p>
        {qr && <img className="tg-qr__code" src={qr} alt={t('QR code for {url}', { url })} width={220} height={220} />}
        <a className="btn btn--tg" href={url} target="_blank" rel="noreferrer">
          <TelegramIcon size={18} /> {t('Join {handle}', { handle })}
        </a>
        <a className="tg-qr__founder" href={FOUNDER_TELEGRAM_URL} target="_blank" rel="noreferrer">
          {t('Questions? Message the founder')} <strong>@{FOUNDER_TELEGRAM}</strong>
        </a>
      </div>
    </div>
  );
}
