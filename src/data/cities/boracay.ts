// Boracay: White Beach's three "stations", the windy east side, the quiet north and the islets offshore,
// plus Caticlan on the mainland where everyone arrives. Areas (level 1) and spots (level 2).
// Coordinates checked against Mapbox search (WGS84).
// Cannabis and all other drugs: illegal in the Philippines with very severe penalties, so nothing is listed here.

import type { Category, Zone } from '../phuketZones';

const BEACH_TOWN: Category[] = ['beaches', 'food', 'nightlife', 'activities', 'viewpoints', 'fitness'];

export const BORACAY_TOWNS: Zone[] = [
  { id: 'bor-station-1', level: 'town', name: 'Station 1', emoji: '🏖️', vibes: ['Widest sand', 'Sunsets', 'Upmarket'], blurb: 'The northern end of White Beach, where the sand is widest and finest, with smarter resorts, Willy’s Rock and quiet Diniwid Beach round the headland.', center: [121.9195, 11.9685], radiusKm: 0.7, wiki: ['White Beach (Boracay)'], categories: BEACH_TOWN, pinAnchor: 'left' },
  { id: 'bor-station-2', level: 'town', name: 'Station 2 & D’Mall', emoji: '🍹', vibes: ['Busy', 'Bars', 'Shopping'], blurb: 'The middle of White Beach and the island’s centre: D’Mall’s shops and restaurants, the seafood market and most of the nightlife.', center: [121.9255, 11.9605], radiusKm: 0.6, wiki: ['Boracay'], categories: BEACH_TOWN, pinAnchor: 'left' },
  { id: 'bor-station-3', level: 'town', name: 'Station 3', emoji: '🌴', vibes: ['Budget', 'Laid-back', 'Calm water'], blurb: 'The southern stretch of White Beach: smaller, cheaper hotels, a slower pace and calm, shallow water.', center: [121.9290, 11.9530], radiusKm: 0.5, wiki: ['Boracay'], categories: BEACH_TOWN, pinAnchor: 'left' },
  { id: 'bor-bulabog', level: 'town', name: 'Bulabog Beach', emoji: '🪁', vibes: ['Kitesurfing', 'Windy', 'Sports'], blurb: 'The east side of the island’s narrow waist. From about November to April the north-east amihan wind makes it one of Asia’s top kitesurfing spots.', center: [121.9310, 11.9640], radiusKm: 0.6, categories: ['beaches', 'fitness', 'activities', 'food'], pinAnchor: 'right' },
  { id: 'bor-north', level: 'town', name: 'Puka Beach & the north', emoji: '🐚', vibes: ['Quiet', 'Wild beaches', 'Views'], blurb: 'The hilly, less built-up north: Puka Shell Beach, Ilig-Iligan’s cove and Mount Luho, the island’s highest point.', center: [121.9230, 11.9860], radiusKm: 1.4, wiki: ['Puka Shell Beach'], categories: ['beaches', 'viewpoints', 'food', 'activities'], pinAnchor: 'top' },
  { id: 'bor-islets', level: 'town', name: 'South-east islets', emoji: '🤿', vibes: ['Island hopping', 'Snorkelling', 'Coves'], blurb: 'Crystal Cove, Crocodile Island and the reefs off the island’s south-east tip, visited on island-hopping trips, plus quiet Tambisaan Beach.', center: [121.9500, 11.9470], radiusKm: 1.2, categories: ['beaches', 'activities', 'viewpoints'], pinAnchor: 'right' },
  { id: 'bor-caticlan', level: 'town', name: 'Caticlan (mainland)', emoji: '⛴️', vibes: ['Arrivals', 'Jetty', 'Day trips'], blurb: 'The gateway on Panay: a small airport and the jetty port for the 15-minute boat across. Kalibo airport, the other way in, is about 1.5–2 hours away by road.', center: [121.9530, 11.9270], radiusKm: 1.0, wiki: ['Caticlan'], categories: ['activities', 'food'], pinAnchor: 'bottom' },
];

export const BORACAY_SPOTS: Zone[] = [
  // Station 1
  { id: 'bor-willys-rock', level: 'spot', townId: 'bor-station-1', name: 'Willy’s Rock', blurb: 'A volcanic rock with a small Virgin Mary shrine, a few steps off the sand: wade out at low tide.', center: [121.9187, 11.9682], radiusKm: 0.08, categories: ['viewpoints', 'beaches'] },
  { id: 'bor-diniwid', level: 'spot', townId: 'bor-station-1', name: 'Diniwid Beach', blurb: 'A small, quiet beach beyond the north end of White Beach, reached by a path cut into the rocks.', center: [121.9117, 11.9763], radiusKm: 0.2, categories: ['beaches', 'viewpoints'] },
  // Station 2
  { id: 'bor-dmall', level: 'spot', townId: 'bor-station-2', name: 'D’Mall', blurb: 'An open-air maze of shops, cafés and restaurants just off the beach path; the island’s centre for ATMs and pharmacies.', center: [121.9267, 11.9622], radiusKm: 0.15, categories: ['food', 'activities'] },
  { id: 'bor-talipapa', level: 'spot', townId: 'bor-station-2', name: 'D’Talipapa', blurb: 'The wet market where you buy fresh seafood, then have one of the restaurants around it cook it for you (“paluto”).', center: [121.9283, 11.9585], radiusKm: 0.1, categories: ['food'] },
  // Bulabog
  { id: 'bor-kite-beach', level: 'spot', townId: 'bor-bulabog', name: 'Bulabog kite beach', blurb: 'The kite schools’ beach. In the windy months the lagoon fills with kites; in the calm months it’s a quiet swim.', center: [121.9283, 11.9664], radiusKm: 0.25, categories: ['fitness', 'beaches'] },
  // North
  { id: 'bor-puka', level: 'spot', townId: 'bor-north', name: 'Puka Shell Beach', blurb: 'A long, wild beach of coarse shell sand at the northern tip, with a few shacks for grilled fish and coconuts.', center: [121.9122, 11.9947], radiusKm: 0.4, wiki: ['Puka Shell Beach'], categories: ['beaches'] },
  { id: 'bor-ilig-iligan', level: 'spot', townId: 'bor-north', name: 'Ilig-Iligan Beach', blurb: 'A tiny, sheltered cove with rocks and caves on the north-east coast.', center: [121.9253, 11.9932], radiusKm: 0.15, categories: ['beaches'] },
  { id: 'bor-luho', level: 'spot', townId: 'bor-north', name: 'Mount Luho View Deck', blurb: 'The highest point of Boracay, with a lookout tower over the whole island.', center: [121.9288, 11.9769], radiusKm: 0.15, categories: ['viewpoints'] },
  // South-east islets
  { id: 'bor-crystal-cove', level: 'spot', townId: 'bor-islets', name: 'Crystal Cove', blurb: 'A private islet with garden paths, two little coves and a sea cave; an entrance fee applies.', center: [121.9582, 11.9448], radiusKm: 0.2, categories: ['beaches', 'viewpoints'] },
  { id: 'bor-crocodile', level: 'spot', townId: 'bor-islets', name: 'Crocodile Island', blurb: 'A rocky islet shaped like a crocodile, ringed by coral: a regular snorkelling stop.', center: [121.9515, 11.9498], radiusKm: 0.15, categories: ['activities'] },
  { id: 'bor-tambisaan', level: 'spot', townId: 'bor-islets', name: 'Tambisaan Beach', blurb: 'A small, calm local beach on the south-east coast with good snorkelling off the shore; also a back-up jetty when the sea is rough.', center: [121.9470, 11.9499], radiusKm: 0.2, categories: ['beaches', 'activities'] },
  // Caticlan
  { id: 'bor-jetty', level: 'spot', townId: 'bor-caticlan', name: 'Caticlan Jetty Port', blurb: 'Pay the terminal and environmental fees, buy the boat ticket, and you’re across in about 15 minutes.', center: [121.9502, 11.9279], radiusKm: 0.15, categories: ['activities'] },
  { id: 'bor-ariels', level: 'spot', townId: 'bor-caticlan', name: 'Ariel’s Point', blurb: 'A cliff-jumping and snorkelling spot on the coast of Buruanga, reached by a day boat from Boracay.', center: [121.8778, 11.8649], radiusKm: 0.3, categories: ['activities', 'beaches'] },
];

export const BORACAY_ZONES: Zone[] = [...BORACAY_TOWNS, ...BORACAY_SPOTS];
