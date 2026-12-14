// Pattaya: areas (level 1) and spots (level 2). Coordinates checked against Mapbox search.
// No licensed cannabis listings until Sabai has verified shops here.

import { NO_CANNABIS, type Zone } from '../phuketZones';

export const PATTAYA_TOWNS: Zone[] = [
  { id: 'naklua', level: 'town', name: 'Naklua', emoji: '🛕', vibes: ['Sanctuary of Truth', 'Wong Amat', 'Seafood'], blurb: 'North Pattaya: the wooden Sanctuary of Truth, Wong Amat Beach and seafood.', center: [100.889, 12.966], radiusKm: 1.3, wiki: ['Sanctuary of Truth', 'Naklua'], categories: NO_CANNABIS },
  { id: 'central-pattaya', level: 'town', name: 'Central Pattaya', emoji: '🌆', vibes: ['Beach Road', 'Malls', 'Bars'], blurb: 'Beach Road, Second Road, Terminal 21 and Central: the busy middle of town.', center: [100.884, 12.94], radiusKm: 1.5, wiki: ['Pattaya'], categories: NO_CANNABIS },
  { id: 'south-pattaya', level: 'town', name: 'Walking Street', emoji: '🎉', vibes: ['Nightlife', 'Clubs', 'Pier'], blurb: 'South Pattaya: Walking Street’s clubs and bars, and Bali Hai Pier for the islands.', center: [100.872, 12.927], radiusKm: 0.9, wiki: ['Walking Street, Pattaya'], categories: NO_CANNABIS, pinAnchor: 'right' },
  { id: 'pratumnak', level: 'town', name: 'Pratumnak Hill', emoji: '🌅', vibes: ['Viewpoint', 'Big Buddha', 'Quiet'], blurb: 'The hill between Pattaya and Jomtien: the famous viewpoint and Big Buddha.', center: [100.867, 12.915], radiusKm: 1.0, categories: ['viewpoints', 'temples', 'food', 'beaches'], pinAnchor: 'right' },
  { id: 'jomtien', level: 'town', name: 'Jomtien', emoji: '🏖️', vibes: ['Long beach', 'Watersports', 'Relaxed'], blurb: 'Long, calmer beach south of Pattaya: kitesurfing, jet skis and seafood.', center: [100.874, 12.888], radiusKm: 1.8, wiki: ['Jomtien Beach'], categories: NO_CANNABIS, pinAnchor: 'right' },
  { id: 'thepprasit', level: 'town', name: 'Thepprasit', emoji: '🍢', vibes: ['Night market', 'Local food', 'Muay Thai'], blurb: 'Thepprasit Road: the big weekend night market and local food.', center: [100.893, 12.908], radiusKm: 1.1, categories: ['food', 'nightlife', 'fitness', 'activities'], pinAnchor: 'left' },
  { id: 'koh-larn', level: 'town', name: 'Koh Larn', emoji: '🏝️', vibes: ['Island', 'Clear water', 'Day trip'], blurb: 'Coral Island: 45 minutes by ferry from Bali Hai Pier, with clearer water.', center: [100.778, 12.917], radiusKm: 2.4, wiki: ['Ko Lan'], categories: ['beaches', 'food', 'activities', 'viewpoints', 'rentals'] },
  { id: 'nong-nooch-area', level: 'town', name: 'Nong Nooch', emoji: '🌺', vibes: ['Gardens', 'Shows', 'Day out'], blurb: 'Huge tropical garden with shows, about 30 minutes south of Pattaya.', center: [100.9333, 12.7667], radiusKm: 1.2, wiki: ['Nong Nooch Tropical Garden'], categories: ['activities', 'food'] },
];

export const PATTAYA_SPOTS: Zone[] = [
  { id: 'sanctuary-of-truth', level: 'spot', townId: 'naklua', name: 'Sanctuary of Truth', blurb: 'Giant temple carved entirely from wood, by the sea.', center: [100.8891, 12.9728], radiusKm: 0.3, wiki: ['Sanctuary of Truth'], categories: ['temples', 'activities'] },
  { id: 'wong-amat', level: 'spot', townId: 'naklua', name: 'Wong Amat Beach', blurb: 'Quieter, cleaner beach in North Pattaya.', center: [100.8844, 12.9583], radiusKm: 0.6, categories: ['beaches', 'food'] },
  { id: 'pattaya-beach', level: 'spot', townId: 'central-pattaya', name: 'Pattaya Beach', blurb: 'The main city beach along Beach Road, with a new promenade.', center: [100.879, 12.9315], radiusKm: 0.9, wiki: ['Pattaya Beach'], categories: ['beaches', 'food', 'activities'] },
  { id: 'central-pattaya-mall', level: 'spot', townId: 'central-pattaya', name: 'Central Pattaya', blurb: 'Beachfront mall with a food hall and cinema.', center: [100.8839, 12.9344], radiusKm: 0.2, categories: ['food', 'activities'] },
  { id: 'terminal-21-pattaya', level: 'spot', townId: 'central-pattaya', name: 'Terminal 21 Pattaya', blurb: 'Airport-themed mall with a cheap food court.', center: [100.8898, 12.9497], radiusKm: 0.2, categories: ['food', 'activities'] },
  { id: 'walking-street', level: 'spot', townId: 'south-pattaya', name: 'Walking Street', blurb: 'Neon strip of clubs, bars and live music, closed to traffic at night.', center: [100.8746, 12.9274], radiusKm: 0.35, wiki: ['Walking Street, Pattaya'], categories: ['nightlife', 'food'] },
  { id: 'bali-hai-pier', level: 'spot', townId: 'south-pattaya', name: 'Bali Hai Pier', blurb: 'Ferries and speedboats to Koh Larn.', center: [100.8678, 12.9257], radiusKm: 0.2, categories: ['activities'] },
  { id: 'pattaya-viewpoint', level: 'spot', townId: 'pratumnak', name: 'Pattaya Viewpoint', blurb: 'The classic view over Pattaya Bay, best at sunset.', center: [100.8667, 12.9211], radiusKm: 0.2, categories: ['viewpoints'] },
  { id: 'pattaya-big-buddha', level: 'spot', townId: 'pratumnak', name: 'Big Buddha Hill', blurb: 'Wat Phra Yai: golden Buddha on the hilltop.', center: [100.8686, 12.9142], radiusKm: 0.2, categories: ['temples', 'viewpoints'] },
  { id: 'jomtien-beach', level: 'spot', townId: 'jomtien', name: 'Jomtien Beach', blurb: '6 km of sand with beach chairs and watersports.', center: [100.872, 12.888], radiusKm: 1.4, wiki: ['Jomtien Beach'], categories: ['beaches', 'food', 'activities'] },
  { id: 'thepprasit-market', level: 'spot', townId: 'thepprasit', name: 'Thepprasit Night Market', blurb: 'Big Friday–Sunday night market: food, clothes and games.', center: [100.889, 12.9076], radiusKm: 0.25, categories: ['food', 'activities'] },
  { id: 'tawaen-beach', level: 'spot', townId: 'koh-larn', name: 'Tawaen Beach', blurb: 'Koh Larn’s main beach, where most ferries arrive.', center: [100.7769, 12.9247], radiusKm: 0.4, categories: ['beaches', 'food', 'activities'] },
  { id: 'samae-beach', level: 'spot', townId: 'koh-larn', name: 'Samae Beach', blurb: 'Quieter west-side beach on Koh Larn.', center: [100.7688, 12.9129], radiusKm: 0.4, categories: ['beaches', 'food'] },
  { id: 'nong-nooch', level: 'spot', townId: 'nong-nooch-area', name: 'Nong Nooch Garden', blurb: 'Themed gardens, a dinosaur valley and Thai culture shows.', center: [100.9333, 12.7667], radiusKm: 0.8, wiki: ['Nong Nooch Tropical Garden'], categories: ['activities'] },
];

export const PATTAYA_ZONES: Zone[] = [...PATTAYA_TOWNS, ...PATTAYA_SPOTS];
