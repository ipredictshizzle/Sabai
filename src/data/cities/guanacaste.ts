// Guanacaste: Tamarindo and Playa Grande, Conchal and Flamingo, Playa Hermosa and Playas del Coco, and Liberia,
// with Rincón de la Vieja and Nosara as further trips (kept off-screen on arrival by the region's frameKm).
// Coordinates checked against Mapbox search (WGS84).
// Cannabis: there is no legal sale of cannabis to tourists in Costa Rica, so nothing of the kind is listed here.

import { CITY_NO_BEACH, NO_CANNABIS, type Zone } from '../phuketZones';

export const GUANACASTE_TOWNS: Zone[] = [
  { id: 'gu-tamarindo', level: 'town', name: 'Tamarindo', emoji: '🏄', vibes: ['Surf school', 'Nightlife', 'Sunsets'], blurb: 'Guanacaste’s busiest beach town: gentle waves for beginners, surf shops, restaurants and bars, and a sunset every evening over the estuary and Playa Grande.', center: [-85.84, 10.2995], radiusKm: 1.2, wiki: ['Tamarindo, Costa Rica'], categories: NO_CANNABIS, pinAnchor: 'left' },
  { id: 'gu-playa-grande', level: 'town', name: 'Playa Grande', emoji: '🐢', vibes: ['Leatherbacks', 'Wild beach', 'Surf'], blurb: 'A long, undeveloped beach across the estuary from Tamarindo, protected as Las Baulas National Park, where leatherback turtles nest at night in season.', center: [-85.8419, 10.3235], radiusKm: 1.4, wiki: ['Las Baulas National Marine Park'], categories: NO_CANNABIS, pinAnchor: 'top' },
  { id: 'gu-conchal', level: 'town', name: 'Conchal & Flamingo', emoji: '🐚', vibes: ['Crushed-shell sand', 'Snorkelling', 'Marina'], blurb: 'Playa Conchal’s white sand made of tiny shells and its clear turquoise water, Brasilito village next door, and the upmarket Playa Flamingo just north.', center: [-85.798, 10.42], radiusKm: 2.2, categories: NO_CANNABIS, pinAnchor: 'left' },
  { id: 'gu-hermosa', level: 'town', name: 'Playa Hermosa & Coco', emoji: '🌅', vibes: ['Calm bay', 'Diving', 'Sunsets'], blurb: 'Calm, grey-sand Playa Hermosa in a sheltered bay, and the livelier fishing-turned-dive town of Playas del Coco next door, with boats to the Catalinas and Bat Islands.', center: [-85.69, 10.563], radiusKm: 1.8, wiki: ['Playas del Coco'], categories: NO_CANNABIS, pinAnchor: 'right' },
  { id: 'gu-liberia', level: 'town', name: 'Liberia', emoji: '🤠', vibes: ['Cowboy town', 'Airport', 'White city'], blurb: 'Guanacaste’s capital and international airport, a cattle-ranching town with whitewashed colonial houses, sabanero (cowboy) culture and cheap sodas.', center: [-85.4381, 10.6302], radiusKm: 1.5, wiki: ['Liberia, Costa Rica'], categories: CITY_NO_BEACH, pinAnchor: 'top' },
  { id: 'gu-rincon', level: 'town', name: 'Rincón de la Vieja', emoji: '🌋', vibes: ['Mud pots', 'Waterfalls', 'Hot springs'], blurb: 'An active volcano in dry forest about an hour north-east of Liberia, with bubbling mud pots, fumaroles, waterfalls and ranches offering hot springs, tubing and horse riding.', center: [-85.3499, 10.7737], radiusKm: 3.0, wiki: ['Rincón de la Vieja Volcano National Park'], categories: CITY_NO_BEACH, pinAnchor: 'right' },
  { id: 'gu-nosara', level: 'town', name: 'Nosara', emoji: '🧘', vibes: ['Yoga', 'Surf', 'Jungle roads'], blurb: 'A green, low-rise surf and yoga community on the Nicoya Peninsula, about 2 hours south of Tamarindo on rough roads. Turtles nest in their thousands at Ostional just north.', center: [-85.665, 9.955], radiusKm: 3.0, wiki: ['Nosara'], categories: NO_CANNABIS, pinAnchor: 'bottom' },
];

export const GUANACASTE_SPOTS: Zone[] = [
  // Tamarindo
  { id: 'gu-tamarindo-beach', level: 'spot', townId: 'gu-tamarindo', name: 'Tamarindo beach', blurb: 'The main beach with surf schools, board rentals, sunbeds and beach bars. Rip currents form at times: swim near the lifeguards.', center: [-85.8415, 10.3], radiusKm: 0.6, categories: ['beaches', 'activities', 'food', 'nightlife'] },
  { id: 'gu-langosta', level: 'spot', townId: 'gu-tamarindo', name: 'Playa Langosta', blurb: 'A quieter beach south of town, with rock pools at low tide and a river mouth.', center: [-85.8527, 10.2899], radiusKm: 0.4, categories: ['beaches', 'viewpoints'] },
  { id: 'gu-estuary', level: 'spot', townId: 'gu-tamarindo', name: 'Tamarindo estuary', blurb: 'The mangrove river mouth at the north end of the beach, with boat tours for birds and crocodiles. Never swim here.', center: [-85.838, 10.311], radiusKm: 0.4, categories: ['activities', 'viewpoints'] },
  // Playa Grande
  { id: 'gu-las-baulas', level: 'spot', townId: 'gu-playa-grande', name: 'Las Baulas National Park', blurb: 'The protected beach where leatherbacks come ashore. At night in the nesting season, you can only go with an official guide.', center: [-85.8452, 10.3279], radiusKm: 0.8, wiki: ['Las Baulas National Marine Park'], categories: ['beaches', 'activities'] },
  // Conchal & Flamingo
  { id: 'gu-playa-conchal', level: 'spot', townId: 'gu-conchal', name: 'Playa Conchal', blurb: 'Crunchy shell sand and calm, clear water, good for snorkelling. Walk in along the beach from Brasilito.', center: [-85.8033, 10.4034], radiusKm: 0.5, categories: ['beaches'] },
  { id: 'gu-flamingo', level: 'spot', townId: 'gu-conchal', name: 'Playa Flamingo', blurb: 'A wide white beach with calm water, smart restaurants and the new marina.', center: [-85.7929, 10.4382], radiusKm: 0.5, categories: ['beaches', 'food', 'activities'] },
  // Playa Hermosa & Coco
  { id: 'gu-playa-hermosa', level: 'spot', townId: 'gu-hermosa', name: 'Playa Hermosa', blurb: 'A curved bay with gentle waves for swimming and paddleboarding, and beach restaurants for sunset.', center: [-85.6802, 10.5728], radiusKm: 0.6, categories: ['beaches', 'food'] },
  { id: 'gu-coco', level: 'spot', townId: 'gu-hermosa', name: 'Playas del Coco', blurb: 'The busiest town on the gulf: dive shops, fishing boats, seafood restaurants and the liveliest bars in the area.', center: [-85.6961, 10.5525], radiusKm: 0.5, wiki: ['Playas del Coco'], categories: ['beaches', 'nightlife', 'food', 'activities'] },
  { id: 'gu-playa-panama', level: 'spot', townId: 'gu-hermosa', name: 'Playa Panamá', blurb: 'A very calm bay at the start of the Papagayo peninsula, popular with Costa Rican families at weekends.', center: [-85.6504, 10.5916], radiusKm: 0.4, categories: ['beaches'] },
  // Liberia
  { id: 'gu-liberia-centre', level: 'spot', townId: 'gu-liberia', name: 'Liberia centre', blurb: 'The central park and white church, colonial streets and sodas, 20 minutes from the airport.', center: [-85.4381, 10.6302], radiusKm: 0.4, categories: ['food', 'temples'] },
  { id: 'gu-llanos', level: 'spot', townId: 'gu-liberia', name: 'Llanos de Cortés waterfall', blurb: 'A wide curtain waterfall over a sandy-bottomed pool, just off the Pan-American Highway south of Liberia.', center: [-85.2985, 10.5247], radiusKm: 0.2, categories: ['viewpoints', 'activities'] },
  // Rincón de la Vieja
  { id: 'gu-las-pailas', level: 'spot', townId: 'gu-rincon', name: 'Las Pailas trail', blurb: 'The park’s main loop past bubbling mud pots, steam vents and a little volcano of mud. Closed on Mondays.', center: [-85.3499, 10.7737], radiusKm: 1.0, categories: ['viewpoints', 'activities'] },
  // Nosara
  { id: 'gu-guiones', level: 'spot', townId: 'gu-nosara', name: 'Playa Guiones', blurb: 'A long, consistent surf beach backed by forest, with no buildings on the sand and yoga studios in the lanes behind.', center: [-85.6675, 9.9406], radiusKm: 0.8, categories: ['beaches', 'fitness'] },
  { id: 'gu-pelada', level: 'spot', townId: 'gu-nosara', name: 'Playa Pelada', blurb: 'A small rocky beach with tide pools and a classic sunset bar.', center: [-85.6751, 9.9555], radiusKm: 0.3, categories: ['beaches', 'viewpoints', 'nightlife'] },
  { id: 'gu-ostional', level: 'spot', townId: 'gu-nosara', name: 'Ostional', blurb: 'The wildlife refuge where olive ridley turtles come ashore by the thousand in arribadas, mostly from July to December.', center: [-85.699, 9.996], radiusKm: 0.8, wiki: ['Ostional Wildlife Refuge'], categories: ['beaches', 'activities'] },
];

export const GUANACASTE_ZONES: Zone[] = [...GUANACASTE_TOWNS, ...GUANACASTE_SPOTS];
