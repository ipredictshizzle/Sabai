// Koh Rong, Koh Rong Sanloem and the Sihanoukville coast: islands (level 1) and bays (level 2).
// Coordinates checked against Mapbox search and Wikipedia (WGS84). Mapbox has few named places on
// the islands, so beaches without verified coordinates are described in their island's blurb and ideas.
// Cannabis and all other drugs: illegal in Cambodia, despite the "happy shake" menus some beach bars
// used to show, so nothing is listed here.

import type { Zone } from '../phuketZones';

const ISLAND: Zone['categories'] = ['beaches', 'food', 'nightlife', 'activities', 'viewpoints'];

export const KOHRONG_TOWNS: Zone[] = [
  { id: 'kr-koh-rong', level: 'town', name: 'Koh Rong', emoji: '🏝️', vibes: ['White sand', 'Jungle', 'Beach bars'], blurb: 'Cambodia’s second-largest island: Koh Touch village with its pier, Police Beach and beach bars on the south-east, and long empty beaches such as Long Beach (Sok San) on the west, linked by jungle tracks. Electricity and roads are basic away from the villages.', center: [103.25, 10.717], radiusKm: 8, wiki: ['Koh Rong'], categories: ISLAND, pinAnchor: 'top' },
  { id: 'kr-krs', level: 'town', name: 'Koh Rong Sanloem', emoji: '🌴', vibes: ['Quiet bays', 'Clear water', 'Snorkelling'], blurb: 'The smaller, calmer sister island just south: the long curve of Saracen Bay with its resorts, the village of M’Pai Bay in the north and Lazy Beach on the west side for sunsets.', center: [103.2958, 10.5861], radiusKm: 5, wiki: ['Koh Rong Sanloem'], categories: ISLAND, pinAnchor: 'bottom' },
  { id: 'kr-sihanoukville', level: 'town', name: 'Sihanoukville', emoji: '⛴️', vibes: ['Ferry port', 'Beaches', 'Busy city'], blurb: 'The port city where the island ferries leave from Serendipity pier. The city has changed fast with casino and tower building; Otres Beach to the south is quieter. Most travellers pass straight through.', center: [103.5186, 10.625], radiusKm: 4, wiki: ['Sihanoukville'], categories: ['beaches', 'food', 'nightlife', 'activities', 'rentals'], pinAnchor: 'right' },
  { id: 'kr-ream', level: 'town', name: 'Ream National Park', emoji: '🌿', vibes: ['Mangroves', 'Wild beaches', 'Boat trips'], blurb: 'Mangrove rivers, forest and quiet beaches east of Sihanoukville, near the airport. Ranger-led boat trips along the Prek Toek Sap river.', center: [103.7344, 10.5064], radiusKm: 6, wiki: ['Ream National Park'], categories: ['viewpoints', 'activities', 'beaches'], pinAnchor: 'left' },
];

export const KOHRONG_SPOTS: Zone[] = [
  { id: 'kr-saracen', level: 'spot', townId: 'kr-krs', name: 'Saracen Bay', blurb: 'A 3 km arc of fine white sand and calm water on the east side of Koh Rong Sanloem, lined with bungalow resorts. The ferries stop at its piers.', center: [103.3049, 10.5822], radiusKm: 1.2, categories: ['beaches', 'food', 'activities'] },
  { id: 'kr-mpai', level: 'spot', townId: 'kr-krs', name: 'M’Pai Bay', blurb: 'A small fishing village at the island’s northern tip with guesthouses, a laid-back beach and glowing plankton on dark nights.', center: [103.2939, 10.6216], radiusKm: 0.5, categories: ['beaches', 'food', 'nightlife'] },
  { id: 'kr-serendipity', level: 'spot', townId: 'kr-sihanoukville', name: 'Serendipity Beach & ferry pier', blurb: 'Where the speedboats to Koh Rong and Koh Rong Sanloem leave from. Check in about 30 minutes before departure.', center: [103.5206, 10.6063], radiusKm: 0.4, categories: ['activities', 'beaches', 'food'] },
];

export const KOHRONG_ZONES: Zone[] = [...KOHRONG_TOWNS, ...KOHRONG_SPOTS];
