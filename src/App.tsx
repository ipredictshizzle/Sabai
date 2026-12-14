import { useCallback, useRef, useState } from 'react';
import SabaiMap, { type SabaiMapHandle, type View } from './components/SabaiMap';
import RegionCard from './components/RegionCard';
import ZonePanel from './components/ZonePanel';
import type { Region } from './data/regions';
import type { Zone } from './data/phuketZones';
import './lib/supabase';

export default function App() {
  const mapApi = useRef<SabaiMapHandle>(null);
  const [view, setView] = useState<View>('country');
  const [region, setRegion] = useState<Region | null>(null);
  const [zone, setZone] = useState<Zone | null>(null);

  const visit = useCallback((r: Region) => {
    setRegion(null);
    setView('phuket');
    mapApi.current?.visitRegion(r);
  }, []);

  const backToThailand = useCallback(() => {
    setZone(null);
    setView('country');
    mapApi.current?.showCountry();
  }, []);

  return (
    <div className="app">
      <SabaiMap ref={mapApi} view={view} onRegionFocus={setRegion} onZoneFocus={setZone} />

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
      </header>

      {view === 'country' && !region && <div className="hint">Hover or tap a highlighted area to explore</div>}
      {view === 'phuket' && !zone && <div className="hint">Tap an area to see what's there · drag to rotate, two fingers to tilt</div>}

      {view === 'country' && region && <RegionCard region={region} onVisit={() => visit(region)} onClose={() => setRegion(null)} />}
      {view === 'phuket' && zone && (
        <ZonePanel zone={zone} onFlyTo={() => mapApi.current?.focusZone(zone)} onClose={() => setZone(null)} />
      )}
    </div>
  );
}
