import { useEffect, useState } from 'react';
import type { Region } from '../data/regions';
import { fetchWikipediaPhotos } from '../lib/photos';
import { regionPhotos } from '../lib/localPhotos';
import { t, useLang } from '../i18n';

interface Props {
  region: Region;
  onVisit: () => void;
  onClose: () => void;
}

/** Rotating photos for a region: live Wikipedia lookups with confirmed fallbacks. */
function useRegionPhotos(region: Region) {
  const own = regionPhotos(region.id).map((p) => p.src);
  const base = own.length ? own : region.fallbackPhotos;
  const [photos, setPhotos] = useState<string[]>(base);
  useEffect(() => {
    let cancelled = false;
    const own = regionPhotos(region.id).map((p) => p.src);
    setPhotos(own.length ? own : region.fallbackPhotos);
    if (own.length >= 3) return;
    fetchWikipediaPhotos(region.photoTitles).then((live) => {
      if (cancelled) return;
      const merged = [...own, ...live, ...region.fallbackPhotos.filter((f) => !live.includes(f))];
      if (merged.length) setPhotos(merged);
    });
    return () => {
      cancelled = true;
    };
  }, [region]);
  return photos;
}

export default function RegionCard({ region, onVisit, onClose }: Props) {
  useLang();
  const allPhotos = useRegionPhotos(region);
  const [failed, setFailed] = useState<string[]>([]);
  const photos = allPhotos.filter((p) => !failed.includes(p));
  const [index, setIndex] = useState(0);

  useEffect(() => setIndex(0), [region]);
  useEffect(() => {
    if (photos.length < 2) return;
    const timer = setInterval(() => setIndex((i) => (i + 1) % photos.length), 3500);
    return () => clearInterval(timer);
  }, [photos.length]);

  const live = region.status === 'live';

  return (
    <div className={`card region-card ${live ? 'is-live' : 'is-soon'}`} role="dialog" aria-label={region.name}>
      <button className="card__close" onClick={onClose} aria-label={t('Close')}>
        ×
      </button>
      <div className="region-card__photo">
        {photos.length ? (
          photos.map((src, i) => <img
              key={src}
              src={src}
              alt=""
              className={i === index % photos.length ? 'is-visible' : ''}
              onError={() => setFailed((f) => [...f, src])}
            />)
        ) : (
          <div className="region-card__placeholder">{region.name}</div>
        )}
        {!live && <span className="badge badge--soon">{t('Coming soon')}</span>}
      </div>
      <div className="card__body">
        <h2>{region.name}</h2>
        <p>{region.tagline}</p>
        {live ? (
          <>
            <p className="region-card__question">{t('Do you want to visit {place}?', { place: region.name })}</p>
            <button className="btn btn--primary" onClick={onVisit}>
              {t('Yes, take me to {place}', { place: region.name })}
            </button>
          </>
        ) : (
          <p className="region-card__soon">{t('{place} is coming soon.', { place: region.name })}</p>
        )}
      </div>
    </div>
  );
}
