// Sabai's own photo library (public/photos): fast, always available, no API limits.
import { PHOTO_INDEX } from '../data/photoIndex';
import type { Photo } from './photos';

const BASE = import.meta.env.BASE_URL;
const url = (key: string) => `${BASE}photos/${key}.webp`;

function photo(key: string): Photo | undefined {
  const meta = PHOTO_INDEX[key];
  if (!meta) return undefined;
  return {
    src: url(key),
    caption: meta.title,
    credit: 'Wikimedia Commons',
    link: meta.file ? `https://commons.wikimedia.org/wiki/File:${encodeURIComponent(meta.file)}` : undefined,
  };
}

/** Up to four photos of a city/region. */
export function regionPhotos(regionId: string): Photo[] {
  const keys = [1, 2, 3, 4].flatMap((n) => [`r-${regionId}-${n}`, `f-${regionId}-${n}`]);
  const out = keys.map(photo).filter((p): p is Photo => Boolean(p));
  // Same picture twice (from both sources)? Keep one.
  return out.filter((p, i) => out.findIndex((q) => q.link === p.link) === i).slice(0, 6);
}

/** The cover photo of a town (neighbourhood). */
export function townPhoto(townId: string): Photo | undefined {
  return photo(`t-${townId}`);
}
