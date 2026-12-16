// Ari Atoll: South Ari (Dhigurah, Maamigili, Dhangethi and the whale-shark reef of the South Ari Marine
// Protected Area, with the Conrad's undersea restaurant at Rangali) and, further north, Rasdhoo, Ukulhas and
// Thoddoo, kept off-screen on arrival by the region's frameKm.
// Coordinates checked against Mapbox (search and map data) and the Wikipedia articles of each place (WGS84).
// Resorts are named only where Mapbox or Wikipedia confirms them.
// Cannabis and all other drugs are strictly illegal in the Maldives, so nothing of the kind is listed here.

import { NO_CANNABIS, type Zone } from '../phuketZones';

export const ARI_TOWNS: Zone[] = [
  { id: 'ari-dhigurah', level: 'town', name: 'Dhigurah', emoji: '🦈', vibes: ['Whale sharks', 'Long sandbank', 'Guesthouses'], blurb: 'A long, thin local island on the southern rim of Ari Atoll, right by the reef where whale sharks live all year, with guesthouses, a bikini beach and a sandbank that runs out from its southern tip.', center: [72.9258, 3.5299], radiusKm: 1.5, wiki: ['Dhigurah (Alif Dhaalu Atoll)'], categories: NO_CANNABIS, pinAnchor: 'right' },
  { id: 'ari-maamigili', level: 'town', name: 'Maamigili', emoji: '✈️', vibes: ['Airport', 'Whale-shark reef', 'Local island'], blurb: 'A local island with South Ari’s domestic airport, a short boat ride from the whale-shark reef and the guesthouse islands.', center: [72.8369, 3.475], radiusKm: 1.0, wiki: ['Maamigili (Alif Dhaalu Atoll)'], categories: NO_CANNABIS, pinAnchor: 'bottom' },
  { id: 'ari-dhangethi', level: 'town', name: 'Dhangethi', emoji: '🐠', vibes: ['Local island', 'Bikini beach', 'Dive trips'], blurb: 'A local island in South Ari with guesthouses, a bikini beach and sunrise and sunset points, a good base for whale-shark, manta and dive trips.', center: [72.9559, 3.6066], radiusKm: 0.6, categories: NO_CANNABIS, pinAnchor: 'right' },
  { id: 'ari-rangali', level: 'town', name: 'Rangali', emoji: '🍽️', vibes: ['Luxury resort', 'Undersea restaurant', 'Over-water villas'], blurb: 'Two islands joined by a footbridge that make up the Conrad Maldives Rangali Island resort, home of Ithaa, the undersea restaurant, at the western end of the whale-shark reef.', center: [72.72, 3.6165], radiusKm: 0.7, wiki: ['Ithaa'], categories: NO_CANNABIS, pinAnchor: 'left' },
  { id: 'ari-rasdhoo', level: 'town', name: 'Rasdhoo', emoji: '🤿', vibes: ['Dive schools', 'Bikini beach', 'Reef sharks'], blurb: 'The capital of Alif Alif, the only inhabited island of the tiny Rasdhoo Atoll off north-east Ari, with several dive centres, guesthouses and the Kuramathi resort across the lagoon.', center: [72.9917, 4.2627], radiusKm: 1.0, wiki: ['Rasdhoo'], categories: NO_CANNABIS, pinAnchor: 'right' },
  { id: 'ari-ukulhas', level: 'town', name: 'Ukulhas', emoji: '♻️', vibes: ['Spotless', 'Long beach', 'Snorkelling'], blurb: 'A small oval island in North Ari famous for its clean streets and waste recycling, with a long bikini beach and dive and excursion centres.', center: [72.8645, 4.2148], radiusKm: 0.6, wiki: ['Ukulhas'], categories: NO_CANNABIS, pinAnchor: 'left' },
  { id: 'ari-thoddoo', level: 'town', name: 'Thoddoo', emoji: '🍉', vibes: ['Farms', 'Watermelons', 'Sunset beach'], blurb: 'A green farming island on its own at the north of the atoll, the Maldives’ biggest grower of watermelons, with papaya and banana plantations, Buddhist ruins and a sunset beach.', center: [72.96, 4.437], radiusKm: 1.0, wiki: ['Thoddoo'], categories: NO_CANNABIS, pinAnchor: 'top' },
];

export const ARI_SPOTS: Zone[] = [
  // Dhigurah
  { id: 'ari-whale-shark-reef', level: 'spot', townId: 'ari-dhigurah', name: 'South Ari Marine Protected Area', blurb: 'The protected outer reef from Rangali to Dhigurah, one of the few places in the world where whale sharks are seen all year round.', center: [72.82, 3.495], radiusKm: 6, wiki: ['South Ari Atoll MPA'], categories: ['activities', 'viewpoints'] },
  { id: 'ari-dhigurah-beach', level: 'spot', townId: 'ari-dhigurah', name: 'Dhigurah tourist beach', blurb: 'The bikini beach on the island’s western shore, with turquoise lagoon water and guesthouse cafés.', center: [72.925, 3.5302], radiusKm: 0.15, categories: ['beaches'] },
  { id: 'ari-dhigurah-sandbank', level: 'spot', townId: 'ari-dhigurah', name: 'Dhigurah sandbank', blurb: 'A long tongue of white sand running out from the island’s southern tip, reached on foot at low tide.', center: [72.9183, 3.5191], radiusKm: 0.4, categories: ['beaches', 'viewpoints'] },
  // Maamigili
  { id: 'ari-villa-airport', level: 'spot', townId: 'ari-maamigili', name: 'Villa International Airport Maamigili', blurb: 'South Ari’s airport, with flights from Malé and boats on to the islands and resorts.', center: [72.8358, 3.4706], radiusKm: 0.5, wiki: ['Villa International Airport Maamigili'], categories: ['rentals'] },
  // Dhangethi
  { id: 'ari-dhangethi-beach', level: 'spot', townId: 'ari-dhangethi', name: 'Dhangethi bikini beach', blurb: 'The tourist beach on the west side, next to the sunset point.', center: [72.9559, 3.6033], radiusKm: 0.1, categories: ['beaches', 'viewpoints'] },
  { id: 'ari-vilamendhoo', level: 'spot', townId: 'ari-dhangethi', name: 'Vilamendhoo Island Resort', blurb: 'A resort island just north of Dhangethi, ringed by a house reef.', center: [72.9587, 3.6334], radiusKm: 0.4, categories: ['beaches', 'food', 'nightlife'] },
  // Rangali
  { id: 'ari-ithaa', level: 'spot', townId: 'ari-rangali', name: 'Ithaa Undersea Restaurant', blurb: 'A clear acrylic tunnel 5 m under the sea at the end of a jetty, opened in 2005 and described as the world’s first undersea restaurant.', center: [72.724, 3.6156], radiusKm: 0.05, wiki: ['Ithaa'], categories: ['food'] },
  // Rasdhoo
  { id: 'ari-rasdhoo-beach', level: 'spot', townId: 'ari-rasdhoo', name: 'Rasdhoo bikini beach', blurb: 'The tourist beach on the island’s south-east side, facing the lagoon.', center: [72.9936, 4.2609], radiusKm: 0.1, categories: ['beaches'] },
  { id: 'ari-rasdhoo-harbour', level: 'spot', townId: 'ari-rasdhoo', name: 'Rasdhoo harbour & dive centres', blurb: 'The harbour and the dive centres around it, where boats leave for the outer reef and the channel.', center: [72.9901, 4.2649], radiusKm: 0.08, categories: ['activities', 'rentals'] },
  { id: 'ari-kuramathi', level: 'spot', townId: 'ari-rasdhoo', name: 'Kuramathi Maldives', blurb: 'A large resort island across the lagoon from Rasdhoo, with a long sandbank at its tip.', center: [72.9842, 4.2603], radiusKm: 0.6, categories: ['beaches', 'food', 'nightlife'] },
  // Ukulhas
  { id: 'ari-ukulhas-beach', level: 'spot', townId: 'ari-ukulhas', name: 'Ukulhas bikini beach', blurb: 'A long stretch of sand on the island’s south side, kept spotless by the island community.', center: [72.8641, 4.2136], radiusKm: 0.2, categories: ['beaches'] },
  // Thoddoo
  { id: 'ari-thoddoo-beach', level: 'spot', townId: 'ari-thoddoo', name: 'Thoddoo sunset beach', blurb: 'The tourist beach on the west side, with sunbeds, water sports and the sun going down over the open ocean.', center: [72.9537, 4.4354], radiusKm: 0.15, categories: ['beaches', 'viewpoints'] },
  { id: 'ari-thoddoo-harbour', level: 'spot', townId: 'ari-thoddoo', name: 'Thoddoo harbour', blurb: 'Where ferries and speedboats from Malé arrive, on the island’s east side.', center: [72.9647, 4.4398], radiusKm: 0.06, categories: ['rentals'] },
];

export const ARI_ZONES: Zone[] = [...ARI_TOWNS, ...ARI_SPOTS];
