// Manuel Antonio & Quepos: the national park and its beaches, the hill road of hotels and sunset bars, Playa Espadilla
// and Quepos with its marina, with the Damas Island mangroves close by and Dominical, Nauyaca and Uvita's Whale's Tail
// further south (kept off-screen on arrival by the region's frameKm).
// Coordinates checked against Mapbox search (WGS84).
// Cannabis: there is no legal sale of cannabis to tourists in Costa Rica, so nothing of the kind is listed here.

import { NO_CANNABIS, type Zone } from '../phuketZones';

export const MANUELANTONIO_TOWNS: Zone[] = [
  { id: 'ma-park', level: 'town', name: 'Manuel Antonio National Park', emoji: '🦥', vibes: ['Sloths & monkeys', 'White beaches', 'Short trails'], blurb: 'A small, very popular national park where rainforest meets white-sand coves. Sloths, capuchin and squirrel monkeys and iguanas are seen on almost every visit. Closed on Tuesdays.', center: [-84.142, 9.383], radiusKm: 1.0, wiki: ['Manuel Antonio National Park'], categories: NO_CANNABIS, pinAnchor: 'bottom' },
  { id: 'ma-espadilla', level: 'town', name: 'Playa Espadilla', emoji: '🏖️', vibes: ['Public beach', 'Surf lessons', 'Sunsets'], blurb: 'The long public beach just outside the park gate, with surf schools, parasailing, beach bars and big sunsets. Rip currents are common: swim near the lifeguards.', center: [-84.1542, 9.3942], radiusKm: 0.6, categories: NO_CANNABIS, pinAnchor: 'left' },
  { id: 'ma-hill', level: 'town', name: 'Manuel Antonio hill', emoji: '🌅', vibes: ['Ocean views', 'Sunset bars', 'Hotels'], blurb: 'The winding road between Quepos and the park, lined with hotels, restaurants and bars on the ridge, many with sweeping views of the Pacific.', center: [-84.158, 9.405], radiusKm: 1.0, categories: NO_CANNABIS, pinAnchor: 'right' },
  { id: 'ma-quepos', level: 'town', name: 'Quepos', emoji: '⚓', vibes: ['Fishing town', 'Marina', 'Local sodas'], blurb: 'The working town at the bottom of the hill: cheaper sodas and hotels, a Saturday farmers’ market, the seafront and the Pez Vela marina for sportfishing and boat trips.', center: [-84.1627, 9.4316], radiusKm: 0.8, wiki: ['Quepos'], categories: NO_CANNABIS, pinAnchor: 'top' },
  { id: 'ma-damas', level: 'town', name: 'Damas Island mangroves', emoji: '🛶', vibes: ['Mangroves', 'Kayaks', 'Wildlife'], blurb: 'A maze of mangrove channels north-west of Quepos, explored by boat or kayak, with monkeys, crabs, herons and the odd caiman.', center: [-84.2028, 9.4543], radiusKm: 1.5, categories: NO_CANNABIS, pinAnchor: 'left' },
  { id: 'ma-dominical', level: 'town', name: 'Dominical', emoji: '🏄', vibes: ['Surf town', 'Laid-back', 'Waterfalls'], blurb: 'A barefoot surf village about 45 minutes south, with strong beach breaks, and the twin Nauyaca waterfalls in the hills behind.', center: [-83.8646, 9.2517], radiusKm: 1.2, wiki: ['Dominical'], categories: NO_CANNABIS, pinAnchor: 'top' },
  { id: 'ma-uvita', level: 'town', name: 'Uvita & the Whale’s Tail', emoji: '🐋', vibes: ['Whale’s Tail', 'Whales', 'Marine park'], blurb: 'The Marino Ballena National Park, famous for a sandbar shaped like a whale’s tail at low tide, and humpback whales offshore in the seasons.', center: [-83.7483, 9.155], radiusKm: 2.0, wiki: ['Ballena Marine National Park'], categories: NO_CANNABIS, pinAnchor: 'bottom' },
];

export const MANUELANTONIO_SPOTS: Zone[] = [
  // Manuel Antonio National Park
  { id: 'ma-park-entrance', level: 'spot', townId: 'ma-park', name: 'Park entrance', blurb: 'The main gate at the end of the road. Tickets are only sold online; bags are checked at the door.', center: [-84.145, 9.39], radiusKm: 0.1, categories: ['activities'] },
  { id: 'ma-playa-ma', level: 'spot', townId: 'ma-park', name: 'Playa Manuel Antonio', blurb: 'The park’s most beautiful beach: a calm, clear cove with white sand, often good for swimming and a little snorkelling.', center: [-84.1405, 9.3812], radiusKm: 0.25, categories: ['beaches'] },
  { id: 'ma-espadilla-sur', level: 'spot', townId: 'ma-park', name: 'Playa Espadilla Sur', blurb: 'A long, quiet beach on the other side of the Punta Catedral tombolo, with shade under the trees.', center: [-84.1461, 9.3835], radiusKm: 0.3, categories: ['beaches'] },
  { id: 'ma-punta-catedral', level: 'spot', townId: 'ma-park', name: 'Punta Catedral', blurb: 'A forested headland, once an island, with a loop trail and lookouts over the sea.', center: [-84.144, 9.378], radiusKm: 0.3, categories: ['viewpoints'] },
  // Playa Espadilla
  { id: 'ma-espadilla-beach', level: 'spot', townId: 'ma-espadilla', name: 'Espadilla beach', blurb: 'The free public beach: sunbeds and umbrellas for hire, surf lessons and lifeguard towers.', center: [-84.1542, 9.3942], radiusKm: 0.4, categories: ['beaches', 'activities', 'food'] },
  { id: 'ma-biesanz', level: 'spot', townId: 'ma-espadilla', name: 'Playa Biesanz', blurb: 'A small, sheltered cove down a short forest path, calm enough for snorkelling and kayaks on most days.', center: [-84.1682, 9.4006], radiusKm: 0.15, categories: ['beaches'] },
  // Manuel Antonio hill
  { id: 'ma-el-avion', level: 'spot', townId: 'ma-hill', name: 'El Avión', blurb: 'A bar and restaurant built around a 1950s cargo plane, with sunset views over the coast.', center: [-84.1532, 9.4022], radiusKm: 0.08, categories: ['nightlife', 'food', 'viewpoints'] },
  { id: 'ma-ronnys', level: 'spot', townId: 'ma-hill', name: 'Ronny’s Place', blurb: 'A restaurant at the end of a dirt road on a cliff, with one of the best sunset views in the area.', center: [-84.1582, 9.4113], radiusKm: 0.08, categories: ['food', 'viewpoints', 'nightlife'] },
  // Quepos
  { id: 'ma-marina', level: 'spot', townId: 'ma-quepos', name: 'Marina Pez Vela', blurb: 'The marina for sportfishing and catamaran trips, with restaurants and a seafront walk.', center: [-84.1675, 9.4262], radiusKm: 0.25, categories: ['activities', 'food', 'nightlife'] },
  { id: 'ma-malecon', level: 'spot', townId: 'ma-quepos', name: 'Quepos seafront', blurb: 'The seawall promenade, busy in the evening, with sodas and a local feel in the streets behind.', center: [-84.163, 9.4305], radiusKm: 0.25, categories: ['food', 'viewpoints'] },
  // Damas Island
  { id: 'ma-damas-channels', level: 'spot', townId: 'ma-damas', name: 'Damas Island channels', blurb: 'The tidal mangrove channels where kayak and boat tours go, best on a rising tide.', center: [-84.2028, 9.4543], radiusKm: 0.6, categories: ['activities'] },
  // Dominical
  { id: 'ma-dominical-beach', level: 'spot', townId: 'ma-dominical', name: 'Dominical beach', blurb: 'A powerful surf beach for experienced surfers, with a market of craft stalls under the trees.', center: [-83.8646, 9.2517], radiusKm: 0.5, categories: ['beaches', 'food'] },
  { id: 'ma-nauyaca', level: 'spot', townId: 'ma-dominical', name: 'Nauyaca Waterfalls', blurb: 'Two tiers of falls over 60 m tall with a big swimming pool, reached by a hike or a 4x4 ride.', center: [-83.8081, 9.2546], radiusKm: 0.4, categories: ['viewpoints', 'activities'] },
  // Uvita
  { id: 'ma-whales-tail', level: 'spot', townId: 'ma-uvita', name: 'Whale’s Tail sandbar', blurb: 'The tail-shaped sandbar at Punta Uvita, which you can walk out on at low tide.', center: [-83.7483, 9.155], radiusKm: 0.6, categories: ['beaches', 'viewpoints'] },
];

export const MANUELANTONIO_ZONES: Zone[] = [...MANUELANTONIO_TOWNS, ...MANUELANTONIO_SPOTS];
