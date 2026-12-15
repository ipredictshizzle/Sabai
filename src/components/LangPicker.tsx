import { useState } from 'react';
import Flag from './Flag';
import { LANGS, setLang, t, useLang } from '../i18n';

/** Corner flag button: pick the app's language. */
export default function LangPicker({ low }: { low?: boolean }) {
  const lang = useLang();
  const [open, setOpen] = useState(false);
  const active = LANGS.find((l) => l.id === lang) ?? LANGS[0];
  return (
    <div className={`lang ${low ? 'lang--low' : ''}`}>
      <button className="lang__btn" onClick={() => setOpen((o) => !o)} aria-label={t('Language')} aria-expanded={open} title={t('Language')}>
        <Flag emoji={active.flag} size={18} />
      </button>
      {open && (
        <>
          <div className="lang__backdrop" onClick={() => setOpen(false)} />
          <ul className="lang__menu" role="listbox" aria-label={t('Language')}>
            {LANGS.map((l) => (
              <li key={l.id}>
                <button
                  role="option"
                  aria-selected={l.id === lang}
                  className={l.id === lang ? 'is-on' : ''}
                  onClick={() => {
                    setLang(l.id);
                    setOpen(false);
                  }}
                >
                  <Flag emoji={l.flag} size={16} /> <span lang={l.id}>{l.name}</span>
                </button>
              </li>
            ))}
          </ul>
        </>
      )}
    </div>
  );
}
