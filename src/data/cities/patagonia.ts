// Torres del Paine & Puerto Natales: the national park's sectors (level 1) and trailheads, refugios and
// viewpoints (level 2), plus Puerto Natales, the gateway town about 2 hours' drive south.
// Coordinates checked against Mapbox search and Wikipedia.
// Cannabis: there is no legal sale of cannabis to tourists in Chile, so nothing of the kind is listed here.

import type { Zone } from '../phuketZones';

const PARK: Zone['categories'] = ['viewpoints', 'activities', 'fitness', 'food'];

export const PATAGONIA_TOWNS: Zone[] = [
  { id: 'pat-torres', level: 'town', name: 'Las Torres', emoji: '🗻', vibes: ['Granite towers', 'Big hike', 'Sunrise'], blurb: 'The park’s north-east: the Welcome Centre, hotels and refugios at the foot of the Ascencio valley, and the famous climb to the lagoon below the three granite towers.', center: [-72.91, -50.955], radiusKm: 4, wiki: ['Torres del Paine', 'Torres del Paine National Park'], categories: PARK, pinAnchor: 'top' },
  { id: 'pat-frances', level: 'town', name: 'French Valley & Los Cuernos', emoji: '🏔️', vibes: ['Hanging glaciers', 'W Trek', 'Refugios'], blurb: 'The middle of the W Trek: the lakeside Los Cuernos refugio and the climb up the French Valley, with avalanches thundering off Paine Grande, to the Británico viewpoint.', center: [-73.02, -51.0], radiusKm: 4, wiki: ['Cuernos del Paine', 'French Valley'], categories: PARK, pinAnchor: 'left' },
  { id: 'pat-pehoe', level: 'town', name: 'Lago Pehoé', emoji: '💧', vibes: ['Turquoise lake', 'Catamaran', 'Short walks'], blurb: 'The turquoise lake under the Cuernos: the Salto Grande waterfall, the easy Mirador Cuernos walk, and the catamaran from Pudeto to the Paine Grande refugio.', center: [-73.03, -51.08], radiusKm: 4, wiki: ['Lake Pehoé', 'Salto Grande (Chile)'], categories: PARK, pinAnchor: 'bottom' },
  { id: 'pat-grey', level: 'town', name: 'Lago Grey & Grey Glacier', emoji: '🧊', vibes: ['Glacier', 'Icebergs', 'Boat trips'], blurb: 'Icebergs drifting on Lago Grey from the huge Grey Glacier, the end of the W Trek’s western arm. See it from the trail, a boat or a kayak.', center: [-73.17, -51.03], radiusKm: 6, wiki: ['Grey Glacier', 'Lago Grey'], categories: PARK, pinAnchor: 'left' },
  { id: 'pat-amarga', level: 'town', name: 'Laguna Amarga & Laguna Azul', emoji: '🦙', vibes: ['Guanacos', 'Pumas', 'Classic view'], blurb: 'The main entrance, where the buses from Natales arrive: open steppe with guanacos, rheas and sometimes pumas, and the classic postcard view of the towers across Laguna Azul.', center: [-72.79, -50.93], radiusKm: 5, wiki: ['Torres del Paine National Park'], categories: PARK, pinAnchor: 'right' },
  // Far zones (off-screen when the park opens).
  { id: 'pat-natales', level: 'town', name: 'Puerto Natales', emoji: '⚓', vibes: ['Base town', 'Fjord', 'Gear hire'], blurb: 'The little town on the Última Esperanza fjord where everyone stays before and after the park: gear shops, cosy restaurants, craft beer and black-necked swans on the shore.', center: [-72.505, -51.728], radiusKm: 1.5, wiki: ['Puerto Natales'], categories: ['food', 'nightlife', 'activities', 'fitness', 'temples', 'viewpoints', 'rentals'], pinAnchor: 'right' },
  { id: 'pat-milodon', level: 'town', name: 'Cueva del Milodón', emoji: '🦥', vibes: ['Giant cave', 'Ice Age', 'Half day'], blurb: 'A cathedral-sized cave where the remains of a giant ground sloth were found, on the road between Natales and the park.', center: [-72.6225, -51.5683], radiusKm: 1, wiki: ['Cueva del Milodón Natural Monument'], categories: ['viewpoints', 'activities', 'temples'], pinAnchor: 'right' },
];

export const PATAGONIA_SPOTS: Zone[] = [
  // Las Torres
  { id: 'pat-welcome', level: 'spot', townId: 'pat-torres', name: 'Welcome Centre', blurb: 'The start of the Base Las Torres hike and the east end of the W Trek, with a café, shop and shuttle stop.', center: [-72.8635, -50.9651], radiusKm: 0.2, categories: ['activities', 'food'] },
  { id: 'pat-chileno', level: 'spot', townId: 'pat-torres', name: 'Refugio Chileno', blurb: 'A mountain hut in the Ascencio valley, halfway up to the towers. Stay here to see them at sunrise.', center: [-72.9108, -50.9572], radiusKm: 0.15, categories: ['food', 'activities'] },
  { id: 'pat-base-torres', level: 'spot', townId: 'pat-torres', name: 'Mirador Base Las Torres', blurb: 'The glacial lagoon under the three granite towers, reached after a final steep hour over boulders.', center: [-72.9492, -50.9428], radiusKm: 0.3, wiki: ['Torres del Paine'], categories: ['viewpoints', 'fitness'] },
  // French Valley & Los Cuernos
  { id: 'pat-cuernos-refugio', level: 'spot', townId: 'pat-frances', name: 'Refugio Los Cuernos', blurb: 'A refugio and cabins on the shore of Lago Nordenskjöld, right under the Cuernos.', center: [-72.9855, -51.0239], radiusKm: 0.15, categories: ['food', 'activities'] },
  { id: 'pat-italiano', level: 'spot', townId: 'pat-frances', name: 'Campamento Italiano', blurb: 'A small ranger-run (CONAF) campsite at the mouth of the French Valley, where most hikers leave their packs for the climb. Like every campsite here, it must be booked ahead.', center: [-73.0404, -51.0272], radiusKm: 0.15, categories: ['activities'] },
  { id: 'pat-britanico', level: 'spot', townId: 'pat-frances', name: 'Mirador Británico', blurb: 'The top of the French Valley: a ring of granite walls and spires. Allow a long day from Paine Grande or Los Cuernos.', center: [-73.0538, -50.9827], radiusKm: 0.3, categories: ['viewpoints', 'fitness'] },
  // Lago Pehoé
  { id: 'pat-salto-grande', level: 'spot', townId: 'pat-pehoe', name: 'Salto Grande', blurb: 'A powerful waterfall between Lago Nordenskjöld and Lago Pehoé, a short walk from the road. Hold on to your hat: the wind is fierce.', center: [-73.0078, -51.0675], radiusKm: 0.2, wiki: ['Salto Grande (Chile)'], categories: ['viewpoints'] },
  { id: 'pat-mirador-cuernos', level: 'spot', townId: 'pat-pehoe', name: 'Mirador Cuernos', blurb: 'An easy walk on from Salto Grande to a viewpoint right under the Cuernos. About 2–3 hours there and back.', center: [-73.0124, -51.0483], radiusKm: 0.2, categories: ['viewpoints', 'fitness'] },
  { id: 'pat-paine-grande', level: 'spot', townId: 'pat-pehoe', name: 'Refugio Paine Grande', blurb: 'The big refugio and campsite where the catamaran lands, a hub of the W Trek.', center: [-73.0948, -51.072], radiusKm: 0.2, categories: ['food', 'activities'] },
  { id: 'pat-condor', level: 'spot', townId: 'pat-pehoe', name: 'Mirador Cóndor', blurb: 'A short, steep climb to a lookout over Lago Pehoé and the whole Paine massif. Condors often glide past.', center: [-72.9781, -51.1016], radiusKm: 0.2, categories: ['viewpoints', 'fitness'] },
  // Lago Grey
  { id: 'pat-refugio-grey', level: 'spot', townId: 'pat-grey', name: 'Refugio Grey', blurb: 'The refugio near the glacier at the western end of the W, with viewpoints and suspension bridges beyond.', center: [-73.176, -51.0083], radiusKm: 0.2, categories: ['food', 'activities', 'viewpoints'] },
  { id: 'pat-grey-glacier', level: 'spot', townId: 'pat-grey', name: 'Grey Glacier', blurb: 'The ice front, around 30 m high, part of the Southern Patagonian Ice Field.', center: [-73.25, -50.95], radiusKm: 2, wiki: ['Grey Glacier'], categories: ['viewpoints', 'activities'] },
  { id: 'pat-hotel-grey', level: 'spot', townId: 'pat-grey', name: 'Lago Grey beach', blurb: 'A pebble beach by the Hotel Lago Grey where icebergs wash up; the glacier boats leave from here.', center: [-73.1159, -51.1226], radiusKm: 0.4, categories: ['viewpoints', 'activities', 'food'] },
  // Laguna Amarga
  { id: 'pat-laguna-amarga', level: 'spot', townId: 'pat-amarga', name: 'Laguna Amarga entrance', blurb: 'The main park gate, where rangers check your ticket and buses from Natales stop. Shuttles run on to the Welcome Centre.', center: [-72.8002, -50.9797], radiusKm: 0.3, categories: ['activities', 'viewpoints'] },
  { id: 'pat-laguna-azul', level: 'spot', townId: 'pat-amarga', name: 'Laguna Azul', blurb: 'A quiet lake in the park’s north-east with the classic view of the towers, especially at sunrise.', center: [-72.775, -50.8819], radiusKm: 0.8, categories: ['viewpoints', 'activities'] },
  // Puerto Natales
  { id: 'pat-costanera', level: 'spot', townId: 'pat-natales', name: 'Natales waterfront', blurb: 'The windy shore of the fjord, with the Monumento al Viento sculpture, the old pier and swans. Glorious at sunset.', center: [-72.513, -51.7266], radiusKm: 0.4, categories: ['viewpoints', 'activities'] },
  { id: 'pat-plaza', level: 'spot', townId: 'pat-natales', name: 'Plaza de Armas & museum', blurb: 'The town square, with an old steam engine and the small municipal museum of pioneers and Kawésqar life nearby.', center: [-72.5063, -51.7264], radiusKm: 0.15, categories: ['temples', 'food', 'activities'] },
  { id: 'pat-baguales', level: 'spot', townId: 'pat-natales', name: 'Cervecería Baguales', blurb: 'The town’s craft brewery and pub: the classic post-trek beer and burger.', center: [-72.5042, -51.7264], radiusKm: 0.05, categories: ['nightlife', 'food'] },
  { id: 'pat-dorotea', level: 'spot', townId: 'pat-natales', name: 'Cerro Dorotea', blurb: 'The hill behind town: a half-day hike through lenga forest to a ridge over the fjord. The trail crosses private land with a small fee.', center: [-72.439, -51.687], radiusKm: 0.8, categories: ['viewpoints', 'fitness'] },
  // Cueva del Milodón
  { id: 'pat-cave', level: 'spot', townId: 'pat-milodon', name: 'Milodón Cave', blurb: 'A 200 m deep cave with a life-size model of the giant sloth at the entrance. Short trails lead to other caves and a viewpoint.', center: [-72.6225, -51.5683], radiusKm: 0.3, wiki: ['Cueva del Milodón Natural Monument'], categories: ['viewpoints', 'temples', 'activities'] },
];

export const PATAGONIA_ZONES: Zone[] = [...PATAGONIA_TOWNS, ...PATAGONIA_SPOTS];
