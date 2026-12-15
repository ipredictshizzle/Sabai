// Cappadocia: Göreme, the valleys and fairy chimneys, the nearby villages and the underground cities.
// Towns (level 1) and spots (level 2). Coordinates checked against Mapbox search.
// Cannabis is illegal in Türkiye with heavy penalties, so nothing of the kind is listed here.

import { CITY_NO_BEACH, type Zone } from '../phuketZones';

export const CAPPADOCIA_TOWNS: Zone[] = [
  { id: 'cap-goreme', level: 'town', name: 'Göreme', emoji: '🎈', vibes: ['Balloons', 'Cave hotels', 'Rock churches'], blurb: 'The village in the middle of it all: cave hotels in the fairy chimneys, the Open Air Museum and hundreds of balloons at dawn.', center: [34.832, 38.643], radiusKm: 1.2, wiki: ['Göreme', 'Göreme National Park'], categories: CITY_NO_BEACH, pinAnchor: 'bottom' },
  { id: 'cap-valleys', level: 'town', name: 'Rose, Red & Love valleys', emoji: '🥾', vibes: ['Hiking', 'Sunsets', 'Fairy chimneys'], blurb: 'Soft pink and cream rock valleys around Göreme, criss-crossed by walking trails and best at sunset.', center: [34.84, 38.66], radiusKm: 2.2, wiki: ['Göreme National Park'], categories: ['viewpoints', 'activities', 'fitness', 'food'], pinAnchor: 'top' },
  { id: 'cap-uchisar', level: 'town', name: 'Uçhisar', emoji: '🏰', vibes: ['Rock castle', 'Views', 'Boutique hotels'], blurb: 'A hilltop village under a giant rock castle, the highest point around, looking over Pigeon Valley to Göreme.', center: [34.806, 38.631], radiusKm: 0.9, wiki: ['Uçhisar'], categories: CITY_NO_BEACH, pinAnchor: 'left' },
  { id: 'cap-cavusin', level: 'town', name: 'Çavuşin, Paşabağ & Zelve', emoji: '🍄', vibes: ['Mushroom rocks', 'Ghost village', 'Camels'], blurb: 'The strangest rock shapes in Cappadocia: Paşabağ’s mushroom chimneys, Devrent’s “animals” and the abandoned cave town of Zelve.', center: [34.858, 38.672], radiusKm: 2.3, wiki: ['Çavuşin', 'Zelve'], categories: CITY_NO_BEACH, pinAnchor: 'right' },
  { id: 'cap-avanos', level: 'town', name: 'Avanos', emoji: '🏺', vibes: ['Pottery', 'Red River', 'Local town'], blurb: 'A riverside town of potters on the Kızılırmak, Türkiye’s longest river, where you can try the wheel yourself.', center: [34.847, 38.717], radiusKm: 1.0, wiki: ['Avanos'], categories: CITY_NO_BEACH, pinAnchor: 'top' },
  { id: 'cap-urgup', level: 'town', name: 'Ürgüp & Ortahisar', emoji: '🍷', vibes: ['Wine', 'Old mansions', 'Restaurants'], blurb: 'The bigger town east of Göreme, with wine cellars, stone mansions and the best restaurants, plus Ortahisar’s rock castle.', center: [34.895, 38.628], radiusKm: 2.0, wiki: ['Ürgüp', 'Ortahisar'], categories: CITY_NO_BEACH, pinAnchor: 'right' },
  { id: 'cap-underground', level: 'town', name: 'Underground cities', emoji: '🕳️', vibes: ['Underground', 'Tunnels', 'History'], blurb: 'Kaymaklı and Derinkuyu: whole towns dug many floors deep into the rock, where people hid with their animals from raiders.', center: [34.743, 38.418], radiusKm: 5.5, wiki: ['Derinkuyu underground city', 'Kaymaklı Underground City'], categories: ['temples', 'activities', 'food'], pinAnchor: 'bottom' },
  { id: 'cap-ihlara', level: 'town', name: 'Ihlara Valley', emoji: '🌿', vibes: ['Canyon walk', 'Rock churches', 'River'], blurb: 'A deep green gorge about 1.5 hours south-west, with a riverside trail past painted cave churches.', center: [34.3, 38.25], radiusKm: 3.0, wiki: ['Ihlara Valley'], categories: ['viewpoints', 'temples', 'fitness', 'food'], pinAnchor: 'left' },
];

export const CAPPADOCIA_SPOTS: Zone[] = [
  // Göreme
  { id: 'cap-open-air-museum', level: 'spot', townId: 'cap-goreme', name: 'Göreme Open Air Museum', blurb: 'A valley of rock-cut monasteries with painted Byzantine churches; the Dark Church has the best-kept frescoes (extra ticket).', center: [34.8442, 38.6414], radiusKm: 0.3, wiki: ['Göreme Open Air Museum'], categories: ['temples'] },
  { id: 'cap-sunset-point', level: 'spot', townId: 'cap-goreme', name: 'Göreme Sunset Point', blurb: 'The ridge above the village where everyone gathers at dusk, and before dawn to watch the balloons rise over the valleys.', center: [34.8465, 38.649], radiusKm: 0.2, categories: ['viewpoints'] },
  // Rose, Red & Love valleys
  { id: 'cap-love-valley', level: 'spot', townId: 'cap-valleys', name: 'Love Valley', blurb: 'Tall, smooth rock pillars in a quiet valley north of Göreme; a viewpoint at the top and a trail along the floor.', center: [34.8215, 38.6589], radiusKm: 0.5, categories: ['viewpoints', 'fitness'] },
  { id: 'cap-rose-valley', level: 'spot', townId: 'cap-valleys', name: 'Rose Valley', blurb: 'Pink-striped rock that glows at sunset, with hidden cave churches along the trail and a café near the end.', center: [34.8487, 38.6597], radiusKm: 0.6, categories: ['viewpoints', 'fitness', 'temples'] },
  { id: 'cap-red-valley', level: 'spot', townId: 'cap-valleys', name: 'Red Valley', blurb: 'The famous sunset viewpoint over deep red ridges; walk down into the valley or come up by ATV or horse.', center: [34.8597, 38.6519], radiusKm: 0.5, categories: ['viewpoints', 'fitness', 'activities'] },
  // Uçhisar
  { id: 'cap-uchisar-castle', level: 'spot', townId: 'cap-uchisar', name: 'Uçhisar Castle', blurb: 'A huge rock riddled with old rooms and tunnels; climb to the top for the widest view in Cappadocia.', center: [34.8054, 38.6299], radiusKm: 0.12, wiki: ['Uçhisar'], categories: ['viewpoints', 'temples'] },
  { id: 'cap-pigeon-valley', level: 'spot', townId: 'cap-uchisar', name: 'Pigeon Valley', blurb: 'An easy downhill walk from Uçhisar to Göreme past cliffs dotted with old dovecotes.', center: [34.8089, 38.6324], radiusKm: 0.6, categories: ['viewpoints', 'fitness'] },
  // Çavuşin, Paşabağ & Zelve
  { id: 'cap-pasabag', level: 'spot', townId: 'cap-cavusin', name: 'Paşabağ (Monks Valley)', blurb: 'The classic fairy chimneys with mushroom-shaped caps, some hollowed out by hermit monks.', center: [34.8557, 38.6772], radiusKm: 0.3, categories: ['viewpoints', 'temples'] },
  { id: 'cap-devrent', level: 'spot', townId: 'cap-cavusin', name: 'Devrent (Imagination) Valley', blurb: 'Rocks shaped like animals (find the camel). Free, by the road between Zelve and Ürgüp.', center: [34.8858, 38.6726], radiusKm: 0.3, categories: ['viewpoints'] },
  { id: 'cap-zelve', level: 'spot', townId: 'cap-cavusin', name: 'Zelve Open Air Museum', blurb: 'A whole cave village with churches and a rock-cut mosque, lived in until the 1950s and now empty.', center: [34.8634, 38.6693], radiusKm: 0.4, wiki: ['Zelve'], categories: ['temples', 'viewpoints'] },
  { id: 'cap-cavusin-village', level: 'spot', townId: 'cap-cavusin', name: 'Çavuşin old village', blurb: 'A crumbling cliff of cave houses above the new village, with the Church of St John the Baptist at the top.', center: [34.8382, 38.6716], radiusKm: 0.3, wiki: ['Çavuşin'], categories: ['temples', 'viewpoints'] },
  // Avanos
  { id: 'cap-avanos-river', level: 'spot', townId: 'cap-avanos', name: 'Avanos riverside', blurb: 'The footbridge over the Red River, pottery workshops and riverside tea gardens.', center: [34.848, 38.7177], radiusKm: 0.3, categories: ['activities', 'food', 'viewpoints'] },
  // Ürgüp & Ortahisar
  { id: 'cap-temenni', level: 'spot', townId: 'cap-urgup', name: 'Temenni Hill', blurb: 'A hill in the middle of Ürgüp with a tea terrace and a view over the old stone houses and cave hotels.', center: [34.9109, 38.6313], radiusKm: 0.12, categories: ['viewpoints', 'food'] },
  { id: 'cap-ortahisar', level: 'spot', townId: 'cap-urgup', name: 'Ortahisar Castle', blurb: 'A rock castle over a quiet village where locals still store lemons and potatoes in the caves.', center: [34.8644, 38.6202], radiusKm: 0.15, wiki: ['Ortahisar'], categories: ['viewpoints', 'temples'] },
  // Underground cities
  { id: 'cap-derinkuyu', level: 'spot', townId: 'cap-underground', name: 'Derinkuyu Underground City', blurb: 'The deepest underground city open to visitors, many floors down: stables, chapels and rolling stone doors.', center: [34.7351, 38.3734], radiusKm: 0.2, wiki: ['Derinkuyu underground city'], categories: ['temples', 'activities'] },
  { id: 'cap-kaymakli', level: 'spot', townId: 'cap-underground', name: 'Kaymaklı Underground City', blurb: 'Lower ceilings and more twisting tunnels than Derinkuyu, and closer to Göreme.', center: [34.7523, 38.46], radiusKm: 0.2, wiki: ['Kaymaklı Underground City'], categories: ['temples', 'activities'] },
  // Ihlara Valley
  { id: 'cap-ihlara-trail', level: 'spot', townId: 'cap-ihlara', name: 'Ihlara Valley trail', blurb: 'Steps down into a 100 m deep canyon, then a shady river path past rock churches to riverside lunch spots at Belisırma.', center: [34.3027, 38.2539], radiusKm: 1.2, wiki: ['Ihlara Valley'], categories: ['viewpoints', 'fitness', 'temples', 'food'] },
];

export const CAPPADOCIA_ZONES: Zone[] = [...CAPPADOCIA_TOWNS, ...CAPPADOCIA_SPOTS];
