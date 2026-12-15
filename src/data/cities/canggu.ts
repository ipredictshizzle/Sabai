// Canggu & Seminyak, Bali: the south-west coast from Tanah Lot down to Kuta. Areas (level 1) and
// spots (level 2). Coordinates checked against Mapbox search.
// Cannabis and all other drugs are illegal in Indonesia, with extremely severe penalties: nothing is listed here.

import { NO_CANNABIS, type Zone } from '../phuketZones';

export const CANGGU_TOWNS: Zone[] = [
  { id: 'cgu-canggu', level: 'town', name: 'Canggu', emoji: '🏄', vibes: ['Surf', 'Cafés', 'Sunsets'], blurb: 'Bali’s surf-and-smoothie-bowl hub: Batu Bolong and Echo Beach breaks, laptop cafés, coworking spaces and sunset bars on the sand.', center: [115.131, -8.654], radiusKm: 1.1, wiki: ['Canggu'], categories: NO_CANNABIS, pinAnchor: 'top' },
  { id: 'cgu-pererenan', level: 'town', name: 'Pererenan', emoji: '🌾', vibes: ['Quieter', 'Rice fields', 'Black sand'], blurb: 'Canggu’s calmer neighbour: rice fields between the villas, good restaurants and a wide black-sand beach with fishing boats.', center: [115.126, -8.643], radiusKm: 0.9, categories: NO_CANNABIS, pinAnchor: 'left' },
  { id: 'cgu-berawa', level: 'town', name: 'Berawa', emoji: '🏝️', vibes: ['Beach clubs', 'Gyms', 'Brunch'], blurb: 'Home of the big beach clubs, Finns and Atlas, plus gyms, fight camps, brunch spots and a long surf beach.', center: [115.140, -8.662], radiusKm: 0.9, categories: NO_CANNABIS, pinAnchor: 'right' },
  { id: 'cgu-seminyak', level: 'town', name: 'Seminyak', emoji: '🍸', vibes: ['Boutiques', 'Dining', 'Sunset bars'], blurb: 'Stylish and grown-up: designer shops and restaurants on Jalan Kayu Aya, Potato Head and the sea temple of Petitenget.', center: [115.157, -8.685], radiusKm: 1.2, wiki: ['Seminyak'], categories: NO_CANNABIS, pinAnchor: 'right' },
  { id: 'cgu-kuta', level: 'town', name: 'Kuta & Legian', emoji: '🌅', vibes: ['Beginner surf', 'Party', 'Malls'], blurb: 'Where Bali tourism began: a long sandy beach for learning to surf, busy bars, malls and the Waterbom water park, ten minutes from the airport.', center: [115.169, -8.712], radiusKm: 1.6, wiki: ['Kuta', 'Legian'], categories: NO_CANNABIS, pinAnchor: 'bottom' },
  { id: 'cgu-tanah-lot', level: 'town', name: 'Tanah Lot', emoji: '🛕', vibes: ['Sea temple', 'Sunset', 'Waves'], blurb: 'The temple on a rock in the surf, Bali’s most photographed sunset, half an hour up the coast from Canggu.', center: [115.087, -8.619], radiusKm: 0.8, wiki: ['Tanah Lot'], categories: ['temples', 'viewpoints', 'food', 'activities'], pinAnchor: 'left' },
];

export const CANGGU_SPOTS: Zone[] = [
  // Canggu
  { id: 'cgu-batu-bolong', level: 'spot', townId: 'cgu-canggu', name: 'Batu Bolong Beach', blurb: 'Canggu’s main beach: a gentle longboard wave for beginners, surf schools and board hire, a little seaside temple and bean bags at sunset.', center: [115.1301, -8.6595], radiusKm: 0.25, categories: ['beaches', 'activities', 'food', 'nightlife', 'temples'] },
  { id: 'cgu-echo-beach', level: 'spot', townId: 'cgu-canggu', name: 'Echo Beach', blurb: 'Rocky reef breaks for experienced surfers, with seafood barbecues and bars watching the sunset over the waves.', center: [115.1238, -8.6537], radiusKm: 0.2, categories: ['beaches', 'food', 'nightlife', 'viewpoints'] },
  { id: 'cgu-la-brisa', level: 'spot', townId: 'cgu-canggu', name: 'La Brisa', blurb: 'A driftwood-and-fishing-boat beach bar between Echo and Batu Bolong: sunset drinks, a pool and a Sunday market.', center: [115.1250, -8.6543], radiusKm: 0.12, categories: ['nightlife', 'food', 'beaches'] },
  { id: 'cgu-love-anchor', level: 'spot', townId: 'cgu-canggu', name: 'Love Anchor', blurb: 'Joglo-style wooden buildings on Jalan Batu Bolong with cafés, shops and a weekend bazaar of clothes, jewellery and crafts.', center: [115.1342, -8.6518], radiusKm: 0.12, categories: ['activities', 'food'] },
  // Pererenan
  { id: 'cgu-pererenan-beach', level: 'spot', townId: 'cgu-pererenan', name: 'Pererenan Beach', blurb: 'A wide stretch of black sand with outrigger fishing boats and a few beach shacks. Strong currents: swim only between the flags.', center: [115.1215, -8.6518], radiusKm: 0.25, categories: ['beaches', 'viewpoints', 'food'] },
  // Berawa
  { id: 'cgu-berawa-beach', level: 'spot', townId: 'cgu-berawa', name: 'Berawa Beach & beach clubs', blurb: 'A long surf beach lined with the big beach clubs, Finns and Atlas among them: pools, DJs and sunset crowds.', center: [115.1390, -8.6665], radiusKm: 0.3, categories: ['beaches', 'nightlife', 'food'] },
  // Seminyak
  { id: 'cgu-seminyak-beach', level: 'spot', townId: 'cgu-seminyak', name: 'Seminyak Beach', blurb: 'Golden sand with colourful umbrellas and bean bags at sunset. The surf is powerful and rips are common, so swim between the red and yellow flags.', center: [115.1579, -8.692], radiusKm: 0.3, categories: ['beaches', 'nightlife', 'viewpoints'] },
  { id: 'cgu-petitenget', level: 'spot', townId: 'cgu-seminyak', name: 'Pura Petitenget', blurb: 'One of the old sea temples that guard Bali’s coast, right by the beach. Visitors stay outside the inner courts; ceremonies are frequent.', center: [115.1524, -8.6817], radiusKm: 0.12, categories: ['temples'] },
  { id: 'cgu-potato-head', level: 'spot', townId: 'cgu-seminyak', name: 'Potato Head', blurb: 'The famous beach club in a wall of old wooden shutters, with an infinity pool facing the sunset and a strong line in zero-waste design.', center: [115.15, -8.6794], radiusKm: 0.15, categories: ['nightlife', 'food', 'beaches'] },
  { id: 'cgu-ku-de-ta', level: 'spot', townId: 'cgu-seminyak', name: 'Ku De Ta', blurb: 'One of Seminyak’s original beachfront clubs, with sunset sessions on the lawn and dinner by the sea.', center: [115.1549, -8.687], radiusKm: 0.12, categories: ['nightlife', 'food'] },
  { id: 'cgu-kayu-aya', level: 'spot', townId: 'cgu-seminyak', name: 'Jalan Kayu Aya', blurb: 'Seminyak’s “Eat Street”: boutiques, homeware shops, spas and some of the island’s best restaurants, around Seminyak Square.', center: [115.1569, -8.6836], radiusKm: 0.3, categories: ['food', 'activities', 'nightlife', 'fitness'] },
  { id: 'cgu-double-six', level: 'spot', townId: 'cgu-seminyak', name: 'Double Six Beach', blurb: 'Where Seminyak meets Legian: rows of bean bags and coloured umbrellas, La Plancha and live music as the sun goes down.', center: [115.161, -8.6974], radiusKm: 0.25, categories: ['beaches', 'nightlife', 'food'] },
  // Kuta & Legian
  { id: 'cgu-legian-beach', level: 'spot', townId: 'cgu-kuta', name: 'Legian Beach', blurb: 'A long, open sandy beach, a little calmer than Kuta, with soft waves for beginners and surfboard hire on the sand.', center: [115.1647, -8.7039], radiusKm: 0.3, categories: ['beaches', 'activities', 'food'] },
  { id: 'cgu-kuta-beach', level: 'spot', townId: 'cgu-kuta', name: 'Kuta Beach', blurb: 'Bali’s classic learn-to-surf beach and a huge sunset gathering. The Bali Sea Turtle Society releases hatchlings here in season.', center: [115.1697, -8.7225], radiusKm: 0.35, wiki: ['Kuta Beach'], categories: ['beaches', 'activities', 'viewpoints'] },
  { id: 'cgu-beachwalk', level: 'spot', townId: 'cgu-kuta', name: 'Beachwalk', blurb: 'An open-air mall across from Kuta Beach, with air-conditioned shops, a cinema and restaurants: useful on a rainy afternoon.', center: [115.1689, -8.717], radiusKm: 0.15, categories: ['activities', 'food'] },
  { id: 'cgu-waterbom', level: 'spot', townId: 'cgu-kuta', name: 'Waterbom Bali', blurb: 'A big, leafy water park with near-vertical drop slides and a lazy river; a favourite with families.', center: [115.1693, -8.7286], radiusKm: 0.2, wiki: ['Waterbom Bali'], categories: ['activities'] },
  // Tanah Lot
  { id: 'cgu-tanah-lot-temple', level: 'spot', townId: 'cgu-tanah-lot', name: 'Tanah Lot Temple', blurb: 'A 16th-century sea temple on a rock that becomes an island at high tide. Non-Hindus cannot enter the shrine itself; come for the sunset.', center: [115.0868, -8.6212], radiusKm: 0.25, wiki: ['Tanah Lot'], categories: ['temples', 'viewpoints'] },
];

export const CANGGU_ZONES: Zone[] = [...CANGGU_TOWNS, ...CANGGU_SPOTS];
