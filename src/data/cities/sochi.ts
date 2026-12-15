// Sochi: the Black Sea coast and the mountains at Krasnaya Polyana. Towns (level 1) and spots (level 2).
// Coordinates checked against Mapbox search and Wikipedia.
// Cannabis is illegal in Russia with severe penalties, so nothing of the kind is listed here.

import { CITY_NO_BEACH, NO_CANNABIS, type Zone } from '../phuketZones';

export const SOCHI_TOWNS: Zone[] = [
  { id: 'soc-centre', level: 'town', name: 'Sochi centre & seafront', emoji: '🌴', vibes: ['Seafront', 'Palms', 'Harbour'], blurb: 'Palm-lined promenade and pebble beaches, the spired Sea Port, the Riviera Park and the subtropical Arboretum.', center: [39.725, 43.582], radiusKm: 1.6, wiki: ['Sochi', 'Port of Sochi'], categories: NO_CANNABIS, pinAnchor: 'top' },
  { id: 'soc-akhun', level: 'town', name: 'Mount Akhun & Agura', emoji: '💦', vibes: ['Waterfalls', 'Viewpoint', 'Forest'], blurb: 'Forested hills just east of the centre: the stone tower on Mount Akhun and the Agura gorge with its waterfalls.', center: [39.825, 43.548], radiusKm: 2.2, wiki: ['Mount Akhun'], categories: CITY_NO_BEACH, pinAnchor: 'right' },
  { id: 'soc-adler', level: 'town', name: 'Adler', emoji: '🏖️', vibes: ['Beaches', 'Seafront', 'Airport'], blurb: 'Seaside district near the airport, with long beaches, a busy promenade and plenty of guesthouses.', center: [39.92, 43.428], radiusKm: 1.8, wiki: ['Adlersky City District'], categories: NO_CANNABIS, pinAnchor: 'bottom' },
  { id: 'soc-olympic', level: 'town', name: 'Olympic Park & Sirius', emoji: '🏟️', vibes: ['Olympic venues', 'Theme park', 'Fountain show'], blurb: 'The 2014 Winter Olympics park by the sea: the Fisht Stadium, ice arenas, the old F1 track and the Sochi Park theme park.', center: [39.958, 43.406], radiusKm: 1.3, wiki: ['Sochi Olympic Park'], categories: NO_CANNABIS, pinAnchor: 'left' },
  { id: 'soc-krasnaya-polyana', level: 'town', name: 'Krasnaya Polyana', emoji: '🏔️', vibes: ['Mountain village', 'Ski resorts', 'Spa hotels'], blurb: 'The mountain valley about an hour inland: the old village, the Gorki Gorod and Krasnaya Polyana ski areas and spa hotels.', center: [40.235, 43.68], radiusKm: 3.2, wiki: ['Krasnaya Polyana, Sochi'], categories: CITY_NO_BEACH, pinAnchor: 'left' },
  { id: 'soc-rosa-khutor', level: 'town', name: 'Rosa Khutor', emoji: '⛷️', vibes: ['Skiing', 'Cable cars', 'Alpine village'], blurb: 'The Olympic ski resort: over 100 km of slopes, cable cars to Rosa Peak and a car-free village on the river.', center: [40.305, 43.655], radiusKm: 2.6, wiki: ['Rosa Khutor'], categories: CITY_NO_BEACH, pinAnchor: 'right' },
];

export const SOCHI_SPOTS: Zone[] = [
  // Sochi centre & seafront
  { id: 'soc-embankment', level: 'spot', townId: 'soc-centre', name: 'Seafront & central beaches', blurb: 'The promenade along the pebble beaches, with cafés, sunbeds and summer bars. Swimming season is about June to October.', center: [39.7202, 43.5788], radiusKm: 0.5, categories: ['beaches', 'viewpoints', 'food', 'nightlife', 'activities'] },
  { id: 'soc-seaport', level: 'spot', townId: 'soc-centre', name: 'Sochi Sea Port', blurb: 'The 1950s sea terminal with its tall spire, the symbol of Sochi, and the yacht harbour around it.', center: [39.7185, 43.5806], radiusKm: 0.2, wiki: ['Port of Sochi'], categories: ['viewpoints', 'temples', 'food', 'nightlife'] },
  { id: 'soc-riviera', level: 'spot', townId: 'soc-centre', name: 'Riviera Park', blurb: 'Sochi’s oldest park, shady and full of families, cafés and small rides, a short walk up the coast from the port.', center: [39.7171, 43.5934], radiusKm: 0.3, categories: ['viewpoints', 'activities', 'food'] },
  { id: 'soc-navaginskaya', level: 'spot', townId: 'soc-centre', name: 'Navaginskaya Street', blurb: 'A pedestrian street from the station area down to the sea, lined with restaurants, cafés and shops.', center: [39.7206, 43.5838], radiusKm: 0.3, categories: ['food', 'nightlife', 'activities'] },
  { id: 'soc-arboretum', level: 'spot', townId: 'soc-centre', name: 'Sochi Arboretum', blurb: 'A hillside botanic garden of palms, bamboo, cacti and Moorish pavilions, with a cable car over the main road.', center: [39.7426, 43.5689], radiusKm: 0.5, wiki: ['Sochi Arboretum'], categories: ['viewpoints', 'activities'] },
  // Mount Akhun & Agura
  { id: 'soc-akhun-tower', level: 'spot', townId: 'soc-akhun', name: 'Akhun tower', blurb: 'A stone lookout tower on the 663 m summit, with views from the sea to the snowy Caucasus.', center: [39.8434, 43.5504], radiusKm: 0.2, wiki: ['Mount Akhun'], categories: ['viewpoints'] },
  { id: 'soc-agura', level: 'spot', townId: 'soc-akhun', name: 'Agura waterfalls', blurb: 'A forest trail up the Agura gorge past three waterfalls to the Eagle Rocks and the Prometheus statue.', center: [39.8235, 43.5548], radiusKm: 0.6, categories: ['viewpoints', 'fitness'] },
  // Olympic Park & Sirius
  { id: 'soc-olympic-park', level: 'spot', townId: 'soc-olympic', name: 'Olympic Park', blurb: 'The open Olympic plaza between the ice arenas, with the cauldron and a musical fountain show on summer evenings.', center: [39.9546, 43.4056], radiusKm: 0.4, wiki: ['Sochi Olympic Park'], categories: ['temples', 'viewpoints', 'activities', 'rentals'] },
  { id: 'soc-fisht', level: 'spot', townId: 'soc-olympic', name: 'Fisht Stadium', blurb: 'The shell-roofed stadium of the 2014 Olympic ceremonies and the 2018 World Cup, now home of FC Sochi.', center: [39.9559, 43.4018], radiusKm: 0.25, wiki: ['Fisht Olympic Stadium'], categories: ['activities', 'temples'] },
  { id: 'soc-sochi-park', level: 'spot', townId: 'soc-olympic', name: 'Sochi Park', blurb: 'A big theme park next to the Olympic venues, with roller coasters and rides themed on Russian fairy tales.', center: [39.9662, 43.4041], radiusKm: 0.35, categories: ['activities'] },
  // Krasnaya Polyana
  { id: 'soc-gorki-gorod', level: 'spot', townId: 'soc-krasnaya-polyana', name: 'Gorki Gorod', blurb: 'A purpose-built resort town at the foot of the Krasnaya Polyana ski area, with hotels, a mall and gondolas.', center: [40.263, 43.684], radiusKm: 0.5, categories: ['activities', 'food', 'rentals', 'fitness'] },
  // Rosa Khutor
  { id: 'soc-rosa-village', level: 'spot', townId: 'soc-rosa-khutor', name: 'Rosa Khutor village', blurb: 'The car-free resort village on the Mzymta river, with hotels, restaurants, ski hire and the lift base.', center: [40.2945, 43.6715], radiusKm: 0.4, categories: ['food', 'nightlife', 'rentals', 'activities'] },
  { id: 'soc-rosa-peak', level: 'spot', townId: 'soc-rosa-khutor', name: 'Rosa Peak', blurb: 'The top of the lift system at 2,320 m: ski runs in winter, ridge walks and a viewpoint over the Caucasus in summer.', center: [40.3108, 43.6252], radiusKm: 0.6, categories: ['viewpoints', 'fitness', 'activities'] },
];

export const SOCHI_ZONES: Zone[] = [...SOCHI_TOWNS, ...SOCHI_SPOTS];
