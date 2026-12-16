// Santa Marta & Tayrona: neighbourhoods, beaches and nearby towns (level 1) and spots (level 2).
// Coordinates checked against Mapbox search.
// Cannabis and all other drugs are illegal for tourists to buy in Colombia, so nothing like that is listed here.

import { CITY_NO_BEACH, type Category, type Zone } from '../phuketZones';

const BEACH_TOWN: Category[] = ['beaches', 'food', 'nightlife', 'activities', 'fitness', 'viewpoints', 'temples', 'rentals'];
const NATURE: Category[] = ['beaches', 'viewpoints', 'activities', 'food'];

export const SANTAMARTA_TOWNS: Zone[] = [
  { id: 'smr-centro', level: 'town', name: 'Santa Marta centre', emoji: '⛪', vibes: ['Oldest city', 'Malecón', 'Rooftop bars'], blurb: 'Colombia’s oldest city: a compact grid of white churches and squares, restaurants around Parque de los Novios and a seafront promenade for sunset.', center: [-74.2125, 11.2435], radiusKm: 0.6, wiki: ['Santa Marta'], categories: BEACH_TOWN, pinAnchor: 'bottom' },
  { id: 'smr-rodadero', level: 'town', name: 'El Rodadero', emoji: '🏖️', vibes: ['City beach', 'Families', 'Boat rides'], blurb: 'A busy beach resort south of the centre, loved by Colombian families, with calm water, seafood stalls and boats to the aquarium.', center: [-74.2279, 11.2035], radiusKm: 1, wiki: ['El Rodadero'], categories: BEACH_TOWN, pinAnchor: 'left' },
  { id: 'smr-taganga', level: 'town', name: 'Taganga', emoji: '🤿', vibes: ['Diving', 'Fishing village', 'Sunsets'], blurb: 'A fishing village in a steep bay over the hill from Santa Marta, with cheap dive schools and boats to small beaches.', center: [-74.19, 11.268], radiusKm: 0.8, wiki: ['Taganga'], categories: BEACH_TOWN, pinAnchor: 'top' },
  { id: 'smr-quinta', level: 'town', name: 'San Pedro Alejandrino', emoji: '🌴', vibes: ['Bolívar', 'Gardens', 'History'], blurb: 'The hacienda where Simón Bolívar died in 1830, now a museum in a shady botanical garden on the edge of town.', center: [-74.1792, 11.2281], radiusKm: 0.4, wiki: ['Quinta de San Pedro Alejandrino'], categories: CITY_NO_BEACH, pinAnchor: 'right' },
  { id: 'smr-tayrona', level: 'town', name: 'Tayrona National Park', emoji: '🌴', vibes: ['Jungle beaches', 'Hiking', 'Wildlife'], blurb: 'Rainforest meets the Caribbean: boulder-strewn bays, palm-lined beaches and monkeys in the trees, reached on foot from El Zaino. Closes a few weeks each year.', center: [-73.98, 11.31], radiusKm: 7, wiki: ['Tayrona National Natural Park'], categories: NATURE, pinAnchor: 'top' },
  { id: 'smr-minca', level: 'town', name: 'Minca', emoji: '☕', vibes: ['Coffee farms', 'Waterfalls', 'Birdwatching'], blurb: 'A cool mountain village in the Sierra Nevada, 45 minutes up from Santa Marta, with coffee and cacao farms, waterfalls and hammocks with a view.', center: [-74.1169, 11.1421], radiusKm: 3, wiki: ['Minca'], categories: ['viewpoints', 'activities', 'food', 'nightlife', 'fitness'], pinAnchor: 'bottom' },
  { id: 'smr-palomino', level: 'town', name: 'Palomino', emoji: '🛶', vibes: ['River tubing', 'Wild beach', 'Laid-back'], blurb: 'A laid-back village on a long wild beach, about two hours east, famous for floating down the Palomino river on an inner tube.', center: [-73.5594, 11.2444], radiusKm: 2, wiki: ['Palomino, La Guajira'], categories: BEACH_TOWN, pinAnchor: 'right' },
  { id: 'smr-lost-city', level: 'town', name: 'Ciudad Perdida (Lost City)', emoji: '🗿', vibes: ['Multi-day trek', 'Ancient terraces', 'Jungle'], blurb: 'The stone terraces of Teyuna, built centuries before Machu Picchu, deep in the Sierra Nevada. Only reachable on a four- to five-day guided trek.', center: [-73.9252, 11.0378], radiusKm: 2, wiki: ['Ciudad Perdida'], categories: ['temples', 'viewpoints', 'activities'], pinAnchor: 'bottom' },
];

export const SANTAMARTA_SPOTS: Zone[] = [
  // Santa Marta centre
  { id: 'smr-catedral', level: 'spot', townId: 'smr-centro', name: 'Santa Marta Cathedral', blurb: 'A whitewashed colonial cathedral, one of the oldest in the Americas.', center: [-74.2111, 11.2433], radiusKm: 0.08, wiki: ['Santa Marta Cathedral'], categories: ['temples'] },
  { id: 'smr-museo-oro', level: 'spot', townId: 'smr-centro', name: 'Museo del Oro Tairona', blurb: 'Free gold museum in the colonial Casa de la Aduana on Parque Bolívar, about the Tairona people of the Sierra Nevada.', center: [-74.2132, 11.2453], radiusKm: 0.08, categories: ['temples', 'activities'] },
  { id: 'smr-novios', level: 'spot', townId: 'smr-centro', name: 'Parque de los Novios', blurb: 'The centre’s evening hub: a small park surrounded by restaurants, bars and street food.', center: [-74.2133, 11.2422], radiusKm: 0.1, categories: ['food', 'nightlife'] },
  { id: 'smr-malecon', level: 'spot', townId: 'smr-centro', name: 'Malecón & Bahía de Santa Marta', blurb: 'The seafront promenade along the bay, the place for a sunset walk, a coconut and watching the ships come in.', center: [-74.2144, 11.2448], radiusKm: 0.4, categories: ['viewpoints', 'beaches', 'food'] },
  // El Rodadero
  { id: 'smr-acuario', level: 'spot', townId: 'smr-rodadero', name: 'Rodadero Aquarium', blurb: 'A small, old-fashioned sea aquarium on the point, reached by a short boat ride from the beach.', center: [-74.237, 11.2173], radiusKm: 0.15, categories: ['activities', 'beaches'] },
  // Taganga
  { id: 'smr-playa-grande', level: 'spot', townId: 'smr-taganga', name: 'Playa Grande', blurb: 'A beach of seafood shacks and loungers a short boat ride or 20-minute path walk from Taganga.', center: [-74.1971, 11.2714], radiusKm: 0.2, categories: ['beaches', 'food'] },
  // Tayrona
  { id: 'smr-zaino', level: 'spot', townId: 'smr-tayrona', name: 'El Zaino entrance', blurb: 'The main park entrance and ticket office on the coast road. A shuttle van takes you on to Cañaveral, where the trails start.', center: [-73.9148, 11.2812], radiusKm: 0.3, categories: ['activities'] },
  { id: 'smr-arrecifes', level: 'spot', townId: 'smr-tayrona', name: 'Arrecifes', blurb: 'A wild, beautiful beach about an hour’s walk in. Don’t swim here: the currents are deadly. Walk on to La Piscina or Cabo San Juan.', center: [-73.9494, 11.3129], radiusKm: 0.4, categories: ['beaches', 'viewpoints'] },
  { id: 'smr-piscina', level: 'spot', townId: 'smr-tayrona', name: 'La Piscina', blurb: 'A calm natural “pool” sheltered by a reef: one of the few safe places to swim and snorkel in the park.', center: [-73.9595, 11.3241], radiusKm: 0.3, categories: ['beaches'] },
  { id: 'smr-cabo', level: 'spot', townId: 'smr-tayrona', name: 'Cabo San Juan del Guía', blurb: 'The postcard: twin bays with a thatched hut on a rocky point. Camping and hammocks if you stay the night.', center: [-73.9645, 11.3285], radiusKm: 0.3, categories: ['beaches', 'viewpoints', 'food'] },
  { id: 'smr-playa-cristal', level: 'spot', townId: 'smr-tayrona', name: 'Playa Cristal', blurb: 'Clear, calm water and coral in the park’s western bay at Neguanje, usually reached by boat from Taganga or Santa Marta.', center: [-74.0774, 11.3281], radiusKm: 0.3, categories: ['beaches', 'activities'] },
  { id: 'smr-bahia-concha', level: 'spot', townId: 'smr-tayrona', name: 'Bahía Concha', blurb: 'The park beach closest to Santa Marta, a wide calm bay with seafood stalls. Same park closures apply.', center: [-74.1496, 11.2976], radiusKm: 0.4, categories: ['beaches', 'food'] },
  // Minca
  { id: 'smr-marinka', level: 'spot', townId: 'smr-minca', name: 'Marinka waterfalls', blurb: 'Two cascades and pools for a cold swim, a walk or moto-taxi ride uphill from Minca. Small entry fee.', center: [-74.1186, 11.117], radiusKm: 0.2, categories: ['viewpoints', 'activities'] },
  { id: 'smr-pozo-azul', level: 'spot', townId: 'smr-minca', name: 'Pozo Azul', blurb: 'River pools under the forest, the easiest swim from Minca village. Busy at weekends.', center: [-74.1028, 11.134], radiusKm: 0.2, categories: ['viewpoints', 'activities'] },
];

export const SANTAMARTA_ZONES: Zone[] = [...SANTAMARTA_TOWNS, ...SANTAMARTA_SPOTS];
