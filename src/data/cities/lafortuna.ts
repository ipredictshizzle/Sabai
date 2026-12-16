// La Fortuna & Arenal: the town, the volcano and its hot springs, the hanging bridges, El Castillo and Lake Arenal,
// with Río Celeste and Monteverde's cloud forest as further trips (kept off-screen on arrival by the region's frameKm).
// Coordinates checked against Mapbox search (WGS84).
// Cannabis: there is no legal sale of cannabis to tourists in Costa Rica, so nothing of the kind is listed here.

import { CITY_NO_BEACH, type Zone } from '../phuketZones';

export const LAFORTUNA_TOWNS: Zone[] = [
  { id: 'lf-town', level: 'town', name: 'La Fortuna town', emoji: '🏘️', vibes: ['Tour base', 'Sodas', 'Volcano views'], blurb: 'A friendly town at the foot of Arenal, full of tour agencies, sodas and hotels, with the volcano filling the sky behind the church on clear mornings.', center: [-84.6445, 10.4714], radiusKm: 0.9, wiki: ['La Fortuna, San Carlos'], categories: CITY_NO_BEACH, pinAnchor: 'right' },
  { id: 'lf-waterfall', level: 'town', name: 'La Fortuna Waterfall', emoji: '💦', vibes: ['70 m fall', 'Swimming', '500 steps'], blurb: 'A 70 m waterfall dropping into a jungle pool 5 km south of town, reached by about 500 steps.', center: [-84.6764, 10.4409], radiusKm: 0.6, categories: CITY_NO_BEACH, pinAnchor: 'bottom' },
  { id: 'lf-volcano', level: 'town', name: 'Arenal Volcano', emoji: '🌋', vibes: ['Lava trails', 'Rainforest', 'Perfect cone'], blurb: 'The near-perfect cone that erupted daily until 2010. Trails cross old lava flows and rainforest in the national park and private reserves around its base.', center: [-84.715, 10.4635], radiusKm: 2.2, wiki: ['Arenal Volcano', 'Arenal Volcano National Park'], categories: CITY_NO_BEACH, pinAnchor: 'top' },
  { id: 'lf-hotsprings', level: 'town', name: 'Hot springs road', emoji: '♨️', vibes: ['Thermal pools', 'Spas', 'Free hot river'], blurb: 'The road west from town towards the lake, lined with volcano-heated pools: Tabacón, Baldi, EcoTermales, The Springs and a free hot river.', center: [-84.7, 10.488], radiusKm: 2.2, categories: CITY_NO_BEACH, pinAnchor: 'right' },
  { id: 'lf-lake', level: 'town', name: 'Lake Arenal & the bridges', emoji: '🌉', vibes: ['Hanging bridges', 'Lake views', 'Windy'], blurb: 'The dam and the big lake behind the volcano, with the Místico hanging bridges in the forest above. The road round the lake is one of the prettiest drives in the country.', center: [-84.775, 10.495], radiusKm: 2.5, wiki: ['Lake Arenal'], categories: CITY_NO_BEACH, pinAnchor: 'left' },
  { id: 'lf-castillo', level: 'town', name: 'El Castillo', emoji: '🦋', vibes: ['Quiet village', 'Zip lines', 'Lake views'], blurb: 'A small village on a ridge between the volcano and the lake, with Sky Adventures’ zip lines and treetop trams, butterfly gardens and lovely lodges.', center: [-84.749, 10.4275], radiusKm: 1.3, categories: CITY_NO_BEACH, pinAnchor: 'bottom' },
  { id: 'lf-rio-celeste', level: 'town', name: 'Río Celeste', emoji: '💙', vibes: ['Sky-blue river', 'Waterfall', 'Tenorio volcano'], blurb: 'A river that turns bright turquoise where two streams meet, in Tenorio Volcano National Park, about 1.5–2 hours north-west of La Fortuna.', center: [-84.9875, 10.715], radiusKm: 2.0, wiki: ['Tenorio Volcano National Park'], categories: CITY_NO_BEACH, pinAnchor: 'top' },
  { id: 'lf-monteverde', level: 'town', name: 'Monteverde', emoji: '🌫️', vibes: ['Cloud forest', 'Quetzals', 'Night walks'], blurb: 'The famous cloud forest on the Continental Divide, around the village of Santa Elena: misty reserves, hanging bridges, night walks and a chance of a resplendent quetzal. About 3–4 hours by road from La Fortuna, or a jeep-boat-jeep shuttle across the lake.', center: [-84.81, 10.32], radiusKm: 2.8, wiki: ['Monteverde', 'Monteverde Cloud Forest Reserve'], categories: CITY_NO_BEACH, pinAnchor: 'bottom' },
];

export const LAFORTUNA_SPOTS: Zone[] = [
  // La Fortuna town
  { id: 'lf-church', level: 'spot', townId: 'lf-town', name: 'Church and park', blurb: 'The white church and central park, with the classic view of Arenal rising right behind it.', center: [-84.646, 10.4716], radiusKm: 0.1, categories: ['temples', 'viewpoints'] },
  { id: 'lf-bogarin', level: 'spot', townId: 'lf-town', name: 'Bogarín Trail', blurb: 'A small private reserve on the edge of town where sloths, toucans and frogs are easy to spot.', center: [-84.6507, 10.4703], radiusKm: 0.25, categories: ['viewpoints', 'activities'] },
  // La Fortuna Waterfall
  { id: 'lf-catarata', level: 'spot', townId: 'lf-waterfall', name: 'La Fortuna Waterfall pool', blurb: 'The plunge pool below the falls. Swim downstream, where the water is calmer, not under the fall itself.', center: [-84.6764, 10.4409], radiusKm: 0.2, categories: ['viewpoints', 'activities'] },
  { id: 'lf-cerro-chato', level: 'spot', townId: 'lf-waterfall', name: 'Cerro Chato', blurb: 'Arenal’s dormant older sister, with a green crater lake at the end of a steep, muddy hike.', center: [-84.6915, 10.4425], radiusKm: 0.6, categories: ['viewpoints', 'fitness'] },
  // Arenal Volcano
  { id: 'lf-national-park', level: 'spot', townId: 'lf-volcano', name: 'Arenal Volcano National Park', blurb: 'The park’s visitor centre and trails over the 1992 lava flow and through secondary forest, with a lookout facing the cone.', center: [-84.7281, 10.4612], radiusKm: 0.8, wiki: ['Arenal Volcano National Park'], categories: ['viewpoints', 'activities'] },
  { id: 'lf-1968', level: 'spot', townId: 'lf-volcano', name: 'Arenal 1968 trails', blurb: 'A private reserve with trails across the lava from the 1968 eruption and a lookout over the lake and volcano.', center: [-84.7366, 10.4663], radiusKm: 0.6, categories: ['viewpoints', 'activities'] },
  { id: 'lf-observatory', level: 'spot', townId: 'lf-volcano', name: 'Arenal Observatory Lodge', blurb: 'A lodge built for volcanologists on the volcano’s south side, with trails and a waterfall open to day visitors.', center: [-84.7103, 10.4378], radiusKm: 0.5, categories: ['viewpoints', 'food'] },
  // Hot springs road
  { id: 'lf-tabacon', level: 'spot', townId: 'lf-hotsprings', name: 'Tabacón', blurb: 'The most famous hot springs: a warm river with cascades and pools through a lush garden. Day passes include lunch or dinner.', center: [-84.722, 10.4916], radiusKm: 0.3, categories: ['fitness', 'food'] },
  { id: 'lf-baldi', level: 'spot', townId: 'lf-hotsprings', name: 'Baldi Hot Springs', blurb: 'A big resort with dozens of pools of different temperatures, water slides and swim-up bars.', center: [-84.6807, 10.4831], radiusKm: 0.25, categories: ['fitness', 'nightlife'] },
  { id: 'lf-ecotermales', level: 'spot', townId: 'lf-hotsprings', name: 'EcoTermales', blurb: 'Quieter pools in the forest with a limited number of visitors per session. Book ahead.', center: [-84.6749, 10.4839], radiusKm: 0.2, categories: ['fitness'] },
  { id: 'lf-free-river', level: 'spot', townId: 'lf-hotsprings', name: 'Free hot river', blurb: 'Where locals soak for free in the warm stream that flows down from Tabacón, under the trees by the road.', center: [-84.7234, 10.4891], radiusKm: 0.15, categories: ['fitness', 'viewpoints'] },
  { id: 'lf-springs', level: 'spot', townId: 'lf-hotsprings', name: 'The Springs', blurb: 'A luxury resort on a hill with many hot pools, a wildlife sanctuary and adventure park. Day passes available.', center: [-84.6882, 10.5192], radiusKm: 0.35, categories: ['fitness', 'food', 'activities'] },
  // Lake Arenal & the bridges
  { id: 'lf-mistico', level: 'spot', townId: 'lf-lake', name: 'Místico hanging bridges', blurb: 'A 3 km loop of fixed and hanging bridges through the rainforest canopy, with views of the volcano. Go early for birds and sloths.', center: [-84.7542, 10.4875], radiusKm: 0.5, categories: ['viewpoints', 'activities'] },
  { id: 'lf-dam', level: 'spot', townId: 'lf-lake', name: 'Arenal dam', blurb: 'The dam at the east end of the lake, a good stop for photos of the volcano over the water.', center: [-84.7604, 10.4743], radiusKm: 0.3, categories: ['viewpoints'] },
  // El Castillo
  { id: 'lf-sky', level: 'spot', townId: 'lf-castillo', name: 'Sky Adventures Arenal', blurb: 'An aerial tram, zip lines and hanging bridges above the forest, with views of the lake.', center: [-84.7349, 10.4269], radiusKm: 0.4, categories: ['activities', 'viewpoints'] },
  // Monteverde
  { id: 'lf-mv-reserve', level: 'spot', townId: 'lf-monteverde', name: 'Monteverde Cloud Forest Reserve', blurb: 'The original reserve: mossy, misty trails, a hanging bridge on the Continental Divide and hummingbirds by the café.', center: [-84.7877, 10.3034], radiusKm: 1.0, wiki: ['Monteverde Cloud Forest Reserve'], categories: ['viewpoints', 'activities'] },
  { id: 'lf-santa-elena', level: 'spot', townId: 'lf-monteverde', name: 'Santa Elena Reserve', blurb: 'A higher, quieter community reserve north of the village, with good chances of seeing the volcano on clear days.', center: [-84.7961, 10.3437], radiusKm: 0.7, categories: ['viewpoints', 'activities'] },
  { id: 'lf-selvatura', level: 'spot', townId: 'lf-monteverde', name: 'Selvatura Park', blurb: 'Hanging bridges and one of the longest zip-line circuits in the cloud forest.', center: [-84.7932, 10.3434], radiusKm: 0.4, categories: ['activities'] },
  { id: 'lf-curi-cancha', level: 'spot', townId: 'lf-monteverde', name: 'Curi-Cancha Reserve', blurb: 'A small, well-kept reserve with open views, popular with birders hoping for quetzals.', center: [-84.8075, 10.3064], radiusKm: 0.4, categories: ['viewpoints'] },
];

export const LAFORTUNA_ZONES: Zone[] = [...LAFORTUNA_TOWNS, ...LAFORTUNA_SPOTS];
