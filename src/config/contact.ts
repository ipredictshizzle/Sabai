/** Sabai's community chat and the way people contact the team. */
export const TELEGRAM_URL = 'https://t.me/sabaiparadise';
export const TELEGRAM_HANDLE = '@sabaiparadise';
/** The founder's own Telegram, for direct questions. */
export const FOUNDER_TELEGRAM = 'casperhendrix';
export const FOUNDER_TELEGRAM_URL = `https://t.me/${FOUNDER_TELEGRAM}`;

/** Report a person or post: opens a Telegram chat with the founder, with a message ready to send. */
export function reportUrl(what: string, link?: string) {
  const text = `Hi, I want to report ${what} on Sabai.${link ? ` ${link}` : ''} Reason: `;
  return `${FOUNDER_TELEGRAM_URL}?text=${encodeURIComponent(text)}`;
}
