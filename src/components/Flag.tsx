import { flagUrl } from '../lib/flags';

/** A flag picture (flag emojis show as letters like "TH" on Windows), falling back to the emoji. */
export default function Flag({ emoji, size = 18, className = '' }: { emoji: string; size?: number; className?: string }) {
  const url = flagUrl(emoji);
  if (!url) return <span className={className}>{emoji}</span>;
  return <img className={`flag ${className}`} src={url} alt="" width={Math.round(size * (4 / 3))} height={size} loading="lazy" />;
}
