// Kampot & Kep: the riverside town, Bokor Mountain, the caves and pepper farms of the countryside,
// the seaside at Kep and Rabbit Island. Towns (level 1) and spots (level 2).
// Coordinates checked against Mapbox search, Wikipedia and the camera locations of Wikimedia Commons photos (WGS84).
// Cannabis and all other drugs: illegal in Cambodia, so nothing is listed here.

import { CITY_NO_BEACH, type Zone } from '../phuketZones';

export const KAMPOT_TOWNS: Zone[] = [
  { id: 'kp-kampot-town', level: 'town', name: 'Kampot town', emoji: '🌉', vibes: ['Riverside', 'French shophouses', 'Slow pace'], blurb: 'A sleepy river town of faded French shophouses, with Bokor Mountain on the skyline. Riverside bars and cafés, the old market, the Durian Roundabout and sunset boats on the Praek Tuek Chhu river.', center: [104.181, 10.611], radiusKm: 1.3, wiki: ['Kampot (city)'], categories: CITY_NO_BEACH, pinAnchor: 'left' },
  { id: 'kp-bokor', level: 'town', name: 'Bokor Mountain', emoji: '⛰️', vibes: ['Cool air', 'Ghostly ruins', 'Sea views'], blurb: 'A 1,000 m plateau in Preah Monivong National Park, up a smooth 30 km road: the abandoned 1920s French hill station, the Wat Sampov Pram pagoda, a big Lok Yeay Mao statue and views to the sea. Often misty and much cooler than the coast.', center: [104.045, 10.63], radiusKm: 6, wiki: ['Bokor Hill Station', 'Preah Monivong National Park'], categories: ['viewpoints', 'temples', 'activities', 'food'], pinAnchor: 'top' },
  { id: 'kp-countryside', level: 'town', name: 'Caves, salt & pepper farms', emoji: '🌶️', vibes: ['Pepper farms', 'Cave temples', 'Salt fields'], blurb: 'The flat countryside between Kampot and Kep: farms growing the famous Kampot pepper, salt fields worked in the dry season, the Secret Lake, and limestone hills with cave temples at Phnom Chhnork and Phnom Sorsia.', center: [104.265, 10.6], radiusKm: 6, categories: ['viewpoints', 'temples', 'activities', 'food', 'rentals'], pinAnchor: 'right' },
  { id: 'kp-kep', level: 'town', name: 'Kep', emoji: '🦀', vibes: ['Crab market', 'Seaside', 'Sunsets'], blurb: 'A small, green seaside town founded as a French resort in 1908. Fresh crab with Kampot pepper at the crab market, a small beach, sunset over the sea and walks in Kep National Park.', center: [104.297, 10.486], radiusKm: 2.2, wiki: ['Kep, Cambodia'], categories: ['beaches', 'food', 'nightlife', 'viewpoints', 'activities', 'rentals'], pinAnchor: 'bottom' },
  { id: 'kp-koh-tonsay', level: 'town', name: 'Rabbit Island (Koh Tonsay)', emoji: '🐇', vibes: ['Island day', 'Hammocks', 'Seafood'], blurb: 'A small island 20 minutes by boat from Kep, with a palm-fringed beach of simple bungalows and seafood shacks.', center: [104.3269, 10.4356], radiusKm: 1, wiki: ['Koh Tonsay'], categories: ['beaches', 'food'], pinAnchor: 'left' },
];

export const KAMPOT_SPOTS: Zone[] = [
  { id: 'kp-bokor-palace', level: 'spot', townId: 'kp-bokor', name: 'Bokor Hill Station', blurb: 'The ruins of a French hill-station resort from the 1920s: the old Catholic church, and the Bokor Palace hotel, now restored. Fog can roll in within minutes.', center: [104.0173, 10.6304], radiusKm: 0.5, wiki: ['Bokor Hill Station'], categories: ['viewpoints', 'temples'] },
  { id: 'kp-phnom-chhnork', level: 'spot', townId: 'kp-countryside', name: 'Phnom Chhnork cave temple', blurb: 'A 7th-century brick temple built inside a limestone cave, reached by steps through a village and rice fields.', center: [104.2701, 10.6428], radiusKm: 0.3, wiki: ['Phnom Chhnork'], categories: ['temples', 'viewpoints'] },
  { id: 'kp-phnom-sorsia', level: 'spot', townId: 'kp-countryside', name: 'Phnom Sorsia', blurb: 'A hill pagoda with caves on the road to Kep, including the “White Elephant Cave” and its stalactite elephant.', center: [104.2842, 10.5657], radiusKm: 0.3, categories: ['temples', 'viewpoints'] },
  { id: 'kp-crab-market', level: 'spot', townId: 'kp-kep', name: 'Kep crab market', blurb: 'Women in conical hats pull crab baskets out of the sea and sell the catch at this lively seafront market, lined with seafood restaurants on stilts.', center: [104.289, 10.4892], radiusKm: 0.2, categories: ['food', 'activities'] },
  { id: 'kp-kep-beach', level: 'spot', townId: 'kp-kep', name: 'Kep Beach', blurb: 'A small, calm town beach with shady huts and snack sellers, busy with Cambodian families at weekends.', center: [104.2941, 10.4793], radiusKm: 0.3, categories: ['beaches', 'food'] },
  { id: 'kp-kep-np', level: 'spot', townId: 'kp-kep', name: 'Kep National Park', blurb: 'An 8 km loop path round the forested hill above Kep, with viewpoints, butterflies and a couple of cafés on the way.', center: [104.308, 10.5061], radiusKm: 1, wiki: ['Kep National Park'], categories: ['viewpoints', 'activities'] },
];

export const KAMPOT_ZONES: Zone[] = [...KAMPOT_TOWNS, ...KAMPOT_SPOTS];
