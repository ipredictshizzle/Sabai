// Thessaloniki: neighbourhoods (level 1) and spots (level 2).
// No cannabis: recreational cannabis is illegal in Greece.

import { CITY_NO_BEACH, type Zone } from '../phuketZones';

export const THESSALONIKI_TOWNS: Zone[] = [
  { id: 'skg-waterfront', level: 'town', name: 'White Tower & Waterfront', emoji: '🗼', vibes: ['Seafront walk', 'White Tower', 'Sunsets'], blurb: 'The 5 km Nea Paralia promenade, from the White Tower past gardens to the Umbrellas sculpture. Everyone walks here at sunset.', center: [22.9510, 40.6250], radiusKm: 0.9, wiki: ['White Tower of Thessaloniki', 'Nea Paralia'], categories: CITY_NO_BEACH, pinAnchor: 'bottom' },
  { id: 'skg-centre', level: 'town', name: 'Aristotelous & the markets', emoji: '🛍️', vibes: ['Grand square', 'Markets', 'Bougatsa'], blurb: 'The grand Aristotelous Square down to the sea, the Modiano and Kapani markets and the Byzantine church of Hagia Sophia.', center: [22.9420, 40.6335], radiusKm: 0.6, wiki: ['Aristotelous Square', 'Modiano Market'], categories: CITY_NO_BEACH, pinAnchor: 'left' },
  { id: 'skg-ladadika', level: 'town', name: 'Ladadika', emoji: '🍷', vibes: ['Ouzeri', 'Bars', 'Old warehouses'], blurb: 'The old oil-warehouse quarter by the port, now packed with ouzeri, mezze tavernas and bars.', center: [22.9370, 40.6355], radiusKm: 0.3, wiki: ['Ladadika'], categories: CITY_NO_BEACH, pinAnchor: 'left' },
  { id: 'skg-kamara', level: 'town', name: 'Kamara & Rotunda', emoji: '🏛️', vibes: ['Roman city', 'Students', 'Cheap eats'], blurb: 'Emperor Galerius’ Roman arch and Rotunda, surrounded by student cafés and cheap tavernas.', center: [22.9520, 40.6330], radiusKm: 0.45, wiki: ['Arch of Galerius and Rotunda', 'Rotunda (Thessaloniki)'], categories: CITY_NO_BEACH, pinAnchor: 'right' },
  { id: 'skg-ano-poli', level: 'town', name: 'Ano Poli (Upper Town)', emoji: '🏘️', vibes: ['Old lanes', 'Byzantine walls', 'Views'], blurb: 'The old upper town that survived the 1917 fire: Ottoman houses, Byzantine walls, little churches and the city’s best viewpoints.', center: [22.9590, 40.6420], radiusKm: 0.6, wiki: ['Ano Poli', 'Walls of Thessaloniki'], categories: CITY_NO_BEACH, pinAnchor: 'top' },
];

export const THESSALONIKI_SPOTS: Zone[] = [
  // White Tower & Waterfront
  { id: 'skg-white-tower', level: 'spot', townId: 'skg-waterfront', name: 'White Tower', blurb: 'The 15th-century Ottoman tower, symbol of the city, with a small history museum and a rooftop view.', center: [22.9485, 40.6264], radiusKm: 0.06, wiki: ['White Tower of Thessaloniki'], categories: ['temples', 'viewpoints'] },
  { id: 'skg-umbrellas', level: 'spot', townId: 'skg-waterfront', name: 'Umbrellas sculpture', blurb: 'Zongolopoulos’ flying umbrellas at the end of the promenade: the classic sunset photo.', center: [22.9514, 40.6219], radiusKm: 0.08, categories: ['viewpoints', 'fitness'] },
  { id: 'skg-archaeological-museum', level: 'spot', townId: 'skg-waterfront', name: 'Archaeological Museum', blurb: 'Macedonian gold, including the dazzling Derveni krater.', center: [22.9545, 40.6250], radiusKm: 0.08, wiki: ['Archaeological Museum of Thessaloniki'], categories: ['temples', 'activities'] },
  { id: 'skg-pirate-boats', level: 'spot', townId: 'skg-waterfront', name: 'Bar boats by the White Tower', blurb: 'Pirate-ship bar boats do free 30-minute bay cruises; you just buy a drink.', center: [22.9470, 40.6255], radiusKm: 0.08, categories: ['nightlife', 'activities'] },
  // Aristotelous & the markets
  { id: 'skg-aristotelous', level: 'spot', townId: 'skg-centre', name: 'Aristotelous Square', blurb: 'The grand square opening onto the sea, lined with cafés. The city’s Christmas tree goes up here.', center: [22.9405, 40.6322], radiusKm: 0.12, wiki: ['Aristotelous Square'], categories: ['food', 'activities', 'nightlife'] },
  { id: 'skg-modiano', level: 'spot', townId: 'skg-centre', name: 'Modiano & Kapani markets', blurb: 'The restored Modiano hall and the noisy Kapani street market: olives, spices, fish and tsipouro bars.', center: [22.9398, 40.6355], radiusKm: 0.15, wiki: ['Modiano Market', 'Kapani Market'], categories: ['food', 'activities'] },
  { id: 'skg-hagia-sophia', level: 'spot', townId: 'skg-centre', name: 'Hagia Sophia', blurb: 'An 8th-century church with a golden mosaic dome, older than most of the city around it. Free.', center: [22.9465, 40.6328], radiusKm: 0.06, wiki: ['Hagia Sophia, Thessaloniki'], categories: ['temples'] },
  { id: 'skg-agios-dimitrios', level: 'spot', townId: 'skg-centre', name: 'Agios Dimitrios', blurb: 'The basilica of the city’s patron saint, with a crypt over the Roman baths where he was martyred.', center: [22.9478, 40.6390], radiusKm: 0.08, wiki: ['Hagios Demetrios'], categories: ['temples'] },
  // Ladadika
  { id: 'skg-ladadika-lanes', level: 'spot', townId: 'skg-ladadika', name: 'Ladadika lanes', blurb: 'Pedestrian lanes of mezze and ouzeri tables; busiest late on weekend nights.', center: [22.9372, 40.6355], radiusKm: 0.12, categories: ['food', 'nightlife'] },
  { id: 'skg-port-warehouses', level: 'spot', townId: 'skg-ladadika', name: 'Port warehouses', blurb: 'Old port warehouses turned into the Cinema Museum, a photography museum and festival venues.', center: [22.9335, 40.6345], radiusKm: 0.15, categories: ['activities', 'viewpoints'] },
  { id: 'skg-valaoritou', level: 'spot', townId: 'skg-ladadika', name: 'Valaoritou bars', blurb: 'The bar street a block up from Ladadika, with cocktail bars and DJs in old workshops.', center: [22.9395, 40.6375], radiusKm: 0.12, categories: ['nightlife'] },
  // Kamara & Rotunda
  { id: 'skg-arch-galerius', level: 'spot', townId: 'skg-kamara', name: 'Arch of Galerius (Kamara)', blurb: 'A Roman triumphal arch carved with battle scenes, the city’s favourite meeting point. Free.', center: [22.9515, 40.6320], radiusKm: 0.06, wiki: ['Arch of Galerius and Rotunda'], categories: ['temples'] },
  { id: 'skg-rotunda', level: 'spot', townId: 'skg-kamara', name: 'Rotunda', blurb: 'A massive round Roman building from AD 306 that has been a temple, church and mosque, with its minaret still standing.', center: [22.9525, 40.6335], radiusKm: 0.06, wiki: ['Rotunda (Thessaloniki)'], categories: ['temples'] },
  { id: 'skg-navarinou', level: 'spot', townId: 'skg-kamara', name: 'Navarinou Square', blurb: 'Student cafés and cheap eats around the ruins of Galerius’ palace.', center: [22.9505, 40.6300], radiusKm: 0.1, categories: ['food', 'nightlife'] },
  // Ano Poli
  { id: 'skg-heptapyrgion', level: 'spot', townId: 'skg-ano-poli', name: 'Heptapyrgion (Yedi Kule)', blurb: 'The Byzantine-Ottoman fortress at the top of the city, a prison until 1989.', center: [22.9605, 40.6440], radiusKm: 0.1, wiki: ['Heptapyrgion (Thessaloniki)'], categories: ['temples', 'viewpoints'] },
  { id: 'skg-trigonion', level: 'spot', townId: 'skg-ano-poli', name: 'Trigonion Tower viewpoint', blurb: 'The best free view over the whole city and gulf, with Mount Olympus on clear days. Sunset.', center: [22.9625, 40.6428], radiusKm: 0.08, categories: ['viewpoints'] },
  { id: 'skg-vlatadon', level: 'spot', townId: 'skg-ano-poli', name: 'Vlatadon Monastery', blurb: 'A working 14th-century monastery with peacocks and a terrace looking down over the rooftops.', center: [22.9585, 40.6430], radiusKm: 0.06, wiki: ['Vlatadon Monastery'], categories: ['temples', 'viewpoints'] },
];

export const THESSALONIKI_ZONES: Zone[] = [...THESSALONIKI_TOWNS, ...THESSALONIKI_SPOTS];
