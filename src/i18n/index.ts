// Tiny i18n: English text is the key; each language maps it to a translation. Missing → English.
import { useSyncExternalStore } from 'react';
import { DICTS } from './dict';

export type Lang = 'en' | 'es' | 'th' | 'pl' | 'fr' | 'ar' | 'nl' | 'de' | 'ru' | 'zh' | 'el' | 'tr' | 'ja' | 'ko' | 'it' | 'pt';

export const LANGS: { id: Lang; name: string; flag: string }[] = [
  { id: 'en', name: 'English', flag: '🇬🇧' },
  { id: 'es', name: 'Español', flag: '🇪🇸' },
  { id: 'th', name: 'ไทย', flag: '🇹🇭' },
  { id: 'pl', name: 'Polski', flag: '🇵🇱' },
  { id: 'fr', name: 'Français', flag: '🇫🇷' },
  { id: 'ar', name: 'العربية', flag: '🇦🇪' },
  { id: 'nl', name: 'Nederlands', flag: '🇳🇱' },
  { id: 'de', name: 'Deutsch', flag: '🇩🇪' },
  { id: 'it', name: 'Italiano', flag: '🇮🇹' },
  { id: 'pt', name: 'Português', flag: '🇧🇷' },
  { id: 'el', name: 'Ελληνικά', flag: '🇬🇷' },
  { id: 'tr', name: 'Türkçe', flag: '🇹🇷' },
  { id: 'ru', name: 'Русский', flag: '🇷🇺' },
  { id: 'zh', name: '中文', flag: '🇨🇳' },
  { id: 'ja', name: '日本語', flag: '🇯🇵' },
  { id: 'ko', name: '한국어', flag: '🇰🇷' },
];

const KEY = 'sabai:lang';

function initial(): Lang {
  try {
    const saved = localStorage.getItem(KEY) as Lang | null;
    if (saved && LANGS.some((l) => l.id === saved)) return saved;
  } catch {
    /* storage blocked */
  }
  const nav = (typeof navigator !== 'undefined' ? navigator.language : 'en').slice(0, 2).toLowerCase();
  return (LANGS.find((l) => l.id === nav)?.id ?? 'en') as Lang;
}

let current: Lang = initial();
const listeners = new Set<() => void>();

function apply() {
  if (typeof document === 'undefined') return;
  document.documentElement.lang = current;
  document.documentElement.dir = current === 'ar' ? 'rtl' : 'ltr';
}
apply();

export function getLang(): Lang {
  return current;
}

export function setLang(lang: Lang) {
  current = lang;
  try {
    localStorage.setItem(KEY, lang);
  } catch {
    /* storage blocked */
  }
  apply();
  listeners.forEach((l) => l());
}

/** Re-render the calling component when the language changes; returns the active language. */
export function useLang(): Lang {
  return useSyncExternalStore(
    (cb) => {
      listeners.add(cb);
      return () => listeners.delete(cb);
    },
    () => current,
  );
}

/**
 * Translate English UI text. `{name}` placeholders are filled from vars.
 * t('Surprise me in {country}', { country: 'Spain' })
 */
export function t(text: string, vars?: Record<string, string | number>): string {
  const out = (current === 'en' ? undefined : DICTS[current]?.[text]) ?? text;
  return vars ? out.replace(/\{(\w+)\}/g, (m, k) => (k in vars ? String(vars[k]) : m)) : out;
}

/**
 * BCP 47 locale for Intl dates/times in the active language: English → British style,
 * Arabic keeps Latin digits like the rest of the UI, Thai keeps Gregorian years (event data uses them).
 */
export function dateLocale(): string {
  return current === 'en' ? 'en-GB' : current === 'ar' ? 'ar-u-nu-latn' : current === 'th' ? 'th-u-ca-gregory' : current === 'zh' ? 'zh-CN' : current;
}
