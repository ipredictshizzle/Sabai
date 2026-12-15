// Xi’an: neighbourhoods (level 1) and spots (level 2). Coordinates checked against Mapbox search
// and Wikipedia (WGS84, the same datum as the map; Chinese map apps use a shifted datum).
// Cannabis: illegal in China with severe penalties, so nothing is listed here.

import { CITY_NO_BEACH, type Zone } from '../phuketZones';

export const XIAN_TOWNS: Zone[] = [
  { id: 'xa-old-city', level: 'town', name: 'Bell Tower & Muslim Quarter', emoji: '🔔', vibes: ['Street food', 'Towers', 'Night lights'], blurb: 'The centre of the walled city: the Bell and Drum Towers, and the lantern-lit food streets and old mosque of the Muslim Quarter.', center: [108.9405, 34.2625], radiusKm: 0.6, wiki: ['Bell Tower of Xi’an', 'Drum Tower of Xi’an'], categories: CITY_NO_BEACH, pinAnchor: 'top' },
  { id: 'xa-city-wall', level: 'town', name: 'South Gate & City Wall', emoji: '🧱', vibes: ['City Wall', 'Calligraphy', 'Bars'], blurb: 'The best-preserved city wall in China, 14 km round. Climb up at the South Gate, then browse the calligraphy street and the Stele Forest.', center: [108.943, 34.248], radiusKm: 1.3, wiki: ['Fortifications of Xi’an'], categories: CITY_NO_BEACH, pinAnchor: 'bottom' },
  { id: 'xa-qujiang', level: 'town', name: 'Big Wild Goose Pagoda & Qujiang', emoji: '🛕', vibes: ['Pagoda', 'Fountains', 'Tang nights'], blurb: 'The Tang-dynasty pagoda and its fountain show, the Shaanxi History Museum and the light-filled Tang-style boulevard to the south.', center: [108.962, 34.215], radiusKm: 1.2, wiki: ['Giant Wild Goose Pagoda', 'Shaanxi History Museum'], categories: CITY_NO_BEACH, pinAnchor: 'right' },
  { id: 'xa-yongxingfang', level: 'town', name: 'Yongxingfang', emoji: '🍢', vibes: ['Snacks', 'Rice wine', 'Lanes'], blurb: 'Food lanes inside the north-east corner of the wall, with snacks from all over Shaanxi.', center: [108.9655, 34.2666], radiusKm: 0.4, categories: ['food', 'nightlife', 'activities'], pinAnchor: 'right' },
  { id: 'xa-daming', level: 'town', name: 'Daming Palace', emoji: '🏯', vibes: ['Tang palace', 'Big park', 'Ruins'], blurb: 'The site of the great Tang-dynasty palace, now a huge park north of the railway station.', center: [108.9594, 34.2914], radiusKm: 1.0, wiki: ['Daming Palace'], categories: ['temples', 'viewpoints', 'fitness'], pinAnchor: 'top' },
  { id: 'xa-lintong', level: 'town', name: 'Terracotta Army & Lintong', emoji: '🗿', vibes: ['Terracotta warriors', 'Hot springs', 'Day trip'], blurb: 'About an hour east of the city: the Terracotta Army in its vast pits, and the Huaqing Palace hot springs at the foot of Mount Li.', center: [109.24, 34.375], radiusKm: 3.5, wiki: ['Terracotta Army', 'Huaqing Palace'], categories: ['temples', 'activities', 'viewpoints', 'food'], pinAnchor: 'right' },
];

export const XIAN_SPOTS: Zone[] = [
  // Bell Tower & Muslim Quarter
  { id: 'xa-bell-tower', level: 'spot', townId: 'xa-old-city', name: 'Bell Tower', blurb: 'The 14th-century tower in the middle of the crossroads at the heart of the city, beautiful when lit up at night.', center: [108.9424, 34.261], radiusKm: 0.15, wiki: ['Bell Tower of Xi’an'], categories: ['temples', 'viewpoints'] },
  { id: 'xa-drum-tower', level: 'spot', townId: 'xa-old-city', name: 'Drum Tower', blurb: 'The Bell Tower’s twin, with giant drums and short drumming shows, at the entrance to the Muslim Quarter.', center: [108.9389, 34.2618], radiusKm: 0.15, wiki: ['Drum Tower of Xi’an'], categories: ['temples', 'viewpoints'] },
  { id: 'xa-huimin-street', level: 'spot', townId: 'xa-old-city', name: 'Muslim Quarter food streets', blurb: 'Beiyuanmen and the lanes around it: lamb skewers, roujiamo, persimmon cakes and noodle shops, busiest after dark.', center: [108.9389, 34.2645], radiusKm: 0.3, categories: ['food', 'activities'] },
  { id: 'xa-great-mosque', level: 'spot', townId: 'xa-old-city', name: 'Great Mosque', blurb: 'One of China’s oldest mosques, built like a Chinese temple, with quiet courtyards and gardens.', center: [108.9367, 34.2634], radiusKm: 0.15, wiki: ['Great Mosque of Xi’an'], categories: ['temples'] },
  // South Gate & City Wall
  { id: 'xa-south-gate', level: 'spot', townId: 'xa-city-wall', name: 'South Gate (Yongning Gate)', blurb: 'The grandest gate in the City Wall and the easiest place to climb up and hire a bike for the loop.', center: [108.9424, 34.2533], radiusKm: 0.25, wiki: ['Fortifications of Xi’an'], categories: ['viewpoints', 'rentals', 'temples'] },
  { id: 'xa-shuyuanmen', level: 'spot', townId: 'xa-city-wall', name: 'Shuyuanmen', blurb: 'An old-style street of calligraphy brushes, ink, paper and seals running east from the South Gate.', center: [108.9452, 34.254], radiusKm: 0.2, categories: ['activities', 'food'] },
  { id: 'xa-stele-forest', level: 'spot', townId: 'xa-city-wall', name: 'Stele Forest', blurb: 'A museum of more than a thousand carved stone tablets, a treasure house of Chinese calligraphy.', center: [108.9482, 34.2557], radiusKm: 0.15, wiki: ['Stele Forest'], categories: ['temples', 'activities'] },
  { id: 'xa-small-goose', level: 'spot', townId: 'xa-city-wall', name: 'Small Wild Goose Pagoda', blurb: 'A graceful 1,300-year-old pagoda in a leafy park, next to the free Xi’an Museum.', center: [108.9374, 34.2408], radiusKm: 0.25, wiki: ['Small Wild Goose Pagoda'], categories: ['temples', 'viewpoints'] },
  // Big Wild Goose Pagoda & Qujiang
  { id: 'xa-big-goose', level: 'spot', townId: 'xa-qujiang', name: 'Big Wild Goose Pagoda', blurb: 'The 7th-century pagoda built to hold the scriptures brought back from India by the monk Xuanzang, with a big fountain square to the north.', center: [108.9593, 34.2198], radiusKm: 0.3, wiki: ['Giant Wild Goose Pagoda'], categories: ['temples', 'viewpoints', 'activities'] },
  { id: 'xa-datang-everbright', level: 'spot', townId: 'xa-qujiang', name: 'Grand Tang Everbright City', blurb: 'A long pedestrian boulevard of lights, statues and street performers in Tang costume, south of the pagoda. Come after dark.', center: [108.9592, 34.212], radiusKm: 0.5, categories: ['activities', 'food', 'viewpoints'] },
  { id: 'xa-shaanxi-museum', level: 'spot', townId: 'xa-qujiang', name: 'Shaanxi History Museum', blurb: 'One of China’s best museums, with treasures from the 13 dynasties that ruled from Xi’an. Free, but slots must be booked ahead.', center: [108.9514, 34.2253], radiusKm: 0.2, wiki: ['Shaanxi History Museum'], categories: ['temples', 'activities'] },
  { id: 'xa-tang-paradise', level: 'spot', townId: 'xa-qujiang', name: 'Tang Paradise', blurb: 'A big Tang-dynasty theme garden around a lake, with evening light and water shows.', center: [108.9691, 34.2149], radiusKm: 0.4, wiki: ['Tang Paradise'], categories: ['activities', 'viewpoints'] },
  // Yongxingfang
  { id: 'xa-yongxingfang-lanes', level: 'spot', townId: 'xa-yongxingfang', name: 'Yongxingfang food lanes', blurb: 'Rebuilt old lanes of snack stalls; try the “smash the bowl” rice wine.', center: [108.9655, 34.2666], radiusKm: 0.2, categories: ['food', 'nightlife'] },
  // Daming Palace
  { id: 'xa-daming-park', level: 'spot', townId: 'xa-daming', name: 'Daming Palace park', blurb: 'Lawns and rebuilt gate towers on the footprint of the Tang emperors’ palace, with a museum.', center: [108.9594, 34.2914], radiusKm: 0.8, wiki: ['Daming Palace'], categories: ['temples', 'viewpoints'] },
  // Terracotta Army & Lintong
  { id: 'xa-terracotta', level: 'spot', townId: 'xa-lintong', name: 'Terracotta Army', blurb: 'Thousands of life-size clay soldiers, each with its own face, guarding the tomb of China’s first emperor. Pit 1 is the big one.', center: [109.2732, 34.385], radiusKm: 0.6, wiki: ['Terracotta Army'], categories: ['temples', 'activities'] },
  { id: 'xa-huaqing', level: 'spot', townId: 'xa-lintong', name: 'Huaqing Palace', blurb: 'Tang-dynasty imperial bathing pools and gardens at the foot of Mount Li, 6 km from the Terracotta Army.', center: [109.2074, 34.3653], radiusKm: 0.4, wiki: ['Huaqing Palace'], categories: ['temples', 'viewpoints'] },
];

export const XIAN_ZONES: Zone[] = [...XIAN_TOWNS, ...XIAN_SPOTS];
