import { forwardRef, useEffect, useImperativeHandle, useRef, useState } from 'react';
import { flagHtml } from '../lib/flags';
// MapLibre (open source) with free OpenFreeMap tiles: no key and no usage limits.
import mapboxgl from 'maplibre-gl';
import 'maplibre-gl/dist/maplibre-gl.css';
import { REGIONS, circlePolygon, type Region } from '../data/regions';
import { CATEGORY_COLORS, CATEGORY_ICONS, SPOT_ZOOM, type Zone } from '../data/phuketZones';
import { ALL_ZONES, LIVE_LANDS, cityOfZone } from '../data/cities';
import type { Place } from '../lib/places';
import type { Plan } from '../lib/plans';
import { EVENT_ICON, eventTiming, type SabaiEvent } from '../data/events';
import { COUNTRIES } from '../data/countries';
import { LANDS, landById, landOf } from '../data/lands';
import { activeTz } from '../lib/land';
import { t, useLang } from '../i18n';

export type LightPreset = 'dawn' | 'day' | 'dusk' | 'night';

/** Light that matches the time of day where you're looking (Thailand by default). */
export function thaiLight(now = new Date(), tz = activeTz()): LightPreset {
  const h = Number(new Intl.DateTimeFormat('en-GB', { timeZone: tz, hour: '2-digit', hourCycle: 'h23' }).format(now)) % 24;
  if (h >= 6 && h < 7) return 'dawn';
  if (h >= 7 && h < 17) return 'day';
  if (h >= 17 && h < 19) return 'dusk';
  return 'night';
}

/** A point of interest tapped on the basemap itself. */
export interface MapPoi {
  name: string;
  lng: number;
  lat: number;
  /** Basemap's own type words for it (group / class / icon), e.g. "food_and_drink", "restaurant". */
  hints: string[];
}

const STYLE_URL = 'https://tiles.openfreemap.org/styles/liberty';
/** Free elevation tiles (AWS Terrain Tiles, Terrarium format) for the 3D hills. */
const TERRAIN_TILES = 'https://s3.amazonaws.com/elevation-tiles-prod/terrarium/{z}/{x}/{y}.png';
/** Basemap label groups we switch on and off (OpenMapTiles source layers). */
function setBasemapLabels(map: mapboxgl.Map, show: { poi: boolean; roads: boolean; places: boolean }) {
  for (const layer of map.getStyle()?.layers ?? []) {
    if (layer.type !== 'symbol' || !('source-layer' in layer)) continue;
    const sl = layer['source-layer'];
    const on = sl === 'poi' ? show.poi : sl === 'transportation_name' ? show.roads : sl === 'place' || sl === 'water_name' ? show.places : null;
    if (on !== null) map.setLayoutProperty(layer.id, 'visibility', on && !layer.id.includes('shield') ? 'visible' : 'none');
  }
}
/** The basemap's own POI layers (shops, cafés, sights) for tap-to-open. */
function poiLayers(map: mapboxgl.Map) {
  return (map.getStyle()?.layers ?? []).filter((l) => 'source-layer' in l && l['source-layer'] === 'poi').map((l) => l.id);
}

export type View = 'world' | 'country' | 'city';

/**
 * Show or hide a pin. Hidden pins are taken off the map entirely: the map repositions every
 * pin it holds on every frame, and with thousands of towns and spots that made dragging laggy.
 */
const onMap = new WeakSet<mapboxgl.Marker>();
function showPin(map: mapboxgl.Map, m: mapboxgl.Marker, show: boolean) {
  const el = m.getElement();
  const want = show ? '' : 'none';
  if (el.style.display !== want) el.style.display = want;
  if (show && !onMap.has(m)) {
    m.addTo(map);
    onMap.add(m);
  } else if (!show && onMap.has(m)) {
    m.remove();
    onMap.delete(m);
  }
}

export interface SabaiMapHandle {
  showCountry: (countryId?: string) => void;
  showWorld: () => void;
  focusCountry: (lngLat: [number, number]) => void;
  visitRegion: (region: Region) => void;
  focusZone: (zone: Zone) => void;
  showPlaces: (places: Place[], selectedId?: string | null) => void;
  focusPlace: (place: Place) => void;
  showRoute: (line: GeoJSON.LineString | null) => void;
  setLight: (preset: LightPreset) => void;
  showPlans: (plans: Plan[]) => void;
  showEvents: (events: SabaiEvent[]) => void;
  flyTo: (center: [number, number], zoom: number) => void;
}

/** Where the user's own pinch / scroll / drag left the camera: lets zooming open (or leave) countries and cities. */
export interface UserCamera {
  zoom: number;
  center: [number, number];
  /** Live country under the middle of the screen (globe view). */
  countryId?: string;
  /** City / region under the middle of the screen (country view). */
  regionId?: string;
  /** Zoom the city view arrived at (city view), to know when you've zoomed well back out. */
  cityZoom?: number;
}

interface Props {
  view: View;
  onUserCamera?: (cam: UserCamera) => void;
  /** The city being explored (region id), when view is 'city'. */
  cityId: string;
  /** The country being explored (lands.ts id), in the country and city views. */
  countryId: string;
  onRegionFocus: (region: Region | null) => void;
  /** `tapped` is true for a click/tap (fly in), false for a desktop hover (just preview). */
  onZoneFocus: (zone: Zone | null, tapped: boolean) => void;
  onPlaceClick: (placeId: string) => void;
  onPoiClick: (poi: MapPoi) => void;
  onPlanClick: (planId: string) => void;
  onEventClick: (eventId: string) => void;
  onCountryClick: (countryId: string) => void;
  light: LightPreset;
}

const LIVE = '#ff6b4a';
const SOON = '#8b7bff';
const ZONE = '#ffb23f';
const SPOT = '#ff8a3d';

function isSmallScreen() {
  return window.innerWidth < 700;
}


/** Zoom at which every event pin shows (the Phuket overview is about 10.4–10.9). */
const EVENT_ZOOM = 11.8;

const NO_PADDING = { top: 0, bottom: 0, left: 0, right: 0 };

/** On phones the bottom sheet covers the lower half: keep what we fly to in the visible part. */
function sheetPadding() {
  return isSmallScreen() ? { top: 60, bottom: Math.round(window.innerHeight * 0.5), left: 0, right: 0 } : { top: 0, bottom: 0, left: 0, right: 380 };
}

const WORLD_MIN_ZOOM = 0.6;

/** The globe you start on, turned towards Thailand. */
function worldCamera() {
  return { center: [100.5, 14] as [number, number], zoom: isSmallScreen() ? 0.95 : 1.65, pitch: 0, bearing: 0 };
}

/** Keep a tapped country visible above the phone sheet / left of the desktop card. */
function worldCardPadding() {
  return isSmallScreen() ? { top: 40, bottom: Math.round(window.innerHeight * 0.45), left: 0, right: 0 } : { top: 0, bottom: 0, left: 0, right: 380 };
}

/** Inside a country you can pan, zoom and rotate, but the camera stays over that country. */
const countryMinZoom = (id: string) => {
  const l = landById(id);
  return isSmallScreen() ? l.phoneCamera.zoom - 0.1 : l.camera.zoom - 0.4;
};

function countryCamera(id = 'thailand') {
  const l = landById(id);
  return isSmallScreen() ? { ...l.camera, ...l.phoneCamera } : l.camera;
}

const SabaiMap = forwardRef<SabaiMapHandle, Props>(function SabaiMap({ view, cityId, countryId, onRegionFocus, onZoneFocus, onPlaceClick, onPoiClick, onPlanClick, onEventClick, onCountryClick, onUserCamera, light }, ref) {
  const container = useRef<HTMLDivElement>(null);
  const mapRef = useRef<mapboxgl.Map | null>(null);
  const viewRef = useRef<View>(view);
  const cityRef = useRef<string>(cityId);
  const countryRef = useRef<string>(countryId);
  const regionMarkers = useRef<mapboxgl.Marker[]>([]);
  const zoneMarkers = useRef<mapboxgl.Marker[]>([]);
  const planMarkers = useRef<mapboxgl.Marker[]>([]);
  const lightRef = useRef<LightPreset>(light);
  const eventMarkers = useRef<{ marker: mapboxgl.Marker; at: [number, number]; always: boolean; shown: boolean }[]>([]);
  const cursor = useRef<{ x: number; y: number } | null>(null);
  const passing = useRef(false);
  const countryMarkers = useRef<{ marker: mapboxgl.Marker; tier: number; at: [number, number]; id: string; live: boolean }[]>([]);
  const spinning = useRef(true);
  const callbacks = useRef({ onRegionFocus, onZoneFocus, onPlaceClick, onPoiClick, onPlanClick, onEventClick, onCountryClick, onUserCamera });
  callbacks.current = { onRegionFocus, onZoneFocus, onPlaceClick, onPoiClick, onPlanClick, onEventClick, onCountryClick, onUserCamera };
  const cityZoom = useRef<number | null>(null);
  const [mapDown, setMapDown] = useState<'service' | 'webgl' | null>(null);
  /** Bumped by every camera trip, so a late "fit the names" nudge from an old trip does nothing. */
  const flightId = useRef(0);

  useImperativeHandle(ref, () => ({
    showCountry(id) {
      flightId.current++;
      if (id) countryRef.current = id;
      mapRef.current?.flyTo({ ...countryCamera(countryRef.current), padding: NO_PADDING, duration: 3200, curve: 1.5, essential: true });
    },
    showWorld() {
      flightId.current++;
      const map = mapRef.current;
      if (!map) return;
      map.setMinZoom(WORLD_MIN_ZOOM);
      map.flyTo({ ...worldCamera(), padding: NO_PADDING, duration: 3000, curve: 1.4, essential: true });
    },
    focusCountry(lngLat) {
      const map = mapRef.current;
      if (!map) return;
      spinning.current = false;
      map.easeTo({ center: lngLat, zoom: Math.max(map.getZoom(), isSmallScreen() ? 1.9 : 2.3), padding: worldCardPadding(), duration: 1400, essential: true });
    },
    visitRegion(region) {
      if (!region.camera) return;
      cityZoom.current = region.camera.zoom;
      const cam = region.camera;
      const map = mapRef.current;
      // Frame all of the city's towns between the top bar and the bottom cards (Phuket keeps its hand-set view).
      const near = (c: [number, number]) =>
        !region.frameKm || Math.hypot((c[0] - cam.center[0]) * 111.3 * Math.cos((cam.center[1] * Math.PI) / 180), (c[1] - cam.center[1]) * 110.6) <= region.frameKm;
      const towns = region.id === 'phuket' ? [] : ALL_ZONES.filter((z) => z.level === 'town' && cityOfZone(z.id)?.id === region.id && near(z.center));
      if (map && towns.length > 1) {
        const b = new mapboxgl.LngLatBounds();
        for (const tw of towns) {
          const r = circlePolygon(tw.center, tw.radiusKm * 0.6, 8);
          r.forEach((p) => b.extend(p as [number, number]));
        }
        const small = isSmallScreen();
        const fit = map.cameraForBounds(b, {
          // Town names can sit either side of their pins, so leave room on both sides.
          padding: small ? { top: 150, bottom: 250, left: 80, right: 110 } : { top: 140, bottom: 230, left: 80, right: 220 },
          // Fit flat, then tilt: the tilt squeezes the far side, so zoom in a little to keep names readable.
          pitch: 0,
          bearing: cam.bearing,
        });
        if (fit?.center && fit.zoom != null) {
          const zoom = Math.min(fit.zoom + (small ? 0.1 : 0.45), SPOT_ZOOM - 0.1);
          cityZoom.current = zoom;
          map.flyTo({ center: fit.center, zoom, pitch: cam.pitch, bearing: cam.bearing, padding: NO_PADDING, duration: 3800, curve: 1.6, essential: true });
          // Long town names near the edge can still spill off-screen: once the flight lands, slide
          // the map sideways so every name fits, or zoom out a touch if they can't all fit.
          const ids = new Set(towns.map((tw) => tw.id));
          const nudge = (triesLeft: number) => {
            const box = map.getContainer().getBoundingClientRect();
            let minL = Infinity;
            let maxR = -Infinity;
            ALL_ZONES.forEach((z, i) => {
              if (!ids.has(z.id)) return;
              const el = zoneMarkers.current[i]?.getElement();
              if (!el || el.style.display === 'none') return;
              const q = (el.querySelector('.pin') ?? el).getBoundingClientRect();
              minL = Math.min(minL, q.left - box.left);
              maxR = Math.max(maxR, q.right - box.left);
            });
            if (!isFinite(minL)) return;
            const m = 10;
            const span = maxR - minL;
            const room = box.width - 2 * m;
            if (span > room && triesLeft > 0) {
              map.easeTo({ zoom: map.getZoom() - Math.min(0.6, Math.log2(span / room) + 0.05), duration: 500 });
              map.once('moveend', () => {
                cityZoom.current = map.getZoom();
                window.setTimeout(() => nudge(triesLeft - 1), 80);
              });
              return;
            }
            // Fits: slide it in. Still too wide: centre the names so both sides spill equally.
            const dx = span > room ? (m - minL + (box.width - m - maxR)) / 2 : minL < m ? m - minL : maxR > box.width - m ? box.width - m - maxR : 0;
            if (Math.abs(dx) > 2) map.panBy([-dx, 0], { duration: 450 });
          };
          const flight = ++flightId.current;
          const settle = () => {
            if (flight !== flightId.current) return; // another flight started
            if (map.isMoving()) return void map.once('moveend', () => window.setTimeout(settle, 120));
            nudge(1);
          };
          map.once('dragstart', () => {
            if (flight === flightId.current) flightId.current++;
          });
          window.setTimeout(settle, 3950);
          return;
        }
      }
      mapRef.current?.flyTo({
        ...cam,
        // Stay below SPOT_ZOOM so the city opens on its towns, not its spots.
        zoom: Math.min(isSmallScreen() ? cam.zoom - 0.5 : cam.zoom, SPOT_ZOOM - 0.1),
        padding: NO_PADDING,
        duration: 3800,
        curve: 1.6,
        essential: true,
      });
    },
    focusZone(zone) {
      const small = isSmallScreen();
      // Towns: close enough to see their spots. Spots: close enough to see the streets.
      const zoom = zone.level === 'town' ? (zone.radiusKm > 2 ? 13 : 13.6) : zone.radiusKm > 0.6 ? 14.8 : 15.6;
      mapRef.current?.flyTo({
        center: zone.center,
        zoom: small ? zoom - 0.4 : zoom,
        pitch: zone.level === 'town' ? 55 : 65,
        padding: sheetPadding(),
        bearing: mapRef.current.getBearing() - 15,
        duration: 2400,
        essential: true,
      });
    },
    showPlaces(places, selectedId) {
      const src = mapRef.current?.getSource('places') as mapboxgl.GeoJSONSource | undefined;
      src?.setData({
        type: 'FeatureCollection',
        features: places.map((p) => ({
          type: 'Feature',
          geometry: { type: 'Point', coordinates: [p.lng, p.lat] },
          properties: { id: p.id, name: p.name, category: p.category, selected: p.id === selectedId },
        })),
      });
    },
    focusPlace(place) {
      mapRef.current?.flyTo({ center: [place.lng, place.lat], zoom: 16.5, pitch: 60, padding: sheetPadding(), duration: 1800, essential: true });
    },
    setLight(preset) {
      lightRef.current = preset;
      const map = mapRef.current;
      if (!map) return;
      // Dawn, dusk and night are a colour grade on the map canvas (the pins stay crisp).
      map.getContainer().dataset.light = preset;
    },
    showPlans(plans) {
      const map = mapRef.current;
      planMarkers.current.forEach((m) => (m.remove(), onMap.delete(m)));
      planMarkers.current = [];
      if (!map) return;
      // One bubble per meeting point (plans at the same spot share it).
      const groups = new Map<string, Plan[]>();
      for (const p of plans) {
        const z = ALL_ZONES.find((x) => x.id === p.zone_id);
        const at: [number, number] | null = p.lng != null && p.lat != null ? [p.lng, p.lat] : z ? z.center : null;
        if (!at) continue;
        const key = at.map((n) => n.toFixed(4)).join(',');
        groups.set(key, [...(groups.get(key) ?? []), p]);
      }
      for (const [key, list] of groups) {
        const going = list.reduce((n, p) => n + p.going.length, 0);
        const el = document.createElement('div');
        el.className = 'plan-pin-wrap';
        el.innerHTML = `<button class="plan-pin" aria-label="${t('{n} plan(s), {going} going', { n: list.length, going })}"><span class="plan-pin__ring"></span>🔥<b>${going}</b></button>`;
        el.addEventListener('click', (e) => {
          e.stopPropagation();
          callbacks.current.onPlanClick(list[0].id);
        });
        const [lng, lat] = key.split(',').map(Number);
        const marker = new mapboxgl.Marker({ element: el, anchor: 'bottom', offset: [0, -2] }).setLngLat([lng, lat]);
        showPin(map, marker, viewRef.current === 'city');
        planMarkers.current.push(marker);
      }
    },
    showEvents(events) {
      const map = mapRef.current;
      eventMarkers.current.forEach((m) => (m.marker.remove(), onMap.delete(m.marker)));
      eventMarkers.current = [];
      if (!map) return;
      // One pin per spot; several events there share it with a number.
      const groups = new Map<string, { at: [number, number]; side: 'top' | 'bottom' | 'left' | 'right' | 'center'; list: SabaiEvent[] }>();
      for (const ev of events) {
        const z = ALL_ZONES.find((x) => x.id === ev.town);
        const at = ev.at ?? z?.center;
        if (!at) continue;
        const key = at.map((n) => n.toFixed(3)).join(',');
        // Sit on the opposite side of the town's name, so both stay readable.
        const side = ev.at ? 'center' : ({ bottom: 'top', top: 'bottom', left: 'right', right: 'left' } as const)[z?.pinAnchor ?? 'bottom'];
        const g = groups.get(key) ?? { at, side, list: [] };
        g.list.push(ev);
        groups.set(key, g);
      }
      for (const { at, side, list } of groups.values()) {
        const first = list.find((e) => e.big) ?? list[0];
        const tm = eventTiming(first);
        const soon = list.some((e) => eventTiming(e).daysToStart <= 7);
        const big = list.some((e) => e.big);
        const el = document.createElement('div');
        el.className = 'event-pin-wrap is-hidden';
        const label = list.length > 1 ? `${t('{n} events', { n: list.length })}: ${list.map((e) => e.name).join(', ')}` : `${first.name}, ${tm.label}`;
        el.innerHTML = `<button class="event-pin${soon ? ' is-soon' : ''}${big ? ' is-big' : ''}" aria-label="${label}" title="${label}">
          <span class="event-pin__bulb" aria-hidden="true">💡</span>
          <span class="event-pin__body"><span class="event-pin__emoji">${EVENT_ICON}</span></span>
          <span class="${list.length > 1 ? 'event-pin__count' : 'event-pin__alert'}">${list.length > 1 ? list.length : '!'}</span>
        </button>`;
        el.addEventListener('click', (e) => {
          e.stopPropagation();
          callbacks.current.onEventClick(list.length > 1 ? '' : first.id);
        });
        const off: [number, number] = side === 'top' ? [0, 6] : side === 'bottom' ? [0, -6] : side === 'left' ? [8, 0] : side === 'right' ? [-8, 0] : [0, 0];
        const marker = new mapboxgl.Marker({ element: el, anchor: side, offset: off }).setLngLat(at);
        eventMarkers.current.push({ marker, at, always: big, shown: false });
      }
      updateEventPins(map);
    },
    flyTo(center, zoom) {
      mapRef.current?.flyTo({ center, zoom: isSmallScreen() ? zoom - 0.4 : zoom, pitch: 55, padding: sheetPadding(), duration: 2200, essential: true });
    },
    showRoute(line) {
      const map = mapRef.current;
      const src = map?.getSource('route') as mapboxgl.GeoJSONSource | undefined;
      src?.setData(line ? { type: 'Feature', geometry: line, properties: {} } : { type: 'FeatureCollection', features: [] });
      if (map && line) {
        const b = new mapboxgl.LngLatBounds();
        line.coordinates.forEach((c) => b.extend(c as [number, number]));
        map.fitBounds(b, { padding: isSmallScreen() ? { top: 80, bottom: 380, left: 40, right: 40 } : { top: 100, bottom: 80, left: 80, right: 440 }, pitch: 45, duration: 1800 });
      }
    },
  }));

  // Create the map once.
  useEffect(() => {
    if (!container.current) return;
    let map: mapboxgl.Map;
    try {
      map = new mapboxgl.Map({
      container: container.current,
      style: STYLE_URL,
      // 3D globe: start on the whole world, fly smoothly into Thailand.
      ...(viewRef.current === 'world' ? worldCamera() : countryCamera(countryRef.current)),
      minZoom: viewRef.current === 'world' ? WORLD_MIN_ZOOM : countryMinZoom(countryRef.current),
      canvasContextAttributes: { antialias: true },
      // iPhones are 3x: drawing the 3D map at 2x looks the same and is about half the work.
      pixelRatio: Math.min(window.devicePixelRatio || 1, 2),
      attributionControl: { compact: true },
      });
    } catch {
      // No WebGL (very old phone, or graphics switched off): explain instead of a blank screen.
      setMapDown('webgl');
      return;
    }
    mapRef.current = map;
    // Dawn / dusk / night tint, under the pins (they're added to the same layer later).
    const shade = document.createElement('div');
    shade.className = 'map-shade';
    map.getCanvasContainer().appendChild(shade);
    // If the map service turns us away (bad or blocked key), say so instead of showing nothing.
    map.on('error', (e) => {
      const err = (e as { error?: { status?: number; message?: string } }).error;
      if (err?.status === 401 || err?.status === 403 || /access token|unauthori[sz]ed/i.test(err?.message ?? '')) setMapDown('service');
    });
    map.addControl(new mapboxgl.NavigationControl({ visualizePitch: true }), 'bottom-right');

    let hoveredRegion: string | null = null;
    let hoveredZone: string | null = null;

    map.on('style.load', async () => {
      map.getContainer().dataset.light = lightRef.current;
      // Globe from space, flattening to a normal map as you come down to a country (like before).
      map.setProjection({ type: ['interpolate', ['linear'], ['zoom'], 5, 'vertical-perspective', 6, 'mercator'] } as unknown as mapboxgl.ProjectionSpecification);
      // Soft blue atmosphere around the globe, fading out as you zoom in.
      map.setSky({
        'sky-color': '#0b1026',
        'horizon-color': '#3a5a9e',
        'fog-color': '#c9d8f0',
        'sky-horizon-blend': 0.6,
        'horizon-fog-blend': 0.5,
        'fog-ground-blend': 0.6,
        'atmosphere-blend': ['interpolate', ['linear'], ['zoom'], 0, 1, 5, 1, 7, 0],
      });
      setBasemapLabels(map, { poi: false, roads: false, places: false });
      // From space: shaded-relief earth and deep blue seas; the normal street map takes over as you zoom in.
      if (map.getLayer('natural_earth')) map.setPaintProperty('natural_earth', 'raster-opacity', ['interpolate', ['linear'], ['zoom'], 0, 1, 4, 0.85, 6, 0.3, 7.5, 0]);
      if (map.getLayer('water')) map.setPaintProperty('water', 'fill-color', ['interpolate', ['linear'], ['zoom'], 0, '#16437e', 4, '#245ca3', 7, '#6f9be0', 10, 'rgb(158,189,255)']);
      if (map.getLayer('background')) map.setPaintProperty('background', 'background-color', ['interpolate', ['linear'], ['zoom'], 0, '#7d9a6a', 6, '#e9ece2', 9, '#f8f4f0']);

      // 3D terrain
      map.addSource('dem', { type: 'raster-dem', tiles: [TERRAIN_TILES], encoding: 'terrarium', tileSize: 256, maxzoom: 14 });
      // Hills only once you're near the ground: on the whole globe they cost a lot and show nothing.
      const syncTerrain = () => {
        const want = map.getZoom() >= 5.5;
        if (want && !map.getTerrain()) map.setTerrain({ source: 'dem', exaggeration: 1.3 });
        else if (!want && map.getTerrain()) map.setTerrain(null);
      };
      syncTerrain();
      map.on('zoomend', syncTerrain);

      // Province outlines + featured region shapes
      const provinces = (await fetch(`${import.meta.env.BASE_URL}data/thailand-provinces.geojson`).then((r) => r.json())) as GeoJSON.FeatureCollection;
      map.addSource('provinces', { type: 'geojson', data: provinces });

      const regionFeatures: GeoJSON.Feature[] = [];
      for (const r of REGIONS) {
        let geometry: GeoJSON.Geometry | undefined;
        if (r.province) geometry = provinces.features.find((f) => f.properties?.name === r.province)?.geometry;
        if (!geometry && r.circle) geometry = { type: 'Polygon', coordinates: [circlePolygon(r.circle.center, r.circle.radiusKm)] };
        if (geometry) regionFeatures.push({ type: 'Feature', geometry, properties: { id: r.id, status: r.status, country: landOf(r) } });
      }
      map.addSource('regions', { type: 'geojson', data: { type: 'FeatureCollection', features: regionFeatures }, promoteId: 'id' });

      map.addSource('zones', {
        type: 'geojson',
        promoteId: 'id',
        data: {
          type: 'FeatureCollection',
          features: ALL_ZONES.map((z) => ({
            type: 'Feature',
            geometry: { type: 'Polygon', coordinates: [circlePolygon(z.center, z.radiusKm)] },
            properties: { id: z.id, level: z.level },
          })),
        },
      });

      // Everything outside Thailand fades back, so the country stands out.
      const base = import.meta.env.BASE_URL;
      map.addSource('outside', { type: 'geojson', data: `${base}data/outside-thailand.geojson` });
      map.addSource('thailand', { type: 'geojson', data: `${base}data/thailand-outline.geojson` });
      // On the globe the whole rest of the world is greyed: wide bands with a Thailand-shaped hole.
      map.addSource('world-mask', { type: 'geojson', data: { type: 'FeatureCollection', features: [] } });
      fetch(`${base}data/outside-thailand.geojson`)
        .then((r) => r.json())
        .then((fc: GeoJSON.FeatureCollection<GeoJSON.Polygon>) => {
          const holes = fc.features[0].geometry.coordinates.slice(1);
          const band = (w: number, e: number, rings: GeoJSON.Position[][] = []): GeoJSON.Feature => ({
            type: 'Feature',
            properties: {},
            geometry: { type: 'Polygon', coordinates: [[[w, -85], [e, -85], [e, 85], [w, 85], [w, -85]], ...rings] },
          });
          const features: GeoJSON.Feature[] = [];
          for (let w = -180; w < 60; w += 40) features.push(band(w, Math.min(w + 40, 60)));
          features.push(band(60, 150, holes), band(150, 180));
          (map.getSource('world-mask') as mapboxgl.GeoJSONSource).setData({ type: 'FeatureCollection', features });
        })
        .catch(() => {});
      // Other live countries: Natural Earth country shapes (bundled) do the mask, outline and globe glow.
      map.addSource('countries', { type: 'geojson', data: `${base}data/countries.geojson` });
      const otherLive = LANDS.filter((l) => l.id !== 'thailand' && LIVE_LANDS.has(l.id)).map((l) => l.iso);
      map.addLayer({
        id: 'land-mask',
        type: 'fill',
        source: 'countries',
        layout: { visibility: 'none' },
        filter: ['!=', ['get', 'iso_3166_1'], 'GB'],
        paint: {
          'fill-color': '#0d1630',
          'fill-opacity': ['interpolate', ['linear'], ['zoom'], 5, 0.6, 8.5, 0.35, 10.5, 0],
        },
      });
      map.addLayer({
        id: 'land-outline',
        type: 'line',
        source: 'countries',
        layout: { visibility: 'none' },
        filter: ['==', ['get', 'iso_3166_1'], 'GB'],
        paint: {
          'line-color': '#ffffff',
          'line-width': ['interpolate', ['linear'], ['zoom'], 4, 1.6, 9, 2.5],
          'line-opacity': ['interpolate', ['linear'], ['zoom'], 8, 0.9, 11, 0],
        },
      });
      map.addLayer({
        id: 'live-glow',
        type: 'fill',
        source: 'countries',
        layout: { visibility: 'none' },
        filter: ['in', ['get', 'iso_3166_1'], ['literal', otherLive]],
        paint: { 'fill-color': '#ff6b4a', 'fill-opacity': 0.4 },
      });
      map.on('click', 'live-glow', (e) => {
        const iso = e.features?.[0]?.properties?.iso_3166_1 as string | undefined;
        const land = LANDS.find((l) => l.iso === iso);
        if (viewRef.current === 'world' && land) callbacks.current.onCountryClick(land.id);
      });
      map.on('mouseenter', 'live-glow', () => viewRef.current === 'world' && (map.getCanvas().style.cursor = 'pointer'));
      map.on('mouseleave', 'live-glow', () => (map.getCanvas().style.cursor = ''));
      map.addLayer({
        id: 'outside-mask',
        type: 'fill',
        source: 'outside',
        paint: {
          'fill-color': '#0d1630',
          'fill-opacity': ['interpolate', ['linear'], ['zoom'], 6, 0.78, 8.5, 0.45, 10.5, 0],
        },
      });
      map.addLayer({
        id: 'world-mask',
        type: 'fill',
        source: 'world-mask',
        layout: { visibility: viewRef.current === 'world' ? 'visible' : 'none' },
        paint: { 'fill-color': '#0d1630', 'fill-opacity': 0.3 },
      });
      map.addLayer({
        id: 'thailand-outline',
        type: 'line',
        source: 'thailand',
        paint: {
          'line-color': '#ffffff',
          'line-width': ['interpolate', ['linear'], ['zoom'], 4, 1.6, 9, 2.5],
          'line-opacity': ['interpolate', ['linear'], ['zoom'], 8, 0.9, 11, 0],
        },
      });
      map.addLayer({
        id: 'thailand-glow',
        type: 'fill',
        source: 'thailand',
        layout: { visibility: 'none' },
        paint: { 'fill-color': '#ff6b4a', 'fill-opacity': 0.45 },
      });
      map.on('click', 'thailand-glow', () => {
        if (viewRef.current === 'world') callbacks.current.onCountryClick('thailand');
      });
      map.on('mouseenter', 'thailand-glow', () => viewRef.current === 'world' && (map.getCanvas().style.cursor = 'pointer'));
      map.on('mouseleave', 'thailand-glow', () => (map.getCanvas().style.cursor = ''));

      // Country pins on the globe: every country's flag always shows; the name joins it as you zoom in.
      countryMarkers.current = COUNTRIES.map((c) => {
        const at = c.at;
        const el = document.createElement('div');
        el.className = `country-pin-wrap${c.live ? ' country-pin-wrap--live' : ''}`;
        el.innerHTML = c.live
          ? `<button class="country-pin country-pin--live" aria-label="${t(c.name)}: ${t('live now')}" title="${t(c.name)}">${flagHtml(c.flag, 'country-pin__flag')}<span class="country-pin__name">${t(c.name)}</span><span class="country-pin__tag" aria-hidden="true"></span></button>`
          : `<button class="country-pin" aria-label="${t(c.name)}: ${t('coming soon')}" title="${t(c.name)}">${flagHtml(c.flag, 'country-pin__flag')}<span class="country-pin__name">${t(c.name)}</span></button>`;
        el.addEventListener('click', (e) => {
          e.stopPropagation();
          callbacks.current.onCountryClick(c.id);
        });
        el.style.display = 'none';
        return { marker: new mapboxgl.Marker({ element: el, anchor: c.pinAnchor ?? 'center' }).setLngLat(at), tier: c.tier, at, id: c.id, live: !!c.live };
      });

      map.addLayer({
        id: 'province-lines',
        type: 'line',
        source: 'provinces',
        paint: { 'line-color': '#ffffff', 'line-opacity': ['interpolate', ['linear'], ['zoom'], 4, 0.55, 9, 0.15], 'line-width': 0.7 },
      });
      map.addLayer({
        id: 'regions-fill',
        type: 'fill',
        source: 'regions',
        paint: {
          'fill-color': ['match', ['get', 'status'], 'live', LIVE, SOON],
          'fill-opacity': ['case', ['boolean', ['feature-state', 'hover'], false], 0.6, 0.28],
        },
      });
      map.addLayer({
        id: 'regions-line',
        type: 'line',
        source: 'regions',
        paint: {
          'line-color': ['match', ['get', 'status'], 'live', LIVE, SOON],
          'line-width': ['case', ['boolean', ['feature-state', 'hover'], false], 3, 1.5],
        },
      });
      // Towns show from the city view; spots take over once you zoom in (or tap a town).
      const hoverOpacity = (on: number, off: number) => ['case', ['boolean', ['feature-state', 'hover'], false], on, off];
      map.addLayer({
        id: 'towns-fill',
        type: 'fill',
        source: 'zones',
        maxzoom: SPOT_ZOOM,
        filter: ['==', ['get', 'level'], 'town'],
        layout: { visibility: 'none' },
        paint: { 'fill-color': ZONE, 'fill-opacity': hoverOpacity(0.5, 0.22) as mapboxgl.ExpressionSpecification },
      });
      map.addLayer({
        id: 'towns-line',
        type: 'line',
        source: 'zones',
        filter: ['==', ['get', 'level'], 'town'],
        layout: { visibility: 'none' },
        paint: {
          'line-color': ZONE,
          'line-width': hoverOpacity(3, 1.5) as mapboxgl.ExpressionSpecification,
          'line-opacity': ['interpolate', ['linear'], ['zoom'], SPOT_ZOOM - 0.3, 1, SPOT_ZOOM + 0.3, 0.35],
          'line-dasharray': [2, 1.5],
        },
      });
      map.addLayer({
        id: 'spots-fill',
        type: 'fill',
        source: 'zones',
        minzoom: SPOT_ZOOM,
        filter: ['==', ['get', 'level'], 'spot'],
        layout: { visibility: 'none' },
        paint: { 'fill-color': SPOT, 'fill-opacity': hoverOpacity(0.45, 0.2) as mapboxgl.ExpressionSpecification },
      });
      map.addLayer({
        id: 'spots-line',
        type: 'line',
        source: 'zones',
        minzoom: SPOT_ZOOM,
        filter: ['==', ['get', 'level'], 'spot'],
        layout: { visibility: 'none' },
        paint: { 'line-color': SPOT, 'line-width': hoverOpacity(3, 1.5) as mapboxgl.ExpressionSpecification },
      });

      // Live places + route
      map.addSource('places', { type: 'geojson', data: { type: 'FeatureCollection', features: [] } });
      map.addSource('route', { type: 'geojson', data: { type: 'FeatureCollection', features: [] } });
      map.addLayer({
        id: 'route-line',
        type: 'line',
        source: 'route',
        layout: { 'line-cap': 'round', 'line-join': 'round' },
        paint: { 'line-color': '#2f7cf6', 'line-width': 6, 'line-opacity': 0.9 },
      });
      map.addLayer({
        id: 'places-dot',
        type: 'circle',
        source: 'places',
        paint: {
          'circle-radius': ['case', ['get', 'selected'], 11, 7],
          'circle-color': ['match', ['get', 'category'], ...Object.entries(CATEGORY_COLORS).flat(), '#555b6e'] as unknown as mapboxgl.ExpressionSpecification,
          'circle-stroke-color': '#ffffff',
          'circle-stroke-width': ['case', ['get', 'selected'], 3, 2],
          'circle-pitch-alignment': 'viewport',
        },
      });
      map.addLayer({
        id: 'places-label',
        type: 'symbol',
        source: 'places',
        minzoom: 15,
        layout: {
          'text-field': ['get', 'name'],
          'text-size': 12,
          'text-offset': [0, 1.2],
          'text-anchor': 'top',
          'text-optional': true,
          'text-font': ['Noto Sans Regular'],
        },
        paint: { 'text-color': '#15161c', 'text-halo-color': '#ffffff', 'text-halo-width': 1.6 },
      });

      // Region pins
      regionMarkers.current = REGIONS.map((r) => {
        const el = document.createElement('div');
        el.className = `pin-wrap pin-wrap--${r.status}`;
        el.innerHTML =
          r.status === 'live'
            ? `<button class="pin pin--live"><span class="pin__pulse"></span><span class="pin__name">${r.name}</span><span class="pin__tag">${t('Tap to explore')}</span></button>`
            : `<button class="pin pin--coming-soon"><span class="pin__name">${r.name}</span><span class="pin__tag">${t('Soon')}</span></button>`;
        el.addEventListener('click', (e) => {
          e.stopPropagation();
          callbacks.current.onRegionFocus(r);
        });
        const anchor = r.pinAnchor ?? 'bottom';
        const offset: [number, number] = anchor === 'left' ? [6, 0] : anchor === 'right' ? [-6, 0] : anchor === 'top' ? [0, 6] : [0, -4];
        el.style.display = 'none';
        return new mapboxgl.Marker({ element: el, anchor, offset }).setLngLat(r.pin);
      });

      // Zone pins (hidden until you are in a city)
      zoneMarkers.current = ALL_ZONES.map((z) => {
        const el = document.createElement('div');
        el.className = 'pin-wrap';
        el.innerHTML =
          z.level === 'town'
            ? `<button class="pin pin--zone pin--town"><span class="pin__emoji">${z.emoji ?? '📍'}</span><span class="pin__name">${z.name}</span></button>`
            : `<button class="pin pin--zone pin--spot"><span class="pin__emoji">${landById(cityOfZone(z.id)?.country).categoryIcons?.[z.categories[0]] ?? CATEGORY_ICONS[z.categories[0]]}</span><span class="pin__name">${z.name}</span></button>`;
        el.style.display = 'none';
        el.addEventListener('click', (e) => {
          e.stopPropagation();
          callbacks.current.onZoneFocus(z, true);
        });
        const anchor = z.pinAnchor ?? 'bottom';
        const offset: [number, number] = anchor === 'left' ? [8, 0] : anchor === 'right' ? [-8, 0] : [0, 0];
        return new mapboxgl.Marker({ element: el, anchor, offset }).setLngLat(z.center);
      });

      applyView(map, viewRef.current);
    });

    // Region hover / tap
    map.on('mousemove', 'regions-fill', (e) => {
      if (viewRef.current !== 'country') return;
      const id = e.features?.[0]?.id as string | undefined;
      if (!id || id === hoveredRegion) return;
      if (hoveredRegion) map.setFeatureState({ source: 'regions', id: hoveredRegion }, { hover: false });
      hoveredRegion = id;
      map.setFeatureState({ source: 'regions', id }, { hover: true });
      map.getCanvas().style.cursor = 'pointer';
      callbacks.current.onRegionFocus(REGIONS.find((r) => r.id === id) ?? null);
    });
    map.on('mouseleave', 'regions-fill', () => {
      if (hoveredRegion) map.setFeatureState({ source: 'regions', id: hoveredRegion }, { hover: false });
      hoveredRegion = null;
      map.getCanvas().style.cursor = '';
    });
    map.on('click', 'regions-fill', (e) => {
      if (viewRef.current !== 'country') return;
      const id = e.features?.[0]?.id as string | undefined;
      callbacks.current.onRegionFocus(REGIONS.find((r) => r.id === id) ?? null);
    });

    // Town / spot hover / tap
    for (const layer of ['towns-fill', 'spots-fill']) {
      map.on('mousemove', layer, (e) => {
        if (viewRef.current !== 'city') return;
        const id = e.features?.[0]?.id as string | undefined;
        if (!id || id === hoveredZone) return;
        if (hoveredZone) map.setFeatureState({ source: 'zones', id: hoveredZone }, { hover: false });
        hoveredZone = id;
        map.setFeatureState({ source: 'zones', id }, { hover: true });
        map.getCanvas().style.cursor = 'pointer';
        callbacks.current.onZoneFocus(ALL_ZONES.find((z) => z.id === id) ?? null, false);
      });
      map.on('mouseleave', layer, () => {
        if (hoveredZone) map.setFeatureState({ source: 'zones', id: hoveredZone }, { hover: false });
        hoveredZone = null;
        map.getCanvas().style.cursor = '';
      });
      map.on('click', layer, (e) => {
        if (viewRef.current !== 'city') return;
        if (map.queryRenderedFeatures(e.point, { layers: ['places-dot'] }).length) return;
        if (map.queryRenderedFeatures(e.point, { layers: poiLayers(map) }).length) return;
        const id = e.features?.[0]?.id as string | undefined;
        callbacks.current.onZoneFocus(ALL_ZONES.find((z) => z.id === id) ?? null, true);
      });
    }

    // Shops, restaurants, gyms… drawn by the basemap itself: tap one to open it in Sabai.
    map.on('click', (e) => {
      if (viewRef.current !== 'city' || !map.getStyle()) return;
      if (map.queryRenderedFeatures(e.point, { layers: ['places-dot'] }).length) return;
      const feature = map.queryRenderedFeatures(e.point, { layers: poiLayers(map) })[0];
      if (!feature) return;
      const props = feature.properties as { name?: string; name_en?: string; class?: string; subclass?: string };
      const name = props.name_en || props.name;
      if (import.meta.env.DEV || (window as unknown as { __sabaiDebug?: boolean }).__sabaiDebug) console.info('poi', JSON.stringify(props));
      if (!name || /cannabis|dispensary|ganja|weed|kush|420/i.test(`${name} ${props.class} ${props.subclass}`)) return;
      const geom = feature.geometry as GeoJSON.Point;
      callbacks.current.onPoiClick({ name, lng: geom.coordinates[0], lat: geom.coordinates[1], hints: [props.class, props.subclass].filter(Boolean) as string[] });
    });

    map.on('zoom', () => updateZoneLabels(map));

    // Pinch / scroll / drag by the user (not our own fly-tos): report where it left the camera.
    let touchedAt = 0;
    let gestureTimer = 0;
    const canvasEl = map.getCanvasContainer();
    const touched = () => (touchedAt = Date.now());
    for (const ev of ['wheel', 'touchstart', 'touchmove', 'mousedown', 'pointermove', 'dblclick', 'keydown']) canvasEl.addEventListener(ev, touched, { passive: true });
    const report = (tries = 0) => {
      window.clearTimeout(gestureTimer);
      // Wait a moment: a flick keeps gliding, and a second pinch may follow.
      gestureTimer = window.setTimeout(() => {
        if (Date.now() - touchedAt > 8000) return;
        if (map.isMoving()) {
          if (tries < 20) report(tries + 1);
          return;
        }
        const mid = map.project(map.getCenter());
        const cam: UserCamera = { zoom: map.getZoom(), center: map.getCenter().toArray() as [number, number] };
        if (viewRef.current === 'world') {
          const hit = map.queryRenderedFeatures(mid, { layers: ['live-glow', 'thailand-glow'].filter((l) => map.getLayer(l)) })[0];
          const iso = hit?.properties?.iso_3166_1 as string | undefined;
          cam.countryId = hit?.layer?.id === 'thailand-glow' ? 'thailand' : LANDS.find((l) => l.iso === iso)?.id;
        } else if (viewRef.current === 'country') {
          const hit = map.queryRenderedFeatures(mid, { layers: ['regions-fill'] })[0];
          cam.regionId = (hit?.id as string | undefined) ?? undefined;
        } else {
          cam.cityZoom = cityZoom.current ?? undefined;
        }
        if ((window as unknown as { __sabaiDebug?: boolean }).__sabaiDebug) console.info('camera', JSON.stringify(cam));
        callbacks.current.onUserCamera?.(cam);
      }, 300);
    };
    map.on('moveend', () => Date.now() - touchedAt < 8000 && report());
    // Pinching / scrolling out at the lowest zoom doesn't move the map, so check on the gesture itself too.
    canvasEl.addEventListener('wheel', () => report(), { passive: true });
    canvasEl.addEventListener('touchend', () => report(), { passive: true });
    if ((window as unknown as { __sabaiDebug?: boolean }).__sabaiDebug) (window as unknown as { __sabaiMap?: mapboxgl.Map }).__sabaiMap = map;
    map.on('moveend', () => viewRef.current === 'city' && declutterLabels());
    map.on('move', () => updateCountryPins(map));

    // Inside a country: if you drag outside it, glide back.
    map.on('moveend', () => {
      if (viewRef.current === 'world' || map.isEasing()) return;
      const c = map.getCenter();
      const [[w, s], [e, n]] = landById(countryRef.current).bounds;
      const lng = Math.min(e, Math.max(w, c.lng));
      const lat = Math.min(n, Math.max(s, c.lat));
      if (lng !== c.lng || lat !== c.lat) map.easeTo({ center: [lng, lat], duration: 600 });
    });

    // The globe turns slowly until you touch it.
    const spin = () => {
      if (!spinning.current || viewRef.current !== 'world' || map.isMoving() || map.getZoom() > 3) return;
      const c = map.getCenter();
      map.easeTo({ center: [c.lng - 6, c.lat], duration: 1000, easing: (t) => t });
    };
    const stopSpin = () => (spinning.current = false);
    map.on('mousedown', stopSpin);
    map.on('touchstart', stopSpin);
    map.on('wheel', stopSpin);
    map.on('moveend', spin);
    map.once('idle', spin);

    // Reveal nearby event pins on hover (computers) and while dragging / rotating past them (phones too).
    let passTimer = 0;
    map.on('mousemove', (e) => {
      cursor.current = { x: e.point.x, y: e.point.y };
      updateEventPins(map);
    });
    map.getCanvas().addEventListener('mouseleave', () => {
      cursor.current = null;
      updateEventPins(map);
    });
    map.on('move', (e) => {
      if (!(e as { originalEvent?: Event }).originalEvent) return updateEventPins(map);
      passing.current = true;
      window.clearTimeout(passTimer);
      updateEventPins(map);
    });
    map.on('moveend', () => {
      window.clearTimeout(passTimer);
      passTimer = window.setTimeout(() => {
        passing.current = false;
        updateEventPins(map);
      }, 2500);
      updateEventPins(map);
    });

    map.on('click', 'places-dot', (e) => {
      const id = e.features?.[0]?.properties?.id as string | undefined;
      if (id) callbacks.current.onPlaceClick(id);
    });
    map.on('mouseenter', 'places-dot', () => (map.getCanvas().style.cursor = 'pointer'));
    map.on('mouseleave', 'places-dot', () => (map.getCanvas().style.cursor = ''));

    return () => map.remove();
    // eslint-disable-next-line react-hooks/exhaustive-deps -- the map is created once
  }, []);

  // React to view / city changes (show/hide layers and pins).
  useEffect(() => {
    viewRef.current = view;
    cityRef.current = cityId;
    countryRef.current = countryId;
    const map = mapRef.current;
    if (map && map.getLayer('towns-fill')) applyView(map, view);
    // eslint-disable-next-line react-hooks/exhaustive-deps -- applyView only reads refs
  }, [view, cityId, countryId]);

  function applyView(map: mapboxgl.Map, v: View) {
    const inCity = v === 'city';
    const inWorld = v === 'world';
    const land = landById(countryRef.current);
    const thai = land.id === 'thailand';
    const show = (id: string, on: boolean) => map.setLayoutProperty(id, 'visibility', on ? 'visible' : 'none');
    show('thailand-glow', inWorld);
    show('live-glow', inWorld);
    show('regions-line', !inWorld);
    // The rest of the world is softly greyed on the globe, darker once you're inside a country.
    show('world-mask', inWorld);
    show('outside-mask', !inWorld && thai);
    show('thailand-outline', inWorld || thai);
    show('land-mask', !inWorld && !thai);
    show('land-outline', !inWorld && !thai);
    if (!thai) {
      map.setFilter('land-mask', ['!=', ['get', 'iso_3166_1'], land.iso]);
      map.setFilter('land-outline', ['==', ['get', 'iso_3166_1'], land.iso]);
    }
    updateCountryPins(map);
    if (!inWorld) lockToCountry(map);
    show('regions-fill', !inCity && !inWorld);
    show('province-lines', !inCity && !inWorld && thai);
    const inLand: mapboxgl.FilterSpecification = ['==', ['get', 'country'], land.id];
    map.setFilter('regions-fill', inLand);
    map.setFilter('regions-line', inCity ? ['==', ['get', 'id'], cityRef.current] : inLand);
    for (const id of ['towns-fill', 'towns-line', 'spots-fill', 'spots-line']) map.setLayoutProperty(id, 'visibility', inCity ? 'visible' : 'none');
    // Sabai's own pins replace the basemap's place names (and hide neighbouring countries' cities).
    setBasemapLabels(map, { poi: inCity, roads: inCity, places: false });
    for (const id of ['places-dot', 'places-label', 'route-line']) map.setLayoutProperty(id, 'visibility', inCity ? 'visible' : 'none');
    regionMarkers.current.forEach((m, i) => showPin(map, m, v === 'country' && landOf(REGIONS[i]) === land.id));
    planMarkers.current.forEach((m) => showPin(map, m, inCity));
    updateEventPins(map);
    updateZoneLabels(map);
  }

  function updateCountryPins(map: mapboxgl.Map) {
    const inWorld = viewRef.current === 'world';
    const inCountry = viewRef.current === 'country';
    const z = map.getZoom();
    // Names join the flags as you zoom in; flags alone (every country) show from the start.
    const maxTier = z >= 2.6 ? 3 : z >= 1.8 ? 2 : 1;
    // Only pins on the side of the globe facing you (Mapbox's own terrain check dims pins at random angles).
    const { lng, lat } = map.getCenter();
    const rad = Math.PI / 180;
    for (const c of countryMarkers.current) {
      const cos = Math.sin(lat * rad) * Math.sin(c.at[1] * rad) + Math.cos(lat * rad) * Math.cos(c.at[1] * rad) * Math.cos((c.at[0] - lng) * rad);
      const facing = z > 4 || cos > 0.2;
      // In a country, the other live countries' flags stay on the map so you can hop across.
      const show = (inWorld && facing) || (inCountry && c.live && c.id !== countryRef.current);
      const mini = !inWorld || c.tier > maxTier;
      showPin(map, c.marker, show);
      const el = c.marker.getElement();
      if (el.classList.contains('country-pin-wrap--mini') !== mini) el.classList.toggle('country-pin-wrap--mini', mini);
    }
  }

  /** Once the camera has arrived in a country, stop zooming out to the globe and keep it over that country. */
  function lockToCountry(map: mapboxgl.Map) {
    const min = () => countryMinZoom(countryRef.current);
    const apply = () => {
      if (viewRef.current === 'world') return;
      // A little room below the country's own zoom: zooming out past it returns to the globe.
      map.setMinZoom(Math.max(WORLD_MIN_ZOOM, min() - 1.6));
    };
    if (map.getZoom() >= min() && !map.isMoving()) apply();
    else map.once('moveend', apply);
  }

  /**
   * Event pins: huge events always show; the rest appear when you zoom in a bit,
   * hover near them, or drag/rotate the map past them. Each appearance replays the 💡 → pin animation.
   */
  function updateEventPins(map: mapboxgl.Map) {
    const inCity = viewRef.current === 'city';
    const zoomedIn = map.getZoom() >= EVENT_ZOOM;
    const canvas = map.getCanvas();
    const mid = { x: canvas.clientWidth / 2, y: canvas.clientHeight * (isSmallScreen() ? 0.4 : 0.5) };
    for (const m of eventMarkers.current) {
      showPin(map, m.marker, inCity);
      let show = inCity && (m.always || zoomedIn);
      if (inCity && !show) {
        const p = map.project(m.at);
        const c = cursor.current;
        if (c && Math.hypot(p.x - c.x, p.y - c.y) < 90) show = true;
        if (passing.current && Math.hypot(p.x - mid.x, p.y - mid.y) < 130) show = true;
      }
      if (show !== m.shown) {
        m.shown = show;
        m.marker.getElement().classList.toggle('is-hidden', !show);
      }
    }
  }

  function updateZoneLabels(map: mapboxgl.Map) {
    const inCity = viewRef.current === 'city';
    const spots = map.getZoom() >= SPOT_ZOOM;
    zoneMarkers.current.forEach((m, i) => {
      const z = ALL_ZONES[i];
      const show = inCity && cityOfZone(z.id)?.id === cityRef.current && (z.level === 'spot' ? spots : !spots);
      showPin(map, m, show);
    });
    declutterLabels();
  }

  /** Where labels collide, later (less important) ones shrink to just their emoji. */
  function declutterLabels() {
    const placed: DOMRect[] = [];
    for (const m of zoneMarkers.current) {
      const el = m.getElement();
      if (el.style.display === 'none') continue;
      const btn = el.firstElementChild as HTMLElement | null;
      if (!btn) continue;
      btn.classList.remove('pin--compact');
      const r = btn.getBoundingClientRect();
      const hit = placed.some((p) => r.left < p.right - 4 && r.right > p.left + 4 && r.top < p.bottom - 4 && r.bottom > p.top + 4);
      if (hit) btn.classList.add('pin--compact');
      placed.push(btn.getBoundingClientRect());
    }
  }

  return (
    <>
      <div ref={container} className="map" />
      {mapDown && <MapDown reason={mapDown} />}
    </>
  );
});

/** Shown over the empty map when it can't load, so people know the rest of Sabai still works. */
function MapDown({ reason }: { reason: 'service' | 'webgl' }) {
  useLang();
  return (
    <div className="map-down" role="status">
      <div className="map-down__card">
        <span className="map-down__globe" aria-hidden>
          🌍
        </span>
        <strong>{reason === 'webgl' ? t('Your browser can’t show the 3D map') : t('The map is taking a short break')}</strong>
        <p>
          {reason === 'webgl'
            ? t('Try another browser, or turn on hardware acceleration. You can still browse countries, plans and chats.')
            : t('We’re on it and it’ll be back soon. You can still browse countries, plans and chats.')}
        </p>
        {reason === 'service' && (
          <button className="map-down__retry" onClick={() => window.location.reload()}>
            {t('Try again')}
          </button>
        )}
      </div>
    </div>
  );
}

export default SabaiMap;
