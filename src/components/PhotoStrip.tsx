import { useEffect, useRef, useState } from 'react';
import type { Photo } from '../lib/photos';
import { t, useLang } from '../i18n';

interface Props {
  photos: Photo[];
  /** Shown if every photo fails to load. */
  fallback?: Photo;
  height?: number;
  children?: React.ReactNode;
}

/** Swipeable photo header with dots, captions and credits. */
export default function PhotoStrip({ photos, fallback, children }: Props) {
  useLang();
  const [failed, setFailed] = useState<string[]>([]);
  const [index, setIndex] = useState(0);
  const track = useRef<HTMLDivElement>(null);
  const shown = photos.filter((p) => !failed.includes(p.src));
  const list = shown.length ? shown : fallback && !failed.includes(fallback.src) ? [fallback] : [];

  useEffect(() => {
    setIndex(0);
    track.current?.scrollTo({ left: 0 });
  }, [photos]);

  function onScroll() {
    const el = track.current;
    if (el) setIndex(Math.round(el.scrollLeft / el.clientWidth));
  }

  function go(i: number) {
    const el = track.current;
    el?.scrollTo({ left: i * el.clientWidth, behavior: 'smooth' });
  }

  const current = list[Math.min(index, list.length - 1)];

  return (
    <div className="photos">
      <div className="photos__track" ref={track} onScroll={onScroll}>
        {list.map((p, i) => (
          <img
            key={p.src}
            src={p.src}
            alt={p.caption ?? ''}
            loading={i < 2 ? 'eager' : 'lazy'}
            onError={() => setFailed((f) => [...f, p.src])}
          />
        ))}
        {!list.length && <div className="photos__empty" />}
      </div>
      <div className="photos__shade" />
      {current && (
        <a className="photos__credit" href={current.link} target="_blank" rel="noreferrer" onClick={(e) => !current.link && e.preventDefault()}>
          {current.caption ? `${current.caption} · ` : ''}
          {current.credit}
        </a>
      )}
      {list.length > 1 && (
        <>
          <div className="photos__dots">
            {list.map((p, i) => (
              <button key={p.src} className={i === index ? 'is-active' : ''} onClick={() => go(i)} aria-label={t('Photo {n}', { n: i + 1 })} />
            ))}
          </div>
          {index > 0 && (
            <button className="photos__nav photos__nav--prev" onClick={() => go(index - 1)} aria-label={t('Previous photo')}>
              ‹
            </button>
          )}
          {index < list.length - 1 && (
            <button className="photos__nav photos__nav--next" onClick={() => go(index + 1)} aria-label={t('Next photo')}>
              ›
            </button>
          )}
        </>
      )}
      <div className="photos__overlay">{children}</div>
    </div>
  );
}
