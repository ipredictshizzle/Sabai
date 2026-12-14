// Krabi province: areas (level 1) and spots (level 2), including Koh Phi Phi and Koh Lanta.
// Coordinates checked against Mapbox search. No licensed cannabis listings until verified.

import { NO_CANNABIS, type Zone } from '../phuketZones';

export const KRABI_TOWNS: Zone[] = [
  { id: 'ao-nang', level: 'town', name: 'Ao Nang', emoji: '🏖️', vibes: ['Beach', 'Island trips', 'Bars'], blurb: 'Krabi’s main beach town: longtail boats to the islands, bars and restaurants.', center: [98.818, 8.036], radiusKm: 1.8, wiki: ['Ao Nang'], categories: NO_CANNABIS },
  { id: 'railay', level: 'town', name: 'Railay', emoji: '🧗', vibes: ['Climbing', 'Cliffs', 'Boat only'], blurb: 'Only reachable by boat: limestone cliffs, rock climbing and Phra Nang beach.', center: [98.838, 8.01], radiusKm: 0.9, wiki: ['Railay Beach'], categories: ['beaches', 'food', 'activities', 'viewpoints', 'nightlife'], pinAnchor: 'left' },
  { id: 'krabi-town', level: 'town', name: 'Krabi Town', emoji: '🏮', vibes: ['Local', 'Night markets', 'Tiger Cave'], blurb: 'The riverside town: weekend night market, local food and the Tiger Cave Temple.', center: [98.915, 8.075], radiusKm: 2.0, wiki: ['Krabi (town)', 'Wat Tham Suea (Krabi)'], categories: ['food', 'temples', 'activities', 'viewpoints', 'rentals', 'fitness'] },
  { id: 'klong-muang', level: 'town', name: 'Klong Muang', emoji: '🌅', vibes: ['Quiet', 'Resorts', 'Sunsets'], blurb: 'Quiet resort beaches north of Ao Nang.', center: [98.755, 8.05], radiusKm: 1.6, categories: ['beaches', 'food', 'activities', 'rentals'] },
  { id: 'phi-phi', level: 'town', name: 'Koh Phi Phi', emoji: '🏝️', vibes: ['Island', 'Parties', 'Maya Bay'], blurb: 'Famous island: Tonsai village parties, the viewpoint and boat trips to Maya Bay.', center: [98.772, 7.735], radiusKm: 2.5, wiki: ['Phi Phi Islands'], categories: NO_CANNABIS },
  { id: 'koh-lanta', level: 'town', name: 'Koh Lanta', emoji: '🐢', vibes: ['Laid-back', 'Long beaches', 'Diving'], blurb: 'Big, laid-back island with long west-coast beaches and dive trips.', center: [99.045, 7.6], radiusKm: 5.0, wiki: ['Ko Lanta district', 'Ko Lanta Yai'], categories: NO_CANNABIS },
];

export const KRABI_SPOTS: Zone[] = [
  { id: 'ao-nang-beach', level: 'spot', townId: 'ao-nang', name: 'Ao Nang Beach', blurb: 'The main beach, where longtail boats leave for Railay and the islands.', center: [98.8217, 8.0313], radiusKm: 0.6, wiki: ['Ao Nang'], categories: ['beaches', 'food', 'activities', 'nightlife'] },
  { id: 'nopparat-thara', level: 'spot', townId: 'ao-nang', name: 'Nopparat Thara', blurb: 'Long, quiet national-park beach next to Ao Nang.', center: [98.799, 8.0462], radiusKm: 0.8, categories: ['beaches', 'food'] },
  { id: 'railay-west', level: 'spot', townId: 'railay', name: 'Railay West', blurb: 'Postcard beach between the cliffs, best at sunset.', center: [98.837, 8.0132], radiusKm: 0.3, wiki: ['Railay Beach'], categories: ['beaches', 'food', 'viewpoints'] },
  { id: 'phra-nang', level: 'spot', townId: 'railay', name: 'Phra Nang Cave Beach', blurb: 'One of Thailand’s most beautiful beaches, with the princess cave.', center: [98.8375, 8.0059], radiusKm: 0.25, wiki: ['Phra Nang Cave Beach'], categories: ['beaches', 'activities'] },
  { id: 'tiger-cave', level: 'spot', townId: 'krabi-town', name: 'Tiger Cave Temple', blurb: '1,260 steps to a mountaintop Buddha and a huge view. Go early.', center: [98.9251, 8.124], radiusKm: 0.4, wiki: ['Wat Tham Suea (Krabi)'], categories: ['temples', 'viewpoints'] },
  { id: 'krabi-walking-street', level: 'spot', townId: 'krabi-town', name: 'Krabi Walking Street', blurb: 'Weekend night market with local food and live music.', center: [98.9162, 8.0642], radiusKm: 0.25, categories: ['food', 'nightlife', 'activities'] },
  { id: 'klong-muang-beach', level: 'spot', townId: 'klong-muang', name: 'Klong Muang Beach', blurb: 'Calm, uncrowded beach with sunset views of the islands.', center: [98.7583, 8.0488], radiusKm: 0.6, categories: ['beaches', 'food'] },
  { id: 'tonsai-village', level: 'spot', townId: 'phi-phi', name: 'Tonsai Village', blurb: 'Phi Phi’s little town: ferries, bars and beach parties.', center: [98.7705, 7.7395], radiusKm: 0.5, categories: ['nightlife', 'food', 'activities', 'beaches'] },
  { id: 'phi-phi-viewpoint', level: 'spot', townId: 'phi-phi', name: 'Phi Phi Viewpoint', blurb: 'Steep climb to the famous view over the two bays.', center: [98.7781, 7.7459], radiusKm: 0.25, categories: ['viewpoints'] },
  { id: 'maya-bay', level: 'spot', townId: 'phi-phi', name: 'Maya Bay', blurb: 'The bay from “The Beach”. No swimming; it closes for a few months most years.', center: [98.766, 7.6766], radiusKm: 0.4, wiki: ['Maya Bay'], categories: ['beaches', 'activities'] },
  { id: 'saladan', level: 'spot', townId: 'koh-lanta', name: 'Saladan', blurb: 'Lanta’s main village and ferry pier.', center: [99.0409, 7.6482], radiusKm: 0.5, categories: ['food', 'activities', 'rentals'] },
  { id: 'long-beach-lanta', level: 'spot', townId: 'koh-lanta', name: 'Long Beach (Phra Ae)', blurb: 'Lanta’s most popular beach, with bars and bungalows.', center: [99.033, 7.583], radiusKm: 1.0, categories: ['beaches', 'food', 'nightlife'] },
];

export const KRABI_ZONES: Zone[] = [...KRABI_TOWNS, ...KRABI_SPOTS];
