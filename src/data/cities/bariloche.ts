// Bariloche (San Carlos de Bariloche) on Lake Nahuel Huapi: the town, the Circuito Chico lakes road, Cerro Catedral
// and day trips into Nahuel Huapi National Park. Coordinates checked against Mapbox search and Wikipedia.
// No cannabis listings: there is no legal market for visitors in Argentina.

import { type Zone } from '../phuketZones';

const LAKES = ['food', 'nightlife', 'activities', 'fitness', 'beaches', 'viewpoints', 'temples', 'rentals'] as Zone['categories'];
const MOUNTAIN = ['food', 'activities', 'fitness', 'viewpoints', 'rentals'] as Zone['categories'];

export const BARILOCHE_TOWNS: Zone[] = [
  { id: 'brc-centro', level: 'town', name: 'Bariloche centre', emoji: '🍫', vibes: ['Chocolate', 'Craft beer', 'Lakefront'], blurb: 'An alpine-style town of stone and timber on the shore of Lake Nahuel Huapi: the Centro Cívico, chocolate shops on Calle Mitre, craft-beer pubs and a lakeside promenade.', center: [-71.3065, -41.1345], radiusKm: 1.1, wiki: ['San Carlos de Bariloche', 'Centro Cívico (Bariloche)'], categories: LAKES, pinAnchor: 'right' },
  { id: 'brc-otto', level: 'town', name: 'Cerro Otto & Playa Bonita', emoji: '🚡', vibes: ['Cable car', 'Lake beach', 'Views'], blurb: 'The mountain right behind town, with a cable car to a revolving café at the top, and below it Playa Bonita, a lake beach for summer swims and sunsets.', center: [-71.385, -41.132], radiusKm: 2.2, wiki: ['Cerro Otto'], categories: LAKES, pinAnchor: 'top' },
  { id: 'brc-circuito-chico', level: 'town', name: 'Circuito Chico & Llao Llao', emoji: '🏞️', vibes: ['Lakes drive', 'Chairlift', 'Grand hotel'], blurb: 'The classic 60 km loop west of town: the Cerro Campanario chairlift, the Llao Llao hotel and its peninsula, forest trails, beaches and craft breweries. Best by bike, car or the local bus.', center: [-71.53, -41.07], radiusKm: 4.5, wiki: ['Llao Llao Hotel', 'Circuito Chico'], categories: LAKES, pinAnchor: 'top' },
  { id: 'brc-catedral', level: 'town', name: 'Cerro Catedral', emoji: '⛷️', vibes: ['Skiing', 'Hiking', 'Refugios'], blurb: 'One of the biggest ski areas in South America, 20 km from town, with lake views from the slopes. In summer, lifts and trails lead to mountain huts such as Refugio Frey.', center: [-71.455, -41.175], radiusKm: 3, wiki: ['Cerro Catedral'], categories: MOUNTAIN, pinAnchor: 'bottom' },
  { id: 'brc-victoria', level: 'town', name: 'Isla Victoria & Los Arrayanes', emoji: '⛴️', vibes: ['Boat trip', 'Island', 'Cinnamon trees'], blurb: 'Boats from Puerto Pañuelo cross the lake to forested Isla Victoria and the Arrayanes forest, a grove of cinnamon-barked myrtle trees found almost nowhere else.', center: [-71.565, -40.92], radiusKm: 6, wiki: ['Los Arrayanes National Park', 'Nahuel Huapi Lake'], categories: MOUNTAIN, pinAnchor: 'right' },
  { id: 'brc-angostura', level: 'town', name: 'Villa La Angostura', emoji: '🌲', vibes: ['Village', 'Seven Lakes', 'Forest'], blurb: 'A forest village of wooden chalets at the north end of the lake, 80 km from Bariloche, and the start of the Seven Lakes Route to San Martín de los Andes.', center: [-71.6438, -40.7622], radiusKm: 2, wiki: ['Villa La Angostura'], categories: LAKES, pinAnchor: 'left' },
  { id: 'brc-tronador', level: 'town', name: 'Tronador & Pampa Linda', emoji: '🧊', vibes: ['Glaciers', 'Waterfalls', 'Day trip'], blurb: 'A long, beautiful day trip (about 85 km, partly on gravel) to Pampa Linda below Monte Tronador, an extinct volcano covered in glaciers that crack and rumble like thunder.', center: [-71.81, -41.215], radiusKm: 3, wiki: ['Tronador'], categories: MOUNTAIN, pinAnchor: 'left' },
];

export const BARILOCHE_SPOTS: Zone[] = [
  // Centre
  { id: 'brc-centro-civico', level: 'spot', townId: 'brc-centro', name: 'Centro Cívico', blurb: 'The stone-and-log civic square by the lake, with the clock tower, the Patagonia museum and, often, St Bernard dogs posing for photos.', center: [-71.3097, -41.1335], radiusKm: 0.08, wiki: ['Centro Cívico (Bariloche)'], categories: ['temples', 'viewpoints'] },
  { id: 'brc-museo-patagonia', level: 'spot', townId: 'brc-centro', name: 'Museo de la Patagonia', blurb: 'A small museum in the Centro Cívico on the region’s nature, Mapuche peoples and history.', center: [-71.3095, -41.1333], radiusKm: 0.03, categories: ['temples'] },
  { id: 'brc-mitre', level: 'spot', townId: 'brc-centro', name: 'Calle Mitre', blurb: 'The main street, lined with chocolate shops (Mamuschka, Rapa Nui, Del Turista and more), outdoor gear and cafés.', center: [-71.3035, -41.134], radiusKm: 0.35, categories: ['food', 'activities'] },
  { id: 'brc-catedral-church', level: 'spot', townId: 'brc-centro', name: 'Cathedral of Nahuel Huapi', blurb: 'A neo-Gothic stone church on the lakeshore with stained glass showing local landscapes.', center: [-71.3028, -41.1328], radiusKm: 0.05, wiki: ['Cathedral of Our Lady of Nahuel Huapi'], categories: ['temples'] },
  // Cerro Otto & Playa Bonita
  { id: 'brc-otto-summit', level: 'spot', townId: 'brc-otto', name: 'Cerro Otto summit', blurb: 'Reached by cable car from km 5 of Avenida de los Pioneros: a revolving café, an art gallery and views over the lake and the peaks.', center: [-71.3758, -41.1448], radiusKm: 0.3, wiki: ['Cerro Otto'], categories: ['viewpoints', 'food'] },
  { id: 'brc-playa-bonita', level: 'spot', townId: 'brc-otto', name: 'Playa Bonita', blurb: 'A pebble beach at km 8 of Avenida Bustillo, looking out to Isla Huemul. Clear, cold water and great sunsets.', center: [-71.4033, -41.1172], radiusKm: 0.2, categories: ['beaches', 'viewpoints'] },
  // Circuito Chico & Llao Llao
  { id: 'brc-campanario', level: 'spot', townId: 'brc-circuito-chico', name: 'Cerro Campanario', blurb: 'A chairlift at km 17.5 to a viewpoint often listed among the best in the world, over lakes, islands and the Llao Llao peninsula.', center: [-71.4768, -41.0745], radiusKm: 0.3, categories: ['viewpoints'] },
  { id: 'brc-llao-llao', level: 'spot', townId: 'brc-circuito-chico', name: 'Llao Llao Hotel', blurb: 'The famous 1930s timber hotel on a hill between two lakes, with tea in the lounge for non-guests. Puerto Pañuelo, where the boats leave, is just below.', center: [-71.5311, -41.0577], radiusKm: 0.2, wiki: ['Llao Llao Hotel'], categories: ['viewpoints', 'food'] },
  { id: 'brc-capilla', level: 'spot', townId: 'brc-circuito-chico', name: 'Capilla San Eduardo', blurb: 'A little wooden chapel on a knoll near the Llao Llao, with a lake view behind it.', center: [-71.5273, -41.0546], radiusKm: 0.05, categories: ['temples', 'viewpoints'] },
  { id: 'brc-tacul', level: 'spot', townId: 'brc-circuito-chico', name: 'Villa Tacul', blurb: 'A quiet forest and lakeshore at the tip of the Llao Llao peninsula, with a beach and short walks.', center: [-71.5792, -41.0458], radiusKm: 0.4, categories: ['beaches', 'viewpoints'] },
  { id: 'brc-cerro-lopez', level: 'spot', townId: 'brc-circuito-chico', name: 'Cerro López', blurb: 'A steep hike up from Colonia Suiza to a mountain hut and ridge with views across the whole lake.', center: [-71.5739, -41.1014], radiusKm: 0.5, categories: ['viewpoints', 'fitness'] },
  // Cerro Catedral
  { id: 'brc-catedral-base', level: 'spot', townId: 'brc-catedral', name: 'Villa Catedral', blurb: 'The ski village at the foot of the lifts: ski hire, schools, restaurants and the cable car up the mountain.', center: [-71.44, -41.165], radiusKm: 0.4, categories: ['activities', 'rentals', 'food'] },
  { id: 'brc-frey', level: 'spot', townId: 'brc-catedral', name: 'Refugio Frey', blurb: 'A stone mountain hut by a lake among granite spires, about four hours’ hike from Villa Catedral.', center: [-71.4863, -41.1982], radiusKm: 0.3, wiki: ['Refugio Frey'], categories: ['viewpoints', 'fitness'] },
  { id: 'brc-gutierrez', level: 'spot', townId: 'brc-catedral', name: 'Lago Gutiérrez', blurb: 'A long lake below Cerro Catedral, with beaches for summer swims and a walk to the Los Duendes waterfall.', center: [-71.4103, -41.1867], radiusKm: 1.2, categories: ['beaches', 'viewpoints'] },
  // Isla Victoria & Los Arrayanes
  { id: 'brc-isla-victoria', level: 'spot', townId: 'brc-victoria', name: 'Isla Victoria', blurb: 'The largest island in the lake, with forest trails, beaches and stands of giant sequoias planted a century ago.', center: [-71.5381, -40.9531], radiusKm: 2, categories: ['viewpoints', 'beaches'] },
  { id: 'brc-arrayanes', level: 'spot', townId: 'brc-victoria', name: 'Bosque de Arrayanes', blurb: 'A grove of cinnamon-coloured arrayán trees at the tip of the Quetrihue peninsula, seen from a wooden boardwalk.', center: [-71.6167, -40.8333], radiusKm: 1.2, wiki: ['Los Arrayanes National Park'], categories: ['viewpoints'] },
  // Tronador
  { id: 'brc-pampa-linda', level: 'spot', townId: 'brc-tronador', name: 'Pampa Linda', blurb: 'A meadow at the end of the road with a lodge, campsite and trailheads up towards the glaciers.', center: [-71.7836, -41.2289], radiusKm: 0.6, categories: ['viewpoints', 'food'] },
  { id: 'brc-ventisquero-negro', level: 'spot', townId: 'brc-tronador', name: 'Ventisquero Negro', blurb: 'The “black glacier”, darkened by rock and dust, breaking into a grey lake below Tronador.', center: [-71.8333, -41.2047], radiusKm: 0.5, categories: ['viewpoints'] },
];

export const BARILOCHE_ZONES: Zone[] = [...BARILOCHE_TOWNS, ...BARILOCHE_SPOTS];
