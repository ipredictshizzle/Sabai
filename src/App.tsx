import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import SabaiMap, { type MapPoi, type SabaiMapHandle, type View } from './components/SabaiMap';
import RegionCard from './components/RegionCard';
import ZonePanel, { type ListState } from './components/ZonePanel';
import PlaceCard from './components/PlaceCard';
import Welcome from './components/Welcome';
import type { Region } from './data/regions';
import type { Category, Zone } from './data/phuketZones';
import { getZonePlaces, lookupMapPoi, type Place } from './lib/places';
import { getLicensedClinics } from './lib/cannabis';
import type { Route } from './lib/directions';

const WELCOME_KEY = 'sabai:welcomed';

function seenWelcome() {
  try {
    return localStorage.getItem(WELCOME_KEY) === '1';
  } catch {
    return false;
  }
}

export default function App() {
  const [showWelcome, setShowWelcome] = useState(() => !seenWelcome());
  const closeWelcome = useCallback(() => {
    setShowWelcome(false);
    try {
      localStorage.setItem(WELCOME_KEY, '1');
    } catch {
      /* private mode: show it again next time */
    }
  }, []);

  const mapApi = useRef<SabaiMapHandle>(null);
  const [view, setView] = useState<View>('country');
  const [region, setRegion] = useState<Region | null>(null);
  const [zone, setZone] = useState<Zone | null>(null);
  const [category, setCategory] = useState<Category | null>(null);
  const [list, setList] = useState<ListState>({ status: 'loading' });
  const [place, setPlace] = useState<Place | null>(null);

  const places = useMemo(() => (zone && list.status === 'ready' ? list.places : []), [zone, list]);
  const zoneRef = useRef<Zone | null>(null);

  // Picking a different zone resets the category to its first one and closes any open place.
  const focusZone = useCallback((z: Zone | null, tapped = false) => {
    if (z && tapped) mapApi.current?.focusZone(z);
    if (zoneRef.current?.id === z?.id) return;
    zoneRef.current = z;
    setZone(z);
    setCategory(z?.categories[0] ?? null);
    setPlace(null);
    mapApi.current?.showRoute(null);
  }, []);

  // Load places whenever the zone or category changes.
  useEffect(() => {
    if (!zone || !category) return;
    let cancelled = false;
    setList({ status: 'loading' });
    const load =
      category === 'medical-cannabis'
        ? getLicensedClinics(zone).then<ListState>((r) =>
            r.status === 'not-set-up'
              ? { status: 'clinics-not-set-up' }
              : r.status === 'error'
                ? { status: 'error', message: 'Could not load licensed clinics right now.' }
                : { status: 'ready', places: r.places },
          )
        : getZonePlaces(zone, category).then(
            (p): ListState => ({ status: 'ready', places: p }),
            (): ListState => ({ status: 'error', message: 'Could not load places right now. Check your connection and try again.' }),
          );
    load.then((s) => !cancelled && setList(s));
    return () => {
      cancelled = true;
    };
  }, [zone, category]);

  // Keep the map's dots in sync with the list and the selected place.
  useEffect(() => {
    mapApi.current?.showPlaces(places, place?.id);
  }, [places, place]);

  const visit = useCallback((r: Region) => {
    setRegion(null);
    setView('phuket');
    mapApi.current?.visitRegion(r);
  }, []);

  const backToThailand = useCallback(() => {
    focusZone(null);
    setView('country');
    mapApi.current?.showPlaces([]);
    mapApi.current?.showCountry();
  }, [focusZone]);

  const selectPlace = useCallback((p: Place) => {
    setPlace(p);
    mapApi.current?.showRoute(null);
    mapApi.current?.focusPlace(p);
  }, []);

  const onPlaceClick = useCallback(
    (id: string) => {
      const p = places.find((x) => x.id === id);
      if (p) selectPlace(p);
    },
    [places, selectPlace],
  );

  // A shop / restaurant / gym tapped directly on the map.
  const onPoiClick = useCallback(
    (poi: MapPoi) => {
      lookupMapPoi(poi.name, poi.lng, poi.lat, poi.hints).then(
        (p) => p && selectPlace(p),
        () => undefined,
      );
    },
    [selectPlace],
  );

  const onRoute = useCallback((r: Route | null) => mapApi.current?.showRoute(r?.geometry ?? null), []);

  return (
    <div className="app">
      <SabaiMap ref={mapApi} view={view} onRegionFocus={setRegion} onZoneFocus={focusZone} onPlaceClick={onPlaceClick} onPoiClick={onPoiClick} />

      <header className="topbar">
        <div className="logo">
          Sabai<span>.</span>
        </div>
        <nav className="crumbs">
          {view === 'phuket' ? (
            <>
              <button className="crumb-btn" onClick={backToThailand}>
                ← Thailand
              </button>
              <span className="crumb-current">Phuket</span>
            </>
          ) : (
            <span className="crumb-current">Thailand</span>
          )}
        </nav>
        <button className="help-btn" onClick={() => setShowWelcome(true)} aria-label="How Sabai works">
          ?
        </button>
      </header>

      {!showWelcome && view === 'country' && !region && (
        <div className="guide">
          <span className="guide__hand">👆</span>
          <span>
            Tap <strong>Phuket</strong> to start exploring
          </span>
        </div>
      )}
      {view === 'phuket' && !zone && !place && (
        <div className="guide">
          <span className="guide__hand">👆</span>
          <span>
            Tap a <strong>town</strong> to see what's there
          </span>
        </div>
      )}
      {showWelcome && <Welcome onStart={closeWelcome} />}

      {view === 'country' && region && <RegionCard region={region} onVisit={() => visit(region)} onClose={() => setRegion(null)} />}

      {view === 'phuket' && zone && category && !place && (
        <ZonePanel
          zone={zone}
          category={category}
          list={list}
          onCategory={(c) => setCategory(c)}
          onSelectPlace={selectPlace}
          onFlyTo={() => mapApi.current?.focusZone(zone)}
          onOpenZone={(z) => focusZone(z, true)}
          onClose={() => focusZone(null)}
        />
      )}
      {view === 'phuket' && place && (
        <PlaceCard
          key={place.id}
          place={place}
          onBack={() => {
            setPlace(null);
            mapApi.current?.showRoute(null);
          }}
          onRoute={onRoute}
        />
      )}
    </div>
  );
}
