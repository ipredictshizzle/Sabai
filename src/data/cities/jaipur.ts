// Jaipur: neighbourhoods (level 1) and spots (level 2), from the Pink City bazaars to Amber Fort on its
// hill, plus Pushkar (camel fair, lake and ghats) as an overnight trip.
// Coordinates checked against Mapbox search.
// Cannabis is illegal in India, so nothing of the kind is listed here.

import { CITY_NO_BEACH, type Zone } from '../phuketZones';

export const JAIPUR_TOWNS: Zone[] = [
  { id: 'jai-pink-city', level: 'town', name: 'Pink City', emoji: '🏰', vibes: ['Hawa Mahal', 'Bazaars', 'Palaces'], blurb: 'The walled old city painted terracotta pink: the Hawa Mahal, the City Palace, Jantar Mantar and miles of bazaars.', center: [75.8245, 26.922], radiusKm: 1.2, wiki: ['Hawa Mahal', 'City Palace, Jaipur'], categories: CITY_NO_BEACH, pinAnchor: 'right' },
  { id: 'jai-amer', level: 'town', name: 'Amer', emoji: '🐘', vibes: ['Amber Fort', 'Step-well', 'Hill forts'], blurb: 'Amber Fort above Maota Lake, Jaigarh Fort on the ridge, the Panna Meena step-well and the floating Jal Mahal on the way.', center: [75.849, 26.975], radiusKm: 2.2, wiki: ['Amer Fort', 'Amer, India'], categories: CITY_NO_BEACH, pinAnchor: 'top' },
  { id: 'jai-nahargarh', level: 'town', name: 'Nahargarh', emoji: '🌅', vibes: ['Hill fort', 'Sunset', 'City view'], blurb: 'The fort on the ridge above the Pink City, with the best sunset view over Jaipur.', center: [75.817, 26.9402], radiusKm: 0.6, wiki: ['Nahargarh Fort'], categories: CITY_NO_BEACH, pinAnchor: 'left' },
  { id: 'jai-c-scheme', level: 'town', name: 'C-Scheme & Albert Hall', emoji: '🏛️', vibes: ['Museum', 'Cafés', 'Cinema'], blurb: 'The newer city south of the walls: the Albert Hall Museum, the Raj Mandir cinema, MI Road restaurants and the white Birla Mandir.', center: [75.814, 26.905], radiusKm: 1.5, wiki: ['Albert Hall Museum'], categories: CITY_NO_BEACH, pinAnchor: 'left' },
  { id: 'jai-galta', level: 'town', name: 'Galta Ji', emoji: '🐒', vibes: ['Monkey temple', 'Pools', 'Hills'], blurb: 'A temple complex with sacred bathing pools tucked into a gorge east of the city, home to hundreds of monkeys.', center: [75.8581, 26.9169], radiusKm: 0.6, wiki: ['Galtaji'], categories: CITY_NO_BEACH, pinAnchor: 'right' },
  { id: 'jai-south', level: 'town', name: 'Jawahar Circle & Tonk Road', emoji: '🪔', vibes: ['Patrika Gate', 'Village dinner', 'Folk shows'], blurb: 'The colourful Patrika Gate, the Literature Festival venue and, further out, the Chokhi Dhani village of food and folk dance.', center: [75.818, 26.805], radiusKm: 4.0, wiki: ['Jawahar Circle'], categories: CITY_NO_BEACH, pinAnchor: 'bottom' },
  { id: 'jai-pushkar', level: 'town', name: 'Pushkar', emoji: '🐪', vibes: ['Holy lake', 'Ghats', 'Camel fair'], blurb: 'A small holy town round a lake of 52 ghats, about three hours from Jaipur, home of the November camel fair. No meat or alcohol in town.', center: [74.5515, 26.4875], radiusKm: 1.3, wiki: ['Pushkar', 'Pushkar Lake'], categories: CITY_NO_BEACH, pinAnchor: 'left' },
];

export const JAIPUR_SPOTS: Zone[] = [
  // Pink City
  { id: 'jai-hawa-mahal', level: 'spot', townId: 'jai-pink-city', name: 'Hawa Mahal', blurb: 'The Palace of Winds: a honeycomb façade of 953 little windows. Best from the cafés opposite in the morning light.', center: [75.8267, 26.924], radiusKm: 0.1, wiki: ['Hawa Mahal'], categories: ['temples', 'viewpoints', 'food'] },
  { id: 'jai-city-palace', level: 'spot', townId: 'jai-pink-city', name: 'City Palace', blurb: 'The royal family still lives in part of it. Courtyards with painted peacock gates, museums of costumes and arms.', center: [75.8236, 26.9255], radiusKm: 0.2, wiki: ['City Palace, Jaipur'], categories: ['temples', 'activities'] },
  { id: 'jai-jantar-mantar', level: 'spot', townId: 'jai-pink-city', name: 'Jantar Mantar', blurb: 'A 1730s observatory of giant stone instruments, including a sundial 27 m tall. A UNESCO site.', center: [75.8245, 26.9248], radiusKm: 0.12, wiki: ['Jantar Mantar, Jaipur'], categories: ['temples', 'activities'] },
  { id: 'jai-johari-bazaar', level: 'spot', townId: 'jai-pink-city', name: 'Johari Bazaar', blurb: 'The jewellers’ bazaar, with silver, gems and textiles, and famous sweet and lassi shops.', center: [75.8261, 26.9196], radiusKm: 0.3, categories: ['activities', 'food'] },
  { id: 'jai-bapu-bazaar', level: 'spot', townId: 'jai-pink-city', name: 'Bapu Bazaar', blurb: 'Block-printed fabrics, camel-leather slippers (mojaris) and bangles. Haggle with a smile.', center: [75.8221, 26.9167], radiusKm: 0.25, categories: ['activities'] },
  // Amer
  { id: 'jai-amber-fort', level: 'spot', townId: 'jai-amer', name: 'Amber Fort', blurb: 'The honey-coloured hilltop palace-fort with a hall of mirrors. Walk up from Maota Lake or take a jeep; come at opening to beat the heat and groups.', center: [75.8513, 26.9856], radiusKm: 0.35, wiki: ['Amer Fort'], categories: ['temples', 'viewpoints'] },
  { id: 'jai-jaigarh', level: 'spot', townId: 'jai-amer', name: 'Jaigarh Fort', blurb: 'The military fort above Amber, home to the Jaivana, once the world’s biggest cannon on wheels. Big views.', center: [75.8448, 26.9816], radiusKm: 0.35, wiki: ['Jaigarh Fort'], categories: ['temples', 'viewpoints'] },
  { id: 'jai-panna-meena', level: 'spot', townId: 'jai-amer', name: 'Panna Meena ka Kund', blurb: 'A photogenic 16th-century step-well with criss-crossing stairs, a short walk from Amber Fort. Free.', center: [75.8512, 26.9912], radiusKm: 0.1, categories: ['temples', 'viewpoints'] },
  { id: 'jai-jal-mahal', level: 'spot', townId: 'jai-amer', name: 'Jal Mahal', blurb: 'The “water palace” half-submerged in Man Sagar Lake. You can’t go inside, but the promenade is lovely at sunset.', center: [75.8461, 26.9534], radiusKm: 0.3, wiki: ['Jal Mahal'], categories: ['viewpoints', 'food'] },
  // Nahargarh
  { id: 'jai-nahargarh-fort', level: 'spot', townId: 'jai-nahargarh', name: 'Nahargarh Fort', blurb: 'Fort walls and a royal apartment block on the ridge, with a rooftop café at the sunset point.', center: [75.817, 26.9402], radiusKm: 0.3, wiki: ['Nahargarh Fort'], categories: ['viewpoints', 'temples', 'food'] },
  // C-Scheme & Albert Hall
  { id: 'jai-albert-hall', level: 'spot', townId: 'jai-c-scheme', name: 'Albert Hall Museum', blurb: 'An Indo-Saracenic museum in Ram Niwas Garden with an Egyptian mummy and Rajasthani crafts. Lit up beautifully at night.', center: [75.8194, 26.9116], radiusKm: 0.2, wiki: ['Albert Hall Museum'], categories: ['temples', 'activities'] },
  { id: 'jai-raj-mandir', level: 'spot', townId: 'jai-c-scheme', name: 'Raj Mandir Cinema', blurb: 'A 1970s meringue-pink picture palace. Seeing a Bollywood film here, with the audience cheering, is a Jaipur classic.', center: [75.8101, 26.9155], radiusKm: 0.1, wiki: ['Raj Mandir Cinema'], categories: ['activities'] },
  { id: 'jai-birla-mandir', level: 'spot', townId: 'jai-c-scheme', name: 'Birla Mandir', blurb: 'A modern white marble temple to Lakshmi and Narayan below Moti Dungri hill. Free; pretty at dusk.', center: [75.8154, 26.8922], radiusKm: 0.15, wiki: ['Birla Mandir, Jaipur'], categories: ['temples'] },
  // Galta Ji
  { id: 'jai-galta-ji', level: 'spot', townId: 'jai-galta', name: 'Galta Ji (Monkey Temple)', blurb: 'Temples and green bathing pools in a rocky gorge. Keep food out of sight: the monkeys are bold.', center: [75.8581, 26.9169], radiusKm: 0.3, wiki: ['Galtaji'], categories: ['temples', 'viewpoints'] },
  // Jawahar Circle & Tonk Road
  { id: 'jai-patrika-gate', level: 'spot', townId: 'jai-south', name: 'Patrika Gate', blurb: 'A gateway painted from floor to ceiling in bright Rajasthani patterns at the edge of Jawahar Circle park. Free.', center: [75.8014, 26.8415], radiusKm: 0.15, categories: ['viewpoints', 'activities'] },
  { id: 'jai-chokhi-dhani', level: 'spot', townId: 'jai-south', name: 'Chokhi Dhani', blurb: 'A mock Rajasthani village with folk dancers, puppet shows, camel rides and an all-you-can-eat thali dinner. Touristy but fun.', center: [75.8386, 26.7656], radiusKm: 0.3, categories: ['food', 'activities'] },
  // Pushkar
  { id: 'jai-pushkar-lake', level: 'spot', townId: 'jai-pushkar', name: 'Pushkar Lake & ghats', blurb: 'The holy lake ringed by bathing ghats. Take shoes off near the water, don’t photograph people bathing, and politely refuse “flower blessings” that end in a demand for money.', center: [74.554, 26.4872], radiusKm: 0.4, wiki: ['Pushkar Lake'], categories: ['temples', 'viewpoints'] },
  { id: 'jai-brahma-temple', level: 'spot', townId: 'jai-pushkar', name: 'Brahma Temple', blurb: 'One of very few temples in the world to the creator god Brahma. Leave shoes, phones and leather outside.', center: [74.5493, 26.4875], radiusKm: 0.1, wiki: ['Jagatpita Brahma Mandir'], categories: ['temples'] },
  { id: 'jai-savitri-temple', level: 'spot', townId: 'jai-pushkar', name: 'Savitri Temple', blurb: 'A hilltop temple with the best sunrise and sunset over Pushkar. A steep 45-minute climb, or a ropeway.', center: [74.5398, 26.4749], radiusKm: 0.2, categories: ['temples', 'viewpoints', 'fitness'] },
  { id: 'jai-pushkar-mela-ground', level: 'spot', townId: 'jai-pushkar', name: 'Pushkar fair ground', blurb: 'The dunes and fairground where thousands of camels, horses and cattle gather for the Pushkar fair each November.', center: [74.5475, 26.49], radiusKm: 0.4, wiki: ['Pushkar Fair'], categories: ['activities'] },
];

export const JAIPUR_ZONES: Zone[] = [...JAIPUR_TOWNS, ...JAIPUR_SPOTS];
