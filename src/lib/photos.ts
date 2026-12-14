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
