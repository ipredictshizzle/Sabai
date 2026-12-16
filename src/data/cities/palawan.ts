// Palawan: El Nido and the Bacuit Bay islands, and Coron in the Calamianes to the north-east.
// Areas (level 1) and spots (level 2). Coordinates checked against Mapbox search (WGS84).
// Cannabis and all other drugs: illegal in the Philippines with very severe penalties, so nothing is listed here.

import { NO_CANNABIS, type Zone } from '../phuketZones';

const ISLANDS: Zone['categories'] = ['beaches', 'activities', 'viewpoints'];

export const PALAWAN_TOWNS: Zone[] = [
  { id: 'pal-el-nido', level: 'town', name: 'El Nido town', emoji: '⛵', vibes: ['Boat tours', 'Limestone cliffs', 'Beach bars'], blurb: 'A small, busy town squeezed between Taraw Cliff and Bacuit Bay. Every morning the island-hopping boats leave from its beach; at night the bars and seafood grills fill up.', center: [119.3900, 11.1795], radiusKm: 0.8, wiki: ['El Nido, Palawan'], categories: NO_CANNABIS, pinAnchor: 'right' },
  { id: 'pal-corong', level: 'town', name: 'Corong-Corong & Las Cabanas', emoji: '🌅', vibes: ['Sunsets', 'Quieter', 'Resorts'], blurb: 'The calmer coast just south of town, with sunset bars, small resorts and the long sandy beaches of Las Cabanas and Marimegmeg.', center: [119.3960, 11.1550], radiusKm: 1.6, wiki: ['El Nido, Palawan'], categories: NO_CANNABIS, pinAnchor: 'right' },
  { id: 'pal-bacuit', level: 'town', name: 'Bacuit Bay islands', emoji: '🏝️', vibes: ['Lagoons', 'Snorkelling', 'Tours A–D'], blurb: 'Dozens of limestone islands with hidden lagoons, white-sand coves and coral gardens, visited on El Nido’s numbered boat tours.', center: [119.3300, 11.1600], radiusKm: 5, wiki: ['Bacuit Bay', 'Miniloc Island'], categories: ISLANDS, pinAnchor: 'left' },
  { id: 'pal-north', level: 'town', name: 'Nacpan, Lio & the north', emoji: '🏄', vibes: ['Long beaches', 'Surf', 'Rural'], blurb: 'Wide empty beaches north of town, reached by tricycle or scooter: Lio by the little airport, the twin beaches of Nacpan and surfy Duli.', center: [119.4350, 11.2750], radiusKm: 6, wiki: ['Nacpan Beach'], categories: NO_CANNABIS, pinAnchor: 'top' },
  { id: 'pal-coron', level: 'town', name: 'Coron town', emoji: '⚓', vibes: ['Wreck diving', 'Hot springs', 'Hilltop sunsets'], blurb: 'The harbour town on Busuanga Island and base for Coron’s lagoons and its famous Second World War wrecks, with a lookout hill above it.', center: [120.2050, 11.9985], radiusKm: 1.5, wiki: ['Coron, Palawan'], categories: NO_CANNABIS, pinAnchor: 'right' },
  { id: 'pal-coron-island', level: 'town', name: 'Coron Island & lagoons', emoji: '🛶', vibes: ['Clear lakes', 'Limestone', 'Snorkelling'], blurb: 'The jagged limestone island across the channel, ancestral land of the Tagbanwa people, with crystal-clear lakes, lagoons and coral gardens all around.', center: [120.2150, 11.9550], radiusKm: 4, wiki: ['Coron Island', 'Kayangan Lake'], categories: ISLANDS, pinAnchor: 'bottom' },
];

export const PALAWAN_SPOTS: Zone[] = [
  // El Nido town
  { id: 'pal-town-beach', level: 'spot', townId: 'pal-el-nido', name: 'El Nido Beach', blurb: 'The town beach where the tour boats line up each morning, with bars and grills along the sand by night.', center: [119.3904, 11.1811], radiusKm: 0.3, categories: ['beaches', 'nightlife', 'food', 'activities'] },
  { id: 'pal-taraw', level: 'spot', townId: 'pal-el-nido', name: 'Taraw Cliff & Canopy Walk', blurb: 'The sharp limestone wall behind town. A guided via-ferrata canopy walk climbs up to hanging bridges and a lookout over the bay.', center: [119.3895, 11.1785], radiusKm: 0.2, categories: ['viewpoints', 'activities'] },
  // Corong-Corong & Las Cabanas
  { id: 'pal-corong-corong', level: 'spot', townId: 'pal-corong', name: 'Corong-Corong', blurb: 'A strip of sunset bars, cafés and small resorts facing the islands, 10 minutes by tricycle from town.', center: [119.3980, 11.1650], radiusKm: 0.4, categories: ['nightlife', 'food', 'viewpoints'] },
  { id: 'pal-las-cabanas', level: 'spot', townId: 'pal-corong', name: 'Las Cabanas & Marimegmeg', blurb: 'El Nido’s favourite sunset beach, with beach bars and a zipline over to Depeldet Island.', center: [119.3955, 11.1458], radiusKm: 0.4, categories: ['beaches', 'viewpoints', 'nightlife'] },
  // Bacuit Bay islands
  { id: 'pal-big-lagoon', level: 'spot', townId: 'pal-bacuit', name: 'Big & Small Lagoons, Miniloc', blurb: 'Emerald lagoons walled in by limestone, explored by kayak on Tour A. Visitor numbers are capped each day.', center: [119.3212, 11.1555], radiusKm: 0.4, wiki: ['Miniloc Island'], categories: ['activities', 'viewpoints'] },
  { id: 'pal-secret-lagoon', level: 'spot', townId: 'pal-bacuit', name: 'Secret Lagoon', blurb: 'A small lagoon behind a hole in the rock: you squeeze through and find yourself inside the cliffs.', center: [119.3127, 11.1455], radiusKm: 0.15, categories: ['activities'] },
  { id: 'pal-helicopter', level: 'spot', townId: 'pal-bacuit', name: 'Helicopter Island', blurb: 'Dilumacad Island, named for its shape, with a long white beach and good snorkelling. A stop on Tour C.', center: [119.3392, 11.1976], radiusKm: 0.4, categories: ['beaches', 'activities'] },
  { id: 'pal-matinloc', level: 'spot', townId: 'pal-bacuit', name: 'Matinloc: Hidden & Secret Beaches', blurb: 'The long outer island of Tour C, with an abandoned shrine, a viewpoint, and coves only reached by swimming through rocks.', center: [119.2753, 11.2027], radiusKm: 1.0, categories: ['beaches', 'viewpoints', 'activities'] },
  { id: 'pal-snake', level: 'spot', townId: 'pal-bacuit', name: 'Snake Island', blurb: 'A winding sandbar that appears at low tide, with a hilltop view over it. A stop on Tour B.', center: [119.3396, 11.0936], radiusKm: 0.3, categories: ['beaches', 'viewpoints'] },
  { id: 'pal-cadlao', level: 'spot', townId: 'pal-bacuit', name: 'Cadlao Lagoon & Paradise Beach', blurb: 'The big island right in front of town: a quiet lagoon and a white-sand beach, both on the short Tour D.', center: [119.3550, 11.2050], radiusKm: 1.2, categories: ['beaches', 'activities'] },
  // Nacpan, Lio & the north
  { id: 'pal-lio', level: 'spot', townId: 'pal-north', name: 'Lio Beach', blurb: 'A long, calm beach in a new eco-town by El Nido’s little airport, with cafés and shallow swimming water.', center: [119.4163, 11.2087], radiusKm: 0.6, categories: ['beaches', 'food'] },
  { id: 'pal-nacpan', level: 'spot', townId: 'pal-north', name: 'Nacpan Beach', blurb: 'Four kilometres of golden sand and coconut palms, about 40 minutes north of town. Climb the hill at the south end for the view of the twin beaches.', center: [119.4278, 11.3212], radiusKm: 1.2, wiki: ['Nacpan Beach'], categories: ['beaches', 'viewpoints', 'food'] },
  { id: 'pal-duli', level: 'spot', townId: 'pal-north', name: 'Duli Beach', blurb: 'A wild, wave-washed beach where El Nido’s surfers go from about November to March. Rough road; check for swimming conditions.', center: [119.4611, 11.3506], radiusKm: 0.6, categories: ['beaches', 'fitness'] },
  // Coron town
  { id: 'pal-tapyas', level: 'spot', townId: 'pal-coron', name: 'Mount Tapyas', blurb: 'About 700 steps up to a big cross and a 360° view over the town, the bay and the islands. Go at sunset.', center: [120.2037, 12.0050], radiusKm: 0.15, categories: ['viewpoints'] },
  { id: 'pal-maquinit', level: 'spot', townId: 'pal-coron', name: 'Maquinit Hot Spring', blurb: 'Hot saltwater pools in the mangroves, a short tricycle ride from town. Lovely after a day of diving, best after dark.', center: [120.2281, 11.9918], radiusKm: 0.1, categories: ['activities'] },
  // Coron Island & lagoons
  { id: 'pal-kayangan', level: 'spot', townId: 'pal-coron-island', name: 'Kayangan Lake', blurb: 'A clear freshwater lake among limestone pinnacles. The viewpoint on the walk up is the most photographed in Coron.', center: [120.2235, 11.9534], radiusKm: 0.25, wiki: ['Kayangan Lake'], categories: ['viewpoints', 'activities'] },
  { id: 'pal-twin-lagoon', level: 'spot', townId: 'pal-coron-island', name: 'Twin Lagoon', blurb: 'Two lagoons joined by a gap in the rock: swim through at low tide, or climb the ladder over it at high tide. Warm and cold water layers mix here.', center: [120.2097, 11.9476], radiusKm: 0.2, categories: ['activities', 'viewpoints'] },
  { id: 'pal-barracuda', level: 'spot', townId: 'pal-coron-island', name: 'Barracuda Lake', blurb: 'A volcanic-looking lake where divers and snorkellers feel the water suddenly turn hot below the surface.', center: [120.2167, 11.9551], radiusKm: 0.2, wiki: ['Barracuda Lake'], categories: ['activities'] },
  { id: 'pal-siete', level: 'spot', townId: 'pal-coron-island', name: 'Siete Pecados', blurb: 'A marine park of seven little islets just off Coron town, with shallow coral, fish and sometimes turtles.', center: [120.2306, 11.9831], radiusKm: 0.3, categories: ['activities', 'beaches'] },
  { id: 'pal-banul', level: 'spot', townId: 'pal-coron-island', name: 'Banul Beach', blurb: 'A white beach in a cove on Coron Island, the usual lunch stop on lagoon tours.', center: [120.1931, 11.9503], radiusKm: 0.15, categories: ['beaches'] },
  { id: 'pal-malcapuya', level: 'spot', townId: 'pal-coron-island', name: 'Malcapuya & Banana Island', blurb: 'Postcard beaches with clear water about an hour south by boat, visited on the “island escapade” tours.', center: [120.1200, 11.7820], radiusKm: 1.5, categories: ['beaches', 'activities'] },
];

export const PALAWAN_ZONES: Zone[] = [...PALAWAN_TOWNS, ...PALAWAN_SPOTS];
