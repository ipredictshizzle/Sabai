// Hurghada & the Red Sea coast: El Dahar, the marina, the resort strip, El Gouna to the north and
// Sahl Hasheesh, Makadi and Soma Bay to the south, plus the Giftun islands offshore.
// Towns (level 1) and spots (level 2). Coordinates checked against Mapbox search; Mapbox has few
// named places here, so town centres are approximate and spots are limited to places it confirms.
// Cannabis is illegal in Egypt, so nothing of the kind is listed here.

import { NO_CANNABIS, type Zone } from '../phuketZones';

export const HURGHADA_TOWNS: Zone[] = [
  { id: 'hrg-dahar', level: 'town', name: 'El Dahar', emoji: '🕌', vibes: ['Old town', 'Market', 'Local life'], blurb: 'Hurghada’s old town to the north: the market, cheap local restaurants and fish grills, and everyday Egyptian life away from the resorts.', center: [33.814, 27.255], radiusKm: 1.4, wiki: ['Hurghada'], categories: ['food', 'activities', 'temples', 'rentals'], pinAnchor: 'left' },
  { id: 'hrg-marina', level: 'town', name: 'Sakkala & the Marina', emoji: '⛵', vibes: ['Marina', 'Bars', 'Dive boats'], blurb: 'The busy centre: the marina boardwalk of cafés and bars, Sheraton Road’s shops and hotels, and the piers where the dive and snorkel boats leave.', center: [33.841, 27.222], radiusKm: 1.3, wiki: ['Hurghada'], categories: NO_CANNABIS, pinAnchor: 'right' },
  { id: 'hrg-strip', level: 'town', name: 'Resort strip (Village Road)', emoji: '🏖️', vibes: ['Beach hotels', 'Aquarium', 'Kitesurf'], blurb: 'Kilometres of beach resorts along the coast south of the centre, with the Grand Aquarium, Hurghada Museum and malls along the main road.', center: [33.822, 27.13], radiusKm: 4, wiki: ['Hurghada'], categories: NO_CANNABIS, pinAnchor: 'left' },
  { id: 'hrg-gouna', level: 'town', name: 'El Gouna', emoji: '🪁', vibes: ['Lagoons', 'Kitesurfing', 'Car-free feel'], blurb: 'A planned lagoon town 25 km north of Hurghada: canals, boats and tuk-tuks, kitesurf beaches, a marina full of bars and a relaxed, international crowd.', center: [33.678, 27.393], radiusKm: 2.5, wiki: ['El Gouna'], categories: NO_CANNABIS, pinAnchor: 'left' },
  { id: 'hrg-islands', level: 'town', name: 'Giftun Islands', emoji: '🐠', vibes: ['Snorkelling', 'White sand', 'Turquoise water'], blurb: 'Protected desert islands about 45 minutes offshore, ringed by coral reefs: the classic snorkel and dive day trip from Hurghada.', center: [33.95, 27.2], radiusKm: 3, wiki: ['Giftun Islands'], categories: ['beaches', 'activities'], pinAnchor: 'right' },
  { id: 'hrg-sahl', level: 'town', name: 'Sahl Hasheesh', emoji: '🌅', vibes: ['Quiet bay', 'Reef', 'Promenade'], blurb: 'A calm bay of upmarket resorts 20 km south of Hurghada, with a seafront promenade and a reef off the old pier.', center: [33.888, 27.045], radiusKm: 2.5, wiki: ['Sahl Hasheesh'], categories: NO_CANNABIS, pinAnchor: 'right' },
  { id: 'hrg-makadi', level: 'town', name: 'Makadi Bay', emoji: '🐢', vibes: ['All-inclusive', 'House reefs', 'Families'], blurb: 'A bay of big family resorts about 30 km south, with house reefs you can snorkel from the jetty.', center: [33.892, 26.995], radiusKm: 2, wiki: ['Makadi Bay'], categories: NO_CANNABIS, pinAnchor: 'right' },
  { id: 'hrg-soma', level: 'town', name: 'Soma Bay', emoji: '🏄', vibes: ['Kitesurfing', 'Golf', 'Peaceful'], blurb: 'A quiet peninsula of resorts about 45 km south, with steady winds for kitesurfing, a golf course and good reefs.', center: [33.99, 26.85], radiusKm: 2.5, wiki: ['Soma Bay'], categories: NO_CANNABIS, pinAnchor: 'right' },
];

export const HURGHADA_SPOTS: Zone[] = [
  // El Dahar
  { id: 'hrg-st-shenouda', level: 'spot', townId: 'hrg-dahar', name: 'St Shenouda Coptic Church', blurb: 'The Coptic Orthodox church of El Dahar, with a painted interior. Visitors are welcome outside services; dress modestly.', center: [33.8148, 27.2544], radiusKm: 0.08, wiki: ['Hurghada'], categories: ['temples'] },
  // Sakkala & the Marina
  { id: 'hrg-mina-mosque', level: 'spot', townId: 'hrg-marina', name: 'Al-Mina Mosque', blurb: 'Hurghada’s landmark mosque on the waterfront by the port, with tall twin minarets. Lit up at night.', center: [33.8429, 27.2296], radiusKm: 0.1, wiki: ['Hurghada'], categories: ['temples', 'viewpoints'] },
  { id: 'hrg-new-marina', level: 'spot', townId: 'hrg-marina', name: 'Hurghada Marina', blurb: 'Yachts, a boardwalk of restaurants, cafés and bars, and boats out to the reefs and Giftun. The centre of the evening scene.', center: [33.8425, 27.2277], radiusKm: 0.3, wiki: ['Hurghada'], categories: ['food', 'nightlife', 'activities'] },
  { id: 'hrg-sheraton-road', level: 'spot', townId: 'hrg-marina', name: 'Sheraton Road', blurb: 'Sakkala’s main street of shops, money changers, cafés and dive centres, a short walk from the marina.', center: [33.8394, 27.2154], radiusKm: 0.5, wiki: ['Hurghada'], categories: ['food', 'nightlife', 'activities', 'rentals'] },
  // Resort strip
  { id: 'hrg-museum', level: 'spot', townId: 'hrg-strip', name: 'Hurghada Museum', blurb: 'The Red Sea coast’s first antiquities museum, opened in 2020, with statues, jewellery and objects from across Egyptian history.', center: [33.8214, 27.16], radiusKm: 0.1, wiki: ['Hurghada Museum'], categories: ['temples', 'activities'] },
  { id: 'hrg-aquarium', level: 'spot', townId: 'hrg-strip', name: 'Hurghada Grand Aquarium', blurb: 'A big aquarium of Red Sea and world fish, sharks and a walk-through tunnel; a good plan with children or on a windy day.', center: [33.8217, 27.1337], radiusKm: 0.15, wiki: ['Hurghada'], categories: ['activities'] },
  { id: 'hrg-sand-city', level: 'spot', townId: 'hrg-strip', name: 'Sand City', blurb: 'An open-air park of giant sand sculptures, from pharaohs to film characters, just off the main road.', center: [33.8231, 27.0994], radiusKm: 0.15, wiki: ['Hurghada'], categories: ['activities'] },
  // El Gouna
  { id: 'hrg-tamr-henna', level: 'spot', townId: 'hrg-gouna', name: 'Downtown El Gouna (Tamr Henna)', blurb: 'El Gouna’s little town centre around Tamr Henna square: cafés, restaurants, shops and the bus and tuk-tuk stop.', center: [33.6755, 27.3971], radiusKm: 0.3, wiki: ['El Gouna'], categories: ['food', 'nightlife', 'activities'] },
  // Giftun
  { id: 'hrg-giftun', level: 'spot', townId: 'hrg-islands', name: 'Giftun Kebir & Mahmya', blurb: 'The bigger Giftun island, with the Mahmya beach camp and powder-white sand. Snorkel the reefs on the way out.', center: [33.9502, 27.2021], radiusKm: 1, wiki: ['Giftun Islands'], categories: ['beaches', 'activities'] },
];

export const HURGHADA_ZONES: Zone[] = [...HURGHADA_TOWNS, ...HURGHADA_SPOTS];
