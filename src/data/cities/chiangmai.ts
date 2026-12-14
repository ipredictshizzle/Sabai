// Chiang Mai: areas (level 1) and spots (level 2). Coordinates checked against Mapbox search.
// No beaches; no licensed cannabis listings until Sabai has verified shops here.

import { CITY_NO_BEACH, type Zone } from '../phuketZones';

export const CHIANGMAI_TOWNS: Zone[] = [
  { id: 'cm-old-city', level: 'town', name: 'Old City', emoji: '🛕', vibes: ['Temples', 'Sunday market', 'Cafés'], blurb: 'Inside the moat: Wat Phra Singh, Wat Chedi Luang and the Sunday walking street.', center: [98.988, 18.789], radiusKm: 1.0, wiki: ['Chiang Mai', 'Wat Chedi Luang'], categories: CITY_NO_BEACH },
  { id: 'nimman', level: 'town', name: 'Nimman', emoji: '☕', vibes: ['Cafés', 'Bars', 'Digital nomads'], blurb: 'Trendy streets of cafés, bars, co-working spaces and malls.', center: [98.968, 18.798], radiusKm: 0.9, wiki: ['Nimmanhaemin Road'], categories: CITY_NO_BEACH, pinAnchor: 'right' },
  { id: 'night-bazaar', level: 'town', name: 'Night Bazaar', emoji: '🏮', vibes: ['Night market', 'Riverside', 'Muay Thai'], blurb: 'East of the old city: the Night Bazaar, Warorot Market and the riverside.', center: [99.0, 18.787], radiusKm: 1.0, wiki: ['Chiang Mai Night Bazaar'], categories: CITY_NO_BEACH, pinAnchor: 'left' },
  { id: 'doi-suthep', level: 'town', name: 'Doi Suthep', emoji: '⛰️', vibes: ['Mountain temple', 'Views', 'Hiking'], blurb: 'The mountain above the city: the golden temple, viewpoints and the Monk’s Trail.', center: [98.93, 18.8], radiusKm: 2.5, wiki: ['Wat Phra That Doi Suthep', 'Doi Suthep'], categories: ['temples', 'viewpoints', 'activities', 'food'], pinAnchor: 'right' },
  { id: 'mae-rim', level: 'town', name: 'Mae Rim', emoji: '🐘', vibes: ['Elephants', 'Waterfalls', 'Countryside'], blurb: 'North of the city: elephant sanctuaries, waterfalls and adventure parks.', center: [98.93, 18.91], radiusKm: 4.0, wiki: ['Mae Rim district'], categories: ['activities', 'viewpoints', 'food'] },
];

export const CHIANGMAI_SPOTS: Zone[] = [
  { id: 'wat-phra-singh', level: 'spot', townId: 'cm-old-city', name: 'Wat Phra Singh', blurb: 'The old city’s most important temple.', center: [98.9819, 18.7885], radiusKm: 0.2, wiki: ['Wat Phra Singh'], categories: ['temples'] },
  { id: 'wat-chedi-luang', level: 'spot', townId: 'cm-old-city', name: 'Wat Chedi Luang', blurb: 'Huge ruined brick chedi; join a free “monk chat”.', center: [98.9866, 18.7869], radiusKm: 0.2, wiki: ['Wat Chedi Luang'], categories: ['temples'] },
  { id: 'tha-phae-gate', level: 'spot', townId: 'cm-old-city', name: 'Tha Phae Gate', blurb: 'The old city’s main gate, where the Sunday walking street starts.', center: [98.9934, 18.7878], radiusKm: 0.25, wiki: ['Tha Phae Gate'], categories: ['food', 'nightlife', 'activities'] },
  { id: 'one-nimman', level: 'spot', townId: 'nimman', name: 'One Nimman', blurb: 'Brick-built shopping square with food stalls and markets.', center: [98.9679, 18.8001], radiusKm: 0.15, categories: ['food', 'activities'] },
  { id: 'maya-mall', level: 'spot', townId: 'nimman', name: 'MAYA Mall', blurb: 'Mall with a rooftop bar and a cheap food court.', center: [98.9673, 18.8021], radiusKm: 0.2, categories: ['food', 'activities', 'nightlife'] },
  { id: 'cm-night-bazaar', level: 'spot', townId: 'night-bazaar', name: 'Night Bazaar', blurb: 'Every night: stalls, food courts and live music.', center: [99.0003, 18.7852], radiusKm: 0.3, wiki: ['Chiang Mai Night Bazaar'], categories: ['food', 'activities', 'nightlife'] },
  { id: 'warorot', level: 'spot', townId: 'night-bazaar', name: 'Warorot Market', blurb: 'The locals’ market: northern Thai snacks and spices.', center: [99.0006, 18.7902], radiusKm: 0.2, wiki: ['Warorot Market'], categories: ['food'] },
  { id: 'doi-suthep-temple', level: 'spot', townId: 'doi-suthep', name: 'Wat Phra That Doi Suthep', blurb: 'Golden mountain temple: 306 steps up, views over the city.', center: [98.9216, 18.805], radiusKm: 0.3, wiki: ['Wat Phra That Doi Suthep'], categories: ['temples', 'viewpoints'] },
  { id: 'wat-umong', level: 'spot', townId: 'doi-suthep', name: 'Wat Umong', blurb: 'Peaceful forest temple with old tunnels.', center: [98.9517, 18.7829], radiusKm: 0.3, wiki: ['Wat Umong'], categories: ['temples'] },
  { id: 'mae-sa-waterfall', level: 'spot', townId: 'mae-rim', name: 'Mae Sa Waterfall', blurb: 'Ten levels of waterfalls on a jungle trail.', center: [98.8972, 18.9063], radiusKm: 0.5, categories: ['viewpoints', 'activities'] },
];

export const CHIANGMAI_ZONES: Zone[] = [...CHIANGMAI_TOWNS, ...CHIANGMAI_SPOTS];
