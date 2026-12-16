// Puno and Lake Titicaca: the town (level 1 towns and level 2 spots), the Uros floating islands, Taquile,
// Amantaní, the Capachica peninsula, Sillustani and Chucuito.
// Coordinates checked against Mapbox search (WGS84).
// Cannabis: there is no legal way for tourists to buy cannabis in Peru, so nothing of the kind is listed here.

import { CITY_NO_BEACH, type Zone } from '../phuketZones';

const ISLAND: Zone['categories'] = ['activities', 'viewpoints', 'temples', 'food'];

export const PUNO_TOWNS: Zone[] = [
  { id: 'pun-puno', level: 'town', name: 'Puno town', emoji: '🎭', vibes: ['Folklore capital', 'Lake port', '3,800 m'], blurb: 'Peru’s folklore capital on the shore of Lake Titicaca at 3,830 m: a pedestrian high street, a baroque cathedral, hill viewpoints and the port for boats to the islands.', center: [-70.026, -15.839], radiusKm: 1.0, wiki: ['Puno'], categories: CITY_NO_BEACH, pinAnchor: 'right' },
  { id: 'pun-uros', level: 'town', name: 'Uros floating islands', emoji: '🛶', vibes: ['Reed islands', 'Boats', 'Half day'], blurb: 'Dozens of islands made of layered totora reeds, home to Uros families who build their boats and houses from the same reeds. About 30 minutes by boat from Puno.', center: [-69.9739, -15.814], radiusKm: 1.2, wiki: ['Uros'], categories: ISLAND, pinAnchor: 'left' },
  { id: 'pun-taquile', level: 'town', name: 'Taquile', emoji: '🧶', vibes: ['Knitting men', 'Island walks', 'Lake views'], blurb: 'A long, hilly island whose men knit and women weave textiles recognised by UNESCO, with Inca terraces, a main square and views of Bolivia’s snowy peaks.', center: [-69.686, -15.772], radiusKm: 2.0, wiki: ['Taquile'], categories: ISLAND, pinAnchor: 'right' },
  { id: 'pun-amantani', level: 'town', name: 'Amantaní', emoji: '🏡', vibes: ['Homestays', 'Hill temples', 'Starry nights'], blurb: 'A peaceful island of farming communities where visitors stay overnight with local families, and climb to the Pachamama and Pachatata temples for sunset.', center: [-69.71, -15.664], radiusKm: 2.5, wiki: ['Amantaní'], categories: ISLAND, pinAnchor: 'top' },
  { id: 'pun-capachica', level: 'town', name: 'Llachón & Capachica', emoji: '🏞️', vibes: ['Community tourism', 'Kayaking', 'Quiet'], blurb: 'A peninsula of villages and beaches where communities run homestays, kayaking and walks, reachable by road or by boat.', center: [-69.7853, -15.7251], radiusKm: 2.0, categories: ['activities', 'viewpoints', 'beaches', 'food'], pinAnchor: 'right' },
  { id: 'pun-sillustani', level: 'town', name: 'Sillustani', emoji: '🗿', vibes: ['Funerary towers', 'Lake Umayo', 'Sunset'], blurb: 'Tall stone funerary towers (chullpas) of the Colla and Inca peoples on a peninsula over Lake Umayo, about 45 minutes from Puno.', center: [-70.159, -15.7214], radiusKm: 0.6, wiki: ['Sillustani'], categories: ['temples', 'viewpoints'], pinAnchor: 'left' },
  { id: 'pun-chucuito', level: 'town', name: 'Chucuito', emoji: '🪨', vibes: ['Colonial village', 'Inca Uyu', 'Lakeside'], blurb: 'A lakeside village south of Puno with colonial churches and the curious Inca Uyu, a walled Inca enclosure filled with carved stone phalluses.', center: [-69.8896, -15.8942], radiusKm: 0.6, wiki: ['Chucuito'], categories: ['temples', 'viewpoints'], pinAnchor: 'right' },
];

export const PUNO_SPOTS: Zone[] = [
  { id: 'pun-plaza', level: 'spot', townId: 'pun-puno', name: 'Plaza de Armas & cathedral', blurb: 'The main square with Puno’s carved stone baroque cathedral, finished in 1757.', center: [-70.028, -15.8406], radiusKm: 0.1, wiki: ['Puno Cathedral'], categories: ['temples', 'food'] },
  { id: 'pun-jiron-lima', level: 'spot', townId: 'pun-puno', name: 'Jirón Lima', blurb: 'The pedestrian street from the Plaza de Armas to Parque Pino, lined with restaurants, cafés, travel agencies and bars.', center: [-70.0271, -15.8393], radiusKm: 0.15, categories: ['food', 'nightlife', 'activities'] },
  { id: 'pun-dreyer', level: 'spot', townId: 'pun-puno', name: 'Museo Carlos Dreyer', blurb: 'A small museum of pre-Columbian pieces, colonial art and the history of the town, a few steps from the plaza.', center: [-70.0289, -15.8406], radiusKm: 0.05, categories: ['temples'] },
  { id: 'pun-huajsapata', level: 'spot', townId: 'pun-puno', name: 'Huajsapata hill', blurb: 'A short, steep climb to a statue of Manco Cápac, the first Inca, who rose from the lake in legend, with a view over the town and bay.', center: [-70.0328, -15.8416], radiusKm: 0.1, categories: ['viewpoints'] },
  { id: 'pun-port', level: 'spot', townId: 'pun-puno', name: 'Puno port', blurb: 'Where boats leave for the Uros, Taquile and Amantaní, mostly in the morning, with a lakeside promenade.', center: [-70.0174, -15.8375], radiusKm: 0.15, categories: ['activities', 'viewpoints'] },
  { id: 'pun-yavari', level: 'spot', townId: 'pun-puno', name: 'Yavari ship', blurb: 'A Victorian iron steamship carried over the Andes in pieces by mule in the 1860s and rebuilt on the lake, now a museum.', center: [-70.0033, -15.8235], radiusKm: 0.1, wiki: ['Yavari (ship)'], categories: ['temples', 'activities'] },
  { id: 'pun-taquile-plaza', level: 'spot', townId: 'pun-taquile', name: 'Taquile main square', blurb: 'The village square at the top of the island, with the cooperative shop that sells the islanders’ textiles at fixed prices.', center: [-69.6843, -15.7645], radiusKm: 0.15, categories: ['activities', 'food'] },
  { id: 'pun-sillustani-chullpas', level: 'spot', townId: 'pun-sillustani', name: 'Sillustani chullpas', blurb: 'The tallest towers stand up to 12 m on the hilltop; walk the circuit round the peninsula for views of the lake.', center: [-70.159, -15.7214], radiusKm: 0.3, wiki: ['Sillustani'], categories: ['temples', 'viewpoints'] },
];

export const PUNO_ZONES: Zone[] = [...PUNO_TOWNS, ...PUNO_SPOTS];
