/** Telegram's paper-plane mark. */
export default function TelegramIcon({ size = 20 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true" focusable="false">
      <path
        fill="currentColor"
        d="M21.94 4.66 18.9 19.04c-.23 1-.83 1.25-1.67.78l-4.62-3.4-2.23 2.14c-.25.25-.45.45-.93.45l.33-4.7 8.56-7.73c.37-.33-.08-.52-.58-.19L7.18 13.04l-4.55-1.42c-.99-.31-1-.99.21-1.47L20.6 3.3c.82-.3 1.54.2 1.34 1.36Z"
      />
    </svg>
  );
}
