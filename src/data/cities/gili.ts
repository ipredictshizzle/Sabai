// Gili Islands & Lombok: the three car-free Gilis, Senggigi on Lombok's west coast, and Kuta Lombok
// in the south. Areas (level 1) and spots (level 2). Coordinates checked against Mapbox search.
// Cannabis and all other drugs (including "magic mushrooms" sometimes offered on the Gilis) are illegal in
// Indonesia, with extremely severe penalties: nothing is listed here.

import { NO_CANNABIS, type Zone } from '../phuketZones';

export const GILI_TOWNS: Zone[] = [
  { id: 'gli-trawangan', level: 'town', name: 'Gili Trawangan', emoji: '🐢', vibes: ['Turtles', 'Nightlife', 'No cars'], blurb: 'The biggest and liveliest Gili: dive shops, a night market, bars and sunset swings, with bikes and horse carts instead of cars.', center: [116.038, -8.35], radiusKm: 1.4, wiki: ['Gili Trawangan'], categories: NO_CANNABIS, pinAnchor: 'left' },
  { id: 'gli-meno', level: 'town', name: 'Gili Meno', emoji: '🏝️', vibes: ['Quiet', 'Snorkelling', 'Honeymoons'], blurb: 'The smallest and quietest Gili, with a salt lake in the middle, soft beaches and the underwater statues off its west coast.', center: [116.057, -8.35], radiusKm: 0.9, wiki: ['Gili Meno'], categories: NO_CANNABIS, pinAnchor: 'top' },
  { id: 'gli-air', level: 'town', name: 'Gili Air', emoji: '🌴', vibes: ['Laid-back', 'Cafés', 'Snorkelling'], blurb: 'Closest to Lombok and somewhere in between: relaxed beach cafés, yoga, good snorkelling right off the sand.', center: [116.081, -8.36], radiusKm: 0.9, wiki: ['Gili Air'], categories: NO_CANNABIS, pinAnchor: 'right' },
  { id: 'gli-senggigi', level: 'town', name: 'Senggigi', emoji: '🌅', vibes: ['Coast road', 'Sunsets', 'Quiet'], blurb: 'Lombok’s original beach resort, with a winding coast road of bays and viewpoints between it and the Gili boats at Bangsal.', center: [116.05, -8.475], radiusKm: 3.0, wiki: ['Senggigi'], categories: NO_CANNABIS, pinAnchor: 'left' },
  { id: 'gli-kuta-lombok', level: 'town', name: 'Kuta Lombok', emoji: '🏄', vibes: ['Surf', 'Wild beaches', 'MotoGP'], blurb: 'A surf town on Lombok’s south coast, surrounded by spectacular bays and hills, next to the Mandalika racing circuit.', center: [116.275, -8.89], radiusKm: 5.0, wiki: ['Kuta, Lombok'], categories: NO_CANNABIS, pinAnchor: 'bottom' },
];

export const GILI_SPOTS: Zone[] = [
  // Gili Trawangan
  { id: 'gli-t-harbour', level: 'spot', townId: 'gli-trawangan', name: 'Harbour & night market', blurb: 'Where the boats land on the east coast, with the night market’s grilled fish, satay and nasi campur stalls just beside it.', center: [116.043, -8.3548], radiusKm: 0.2, categories: ['food', 'activities', 'rentals', 'nightlife'] },
  { id: 'gli-t-sunset', level: 'spot', townId: 'gli-trawangan', name: 'Sunset Beach', blurb: 'The west coast: swings in the water, bean bags and a view of Bali’s Mount Agung as the sun sets.', center: [116.0309, -8.3568], radiusKm: 0.3, categories: ['beaches', 'viewpoints', 'nightlife'] },
  { id: 'gli-t-turtle-point', level: 'spot', townId: 'gli-trawangan', name: 'Turtle Point', blurb: 'Snorkel off the north-east beach and you’ll very likely swim with green and hawksbill turtles. Watch the current, and never touch them.', center: [116.0426, -8.3457], radiusKm: 0.2, categories: ['beaches', 'activities'] },
  // Gili Meno
  { id: 'gli-meno-nest', level: 'spot', townId: 'gli-meno', name: 'Nest underwater statues', blurb: 'A ring of life-size human statues on the seabed off Meno’s west coast, now covered in coral. Easy to snorkel at slack tide.', center: [116.0514, -8.3491], radiusKm: 0.2, categories: ['activities', 'beaches'] },
  { id: 'gli-meno-lake', level: 'spot', townId: 'gli-meno', name: 'Meno salt lake', blurb: 'A quiet saltwater lake in the island’s middle, ringed by mangroves and birds; walk around it in under an hour.', center: [116.0541, -8.3497], radiusKm: 0.2, categories: ['viewpoints'] },
  // Gili Air
  { id: 'gli-air-harbour', level: 'spot', townId: 'gli-air', name: 'Gili Air harbour beach', blurb: 'The south-east shore by the boat landing: beach cafés, dive schools and clear water with turtles a short swim out.', center: [116.0832, -8.3637], radiusKm: 0.25, categories: ['beaches', 'food', 'activities', 'rentals'] },
  // Senggigi
  { id: 'gli-senggigi-beach', level: 'spot', townId: 'gli-senggigi', name: 'Senggigi Beach', blurb: 'A curving bay of golden sand with fishing boats, beach bars and a sunset view over the Lombok Strait to Bali.', center: [116.0453, -8.4986], radiusKm: 0.35, categories: ['beaches', 'food', 'nightlife', 'viewpoints'] },
  { id: 'gli-batu-bolong-lombok', level: 'spot', townId: 'gli-senggigi', name: 'Pura Batu Bolong', blurb: 'A small Hindu temple on a rock with a hole worn through it, facing Bali’s Mount Agung; lovely at sunset.', center: [116.0569, -8.5097], radiusKm: 0.1, categories: ['temples', 'viewpoints'] },
  { id: 'gli-malimbu', level: 'spot', townId: 'gli-senggigi', name: 'Malimbu viewpoint', blurb: 'A roadside hill on the coast road north of Senggigi, looking over the bays to the three Gilis.', center: [116.0338, -8.4432], radiusKm: 0.15, categories: ['viewpoints'] },
  { id: 'gli-bangsal', level: 'spot', townId: 'gli-senggigi', name: 'Bangsal harbour', blurb: 'The public boat harbour on Lombok for the Gilis. Buy tickets only at the official ticket office and ignore touts.', center: [116.0994, -8.3939], radiusKm: 0.2, categories: ['activities', 'rentals'] },
  // Kuta Lombok
  { id: 'gli-kuta-beach', level: 'spot', townId: 'gli-kuta-lombok', name: 'Kuta Beach (Mandalika)', blurb: 'The town’s own beach, with a smart new seafront park, food stalls and calm water.', center: [116.2832, -8.8947], radiusKm: 0.35, categories: ['beaches', 'food', 'nightlife'] },
  { id: 'gli-tanjung-aan', level: 'spot', townId: 'gli-kuta-lombok', name: 'Tanjung Aan', blurb: 'Two bays of white, peppercorn-grained sand and turquoise water, with boats out to the Gerupuk surf breaks.', center: [116.3212, -8.9093], radiusKm: 0.35, categories: ['beaches', 'activities'] },
  { id: 'gli-bukit-merese', level: 'spot', townId: 'gli-kuta-lombok', name: 'Bukit Merese', blurb: 'Grassy hills above Tanjung Aan, the best sunset view on the south coast.', center: [116.3189, -8.9139], radiusKm: 0.25, categories: ['viewpoints'] },
  { id: 'gli-mandalika', level: 'spot', townId: 'gli-kuta-lombok', name: 'Mandalika Circuit', blurb: 'The street-style race track that hosts the Indonesian MotoGP, winding between the hills and the sea.', center: [116.3042, -8.8952], radiusKm: 0.5, wiki: ['Mandalika International Street Circuit'], categories: ['activities'] },
  { id: 'gli-selong-belanak', level: 'spot', townId: 'gli-kuta-lombok', name: 'Selong Belanak', blurb: 'A long curve of soft sand and gentle waves, one of Lombok’s best places to learn to surf; buffalo sometimes cross the beach at dusk.', center: [116.1623, -8.8731], radiusKm: 0.4, categories: ['beaches', 'activities', 'food'] },
  { id: 'gli-mawun', level: 'spot', townId: 'gli-kuta-lombok', name: 'Mawun Beach', blurb: 'A horseshoe bay between two headlands with calm water for swimming, a few warungs and little else.', center: [116.2297, -8.9001], radiusKm: 0.3, categories: ['beaches'] },
  { id: 'gli-sade', level: 'spot', townId: 'gli-kuta-lombok', name: 'Sade village', blurb: 'A traditional Sasak village of thatched houses, where guides explain local customs and weaving. A tip for your guide is expected.', center: [116.2917, -8.8394], radiusKm: 0.15, categories: ['temples', 'activities'] },
];

export const GILI_ZONES: Zone[] = [...GILI_TOWNS, ...GILI_SPOTS];
