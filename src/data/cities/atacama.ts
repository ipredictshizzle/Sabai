// San Pedro de Atacama: the adobe village (level 1 town with level 2 spots) and the desert sights around it,
// from the Moon Valley next door to the El Tatio geysers and the high lagoons 100 km away.
// Coordinates checked against Mapbox search and Wikipedia.
// Cannabis: there is no legal sale of cannabis to tourists in Chile, so nothing of the kind is listed here.

import { CITY_NO_BEACH, type Zone } from '../phuketZones';

const DESERT: Zone['categories'] = ['viewpoints', 'activities', 'temples', 'fitness'];

export const ATACAMA_TOWNS: Zone[] = [
  { id: 'spa-pueblo', level: 'town', name: 'San Pedro village', emoji: '⛪', vibes: ['Adobe', 'Tour agencies', 'Stargazing'], blurb: 'A small adobe oasis town at 2,400 m: dusty lanes of restaurants, hostels and tour agencies around the white church and the plaza. Every trip starts here.', center: [-68.2005, -22.911], radiusKm: 0.8, wiki: ['San Pedro de Atacama', 'Church of San Pedro de Atacama'], categories: CITY_NO_BEACH, pinAnchor: 'bottom' },
  { id: 'spa-quitor', level: 'town', name: 'Pukará de Quitor & Catarpe', emoji: '🏯', vibes: ['Ruins', 'Bike ride', 'Canyon'], blurb: 'A 12th-century hillside fortress just north of the village, with a canyon trail beyond. An easy bike ride or walk.', center: [-68.214, -22.887], radiusKm: 1.2, wiki: ['Pukará de Quitor'], categories: DESERT, pinAnchor: 'top' },
  { id: 'spa-muerte', level: 'town', name: 'Valle de la Muerte', emoji: '🏜️', vibes: ['Dunes', 'Sandboarding', 'Sunset'], blurb: 'Death Valley (also called Mars Valley): steep red ridges and a giant dune for sandboarding, 3 km from the village.', center: [-68.246, -22.907], radiusKm: 1.5, wiki: ['Valle de la Muerte (Chile)'], categories: DESERT, pinAnchor: 'left' },
  { id: 'spa-luna', level: 'town', name: 'Valle de la Luna', emoji: '🌙', vibes: ['Moonscape', 'Salt caves', 'Sunset'], blurb: 'The Moon Valley: wind-carved salt ridges, caves and dunes in the Cordillera de la Sal. Famous at sunset, when the Andes turn pink.', center: [-68.3, -22.917], radiusKm: 4, wiki: ['Valle de la Luna (Chile)'], categories: DESERT, pinAnchor: 'left' },
  { id: 'spa-tulor', level: 'town', name: 'Aldea de Tulor', emoji: '🛖', vibes: ['Archaeology', 'Adobe village', 'Quiet'], blurb: 'The round adobe houses of a village around 2,800 years old, half buried in sand, a short drive or bike ride south-west of San Pedro.', center: [-68.2425, -22.9681], radiusKm: 0.8, wiki: ['Tulor'], categories: DESERT, pinAnchor: 'bottom' },
  { id: 'spa-salar', level: 'town', name: 'Salar de Atacama lagoons', emoji: '🦩', vibes: ['Floating', 'Flamingos', 'Salt flat'], blurb: 'Chile’s biggest salt flat: float in the salty Laguna Cejar, watch flamingos at Chaxa, and see the sunset reflected in Tebinquiche.', center: [-68.18, -23.2], radiusKm: 12, wiki: ['Salar de Atacama', 'Los Flamencos National Reserve'], categories: DESERT, pinAnchor: 'right' },
  { id: 'spa-altiplano', level: 'town', name: 'Altiplanic lagoons', emoji: '🏔️', vibes: ['4,000 m', 'Deep blue', 'Vicuñas'], blurb: 'The deep-blue Miscanti and Miñiques lagoons under snowy volcanoes at about 4,100 m, usually visited with the Piedras Rojas salt lake on a full-day tour.', center: [-67.82, -23.68], radiusKm: 10, wiki: ['Laguna Miscanti', 'Miñiques'], categories: DESERT, pinAnchor: 'right' },
  { id: 'spa-tatio', level: 'town', name: 'El Tatio & Puritama', emoji: '♨️', vibes: ['Geysers', 'Sunrise', 'Hot springs'], blurb: 'The world’s highest big geyser field, at 4,300 m, steaming at sunrise, with the Puritama hot-spring pools and the hamlet of Machuca on the way back.', center: [-68.03, -22.53], radiusKm: 12, wiki: ['El Tatio', 'Puritama Hot Springs'], categories: DESERT, pinAnchor: 'top' },
  { id: 'spa-arcoiris', level: 'town', name: 'Valle del Arcoíris', emoji: '🌈', vibes: ['Coloured rock', 'Petroglyphs', 'Half day'], blurb: 'Rainbow Valley: hills striped red, green and white by minerals, usually combined with the rock carvings of Hierbas Buenas.', center: [-68.2408, -22.6412], radiusKm: 3, categories: DESERT, pinAnchor: 'left' },
];

export const ATACAMA_SPOTS: Zone[] = [
  // San Pedro village
  { id: 'spa-iglesia', level: 'spot', townId: 'spa-pueblo', name: 'Church of San Pedro', blurb: 'A white adobe church from the 17th century, with a ceiling of cactus wood tied with leather straps.', center: [-68.2005, -22.911], radiusKm: 0.05, wiki: ['Church of San Pedro de Atacama'], categories: ['temples'] },
  { id: 'spa-caracoles', level: 'spot', townId: 'spa-pueblo', name: 'Calle Caracoles', blurb: 'The main street: restaurants with fire pits, bakeries, tour agencies and gear shops. Busy from late afternoon.', center: [-68.2021, -22.9116], radiusKm: 0.2, categories: ['food', 'nightlife', 'activities', 'rentals'] },
  { id: 'spa-feria', level: 'spot', townId: 'spa-pueblo', name: 'Craft market', blurb: 'Stalls of alpaca knitwear, ceramics and souvenirs beside the plaza.', center: [-68.2004, -22.9098], radiusKm: 0.05, categories: ['activities'] },
  { id: 'spa-museo', level: 'spot', townId: 'spa-pueblo', name: 'Gustavo Le Paige Museum', blurb: 'The archaeological museum of the Atacameño (Lickan Antay) culture, founded by a Belgian Jesuit priest. Check opening times before you go.', center: [-68.1964, -22.9059], radiusKm: 0.06, wiki: ['Gustavo Le Paige Archaeological Museum'], categories: ['temples', 'activities'] },
  // Pukará de Quitor
  { id: 'spa-pukara', level: 'spot', townId: 'spa-quitor', name: 'Pukará de Quitor', blurb: 'Stone fortress ruins on a hillside. Climb to the top for a view over the oasis and the Licancabur volcano.', center: [-68.2144, -22.8908], radiusKm: 0.2, wiki: ['Pukará de Quitor'], categories: ['temples', 'viewpoints', 'fitness'] },
  // Valle de la Luna
  { id: 'spa-luna-valley', level: 'spot', townId: 'spa-luna', name: 'Moon Valley viewpoints', blurb: 'Inside the reserve: the Great Dune, the Tres Marías salt figures and the salt caves. Tickets are sold online for set times.', center: [-68.323, -22.9112], radiusKm: 1.5, wiki: ['Valle de la Luna (Chile)'], categories: ['viewpoints', 'activities'] },
  // Salar de Atacama
  { id: 'spa-cejar', level: 'spot', townId: 'spa-salar', name: 'Laguna Cejar', blurb: 'A lagoon so salty you float like in the Dead Sea. Visits are limited, so book a tour or a ticket; rinse off afterwards.', center: [-68.214, -23.0636], radiusKm: 0.4, categories: ['viewpoints', 'activities'] },
  { id: 'spa-tebinquiche', level: 'spot', townId: 'spa-salar', name: 'Laguna Tebinquiche', blurb: 'Shallow lagoons on the white salt crust where tours stop for sunset and a pisco sour.', center: [-68.2519, -23.1364], radiusKm: 0.6, categories: ['viewpoints'] },
  { id: 'spa-chaxa', level: 'spot', townId: 'spa-salar', name: 'Laguna Chaxa', blurb: 'Flamingo lagoon in the Los Flamencos reserve, in the middle of the salt flat. Best early or late in the day.', center: [-68.1662, -23.328], radiusKm: 0.6, wiki: ['Los Flamencos National Reserve'], categories: ['viewpoints', 'activities'] },
  { id: 'spa-toconao', level: 'spot', townId: 'spa-salar', name: 'Toconao', blurb: 'A village built of white volcanic stone, with an old bell tower and the green Jerez gorge of fruit orchards.', center: [-68.0073, -23.1908], radiusKm: 0.5, wiki: ['Toconao'], categories: ['temples', 'food', 'viewpoints'] },
  // Altiplanic lagoons
  { id: 'spa-miscanti', level: 'spot', townId: 'spa-altiplano', name: 'Laguna Miscanti', blurb: 'A dark-blue lake at 4,140 m under Cerro Miscanti, with the smaller Miñiques next door. Keep to the marked paths.', center: [-67.765, -23.725], radiusKm: 1.5, wiki: ['Laguna Miscanti'], categories: ['viewpoints'] },
  { id: 'spa-socaire', level: 'spot', townId: 'spa-altiplano', name: 'Socaire', blurb: 'A high village of terraced fields where tours stop for lunch on the way to the lagoons.', center: [-67.8898, -23.5903], radiusKm: 0.4, categories: ['food', 'temples'] },
  // El Tatio & Puritama
  { id: 'spa-geysers', level: 'spot', townId: 'spa-tatio', name: 'El Tatio geysers', blurb: 'Dozens of geysers and fumaroles, at their best just after sunrise when it is well below zero. There is a thermal pool to warm up in.', center: [-68.0121, -22.3429], radiusKm: 1.0, wiki: ['El Tatio'], categories: ['viewpoints', 'activities'] },
  { id: 'spa-machuca', level: 'spot', townId: 'spa-tatio', name: 'Machuca', blurb: 'A tiny hamlet of adobe and straw with a little church, where tours stop for llama skewers and empanadas.', center: [-68.0643, -22.5969], radiusKm: 0.2, categories: ['food', 'temples'] },
  { id: 'spa-puritama', level: 'spot', townId: 'spa-tatio', name: 'Puritama hot springs', blurb: 'A chain of natural hot pools (about 30 °C) in a green canyon, with wooden walkways. Book ahead.', center: [-68.0447, -22.7208], radiusKm: 0.3, wiki: ['Puritama Hot Springs'], categories: ['activities', 'viewpoints'] },
];

export const ATACAMA_ZONES: Zone[] = [...ATACAMA_TOWNS, ...ATACAMA_SPOTS];
