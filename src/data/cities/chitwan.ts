// Chitwan: Sauraha, the gateway village, and the national park beside it (level 1), with Tharu villages,
// lakes and the lodges of the west side. Coordinates checked against Mapbox search; where Mapbox had no entry,
// against the Wikipedia article. No elephant rides or bathing are listed, by choice.
// Cannabis is illegal in Nepal, so nothing of the kind is listed here.

import { CITY_NO_BEACH, type Zone } from '../phuketZones';

export const CHITWAN_TOWNS: Zone[] = [
  { id: 'cht-sauraha', level: 'town', name: 'Sauraha', emoji: '🦏', vibes: ['Safari base', 'Riverside sunsets', 'Tharu culture'], blurb: 'The village on the Rapti River where most visitors stay: lodges, safari agencies and riverside bars, with rhinos sometimes wandering through at dusk.', center: [84.4936, 27.5747], radiusKm: 0.9, wiki: ['Sauraha'], categories: CITY_NO_BEACH, pinAnchor: 'top' },
  { id: 'cht-park', level: 'town', name: 'Chitwan National Park', emoji: '🐅', vibes: ['Rhinos', 'Jungle safari', 'Crocodiles'], blurb: 'Sal forest and tall grassland across the river from Sauraha: one-horned rhinos, deer, sloth bears, crocodiles, more than 500 kinds of bird and a few tigers. A UNESCO World Heritage site; enter only with a licensed guide.', center: [84.45, 27.54], radiusKm: 3.0, wiki: ['Chitwan National Park'], categories: CITY_NO_BEACH, pinAnchor: 'bottom' },
  { id: 'cht-tharu-villages', level: 'town', name: 'Tharu villages', emoji: '🛖', vibes: ['Mud houses', 'Cycling', 'Village life'], blurb: 'The farming villages of the Tharu, the people of the Terai, around Bachhauli: painted mud-and-straw houses, rice fields and buffalo carts. Lovely by bicycle.', center: [84.5081, 27.5808], radiusKm: 1.0, wiki: ['Tharu people'], categories: CITY_NO_BEACH, pinAnchor: 'right' },
  { id: 'cht-bishazari', level: 'town', name: 'Twenty Thousand Lakes', emoji: '🦆', vibes: ['Wetlands', 'Birdwatching', 'Crocodiles'], blurb: 'Bis Hajar Tal, a chain of forest lakes and marshes north-west of Sauraha in the park’s buffer zone: herons, storks, kingfishers and mugger crocodiles.', center: [84.4364, 27.6181], radiusKm: 1.5, wiki: ['Bishazari Tal'], categories: CITY_NO_BEACH, pinAnchor: 'left' },
  { id: 'cht-kumroj', level: 'town', name: 'Kumroj', emoji: '🌳', vibes: ['Community forest', 'Quiet', 'Lakes'], blurb: 'A Tharu village east of Sauraha whose community forest offers cheaper, quieter jungle walks than the national park, with lakes and a lookout tower.', center: [84.554, 27.5699], radiusKm: 1.2, categories: CITY_NO_BEACH, pinAnchor: 'right' },
  { id: 'cht-bharatpur', level: 'town', name: 'Bharatpur', emoji: '✈️', vibes: ['Airport', 'Market city', 'Transport hub'], blurb: 'Chitwan’s busy main city, about 20 minutes from Sauraha, with the airport (short flights from Kathmandu) and long-distance buses.', center: [84.4366, 27.6869], radiusKm: 1.5, wiki: ['Bharatpur, Nepal'], categories: CITY_NO_BEACH, pinAnchor: 'top' },
  { id: 'cht-devghat', level: 'town', name: 'Devghat', emoji: '🙏', vibes: ['Holy confluence', 'Temples', 'Pilgrims'], blurb: 'A sacred meeting of the Kali Gandaki and Trishuli rivers north of Bharatpur, with temples, ashrams and a suspension bridge. A peaceful half-day trip.', center: [84.4285, 27.7443], radiusKm: 1.0, wiki: ['Devghat'], categories: CITY_NO_BEACH, pinAnchor: 'top' },
  { id: 'cht-meghauli', level: 'town', name: 'Meghauli & west Chitwan', emoji: '🏕️', vibes: ['Jungle lodges', 'Quieter safaris', 'Narayani River'], blurb: 'The quieter western side of the park, on the Narayani River, with upmarket jungle lodges that run their own safaris, walks and canoe trips.', center: [84.2268, 27.5773], radiusKm: 2.0, wiki: ['Meghauli'], categories: CITY_NO_BEACH, pinAnchor: 'left' },
];

export const CHITWAN_SPOTS: Zone[] = [
  { id: 'cht-riverbank', level: 'spot', townId: 'cht-sauraha', name: 'Rapti riverbank', blurb: 'The sandy riverside at the end of Sauraha’s main street, where everyone gathers for sunset and boats cross into the park. Watch for rhinos on the far bank.', center: [84.4915, 27.5722], radiusKm: 0.3, categories: ['viewpoints', 'nightlife', 'food'] },
  { id: 'cht-tharu-village', level: 'spot', townId: 'cht-sauraha', name: 'Tharu Village', blurb: 'A traditional Tharu settlement on the west side of Sauraha, an easy walk or bike ride from the lodges.', center: [84.4716, 27.5797], radiusKm: 0.3, categories: ['activities', 'temples'] },
  { id: 'cht-bachhauli', level: 'spot', townId: 'cht-tharu-villages', name: 'Bachhauli', blurb: 'A Tharu village where several families run homestays and serve home-cooked Tharu meals.', center: [84.5081, 27.5808], radiusKm: 0.4, categories: ['food', 'activities'] },
];

export const CHITWAN_ZONES: Zone[] = [...CHITWAN_TOWNS, ...CHITWAN_SPOTS];
