// Ibiza (the whole island): areas (level 1) and spots (level 2). Coordinates checked against Mapbox search.
// Cannabis is not legal to buy in Spain: never listed here.

import { NO_CANNABIS, type Zone } from '../phuketZones';

export const IBIZA_TOWNS: Zone[] = [
  { id: 'ibz-ibiza-town', level: 'town', name: 'Ibiza Town', emoji: '🏰', vibes: ['Old town', 'Marina', 'Pacha'], blurb: 'Eivissa: the walled Dalt Vila on the hill, the port’s bars and boutiques, Pacha and the ferries to Formentera.', center: [1.4345, 38.9095], radiusKm: 1.5, wiki: ['Ibiza (town)', 'Ibiza Cathedral'], categories: NO_CANNABIS, pinAnchor: 'right' },
  { id: 'ibz-playa-den-bossa', level: 'town', name: 'Playa d’en Bossa', emoji: '🎧', vibes: ['Superclubs', 'Pool parties', 'Long beach'], blurb: 'The island’s longest beach, home to Ushuaïa and Hï Ibiza and the beach bars between them.', center: [1.408, 38.8825], radiusKm: 1.8, wiki: ['Platja d\'en Bossa', 'Ushuaïa Ibiza Beach Hotel'], categories: NO_CANNABIS, pinAnchor: 'bottom' },
  { id: 'ibz-sant-rafel', level: 'town', name: 'Sant Rafel', emoji: '🪩', vibes: ['Amnesia', 'UNVRS', 'Village'], blurb: 'A small inland village between two legendary clubs: Amnesia and UNVRS (the old Privilege).', center: [1.403, 38.955], radiusKm: 1.3, wiki: ['Amnesia (nightclub)', 'Privilege Ibiza'], categories: ['nightlife', 'food', 'temples', 'rentals'], pinAnchor: 'top' },
  { id: 'ibz-san-antonio', level: 'town', name: 'San Antonio', emoji: '🌅', vibes: ['Sunset strip', 'Pool parties', 'Young'], blurb: 'Sant Antoni: Café del Mar sunsets, the West End’s cheap bars and Ibiza Rocks pool parties.', center: [1.3035, 38.9805], radiusKm: 1.5, wiki: ['Sant Antoni de Portmany', 'Café del Mar'], categories: NO_CANNABIS, pinAnchor: 'left' },
  { id: 'ibz-cala-comte', level: 'town', name: 'Cala Comte', emoji: '🌊', vibes: ['Turquoise water', 'Sunsets', 'Boat trips'], blurb: 'The west coast’s clearest water: Cala Comte and Cala Bassa, with sunset bars on the rocks.', center: [1.231, 38.9645], radiusKm: 1.6, wiki: ['Cala Comte'], categories: ['beaches', 'food', 'nightlife', 'viewpoints', 'activities'], pinAnchor: 'left' },
  { id: 'ibz-es-vedra', level: 'town', name: 'Es Vedrà & Cala d’Hort', emoji: '🗿', vibes: ['Mystical rock', 'Cliffs', 'Quiet'], blurb: 'The wild south-west: the mysterious rock of Es Vedrà, Cala d’Hort beach and clifftop walks.', center: [1.232, 38.882], radiusKm: 1.5, wiki: ['Es Vedrà', 'Cala d\'Hort'], categories: ['viewpoints', 'beaches', 'food', 'activities', 'temples'], pinAnchor: 'bottom' },
  { id: 'ibz-salinas', level: 'town', name: 'Ses Salines', emoji: '🏝️', vibes: ['Salt flats', 'Beach clubs', 'Flamingos'], blurb: 'Nature park of salt pans and dunes at the island’s southern tip, with stylish beach bars.', center: [1.394, 38.845], radiusKm: 1.6, categories: ['beaches', 'food', 'nightlife', 'viewpoints', 'activities'], pinAnchor: 'bottom' },
  { id: 'ibz-santa-eulalia', level: 'town', name: 'Santa Eulària', emoji: '🏡', vibes: ['Families', 'Hippy markets', 'Calm'], blurb: 'The calmer east coast: a palm-lined promenade, good restaurants and the island’s famous hippy markets.', center: [1.536, 38.986], radiusKm: 1.6, wiki: ['Santa Eulària des Riu'], categories: NO_CANNABIS, pinAnchor: 'right' },
  { id: 'ibz-north', level: 'town', name: 'North Coast', emoji: '🌿', vibes: ['Wild coves', 'Drums', 'Green'], blurb: 'Pine-covered hills and quiet coves from Benirràs to Portinatx. Hire a car to explore.', center: [1.485, 39.1], radiusKm: 3.0, wiki: ['Portinatx', 'Sant Joan de Labritja'], categories: ['beaches', 'viewpoints', 'food', 'activities', 'rentals'], pinAnchor: 'top' },
];

export const IBIZA_SPOTS: Zone[] = [
  // Ibiza Town
  { id: 'ibz-dalt-vila', level: 'spot', townId: 'ibz-ibiza-town', name: 'Dalt Vila', blurb: 'UNESCO-listed old town inside Renaissance walls, with the cathedral and views over the harbour.', center: [1.4366, 38.9075], radiusKm: 0.35, wiki: ['Ibiza Cathedral'], categories: ['temples', 'viewpoints', 'food', 'activities'] },
  { id: 'ibz-la-marina', level: 'spot', townId: 'ibz-ibiza-town', name: 'La Marina & Port', blurb: 'Harbour-front bars, boutiques and the ferry terminal for Formentera.', center: [1.4372, 38.9102], radiusKm: 0.3, categories: ['nightlife', 'food', 'activities'] },
  { id: 'ibz-pacha', level: 'spot', townId: 'ibz-ibiza-town', name: 'Pacha', blurb: 'The cherry-logo club, open since 1973 and the oldest of the superclubs. A few winter nights too.', center: [1.4426, 38.9163], radiusKm: 0.15, categories: ['nightlife'] },
  // Playa d'en Bossa
  { id: 'ibz-ushuaia', level: 'spot', townId: 'ibz-playa-den-bossa', name: 'Ushuaïa', blurb: 'Open-air hotel club with daytime-to-midnight shows by the world’s biggest DJs.', center: [1.4047, 38.8854], radiusKm: 0.15, wiki: ['Ushuaïa Ibiza Beach Hotel'], categories: ['nightlife'] },
  { id: 'ibz-hi', level: 'spot', townId: 'ibz-playa-den-bossa', name: 'Hï Ibiza', blurb: 'Huge indoor club across the road from Ushuaïa: the night-time half of the pair.', center: [1.4041, 38.8858], radiusKm: 0.15, wiki: ['Hï Ibiza'], categories: ['nightlife'] },
  { id: 'ibz-pdb-beach', level: 'spot', townId: 'ibz-playa-den-bossa', name: 'Playa d’en Bossa Beach', blurb: 'Three kilometres of sand with beach clubs, water sports and planes flying low overhead.', center: [1.412, 38.879], radiusKm: 0.8, wiki: ['Platja d\'en Bossa'], categories: ['beaches', 'food', 'nightlife', 'activities'] },
  { id: 'ibz-dc10', level: 'spot', townId: 'ibz-playa-den-bossa', name: 'DC10', blurb: 'Raw, underground club next to the airport runway, home of Monday’s Circoloco.', center: [1.3926, 38.8803], radiusKm: 0.15, wiki: ['DC10 (nightclub)'], categories: ['nightlife'] },
  // Sant Rafel
  { id: 'ibz-amnesia', level: 'spot', townId: 'ibz-sant-rafel', name: 'Amnesia', blurb: 'Legendary club with a main room and terrace, famous for foam parties.', center: [1.4081, 38.9478], radiusKm: 0.15, wiki: ['Amnesia (nightclub)'], categories: ['nightlife'] },
  { id: 'ibz-unvrs', level: 'spot', townId: 'ibz-sant-rafel', name: 'UNVRS', blurb: 'Once Privilege, the world’s biggest club, reborn in 2025 as UNVRS.', center: [1.4081, 38.9578], radiusKm: 0.2, wiki: ['Privilege Ibiza'], categories: ['nightlife'] },
  // San Antonio
  { id: 'ibz-sunset-strip', level: 'spot', townId: 'ibz-san-antonio', name: 'Sunset Strip', blurb: 'Café del Mar, Café Mambo and friends: the famous chill-out sunset on the rocks.', center: [1.2963, 38.9815], radiusKm: 0.3, wiki: ['Café del Mar'], categories: ['nightlife', 'viewpoints', 'food'] },
  { id: 'ibz-west-end', level: 'spot', townId: 'ibz-san-antonio', name: 'West End', blurb: 'Streets of cheap bars and pubs; loud, young and busy all summer.', center: [1.301, 38.98], radiusKm: 0.25, categories: ['nightlife', 'food'] },
  { id: 'ibz-ibiza-rocks', level: 'spot', townId: 'ibz-san-antonio', name: 'Ibiza Rocks Hotel', blurb: 'Pool parties by day with big-name DJs and live acts.', center: [1.3006, 38.9827], radiusKm: 0.15, categories: ['nightlife'] },
  { id: 'ibz-cala-salada', level: 'spot', townId: 'ibz-san-antonio', name: 'Cala Salada', blurb: 'Pine-backed cove of clear water and rocks just north of San Antonio. Shuttle bus in summer.', center: [1.2991, 39.0095], radiusKm: 0.25, categories: ['beaches', 'food', 'viewpoints'] },
  // Cala Comte
  { id: 'ibz-cala-comte-beach', level: 'spot', townId: 'ibz-cala-comte', name: 'Cala Comte Beach', blurb: 'Shallow turquoise water and rocks; the sunset bar gets packed, so come early.', center: [1.2202, 38.9625], radiusKm: 0.3, wiki: ['Cala Comte'], categories: ['beaches', 'viewpoints', 'food', 'nightlife'] },
  { id: 'ibz-cala-bassa', level: 'spot', townId: 'ibz-cala-comte', name: 'Cala Bassa', blurb: 'Sandy bay in a pine forest with a beach club. Boats run here from San Antonio.', center: [1.2429, 38.9679], radiusKm: 0.3, categories: ['beaches', 'food', 'activities'] },
  { id: 'ibz-cala-tarida', level: 'spot', townId: 'ibz-cala-comte', name: 'Cala Tarida', blurb: 'Wide sandy bay with beach restaurants, a little south of Cala Comte. Good sunsets.', center: [1.2373, 38.9425], radiusKm: 0.3, categories: ['beaches', 'food', 'viewpoints'] },
  // Es Vedrà & Cala d'Hort
  { id: 'ibz-cala-dhort', level: 'spot', townId: 'ibz-es-vedra', name: 'Cala d’Hort', blurb: 'Small beach facing Es Vedrà, with seafood restaurants on the sand.', center: [1.2243, 38.8902], radiusKm: 0.25, wiki: ['Cala d\'Hort'], categories: ['beaches', 'food', 'viewpoints'] },
  { id: 'ibz-savinar', level: 'spot', townId: 'ibz-es-vedra', name: 'Torre des Savinar', blurb: 'Old watchtower on the cliff with the best view of Es Vedrà. A 20-minute walk from the car park.', center: [1.2439, 38.8736], radiusKm: 0.3, wiki: ['Es Vedrà'], categories: ['viewpoints', 'temples'] },
  // Ses Salines
  { id: 'ibz-salinas-beach', level: 'spot', townId: 'ibz-salinas', name: 'Ses Salines Beach', blurb: 'Fine sand, clear water and chic beach bars like Sa Trinxa and Jockey Club.', center: [1.3862, 38.8423], radiusKm: 0.5, categories: ['beaches', 'food', 'nightlife'] },
  { id: 'ibz-es-cavallet', level: 'spot', townId: 'ibz-salinas', name: 'Es Cavallet', blurb: 'Wilder dune beach next door; partly naturist and LGBTQ+-friendly.', center: [1.4035, 38.8465], radiusKm: 0.5, categories: ['beaches', 'food'] },
  // Santa Eulària
  { id: 'ibz-punta-arabi', level: 'spot', townId: 'ibz-santa-eulalia', name: 'Punta Arabí Hippy Market', blurb: 'The island’s biggest hippy market in Es Canar, on Wednesdays from spring to October.', center: [1.5782, 38.9938], radiusKm: 0.25, categories: ['activities', 'food'] },
  { id: 'ibz-las-dalias', level: 'spot', townId: 'ibz-santa-eulalia', name: 'Las Dalias', blurb: 'Saturday hippy market and night markets in Sant Carles, running since 1985.', center: [1.5577, 39.0284], radiusKm: 0.2, categories: ['activities', 'food', 'nightlife'] },
  { id: 'ibz-santa-eulalia-promenade', level: 'spot', townId: 'ibz-santa-eulalia', name: 'Santa Eulària Promenade', blurb: 'Palm-lined seafront and marina with family beaches and restaurants.', center: [1.5345, 38.9845], radiusKm: 0.5, categories: ['beaches', 'food', 'fitness', 'rentals'] },
  { id: 'ibz-cala-llonga', level: 'spot', townId: 'ibz-santa-eulalia', name: 'Cala Llonga', blurb: 'Long, shallow family bay between green hills, south of Santa Eulària.', center: [1.5196, 38.9525], radiusKm: 0.3, categories: ['beaches', 'food', 'activities'] },
  // North Coast
  { id: 'ibz-benirras', level: 'spot', townId: 'ibz-north', name: 'Benirràs', blurb: 'Hippy cove where drummers play the sun down on summer Sundays.', center: [1.4537, 39.0892], radiusKm: 0.3, categories: ['beaches', 'viewpoints', 'food'] },
  { id: 'ibz-xarraca', level: 'spot', townId: 'ibz-north', name: 'Cala Xarraca', blurb: 'Quiet rocky bay with clear water for snorkelling and a beach restaurant.', center: [1.4974, 39.0984], radiusKm: 0.3, categories: ['beaches', 'food'] },
  { id: 'ibz-portinatx', level: 'spot', townId: 'ibz-north', name: 'Portinatx', blurb: 'The northernmost resort: three small sandy beaches in a sheltered bay.', center: [1.5129, 39.1109], radiusKm: 0.4, wiki: ['Portinatx'], categories: ['beaches', 'food', 'activities'] },
];

export const IBIZA_ZONES: Zone[] = [...IBIZA_TOWNS, ...IBIZA_SPOTS];
