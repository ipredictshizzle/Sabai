// Vang Vieng: the town and the Nam Song river (level 1 towns) and spots (level 2), with the lagoons
// and caves west and north of town. Coordinates from Mapbox search and Wikipedia (WGS84); the
// viewpoints and village caves are placed by their trailheads and are approximate.
// Cannabis and all other drugs: illegal in Laos, with heavy penalties. Some bars still offer "happy"
// shakes, pizzas or mushrooms: they are illegal, risky and unpredictable. Nothing of the kind is listed here.

import { CITY_NO_BEACH, type Zone } from '../phuketZones';

const RIVER: Zone['categories'] = ['activities', 'viewpoints', 'food', 'nightlife', 'rentals'];

export const VANGVIENG_TOWNS: Zone[] = [
  { id: 'vv-town', level: 'town', name: 'Vang Vieng town', emoji: '🎈', vibes: ['Karst views', 'Backpackers', 'Balloons'], blurb: 'A small town on the Nam Song river under dramatic limestone peaks: guesthouses, cafés, bars and tour shops on a few streets, the old airstrip where hot-air balloons take off, and the mountains at the end of every road.', center: [102.4485, 18.926], radiusKm: 0.9, wiki: ['Vang Vieng'], categories: CITY_NO_BEACH, pinAnchor: 'right' },
  { id: 'vv-river', level: 'town', name: 'Nam Song river', emoji: '🛶', vibes: ['Tubing', 'Kayaks', 'Sunset bars'], blurb: 'The river that makes Vang Vieng: tubing and kayaking down from the villages north of town, wooden bridges, riverside bars and the karst peaks reflected at sunset.', center: [102.4425, 18.93], radiusKm: 1.6, wiki: ['Nam Song River'], categories: RIVER, pinAnchor: 'left' },
  { id: 'vv-west', level: 'town', name: 'Lagoons & viewpoints (west)', emoji: '💧', vibes: ['Blue Lagoons', 'Caves', 'Rice fields'], blurb: 'Across the river, dirt roads lead through rice fields and villages to swimming holes known as the Blue Lagoons, caves in the cliffs and steep scrambles to viewpoints over the valley.', center: [102.39, 18.935], radiusKm: 5.0, categories: ['viewpoints', 'activities', 'food'], pinAnchor: 'left' },
  { id: 'vv-north', level: 'town', name: 'Water caves (north)', emoji: '🔦', vibes: ['Cave tubing', 'Elephant cave', 'Villages'], blurb: 'About 13 km north, the village caves of Tham Xang and Tham Nam, where you pull yourself into the mountain on a tube along a rope. Often combined with kayaking back to town.', center: [102.42, 18.99], radiusKm: 1.5, categories: ['activities', 'temples'], pinAnchor: 'top' },
  { id: 'vv-station', level: 'town', name: 'Vang Vieng railway station', emoji: '🚄', vibes: ['Laos–China railway', 'Trains north and south', 'Out of town'], blurb: 'The station of the Laos–China railway, a few kilometres north-east of town across the main road: about an hour by fast train to Vientiane and an hour to Luang Prabang.', center: [102.4562, 18.9536], radiusKm: 0.4, wiki: ['Vang Vieng railway station'], categories: ['activities'], pinAnchor: 'right' },
];

export const VANGVIENG_SPOTS: Zone[] = [
  // Town
  { id: 'vv-main-street', level: 'spot', townId: 'vv-town', name: 'Town centre & walking street', blurb: 'The few blocks of restaurants, bars, bakeries, massage shops and tour agencies, with a small night market of stalls in the evening.', center: [102.4478, 18.9255], radiusKm: 0.3, categories: ['food', 'nightlife', 'activities', 'rentals'] },
  { id: 'vv-airstrip', level: 'spot', townId: 'vv-town', name: 'Old airstrip', blurb: 'The long, empty runway left from the war years, now the take-off field for hot-air balloons and paramotors at sunrise and late afternoon.', center: [102.4525, 18.93], radiusKm: 0.5, categories: ['activities', 'viewpoints'] },
  // River
  { id: 'vv-riverside', level: 'spot', townId: 'vv-river', name: 'Riverside bars & bridges', blurb: 'Wooden and bamboo bridges (a small toll to cross) and riverbank restaurants with low cushions and the best sunset view in town, facing the cliffs.', center: [102.4445, 18.9235], radiusKm: 0.4, categories: ['viewpoints', 'food', 'nightlife'] },
  { id: 'vv-tubing', level: 'spot', townId: 'vv-river', name: 'Tubing on the Nam Song', blurb: 'The famous lazy float on a tractor inner tube, from a drop-off north of town back to the centre: a few hours on the river past the karst, with a handful of riverside bars.', center: [102.438, 18.945], radiusKm: 1.2, categories: ['activities', 'nightlife'] },
  { id: 'vv-tham-chang', level: 'spot', townId: 'vv-river', name: 'Tham Chang cave', blurb: 'A cave high in the cliff just south of town, once a refuge from bandits, reached by a bridge and steep steps. A spring pool at its foot is good for a swim.', center: [102.4424, 18.9101], radiusKm: 0.15, wiki: ['Tham Jang'], categories: ['activities', 'viewpoints'] },
  // West
  { id: 'vv-blue-lagoon', level: 'spot', townId: 'vv-west', name: 'Blue Lagoon 1 & Tham Phu Kham', blurb: 'The original Blue Lagoon, a stream pool with a tree to jump from and swings, below the big Tham Phu Kham cave with its reclining Buddha. About 7 km west of town; busy in the afternoon.', center: [102.3977, 18.9285], radiusKm: 0.3, categories: ['activities', 'viewpoints', 'food'] },
  { id: 'vv-blue-lagoon-3', level: 'spot', townId: 'vv-west', name: 'Blue Lagoon 3', blurb: 'A further, quieter lagoon in the trees, with a cave above and a zip line. Further on a rough road, so best by scooter, buggy or tour.', center: [102.3362, 18.9415], radiusKm: 0.3, categories: ['activities', 'viewpoints'] },
  { id: 'vv-nam-xay', level: 'spot', townId: 'vv-west', name: 'Nam Xay viewpoint', blurb: 'A short, steep climb (about 30 minutes) to a rocky summit with a viewing platform over the rice fields and peaks, and an old motorbike to pose on. Small fee at the bottom.', center: [102.405, 18.942], radiusKm: 0.4, categories: ['viewpoints'] },
  { id: 'vv-pha-ngern', level: 'spot', townId: 'vv-west', name: 'Pha Ngern viewpoint', blurb: 'A harder climb of about an hour to one of the highest viewpoints over the valley and the town. Go early, with water and proper shoes; paragliders sometimes launch from the top.', center: [102.432, 18.955], radiusKm: 0.5, categories: ['viewpoints'] },
  // North
  { id: 'vv-tham-nam', level: 'spot', townId: 'vv-north', name: 'Tham Nam water cave', blurb: 'A cave with a stream flowing out of it: lie in a tube and pull yourself in along a rope with a head torch. Tham Xang, the “elephant cave” with an elephant-shaped rock and a shrine, is close by.', center: [102.418, 18.993], radiusKm: 0.6, categories: ['activities', 'temples'] },
];

export const VANGVIENG_ZONES: Zone[] = [...VANGVIENG_TOWNS, ...VANGVIENG_SPOTS];
