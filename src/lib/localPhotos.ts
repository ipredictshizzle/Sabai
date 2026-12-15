// Sabai's own photo library (public/photos): fast, always available, no API limits.
import { PHOTO_INDEX } from '../data/photoIndex';
import { PHOTO_LINKS } from '../data/photoLinks';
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

/** Stored Wikimedia Commons links ("h1/h2/File_name.jpg|width"): a unique backup set per place. */
function linked(key: string, max = 1280): Photo[] {
  return (PHOTO_LINKS[key] ?? []).map((entry) => {
    const [path, w, place] = entry.split('|');
    const name = path.split('/')[2];
    const width = Math.min(max, Number(w) || max);
    const file = decodeURIComponent(name).replace(/_/g, ' ');
    return {
      src: `https://upload.wikimedia.org/wikipedia/commons/thumb/${path}/${width}px-${name}`,
      caption: place || file.replace(/\.(jpe?g)$/i, '').replace(/\s*\(\d+\)$/, ''),
      credit: 'Wikimedia Commons',
      link: `https://commons.wikimedia.org/wiki/File:${name}`,
    };
  });
}

/** Photos of a city/region: our own copies first, then the stored links. */
export function regionPhotos(regionId: string): Photo[] {
  const keys = [1, 2, 3, 4].flatMap((n) => [`r-${regionId}-${n}`, `f-${regionId}-${n}`]);
  const out = [...keys.map(photo).filter((p): p is Photo => Boolean(p)), ...linked(`r-${regionId}`)];
  // Same picture twice (from both sources)? Keep one.
  return out.filter((p, i) => out.findIndex((q) => q.link === p.link) === i).slice(0, 8);
}

/** The cover photo of a town (neighbourhood). */
export function townPhoto(townId: string): Photo | undefined {
  return townPhotos(townId)[0];
}

/** Every stored photo of a town: its own copy, then its unique links. */
export function townPhotos(townId: string): Photo[] {
  const own = photo(`t-${townId}`);
  const links = linked(`t-${townId}`).filter((l) => l.link !== own?.link);
  return own ? [own, ...links] : links;
}

/** Photos of a country (landmarks from its top places). */
export function countryPhotos(countryId: string): Photo[] {
  return linked(`c-${countryId}`);
}

/**
 * Photos for an idea (a thing to do): its own stored photos first (the landmark itself), then
 * photos of the town or spot it happens in, so every idea has a picture from the right place.
 */
export function ideaPhotos(idea: { id: string; zone: string }, townOf?: (zoneId: string) => string | undefined, max = 1280): Photo[] {
  const own = linked(`i-${idea.id}`, max);
  if (own.length) return own;
  const zone = townPhotos(idea.zone);
  if (zone.length) return zone;
  const town = townOf?.(idea.zone);
  return town ? townPhotos(town) : [];
}

/** A small thumbnail (for list rows). */
export function ideaThumb(idea: { id: string; zone: string }, townOf?: (zoneId: string) => string | undefined): string | undefined {
  const own = linked(`i-${idea.id}`, 240)[0];
  if (own) return own.src;
  const p = ideaPhotos(idea, townOf)[0];
  if (!p) return undefined;
  // Commons thumbs: ask for a smaller size.
  return p.src.replace(/\/(\d+)px-([^/]+)$/, (_m, _w, n) => `/240px-${n}`);
}
