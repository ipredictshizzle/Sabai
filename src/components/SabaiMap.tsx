import { forwardRef, useEffect, useImperativeHandle, useRef } from 'react';
import mapboxgl from 'mapbox-gl';
import 'mapbox-gl/dist/mapbox-gl.css';
import { REGIONS, THAILAND_CAMERA, circlePolygon, type Region } from '../data/regions';
import { PHUKET_ZONES, type Zone } from '../data/phuketZones';
import type { Place } from '../lib/places';

mapboxgl.accessToken = import.meta.env.VITE_MAPBOX_TOKEN as string;

export type View = 'country' | 'phuket';

export interface SabaiMapHandle {
  showCountry: () => void;
  visitRegion: (region: Region) => void;
  focusZone: (zone: Zone) => void;
  showPlaces: (places: Place[], selectedId?: string | null) => void;
  focusPlace: (place: Place) => void;
  showRoute: (line: GeoJSON.LineString | null) => void;
}

interface Props {
  view: View;
  onRegionFocus: (region: Region | null) => void;
  /** `tapped` is true for a click/tap (fly in), false for a desktop hover (just preview). */
  onZoneFocus: (zone: Zone | null, tapped: boolean) => void;
  onPlaceClick: (placeId: string) => void;
}

const LIVE = '#ff6b4a';
const SOON = '#8b7bff';
const ZONE = '#ffb23f';

function isSmallScreen() {
  return window.innerWidth < 700;
}

function countryCamera() {
  return { ...THAILAND_CAMERA, zoom: isSmallScreen() ? THAILAND_CAMERA.zoom - 0.8 : THAILAND_CAMERA.zoom };
}

const SabaiMap = forwardRef<SabaiMapHandle, Props>(function SabaiMap({ view, onRegionFocus, onZoneFocus, onPlaceClick }, ref) {
  const container = useRef<HTMLDivElement>(null);
  const mapRef = useRef<mapboxgl.Map | null>(null);
  const viewRef = useRef<View>(view);
  const regionMarkers = useRef<mapboxgl.Marker[]>([]);
  const zoneMarkers = useRef<mapboxgl.Marker[]>([]);
  const callbacks = useRef({ onRegionFocus, onZoneFocus, onPlaceClick });
  callbacks.current = { onRegionFocus, onZoneFocus, onPlaceClick };

  useImperativeHandle(ref, () => ({
    showCountry() {
      mapRef.current?.flyTo({ ...countryCamera(), duration: 2600, essential: true });
    },
    visitRegion(region) {
      if (!region.camera) return;
      const cam = region.camera;
      mapRef.current?.flyTo({
        ...cam,
        zoom: isSmallScreen() ? cam.zoom - 0.5 : cam.zoom,
        duration: 3800,
        curve: 1.6,
        essential: true,
      });
    },
    focusZone(zone) {
      mapRef.current?.flyTo({
        center: zone.center,
        zoom: zone.radiusKm > 1.2 ? 14 : 15.2,
        pitch: 65,
        bearing: mapRef.current.getBearing() - 20,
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
      mapRef.current?.flyTo({ center: [place.lng, place.lat], zoom: 16.5, pitch: 60, duration: 1800, essential: true });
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
    const map = new mapboxgl.Map({
      container: container.current,
      style: 'mapbox://styles/mapbox/standard',
      projection: 'globe',
      ...countryCamera(),
      antialias: true,
      attributionControl: true,
    });
    mapRef.current = map;
    map.addControl(new mapboxgl.NavigationControl({ visualizePitch: true }), 'bottom-right');

    let hoveredRegion: string | null = null;
    let hoveredZone: string | null = null;

    map.on('style.load', async () => {
      map.setConfigProperty('basemap', 'lightPreset', 'day');
      map.setConfigProperty('basemap', 'showPointOfInterestLabels', false);

      // 3D terrain
      map.addSource('dem', { type: 'raster-dem', url: 'mapbox://mapbox.mapbox-terrain-dem-v1', tileSize: 512, maxzoom: 14 });
      map.setTerrain({ source: 'dem', exaggeration: 1.4 });

      // Province outlines + featured region shapes
      const provinces = (await fetch(`${import.meta.env.BASE_URL}data/thailand-provinces.geojson`).then((r) => r.json())) as GeoJSON.FeatureCollection;
      map.addSource('provinces', { type: 'geojson', data: provinces });

      const regionFeatures: GeoJSON.Feature[] = [];
      for (const r of REGIONS) {
        let geometry: GeoJSON.Geometry | undefined;
        if (r.province) geometry = provinces.features.find((f) => f.properties?.name === r.province)?.geometry;
        if (!geometry && r.circle) geometry = { type: 'Polygon', coordinates: [circlePolygon(r.circle.center, r.circle.radiusKm)] };
        if (geometry) regionFeatures.push({ type: 'Feature', geometry, properties: { id: r.id, status: r.status } });
      }
      map.addSource('regions', { type: 'geojson', data: { type: 'FeatureCollection', features: regionFeatures }, promoteId: 'id' });

      map.addSource('zones', {
        type: 'geojson',
        promoteId: 'id',
        data: {
          type: 'FeatureCollection',
          features: PHUKET_ZONES.map((z) => ({
            type: 'Feature',
            geometry: { type: 'Polygon', coordinates: [circlePolygon(z.center, z.radiusKm)] },
            properties: { id: z.id },
          })),
        },
      });

      map.addLayer({
        id: 'province-lines',
        type: 'line',
        source: 'provinces',
        slot: 'top',
        paint: { 'line-color': '#ffffff', 'line-opacity': ['interpolate', ['linear'], ['zoom'], 4, 0.55, 9, 0.15], 'line-width': 0.7 },
      });
      map.addLayer({
        id: 'regions-fill',
        type: 'fill',
        source: 'regions',
        slot: 'top',
        paint: {
          'fill-color': ['match', ['get', 'status'], 'live', LIVE, SOON],
          'fill-opacity': ['case', ['boolean', ['feature-state', 'hover'], false], 0.6, 0.28],
          'fill-emissive-strength': 1,
        },
      });
      map.addLayer({
        id: 'regions-line',
        type: 'line',
        source: 'regions',
        slot: 'top',
        paint: {
          'line-color': ['match', ['get', 'status'], 'live', LIVE, SOON],
          'line-width': ['case', ['boolean', ['feature-state', 'hover'], false], 3, 1.5],
          'line-emissive-strength': 1,
        },
      });
      map.addLayer({
        id: 'zones-fill',
        type: 'fill',
        source: 'zones',
        slot: 'top',
        layout: { visibility: 'none' },
        paint: {
          'fill-color': ZONE,
          'fill-opacity': ['case', ['boolean', ['feature-state', 'hover'], false], 0.55, 0.25],
          'fill-emissive-strength': 1,
        },
      });
      map.addLayer({
        id: 'zones-line',
        type: 'line',
        source: 'zones',
        slot: 'top',
        layout: { visibility: 'none' },
        paint: {
          'line-color': ZONE,
          'line-width': ['case', ['boolean', ['feature-state', 'hover'], false], 3, 1.5],
          'line-emissive-strength': 1,
        },
      });

      // Live places + route
      map.addSource('places', { type: 'geojson', data: { type: 'FeatureCollection', features: [] } });
      map.addSource('route', { type: 'geojson', data: { type: 'FeatureCollection', features: [] } });
      map.addLayer({
        id: 'route-line',
        type: 'line',
        source: 'route',
        slot: 'top',
        layout: { 'line-cap': 'round', 'line-join': 'round' },
        paint: { 'line-color': '#2f7cf6', 'line-width': 6, 'line-opacity': 0.9, 'line-emissive-strength': 1 },
      });
      map.addLayer({
        id: 'places-dot',
        type: 'circle',
        source: 'places',
        slot: 'top',
        paint: {
          'circle-radius': ['case', ['get', 'selected'], 11, 7],
          'circle-color': [
            'match',
            ['get', 'category'],
            'food', '#ff6b4a',
            'nightlife', '#b44cf0',
            'fitness', '#e0342b',
            'temples', '#e0a400',
            'viewpoints', '#1ba1a8',
            'beaches', '#2f9fe8',
            'medical-cannabis', '#2e9e4f',
            '#555b6e',
          ],
          'circle-stroke-color': '#ffffff',
          'circle-stroke-width': ['case', ['get', 'selected'], 3, 2],
          'circle-emissive-strength': 1,
          'circle-pitch-alignment': 'viewport',
        },
      });
      map.addLayer({
        id: 'places-label',
        type: 'symbol',
        source: 'places',
        slot: 'top',
        minzoom: 15,
        layout: {
          'text-field': ['get', 'name'],
          'text-size': 12,
          'text-offset': [0, 1.2],
          'text-anchor': 'top',
          'text-optional': true,
        },
        paint: { 'text-color': '#15161c', 'text-halo-color': '#ffffff', 'text-halo-width': 1.6, 'text-emissive-strength': 1 },
      });

      // Region pins
      regionMarkers.current = REGIONS.map((r) => {
        const el = document.createElement('div');
        el.className = `pin-wrap pin-wrap--${r.status}`;
        el.innerHTML = `<button class="pin pin--${r.status}"><span class="pin__name">${r.name}</span><span class="pin__tag">${r.status === 'live' ? 'Explore' : 'Coming soon'}</span></button>`;
        el.addEventListener('click', (e) => {
          e.stopPropagation();
          callbacks.current.onRegionFocus(r);
        });
        const anchor = r.pinAnchor ?? 'bottom';
        const offset: [number, number] = anchor === 'left' ? [6, 0] : anchor === 'right' ? [-6, 0] : anchor === 'top' ? [0, 6] : [0, -4];
        return new mapboxgl.Marker({ element: el, anchor, offset }).setLngLat(r.pin).addTo(map);
      });

      // Zone pins (hidden until you're in Phuket)
      zoneMarkers.current = PHUKET_ZONES.map((z) => {
        const el = document.createElement('div');
        el.className = 'pin-wrap';
        el.innerHTML = `<button class="pin pin--zone"><span class="pin__name">${z.name}</span></button>`;
        el.style.display = 'none';
        el.addEventListener('click', (e) => {
          e.stopPropagation();
          callbacks.current.onZoneFocus(z, true);
        });
        const anchor = z.pinAnchor ?? 'bottom';
        const offset: [number, number] = anchor === 'left' ? [8, 0] : anchor === 'right' ? [-8, 0] : [0, 0];
        return new mapboxgl.Marker({ element: el, anchor, offset }).setLngLat(z.center).addTo(map);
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

    // Zone hover / tap
    map.on('mousemove', 'zones-fill', (e) => {
      if (viewRef.current !== 'phuket') return;
      const id = e.features?.[0]?.id as string | undefined;
      if (!id || id === hoveredZone) return;
      if (hoveredZone) map.setFeatureState({ source: 'zones', id: hoveredZone }, { hover: false });
      hoveredZone = id;
      map.setFeatureState({ source: 'zones', id }, { hover: true });
      map.getCanvas().style.cursor = 'pointer';
      callbacks.current.onZoneFocus(PHUKET_ZONES.find((z) => z.id === id) ?? null, false);
    });
    map.on('mouseleave', 'zones-fill', () => {
      if (hoveredZone) map.setFeatureState({ source: 'zones', id: hoveredZone }, { hover: false });
      hoveredZone = null;
      map.getCanvas().style.cursor = '';
    });
    map.on('click', 'zones-fill', (e) => {
      if (viewRef.current !== 'phuket') return;
      if (map.queryRenderedFeatures(e.point, { layers: ['places-dot'] }).length) return;
      const id = e.features?.[0]?.id as string | undefined;
      callbacks.current.onZoneFocus(PHUKET_ZONES.find((z) => z.id === id) ?? null, true);
    });

    map.on('zoomend', () => updateZoneLabels(map));

    map.on('click', 'places-dot', (e) => {
      const id = e.features?.[0]?.properties?.id as string | undefined;
      if (id) callbacks.current.onPlaceClick(id);
    });
    map.on('mouseenter', 'places-dot', () => (map.getCanvas().style.cursor = 'pointer'));
    map.on('mouseleave', 'places-dot', () => (map.getCanvas().style.cursor = ''));

    return () => map.remove();
    // eslint-disable-next-line react-hooks/exhaustive-deps -- the map is created once
  }, []);

  // React to view changes (show/hide layers and pins).
  useEffect(() => {
    viewRef.current = view;
    const map = mapRef.current;
    if (map && map.getLayer('zones-fill')) applyView(map, view);
    // eslint-disable-next-line react-hooks/exhaustive-deps -- applyView only reads refs
  }, [view]);

  function applyView(map: mapboxgl.Map, v: View) {
    const inPhuket = v === 'phuket';
    map.setLayoutProperty('regions-fill', 'visibility', inPhuket ? 'none' : 'visible');
    map.setLayoutProperty('province-lines', 'visibility', inPhuket ? 'none' : 'visible');
    map.setFilter('regions-line', inPhuket ? ['==', ['get', 'id'], 'phuket'] : null);
    map.setLayoutProperty('zones-fill', 'visibility', inPhuket ? 'visible' : 'none');
    map.setLayoutProperty('zones-line', 'visibility', inPhuket ? 'visible' : 'none');
    for (const id of ['places-dot', 'places-label', 'route-line']) map.setLayoutProperty(id, 'visibility', inPhuket ? 'visible' : 'none');
    regionMarkers.current.forEach((m) => (m.getElement().style.display = inPhuket ? 'none' : ''));
    updateZoneLabels(map);
  }

  function updateZoneLabels(map: mapboxgl.Map) {
    const inPhuket = viewRef.current === 'phuket';
    const zoom = map.getZoom();
    zoneMarkers.current.forEach((m, i) => {
      const minZoom = PHUKET_ZONES[i].labelMinZoom ?? 0;
      m.getElement().style.display = inPhuket && zoom >= minZoom ? '' : 'none';
    });
  }

  return <div ref={container} className="map" />;
});

export default SabaiMap;
