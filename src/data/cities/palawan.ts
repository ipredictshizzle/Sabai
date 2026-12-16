// Palawan: El Nido with the Bacuit Bay islands, and Coron (Busuanga and Coron Island) in the Calamianes,
// about 4 hours north-east by fast ferry. Two separate cities on Sabai.
// Areas (level 1) and spots (level 2). Coordinates checked against Mapbox search (WGS84).
// Cannabis and all other drugs: illegal in the Philippines with very severe penalties, so nothing is listed here.

import { NO_CANNABIS, type Zone } from '../phuketZones';

const ISLANDS: Zone['categories'] = ['beaches', 'activities', 'viewpoints'];

export const ELNIDO_TOWNS: Zone[] = [
  { id: 'pal-el-nido', level: 'town', name: 'El Nido town', emoji: '⛵', vibes: ['Boat tours', 'Limestone cliffs', 'Beach bars'], blurb: 'A small, busy town squeezed between Taraw Cliff and Bacuit Bay. Every morning the island-hopping boats leave from its beach; at night the bars and seafood grills fill up.', center: [119.3900, 11.1795], radiusKm: 0.8, wiki: ['El Nido, Palawan'], categories: NO_CANNABIS, pinAnchor: 'right' },
  { id: 'pal-corong', level: 'town', name: 'Corong-Corong & Las Cabanas', emoji: '🌅', vibes: ['Sunsets', 'Quieter', 'Resorts'], blurb: 'The calmer coast just south of town, with sunset bars, small resorts and the long sandy beaches of Las Cabanas and Marimegmeg.', center: [119.3960, 11.1550], radiusKm: 1.6, wiki: ['El Nido, Palawan'], categories: NO_CANNABIS, pinAnchor: 'right' },
  { id: 'pal-bacuit', level: 'town', name: 'Bacuit Bay islands', emoji: '🏝️', vibes: ['Lagoons', 'Snorkelling', 'Tours A–D'], blurb: 'Dozens of limestone islands with hidden lagoons, white-sand coves and coral gardens, visited on El Nido’s numbered boat tours.', center: [119.3300, 11.1600], radiusKm: 5, wiki: ['Bacuit Bay', 'Miniloc Island'], categories: ISLANDS, pinAnchor: 'left' },
  { id: 'pal-north', level: 'town', name: 'Nacpan, Lio & the north', emoji: '🏄', vibes: ['Long beaches', 'Surf', 'Rural'], blurb: 'Wide empty beaches north of town, reached by tricycle or scooter: Lio by the little airport, the twin beaches of Nacpan and surfy Duli.', center: [119.4350, 11.2750], radiusKm: 6, wiki: ['Nacpan Beach'], categories: NO_CANNABIS, pinAnchor: 'top' },
];

export const ELNIDO_SPOTS: Zone[] = [
  // El Nido town
  { id: 'pal-town-beach', level: 'spot', townId: 'pal-el-nido', name: 'El Nido Beach', blurb: 'The town beach where the tour boats line up each morning, with bars and grills along the sand by night.', center: [119.3904, 11.1811], radiusKm: 0.3, categories: ['beaches', 'nightlife', 'food', 'activities'] },
  { id: 'pal-taraw', level: 'spot', townId: 'pal-el-nido', name: 'Taraw Cliff & Canopy Walk', blurb: 'The sharp limestone wall behind town. A guided via-ferrata canopy walk climbs up to hanging bridges and a lookout over the bay.', center: [119.3895, 11.1785], radiusKm: 0.2, categories: ['viewpoints', 'activities'] },
  { id: 'pal-caalan', level: 'spot', townId: 'pal-el-nido', name: 'Caalan Beach', blurb: 'A quiet stretch of sand a short walk north of the town centre, good for sunset away from the boats.', center: [119.3959, 11.1901], radiusKm: 0.25, categories: ['beaches', 'viewpoints'] },
  // Corong-Corong & Las Cabanas
  { id: 'pal-corong-corong', level: 'spot', townId: 'pal-corong', name: 'Corong-Corong', blurb: 'A strip of sunset bars, cafés and small resorts facing the islands, 10 minutes by tricycle from town.', center: [119.3980, 11.1650], radiusKm: 0.4, categories: ['nightlife', 'food', 'viewpoints'] },
  { id: 'pal-las-cabanas', level: 'spot', townId: 'pal-corong', name: 'Las Cabanas & Marimegmeg', blurb: 'El Nido’s favourite sunset beach, with beach bars and a zipline over to Depeldet Island.', center: [119.3955, 11.1458], radiusKm: 0.4, categories: ['beaches', 'viewpoints', 'nightlife'] },
  { id: 'pal-dolarog', level: 'spot', townId: 'pal-corong', name: 'Dolarog Beach', blurb: 'A small, calm beach south of Las Cabanas, looking out at the islands; reached by a dirt road through a resort area.', center: [119.3987, 11.1345], radiusKm: 0.25, categories: ['beaches', 'viewpoints'] },
  // Bacuit Bay islands
  { id: 'pal-big-lagoon', level: 'spot', townId: 'pal-bacuit', name: 'Big & Small Lagoons, Miniloc', blurb: 'Emerald lagoons walled in by limestone, explored by kayak on Tour A. Visitor numbers are capped each day.', center: [119.3212, 11.1555], radiusKm: 0.4, wiki: ['Miniloc Island'], categories: ['activities', 'viewpoints'] },
  { id: 'pal-secret-lagoon', level: 'spot', townId: 'pal-bacuit', name: 'Secret Lagoon', blurb: 'A small lagoon behind a hole in the rock: you squeeze through and find yourself inside the cliffs.', center: [119.3127, 11.1455], radiusKm: 0.15, categories: ['activities'] },
  { id: 'pal-helicopter', level: 'spot', townId: 'pal-bacuit', name: 'Helicopter Island', blurb: 'Dilumacad Island, named for its shape, with a long white beach and good snorkelling. A stop on Tour C.', center: [119.3392, 11.1976], radiusKm: 0.4, categories: ['beaches', 'activities'] },
  { id: 'pal-matinloc', level: 'spot', townId: 'pal-bacuit', name: 'Matinloc: Hidden & Secret Beaches', blurb: 'The long outer island of Tour C, with an abandoned shrine, a viewpoint, and coves only reached by swimming through rocks.', center: [119.2753, 11.2027], radiusKm: 1.0, categories: ['beaches', 'viewpoints', 'activities'] },
  { id: 'pal-snake', level: 'spot', townId: 'pal-bacuit', name: 'Snake Island', blurb: 'A winding sandbar that appears at low tide, with a hilltop view over it. A stop on Tour B.', center: [119.3396, 11.0936], radiusKm: 0.3, categories: ['beaches', 'viewpoints'] },
  { id: 'pal-cadlao', level: 'spot', townId: 'pal-bacuit', name: 'Cadlao Lagoon & Paradise Beach', blurb: 'The big island right in front of town: a quiet lagoon and a white-sand beach, both on the short Tour D.', center: [119.3550, 11.2050], radiusKm: 1.2, categories: ['beaches', 'activities'] },
  { id: 'pal-shimizu', level: 'spot', townId: 'pal-bacuit', name: 'Shimizu Island', blurb: 'A tiny island with a beach between limestone walls, the lunch stop on Tour A, with good snorkelling off the rocks.', center: [119.3186, 11.1389], radiusKm: 0.2, categories: ['beaches', 'activities'] },
  { id: 'pal-entalula', level: 'spot', townId: 'pal-bacuit', name: 'Entalula Island', blurb: 'A long white beach under a sheer cliff, often the lunch stop on Tour B.', center: [119.3330, 11.1289], radiusKm: 0.3, categories: ['beaches'] },
  { id: 'pal-pinagbuyutan', level: 'spot', townId: 'pal-bacuit', name: 'Pinagbuyutan Island', blurb: 'A tall, steep limestone island with a pretty beach at its foot, south of Corong-Corong.', center: [119.3925, 11.1226], radiusKm: 0.3, categories: ['beaches', 'viewpoints'] },
  { id: 'pal-cudugnon', level: 'spot', townId: 'pal-bacuit', name: 'Cudugnon Cave', blurb: 'A cave where archaeological finds were made, entered through a small opening into a big chamber.', center: [119.3527, 11.0846], radiusKm: 0.1, categories: ['activities'] },
  // Nacpan, Lio & the north
  { id: 'pal-lio', level: 'spot', townId: 'pal-north', name: 'Lio Beach', blurb: 'A long, calm beach in a new eco-town by El Nido’s little airport, with cafés and shallow swimming water.', center: [119.4163, 11.2087], radiusKm: 0.6, categories: ['beaches', 'food'] },
  { id: 'pal-nacpan', level: 'spot', townId: 'pal-north', name: 'Nacpan Beach', blurb: 'Four kilometres of golden sand and coconut palms, about 40 minutes north of town. Climb the hill at the south end for the view of the twin beaches.', center: [119.4278, 11.3212], radiusKm: 1.2, wiki: ['Nacpan Beach'], categories: ['beaches', 'viewpoints', 'food'] },
  { id: 'pal-duli', level: 'spot', townId: 'pal-north', name: 'Duli Beach', blurb: 'A wild, wave-washed beach where El Nido’s surfers go from about November to March. Rough road; check for swimming conditions.', center: [119.4611, 11.3506], radiusKm: 0.6, categories: ['beaches', 'fitness'] },
  { id: 'pal-bucana', level: 'spot', townId: 'pal-north', name: 'Bucana Beach', blurb: 'A long, empty beach east of Nacpan, often with nobody else on it.', center: [119.4512, 11.3322], radiusKm: 0.6, categories: ['beaches'] },
];

export const ELNIDO_ZONES: Zone[] = [...ELNIDO_TOWNS, ...ELNIDO_SPOTS];

export const CORON_TOWNS: Zone[] = [
  { id: 'pal-coron', level: 'town', name: 'Coron town', emoji: '⚓', vibes: ['Wreck diving', 'Hot springs', 'Hilltop sunsets'], blurb: 'The harbour town on Busuanga Island and base for Coron’s lagoons and its famous Second World War wrecks, with a lookout hill above it.', center: [120.2050, 11.9985], radiusKm: 1.5, wiki: ['Coron, Palawan'], categories: NO_CANNABIS, pinAnchor: 'right' },
  { id: 'pal-coron-island', level: 'town', name: 'Coron Island & lagoons', emoji: '🛶', vibes: ['Clear lakes', 'Limestone', 'Snorkelling'], blurb: 'The jagged limestone island across the channel, ancestral land of the Tagbanwa people, with crystal-clear lakes, lagoons and coral gardens all around.', center: [120.2150, 11.9550], radiusKm: 4, wiki: ['Coron Island', 'Kayangan Lake'], categories: ISLANDS, pinAnchor: 'bottom' },
  { id: 'cor-wrecks', level: 'town', name: 'Coron Bay wrecks', emoji: '🚢', vibes: ['Wreck diving', 'History', 'Deep water'], blurb: 'The sheltered waters west of Coron town, where a Japanese supply fleet was sunk in an air raid in September 1944. Now among the world’s best wreck dives.', center: [120.0300, 11.9900], radiusKm: 5, wiki: ['Coron Bay'], categories: ['activities'], pinAnchor: 'left' },
  { id: 'cor-south', level: 'town', name: 'Southern islands', emoji: '🏝️', vibes: ['White sand', 'Clear water', 'Day trips'], blurb: 'Small islands of white sand and coral about an hour south by boat: Malcapuya, Banana Island, Bulog Dos and Ditaytayan.', center: [120.1250, 11.7650], radiusKm: 4, categories: ISLANDS, pinAnchor: 'bottom' },
  { id: 'cor-busuanga', level: 'town', name: 'Busuanga & Calauit', emoji: '🦒', vibes: ['Safari', 'Waterfalls', 'Remote'], blurb: 'The wild north-west of Busuanga Island, with giraffes and zebras on Calauit, waterfalls and the caves and beaches of Black Island.', center: [119.9200, 12.1800], radiusKm: 12, wiki: ['Busuanga Island', 'Calauit Safari Park'], categories: ['activities', 'viewpoints', 'beaches'], pinAnchor: 'top' },
];

export const CORON_SPOTS: Zone[] = [
  // Coron town
  { id: 'pal-tapyas', level: 'spot', townId: 'pal-coron', name: 'Mount Tapyas', blurb: 'About 700 steps up to a big cross and a 360° view over the town, the bay and the islands. Go at sunset.', center: [120.2037, 12.0050], radiusKm: 0.15, categories: ['viewpoints'] },
  { id: 'pal-maquinit', level: 'spot', townId: 'pal-coron', name: 'Maquinit Hot Spring', blurb: 'Hot saltwater pools in the mangroves, a short tricycle ride from town. Lovely after a day of diving, best after dark.', center: [120.2281, 11.9918], radiusKm: 0.1, categories: ['activities'] },
  { id: 'cor-market', level: 'spot', townId: 'pal-coron', name: 'Coron Central Market', blurb: 'The town market by the harbour: fish, fruit and Palawan cashews, with simple eateries around it.', center: [120.2056, 11.9952], radiusKm: 0.1, categories: ['food'] },
  { id: 'cor-cyc', level: 'spot', townId: 'pal-coron', name: 'CYC Beach', blurb: 'A small island beach with mangroves and seagrass, a 15-minute boat ride from town: easy snorkelling over seagrass and coral.', center: [120.1802, 11.9636], radiusKm: 0.2, categories: ['beaches', 'activities'] },
  // Coron Island & lagoons
  { id: 'pal-kayangan', level: 'spot', townId: 'pal-coron-island', name: 'Kayangan Lake', blurb: 'A clear freshwater lake among limestone pinnacles. The viewpoint on the walk up is the most photographed in Coron.', center: [120.2235, 11.9534], radiusKm: 0.25, wiki: ['Kayangan Lake'], categories: ['viewpoints', 'activities'] },
  { id: 'pal-twin-lagoon', level: 'spot', townId: 'pal-coron-island', name: 'Twin Lagoon', blurb: 'Two lagoons joined by a gap in the rock: swim through at low tide, or climb the ladder over it at high tide. Warm and cold water layers mix here.', center: [120.2097, 11.9476], radiusKm: 0.2, categories: ['activities', 'viewpoints'] },
  { id: 'pal-barracuda', level: 'spot', townId: 'pal-coron-island', name: 'Barracuda Lake', blurb: 'A volcanic-looking lake where divers and snorkellers feel the water suddenly turn hot below the surface.', center: [120.2167, 11.9551], radiusKm: 0.2, wiki: ['Barracuda Lake'], categories: ['activities'] },
  { id: 'pal-siete', level: 'spot', townId: 'pal-coron-island', name: 'Siete Pecados', blurb: 'A marine park of seven little islets just off Coron town, with shallow coral, fish and sometimes turtles.', center: [120.2306, 11.9831], radiusKm: 0.3, categories: ['activities', 'beaches'] },
  { id: 'pal-banul', level: 'spot', townId: 'pal-coron-island', name: 'Banul Beach', blurb: 'A white beach in a cove on Coron Island, the usual lunch stop on lagoon tours.', center: [120.1931, 11.9503], radiusKm: 0.15, categories: ['beaches'] },
  { id: 'cor-atwayan', level: 'spot', townId: 'pal-coron-island', name: 'Atwayan Beach', blurb: 'A white beach with a coral reef just off it, on the south-west tip of Coron Island.', center: [120.1936, 11.9363], radiusKm: 0.2, categories: ['beaches', 'activities'] },
  { id: 'cor-skeleton', level: 'spot', townId: 'pal-coron-island', name: 'Skeleton Wreck', blurb: 'The broken frame of a small ship in shallow, clear water: a wreck snorkellers can see without diving.', center: [120.1918, 11.9412], radiusKm: 0.1, categories: ['activities'] },
  { id: 'cor-coral-garden', level: 'spot', townId: 'pal-coron-island', name: 'Coral Garden', blurb: 'A shallow reef of hard and soft corals off Coron Island, a regular snorkelling stop on the lagoon tours.', center: [120.1932, 11.9538], radiusKm: 0.2, categories: ['activities'] },
  { id: 'pal-malcapuya', level: 'spot', townId: 'cor-south', name: 'Malcapuya Island', blurb: 'A postcard beach with powdery sand and clear water, the main stop on the “island escapade” tours.', center: [120.1149, 11.7913], radiusKm: 0.6, categories: ['beaches', 'activities'] },
  { id: 'cor-banana', level: 'spot', townId: 'cor-south', name: 'Banana Island', blurb: 'A small island with a coral beach, huts and good snorkelling, often the lunch stop.', center: [120.1267, 11.7709], radiusKm: 0.3, categories: ['beaches', 'activities'] },
  { id: 'cor-bulog-dos', level: 'spot', townId: 'cor-south', name: 'Bulog Dos', blurb: 'A tiny island with a sandbar that appears at low tide.', center: [120.1347, 11.7813], radiusKm: 0.2, categories: ['beaches'] },
  { id: 'cor-ditaytayan', level: 'spot', townId: 'cor-south', name: 'Ditaytayan Island', blurb: 'A long sandbar island with turtles grazing in the seagrass offshore.', center: [120.1055, 11.7296], radiusKm: 0.4, categories: ['beaches', 'activities'] },
  // Coron Bay wrecks
  { id: 'cor-okikawa', level: 'spot', townId: 'cor-wrecks', name: 'Okikawa Maru', blurb: 'A 160-metre Japanese tanker lying at 10–26 m, one of the biggest and most popular wreck dives.', center: [119.9698, 12.0178], radiusKm: 0.2, categories: ['activities'] },
  { id: 'cor-lusong', level: 'spot', townId: 'cor-wrecks', name: 'Lusong Gunboat', blurb: 'A small wreck so shallow its stern breaks the surface at low tide; good for snorkellers and beginner divers.', center: [120.0247, 11.9707], radiusKm: 0.1, categories: ['activities'] },
  // Busuanga & Calauit
  { id: 'cor-calauit', level: 'spot', townId: 'cor-busuanga', name: 'Calauit Safari Park', blurb: 'An island wildlife reserve where giraffes and zebras brought from Kenya in the 1970s roam with the endemic Calamian deer.', center: [119.9000, 12.3000], radiusKm: 1.5, wiki: ['Calauit Safari Park'], categories: ['activities'] },
  { id: 'cor-black-island', level: 'spot', townId: 'cor-busuanga', name: 'Black Island', blurb: 'Dark limestone cliffs over white sand, with caves to explore, a long boat ride north-west of Busuanga.', center: [119.8193, 12.1587], radiusKm: 0.6, categories: ['beaches', 'viewpoints'] },
  { id: 'cor-concepcion', level: 'spot', townId: 'cor-busuanga', name: 'Concepcion Falls', blurb: 'A jungle waterfall with a swimming pool, near the village of Concepcion in the west of Busuanga.', center: [119.9766, 12.0558], radiusKm: 0.15, categories: ['viewpoints'] },
];

export const CORON_ZONES: Zone[] = [...CORON_TOWNS, ...CORON_SPOTS];
