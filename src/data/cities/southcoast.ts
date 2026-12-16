// The South Coast: Galle Fort, Unawatuna, Koggala & Ahangama, Weligama and Mirissa, with Hikkaduwa to the north-west
// as a further trip (kept off-screen on arrival by the region's frameKm).
// Coordinates checked against Mapbox search and the Wikipedia articles of each site (WGS84).
// Cannabis: there is no legal way for tourists to buy cannabis in Sri Lanka, so nothing of the kind is listed here.

import { NO_CANNABIS, type Zone } from '../phuketZones';

export const SOUTHCOAST_TOWNS: Zone[] = [
  { id: 'sth-galle-fort', level: 'town', name: 'Galle Fort', emoji: '🏰', vibes: ['Ramparts', 'Colonial lanes', 'Boutiques'], blurb: 'A walled town on a headland, built by the Portuguese and Dutch and now a UNESCO World Heritage site: ramparts to walk at sunset, a lighthouse, churches and a mosque, and lanes of old villas full of cafés, galleries and boutique hotels.', center: [80.2171, 6.0275], radiusKm: 0.6, wiki: ['Galle Fort'], categories: NO_CANNABIS, pinAnchor: 'left' },
  { id: 'sth-unawatuna', level: 'town', name: 'Unawatuna', emoji: '🏝️', vibes: ['Sheltered bay', 'Snorkelling', 'Beach bars'], blurb: 'A curved, reef-sheltered bay 6 km east of Galle with calm water for swimming much of the season, plus Jungle Beach and the Peace Pagoda on the Rumassala headland.', center: [80.2472, 6.0097], radiusKm: 1.0, wiki: ['Unawatuna'], categories: NO_CANNABIS, pinAnchor: 'bottom' },
  { id: 'sth-koggala', level: 'town', name: 'Koggala & Ahangama', emoji: '🎣', vibes: ['Stilt fishermen', 'Lagoon', 'Surf cafés'], blurb: 'A stretch of coast with the island-dotted Koggala lagoon, the famous stilt fishermen and Ahangama’s surf breaks, yoga shalas and cafés.', center: [80.35, 5.982], radiusKm: 2.6, wiki: ['Koggala', 'Ahangama'], categories: NO_CANNABIS, pinAnchor: 'top' },
  { id: 'sth-weligama', level: 'town', name: 'Weligama', emoji: '🏄', vibes: ['Learn to surf', 'Wide bay', 'Taprobane'], blurb: 'A wide sandy bay with gentle, sandy-bottomed waves: one of the best places in Asia to learn to surf, with surf camps all along the beach.', center: [80.4293, 5.9737], radiusKm: 1.2, wiki: ['Weligama'], categories: NO_CANNABIS, pinAnchor: 'bottom' },
  { id: 'sth-mirissa', level: 'town', name: 'Mirissa', emoji: '🐋', vibes: ['Whale watching', 'Palm hill', 'Beach nights'], blurb: 'A palm-fringed beach village, the base for blue-whale-watching trips from November to April, with Coconut Tree Hill, Parrot Rock and seafood dinners on the sand.', center: [80.456, 5.9465], radiusKm: 1.0, wiki: ['Mirissa'], categories: NO_CANNABIS, pinAnchor: 'right' },
  { id: 'sth-hikkaduwa', level: 'town', name: 'Hikkaduwa', emoji: '🐢', vibes: ['Turtles', 'Reef', 'Surf'], blurb: 'A lively beach town 20 km north of Galle with a shallow reef where sea turtles feed, glass-bottom boats and surf breaks.', center: [80.0997, 6.1347], radiusKm: 1.4, wiki: ['Hikkaduwa'], categories: NO_CANNABIS, pinAnchor: 'right' },
];

export const SOUTHCOAST_SPOTS: Zone[] = [
  // Galle Fort
  { id: 'sth-galle-lighthouse', level: 'spot', townId: 'sth-galle-fort', name: 'Galle Lighthouse', blurb: 'The white lighthouse on the south-east bastion, with a small beach below and the ramparts walk going past.', center: [80.2194, 6.0246], radiusKm: 0.06, wiki: ['Galle Lighthouse'], categories: ['viewpoints', 'beaches'] },
  { id: 'sth-groote-kerk', level: 'spot', townId: 'sth-galle-fort', name: 'Dutch Reformed Church', blurb: 'The Groote Kerk of 1755, its floor paved with Dutch gravestones.', center: [80.2169, 6.0281], radiusKm: 0.05, wiki: ['Groote Kerk, Galle'], categories: ['temples'] },
  { id: 'sth-meeran-mosque', level: 'spot', townId: 'sth-galle-fort', name: 'Meeran Mosque', blurb: 'A white mosque that looks like a baroque church, by the lighthouse.', center: [80.2187, 6.0246], radiusKm: 0.05, wiki: ['Meeran Jumma Mosque'], categories: ['temples'] },
  { id: 'sth-maritime-museum', level: 'spot', townId: 'sth-galle-fort', name: 'National Maritime Museum', blurb: 'Boats, shipwreck finds and sea life in the old Dutch warehouse by the Old Gate.', center: [80.2177, 6.028], radiusKm: 0.05, categories: ['temples'] },
  { id: 'sth-galle-stadium', level: 'spot', townId: 'sth-galle-fort', name: 'Galle International Stadium', blurb: 'One of the most beautiful Test cricket grounds in the world, just outside the fort walls; you can watch from the ramparts.', center: [80.2163, 6.0314], radiusKm: 0.12, wiki: ['Galle International Stadium'], categories: ['activities', 'viewpoints'] },
  // Unawatuna
  { id: 'sth-unawatuna-beach', level: 'spot', townId: 'sth-unawatuna', name: 'Unawatuna Beach', blurb: 'The main crescent of sand, with restaurants, dive shops and a small temple on a rock at its western end.', center: [80.2472, 6.0097], radiusKm: 0.4, categories: ['beaches', 'food', 'nightlife'] },
  { id: 'sth-jungle-beach', level: 'spot', townId: 'sth-unawatuna', name: 'Jungle Beach & Peace Pagoda', blurb: 'A small cove below the forest of Rumassala, a short walk from the white Japanese Peace Pagoda on the cliff.', center: [80.2398, 6.0188], radiusKm: 0.3, categories: ['beaches', 'temples', 'viewpoints'] },
  { id: 'sth-dalawella', level: 'spot', townId: 'sth-unawatuna', name: 'Dalawella', blurb: 'A quieter beach with a natural rock pool and the much-photographed palm-tree rope swing.', center: [80.2619, 6.0018], radiusKm: 0.3, categories: ['beaches', 'viewpoints'] },
  // Koggala & Ahangama
  { id: 'sth-koggala-lake', level: 'spot', townId: 'sth-koggala', name: 'Koggala Lake', blurb: 'A mangrove-fringed lagoon with small islands, including a cinnamon island and a temple, visited by boat.', center: [80.31, 6.0], radiusKm: 1.0, wiki: ['Koggala Lagoon'], categories: ['activities', 'viewpoints'] },
  { id: 'sth-stilt-fishing', level: 'spot', townId: 'sth-koggala', name: 'Stilt fishermen', blurb: 'The stretch of shore where fishermen perch on poles above the surf, the picture of the south coast.', center: [80.33, 5.986], radiusKm: 0.8, categories: ['viewpoints', 'beaches'] },
  { id: 'sth-ahangama', level: 'spot', townId: 'sth-koggala', name: 'Ahangama', blurb: 'Reef and point breaks for intermediate surfers, with cafés, co-working spaces and yoga along the main road.', center: [80.3798, 5.9697], radiusKm: 0.6, categories: ['beaches', 'food', 'fitness'] },
  // Weligama
  { id: 'sth-weligama-beach', level: 'spot', townId: 'sth-weligama', name: 'Weligama beach', blurb: 'The surf-school beach: soft waves, board rentals and instructors every few metres.', center: [80.432, 5.972], radiusKm: 0.5, categories: ['beaches', 'activities'] },
  { id: 'sth-taprobane', level: 'spot', townId: 'sth-weligama', name: 'Taprobane Island', blurb: 'A tiny island with a private villa just off the beach: lovely from the shore, but only open to guests who rent it.', center: [80.4256, 5.9678], radiusKm: 0.05, categories: ['viewpoints'] },
  // Mirissa
  { id: 'sth-mirissa-beach', level: 'spot', townId: 'sth-mirissa', name: 'Mirissa Beach', blurb: 'The main beach, with sunbeds, seafood restaurants laying out the catch at night, and bars at the weekend.', center: [80.456, 5.9455], radiusKm: 0.4, categories: ['beaches', 'food', 'nightlife'] },
  { id: 'sth-coconut-hill', level: 'spot', townId: 'sth-mirissa', name: 'Coconut Tree Hill', blurb: 'A red-earth headland covered in coconut palms above the sea, best at sunrise or sunset.', center: [80.4665, 5.9431], radiusKm: 0.1, categories: ['viewpoints'] },
  { id: 'sth-parrot-rock', level: 'spot', townId: 'sth-mirissa', name: 'Parrot Rock', blurb: 'A rock island you can wade to at low tide, with a little viewing platform.', center: [80.4545, 5.9452], radiusKm: 0.05, categories: ['viewpoints', 'beaches'] },
  { id: 'sth-mirissa-harbour', level: 'spot', townId: 'sth-mirissa', name: 'Mirissa harbour', blurb: 'The fishing harbour where whale-watching boats leave at dawn.', center: [80.4535, 5.948], radiusKm: 0.15, categories: ['activities'] },
];

export const SOUTHCOAST_ZONES: Zone[] = [...SOUTHCOAST_TOWNS, ...SOUTHCOAST_SPOTS];
