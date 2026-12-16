// Uyuni & the salt flat: the railway town of Uyuni with its train cemetery, the salt workers' village of
// Colchani, the eastern Salar de Uyuni (the first salt hotel, the Dakar monument and the Ojos del Salar),
// Isla Incahuasi and Tunupa volcano across the flat, the old mining town of Pulacayo, and the high
// lagoons, deserts and geysers of the south-west on the classic multi-day tours (far zones, kept off the
// arrival frame with the region's frameKm). Coordinates checked against Mapbox search (WGS84).
// Cannabis: there is no legal way for tourists to buy cannabis in Bolivia, so nothing of the kind is listed here.

import type { Zone } from '../phuketZones';

const DESERT: Zone['categories'] = ['viewpoints', 'activities'];

export const UYUNI_TOWNS: Zone[] = [
  { id: 'uyu-town', level: 'town', name: 'Uyuni', emoji: '🚂', vibes: ['Tour base', 'Railway town', 'Wide streets'], blurb: 'A windswept railway town at about 3,700 m on the edge of the salt flat, and the base for almost every Salar tour: agencies, simple hotels, pizza places and a market for warm hats and gloves, with old locomotives rusting just outside town.', center: [-66.8224, -20.4626], radiusKm: 1.0, wiki: ['Uyuni'], categories: ['food', 'nightlife', 'activities', 'temples', 'viewpoints'], pinAnchor: 'right' },
  { id: 'uyu-colchani', level: 'town', name: 'Colchani', emoji: '🧂', vibes: ['Salt workers', 'Crafts', 'Gateway to the flat'], blurb: 'A small village on the eastern shore of the salar where families dig, dry and pack salt by hand, with craft stalls, salt-block buildings and a little salt museum.', center: [-66.9378, -20.3006], radiusKm: 0.6, wiki: ['Colchani'], categories: ['activities', 'food', 'viewpoints'], pinAnchor: 'left' },
  { id: 'uyu-salar', level: 'town', name: 'Salar de Uyuni', emoji: '🤍', vibes: ['Endless white', 'Mirror effect', 'Perspective photos'], blurb: 'The world’s largest salt flat, over 10,000 km² of white hexagons at about 3,650 m. In the dry season it is a dazzling white plain; after rain (around January to March) a thin layer of water turns it into a giant mirror of the sky.', center: [-67.03, -20.32], radiusKm: 4.0, wiki: ['Salar de Uyuni'], categories: DESERT, pinAnchor: 'right' },
  { id: 'uyu-incahuasi', level: 'town', name: 'Isla Incahuasi', emoji: '🌵', vibes: ['Giant cacti', 'Island in the salt', 'Big views'], blurb: 'A rocky “island” of coral fossils and giant cacti in the middle of the salar, about 80 km west of Uyuni, with a short, steep trail to the top and a 360° view of white.', center: [-67.6252, -20.242], radiusKm: 0.6, wiki: ['Isla Incahuasi'], categories: DESERT, pinAnchor: 'top' },
  { id: 'uyu-tunupa', level: 'town', name: 'Tunupa & Coqueza', emoji: '🌋', vibes: ['Volcano', 'Mummies', 'Quiet village'], blurb: 'The village of Coqueza on the northern shore of the salar, below the striped slopes of Tunupa volcano, with a small cave of mummies and a walk up to a viewpoint over the flat.', center: [-67.6262, -19.9013], radiusKm: 1.5, wiki: ['Tunupa'], categories: DESERT, pinAnchor: 'right' },
  { id: 'uyu-pulacayo', level: 'town', name: 'Pulacayo', emoji: '⛏️', vibes: ['Ghost mining town', 'Old steam engines', 'History'], blurb: 'A half-abandoned silver-mining town about 20 km east of Uyuni, with old steam locomotives and the remains of one of Bolivia’s great 19th-century mines.', center: [-66.6983, -20.3886], radiusKm: 0.6, wiki: ['Pulacayo'], categories: ['temples', 'viewpoints', 'activities'], pinAnchor: 'right' },
  { id: 'uyu-hedionda', level: 'town', name: 'Laguna Hedionda', emoji: '🦩', vibes: ['Flamingos', 'High lagoons', 'Volcanoes'], blurb: 'The first of the high lagoons on the route south, at about 4,100 m: shallow, mineral-rich water with three species of flamingo feeding against a backdrop of volcanoes.', center: [-68.0475, -21.5683], radiusKm: 1.0, categories: DESERT, pinAnchor: 'left' },
  { id: 'uyu-villa-mar', level: 'town', name: 'Villa Mar & the Valley of Rocks', emoji: '🪨', vibes: ['Rock towers', 'Llamas', 'Overnight stop'], blurb: 'A small village on the lagoons route where many tours stop for the night, near a valley of huge wind-carved rocks.', center: [-67.4815, -21.7551], radiusKm: 1.5, categories: DESERT, pinAnchor: 'right' },
  { id: 'uyu-colorada', level: 'town', name: 'Laguna Colorada', emoji: '🟥', vibes: ['Red lagoon', 'Flamingos', 'Eduardo Avaroa reserve'], blurb: 'A shallow lake at about 4,300 m coloured red by algae and minerals, with white borax islands and thousands of flamingos, inside the Eduardo Avaroa Andean Fauna National Reserve.', center: [-67.7757, -22.1992], radiusKm: 2.5, wiki: ['Laguna Colorada'], categories: DESERT, pinAnchor: 'right' },
  { id: 'uyu-sol-manana', level: 'town', name: 'Sol de Mañana & Polques', emoji: '♨️', vibes: ['Geysers', 'Bubbling mud', 'Hot springs'], blurb: 'A field of steaming fumaroles and boiling mud pools at about 4,900 m, best at dawn, and the hot-spring pool of Polques by the Chalviri salt lake below.', center: [-67.705, -22.48], radiusKm: 2.5, categories: DESERT, pinAnchor: 'left' },
  { id: 'uyu-verde', level: 'town', name: 'Laguna Verde & Licancabur', emoji: '💚', vibes: ['Green lagoon', 'Perfect volcano', 'Border with Chile'], blurb: 'A lake at the foot of the cone of Licancabur volcano, in the far south-west corner of Bolivia, which turns emerald green when the wind stirs up its minerals. The Chilean border and the road to San Pedro de Atacama are nearby.', center: [-67.8103, -22.7986], radiusKm: 2.0, wiki: ['Laguna Verde (Bolivia)', 'Licancabur'], categories: DESERT, pinAnchor: 'right' },
];

export const UYUNI_SPOTS: Zone[] = [
  // Uyuni
  { id: 'uyu-train-cemetery', level: 'spot', townId: 'uyu-town', name: 'Train cemetery', blurb: 'Dozens of rusting steam locomotives and wagons from the early 20th century, abandoned on the plain about 3 km south-west of town. The first stop on most tours.', center: [-66.8379, -20.4816], radiusKm: 0.3, categories: ['viewpoints', 'activities'] },
  { id: 'uyu-plaza-arce', level: 'spot', townId: 'uyu-town', name: 'Plaza Arce & the clock tower', blurb: 'The main square and the avenues around it, with the clock tower, tour agencies, cafés and restaurants.', center: [-66.8235, -20.463], radiusKm: 0.15, categories: ['food', 'nightlife', 'activities'] },
  // Colchani
  { id: 'uyu-colchani-market', level: 'spot', townId: 'uyu-colchani', name: 'Colchani crafts and salt museum', blurb: 'Stalls of alpaca and llama wool, salt carvings and souvenirs, and a small museum built of salt blocks.', center: [-66.9409, -20.3019], radiusKm: 0.15, categories: ['activities'] },
  // Salar de Uyuni
  { id: 'uyu-playa-blanca', level: 'spot', townId: 'uyu-salar', name: 'Dakar monument & the first salt hotel', blurb: 'A salt sculpture of the Dakar Rally logo, flags left by travellers from around the world and the old Playa Blanca salt hotel, out on the flat.', center: [-67.045, -20.33], radiusKm: 0.3, categories: ['viewpoints', 'activities'] },
  { id: 'uyu-ojos', level: 'spot', townId: 'uyu-salar', name: 'Ojos del Salar', blurb: 'Small bubbling pools in the salt crust, where water from below the flat rises to the surface.', center: [-66.9969, -20.312], radiusKm: 0.2, categories: ['viewpoints'] },
  // Isla Incahuasi
  { id: 'uyu-pescado', level: 'spot', townId: 'uyu-incahuasi', name: 'Isla del Pescado', blurb: 'A larger, quieter cactus-covered island west of Incahuasi, said to look like a fish when its reflection shows in the wet season.', center: [-67.8075, -20.1431], radiusKm: 0.8, categories: ['viewpoints'] },
  // Laguna Colorada
  { id: 'uyu-arbol-piedra', level: 'spot', townId: 'uyu-colorada', name: 'Árbol de Piedra', blurb: 'A wind-sculpted rock shaped like a tree, standing in the Siloli desert north of Laguna Colorada.', center: [-67.8833, -22.0519], radiusKm: 0.3, categories: ['viewpoints'] },
  // Sol de Mañana & Polques
  { id: 'uyu-geysers', level: 'spot', townId: 'uyu-sol-manana', name: 'Sol de Mañana geysers', blurb: 'Fumaroles and boiling mud pots at about 4,900 m: stay on the firm, marked ground, as the crust near the pools is thin.', center: [-67.7562, -22.4341], radiusKm: 0.4, categories: ['viewpoints'] },
  { id: 'uyu-polques', level: 'spot', townId: 'uyu-sol-manana', name: 'Polques hot springs', blurb: 'A natural hot pool on the shore of Laguna Chalviri, a welcome warm soak on a cold morning.', center: [-67.6491, -22.5357], radiusKm: 0.2, categories: ['activities'] },
];

export const UYUNI_ZONES: Zone[] = [...UYUNI_TOWNS, ...UYUNI_SPOTS];
