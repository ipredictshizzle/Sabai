// Looks up landmark photos from Wikipedia in the visitor's browser.
// One batched request per set of titles; results are cached for the session.

const cache = new Map<string, Promise<string[]>>();

export function fetchWikipediaPhotos(titles: string[]): Promise<string[]> {
  const key = titles.join('|');
  const existing = cache.get(key);
  if (existing) return existing;

  const params = new URLSearchParams({
    action: 'query',
    prop: 'pageimages',
    piprop: 'thumbnail',
    pithumbsize: '960',
    redirects: '1',
    format: 'json',
    origin: '*',
    titles: key,
  });

  const p = fetch(`https://en.wikipedia.org/w/api.php?${params}`)
    .then((r) => (r.ok ? r.json() : Promise.reject(r.status)))
    .then((data) => {
      const pages = Object.values(data?.query?.pages ?? {}) as { thumbnail?: { source: string } }[];
      return pages.map((pg) => pg.thumbnail?.source).filter((s): s is string => Boolean(s));
    })
    .catch(() => [] as string[]);

  cache.set(key, p);
  return p;
}

export interface Photo {
  src: string;
  caption?: string;
  /** Where the photo comes from, shown small on top of it. */
  credit: string;
  link?: string;
}

const MAPBOX_TOKEN = import.meta.env.VITE_MAPBOX_TOKEN as string;

/** A satellite close-up of an exact spot (always available, even when no photos exist). */
export function satellitePhoto(lng: number, lat: number, zoom: number, caption = 'Satellite view'): Photo {
  const pos = `${lng.toFixed(5)},${lat.toFixed(5)},${zoom},0,0`;
  return {
    src: `https://api.mapbox.com/styles/v1/mapbox/satellite-streets-v12/static/pin-s+ff6b4a(${lng.toFixed(5)},${lat.toFixed(5)})/${pos}/640x360@2x?access_token=${MAPBOX_TOKEN}`,
    caption,
    credit: '© Mapbox © OpenStreetMap © Maxar',
  };
}

interface WikiPage {
  title: string;
  index?: number;
  thumbnail?: { source: string };
}

function wikiQuery(params: Record<string, string>): Promise<WikiPage[]> {
  const qs = new URLSearchParams({ action: 'query', format: 'json', origin: '*', redirects: '1', ...params });
  return fetch(`https://en.wikipedia.org/w/api.php?${qs}`)
    .then((r) => (r.ok ? r.json() : Promise.reject(r.status)))
    .then((d) => Object.values(d?.query?.pages ?? {}) as WikiPage[])
    .catch(() => []);
}

const areaCache = new Map<string, Promise<Photo[]>>();

/**
 * Real photos of an area from Wikipedia: the named articles first, then articles about
 * places within the area (beaches, temples, viewpoints…). Photos (JPEG) only, no maps or logos.
 */
export function fetchAreaPhotos(key: string, center: [number, number], radiusKm: number, titles: string[] = []): Promise<Photo[]> {
  const hit = areaCache.get(key);
  if (hit) return hit;
  const thumbs = { prop: 'pageimages', piprop: 'thumbnail', pithumbsize: '800' };
  const named = titles.length ? wikiQuery({ ...thumbs, titles: titles.join('|') }) : Promise.resolve([]);
  const nearby = wikiQuery({
    ...thumbs,
    generator: 'geosearch',
    ggscoord: `${center[1]}|${center[0]}`,
    ggsradius: String(Math.round(Math.min(10000, Math.max(600, radiusKm * 1300)))),
    ggslimit: '20',
  }).then((pages) => pages.sort((a, b) => (a.index ?? 0) - (b.index ?? 0)));

  const p = Promise.all([named, nearby]).then(([a, b]) => {
    const seen = new Set<string>();
    const photos: Photo[] = [];
    for (const pg of [...a, ...b]) {
      const src = pg.thumbnail?.source;
      if (!src || !/\.jpe?g/i.test(src) || seen.has(src)) continue;
      seen.add(src);
      photos.push({ src, caption: pg.title, credit: 'Wikipedia', link: `https://en.wikipedia.org/wiki/${encodeURIComponent(pg.title.replace(/ /g, '_'))}` });
    }
    return photos.slice(0, 8);
  });
  areaCache.set(key, p);
  return p;
}
