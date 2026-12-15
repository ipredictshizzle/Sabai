// Phuket, organised the way people think about it:
//   level 1 "town"  — what you see when you first fly into Phuket (Patong, Chalong, Bang Tao…)
//   level 2 "spot"  — appears when you tap or zoom into a town (Fitness Street, Bang Tao Beach…)
//   level 3 places  — restaurants, bars, gyms… loaded live for whichever town/spot you open
//                     (src/lib/places.ts); licensed medical cannabis only from Sabai's
//                     verified list (src/lib/cannabis.ts).

export type Category =
  | 'food'
  | 'activities'
  | 'nightlife'
  | 'viewpoints'
  | 'temples'
  | 'fitness'
  | 'beaches'
  | 'rentals'
  | 'medical-cannabis';

export const CATEGORY_LABELS: Record<Category, string> = {
  food: '🍜 Food',
  activities: '🚤 Activities',
  nightlife: '🍸 Nightlife',
  viewpoints: '🌅 Viewpoints',
  temples: '🛕 Temples',
  fitness: '🥊 Fitness',
  beaches: '🏖️ Beaches',
  rentals: '🛵 Bike & car rental',
  'medical-cannabis': '🌿 Licensed cannabis',
};

/** One colour per category: map dots, list icons and badges all use these. */
export const CATEGORY_COLORS: Record<Category, string> = {
  food: '#ff6b4a',
  nightlife: '#9b4dea',
  fitness: '#e0342b',
  temples: '#d99a00',
  viewpoints: '#139aa1',
  beaches: '#2f9fe8',
  rentals: '#0f9d8a',
  activities: '#3c6df0',
  'medical-cannabis': '#2e9e4f',
};

export const CATEGORY_ICONS: Record<Category, string> = {
  food: '🍜',
  nightlife: '🍸',
  fitness: '🥊',
  temples: '🛕',
  viewpoints: '🌅',
  beaches: '🏖️',
  rentals: '🛵',
  activities: '🚤',
  'medical-cannabis': '🌿',
};

export interface Zone {
  id: string;
  level: 'town' | 'spot';
  /** For spots: the town they belong to. */
  townId?: string;
  name: string;
  blurb: string;
  center: [number, number]; // [lng, lat]
  radiusKm: number;
  categories: Category[];
  /** Shown on the town's map pin. */
  emoji?: string;
  /** Three words that sum the place up, shown on its photo. */
  vibes?: string[];
  /** Wikipedia articles whose photos to show first (more are found nearby automatically). */
  wiki?: string[];
  /** Which side of the area its label sits on. */
  pinAnchor?: 'bottom' | 'top' | 'left' | 'right';
}

export const ALL: Category[] = ['food', 'nightlife', 'activities', 'fitness', 'beaches', 'viewpoints', 'temples', 'rentals', 'medical-cannabis'];
export const INLAND: Category[] = ['food', 'nightlife', 'activities', 'fitness', 'temples', 'viewpoints', 'rentals', 'medical-cannabis'];

export const PHUKET_TOWNS: Zone[] = [
  { id: 'mai-khao', level: 'town', name: 'Mai Khao', emoji: '✈️', vibes: ['Quiet', 'Beach', 'Plane spotting'], blurb: 'Quiet far north: long empty beach, planes landing overhead and the national park.', center: [98.302, 8.125], radiusKm: 3.2, wiki: ['Mai Khao Beach', 'Sirinat National Park'], categories: ['beaches', 'food', 'activities', 'viewpoints', 'rentals'] },
  { id: 'thalang', level: 'town', name: 'Thalang', emoji: '🛕', vibes: ['Local', 'Temples', 'Waterfalls'], blurb: 'Local Phuket: markets, temples, waterfalls and the airport side of the island.', center: [98.338, 8.03], radiusKm: 2.4, wiki: ['Thalang district', 'Heroines Monument'], categories: ['food', 'temples', 'activities', 'fitness', 'rentals'], pinAnchor: 'left' },
  { id: 'bang-tao', level: 'town', name: 'Bang Tao', emoji: '🏝️', vibes: ['Beach clubs', 'Foodie', 'Gyms'], blurb: 'Cherngtalay, Laguna and Boat Avenue: beach clubs, good restaurants and gyms.', center: [98.3, 8.0], radiusKm: 2.1, wiki: ['Bang Tao Beach', 'Laguna Phuket'], categories: ALL },
  { id: 'kamala', level: 'town', name: 'Kamala', emoji: '🌅', vibes: ['Chilled', 'Sunsets', 'Seafood'], blurb: 'Relaxed beach town north of Patong with seafood and sunset bars.', center: [98.286, 7.952], radiusKm: 1.5, wiki: ['Kamala Beach'], categories: ['beaches', 'food', 'nightlife', 'activities', 'fitness', 'rentals', 'medical-cannabis'] },
  { id: 'patong', level: 'town', name: 'Patong', emoji: '🎉', vibes: ['Party', 'Beach', 'Fight nights'], blurb: 'The party town: Bangla Road, the busiest beach and Muay Thai fight nights.', center: [98.3, 7.895], radiusKm: 1.9, wiki: ['Patong', 'Patong Beach'], categories: ALL, pinAnchor: 'right' },
  { id: 'kathu', level: 'town', name: 'Kathu', emoji: '🌿', vibes: ['Green', 'Waterfall', 'Golf'], blurb: 'Green inland valley between Patong and Phuket Town, with a waterfall and golf.', center: [98.334, 7.912], radiusKm: 1.7, wiki: ['Kathu district'], categories: INLAND, pinAnchor: 'bottom' },
  { id: 'phuket-town', level: 'town', name: 'Phuket Town', emoji: '🏮', vibes: ['Old Town', 'Cafés', 'Night markets'], blurb: 'Colourful Old Town streets, cafés, night markets and Khao Rang viewpoint.', center: [98.385, 7.884], radiusKm: 2.2, wiki: ['Phuket City', 'Phuket Old Town'], categories: INLAND, pinAnchor: 'top' },
  { id: 'karon', level: 'town', name: 'Karon', emoji: '🌊', vibes: ['Big beach', 'Families', 'Relaxed'], blurb: 'Big, calm beach with family-friendly bars and restaurants.', center: [98.298, 7.845], radiusKm: 1.4, wiki: ['Karon Beach'], categories: ['beaches', 'food', 'nightlife', 'activities', 'fitness', 'rentals', 'medical-cannabis'], pinAnchor: 'right' },
  { id: 'kata', level: 'town', name: 'Kata', emoji: '🏄', vibes: ['Surf', 'Beach bars', 'Laid-back'], blurb: 'Surf in low season, Kata Noi and laid-back beach bars.', center: [98.299, 7.817], radiusKm: 1.1, wiki: ['Kata Beach', 'Kata Noi Beach'], categories: ['beaches', 'food', 'nightlife', 'activities', 'viewpoints', 'rentals'], pinAnchor: 'right' },
  { id: 'chalong', level: 'town', name: 'Chalong', emoji: '🥊', vibes: ['Muay Thai', 'Big Buddha', 'Boats'], blurb: 'Fitness Street, Wat Chalong, the Big Buddha and boats from Chalong Pier.', center: [98.337, 7.842], radiusKm: 2.2, wiki: ['Wat Chalong', 'Big Buddha (Phuket)', 'Chalong Bay'], categories: ALL, pinAnchor: 'top' },
  { id: 'rawai', level: 'town', name: 'Rawai', emoji: '🦐', vibes: ['Seafood', 'Islands', 'Sunsets'], blurb: 'Seafood market, longtail boats, expat cafés and Promthep Cape sunsets.', center: [98.326, 7.772], radiusKm: 1.4, wiki: ['Rawai Beach', 'Laem Phromthep'], categories: ['food', 'activities', 'viewpoints', 'beaches', 'fitness', 'nightlife', 'rentals', 'medical-cannabis'], pinAnchor: 'left' },
  { id: 'nai-harn', level: 'town', name: 'Nai Harn', emoji: '🏊', vibes: ['Locals’ beach', 'Lake', 'Calm'], blurb: 'Locals’ favourite beach and lake loop in the south.', center: [98.302, 7.778], radiusKm: 0.9, wiki: ['Nai Harn Beach'], categories: ['beaches', 'food', 'fitness', 'viewpoints', 'rentals'], pinAnchor: 'top' },
];

export const PHUKET_SPOTS: Zone[] = [
  // Bang Tao
  { id: 'bang-tao-beach', level: 'spot', townId: 'bang-tao', name: 'Bang Tao Beach', blurb: 'Long, calm beach lined with beach clubs and sunset spots.', center: [98.2935, 7.999], radiusKm: 1.0, wiki: ['Bang Tao Beach'], categories: ['beaches', 'food', 'nightlife', 'fitness'] },
  { id: 'boat-avenue', level: 'spot', townId: 'bang-tao', name: 'Boat Avenue', blurb: 'Restaurants, cafés, bars and shops next to Laguna.', center: [98.3055, 7.9958], radiusKm: 0.5, categories: ['food', 'nightlife', 'fitness', 'medical-cannabis'] },
  // Kamala
  { id: 'surin-beach', level: 'spot', townId: 'kamala', name: 'Surin Beach', blurb: 'Small, pretty bay with beach restaurants.', center: [98.2783, 7.9759], radiusKm: 0.45, wiki: ['Surin Beach'], categories: ['beaches', 'food'] },
  { id: 'kamala-beach', level: 'spot', townId: 'kamala', name: 'Kamala Beach', blurb: 'Quiet beach with seafood restaurants and sunset bars.', center: [98.2835, 7.9592], radiusKm: 0.7, wiki: ['Kamala Beach'], categories: ['beaches', 'food', 'nightlife'] },
  // Patong
  { id: 'bangla-road', level: 'spot', townId: 'patong', name: 'Bangla Road', blurb: 'Neon walking street of bars, clubs and Muay Thai fights.', center: [98.2973, 7.8934], radiusKm: 0.35, wiki: ['Bangla Road'], categories: ['nightlife', 'food', 'fitness', 'medical-cannabis'] },
  { id: 'patong-beach', level: 'spot', townId: 'patong', name: 'Patong Beach', blurb: 'The island’s busiest beach: jet skis, parasailing and beach bars.', center: [98.2945, 7.901], radiusKm: 0.7, wiki: ['Patong Beach', 'Patong'], categories: ['beaches', 'activities', 'food', 'nightlife'] },
  { id: 'jungceylon', level: 'spot', townId: 'patong', name: 'Jungceylon', blurb: 'Patong’s big shopping mall with food courts and cinemas.', center: [98.2995, 7.8914], radiusKm: 0.25, wiki: ['Jungceylon'], categories: ['food', 'activities'] },
  // Kathu
  { id: 'kathu-waterfall', level: 'spot', townId: 'kathu', name: 'Kathu Waterfall', blurb: 'Short jungle walk to a small waterfall.', center: [98.3229, 7.9344], radiusKm: 0.4, categories: ['viewpoints', 'activities'] },
  // Phuket Town
  { id: 'old-town', level: 'spot', townId: 'phuket-town', name: 'Old Town', blurb: 'Sino-Portuguese streets, street art, cafés and the Sunday walking street.', center: [98.3875, 7.8848], radiusKm: 0.6, wiki: ['Phuket Old Town', 'Thalang Road'], categories: ['food', 'nightlife', 'temples', 'activities'] },
  { id: 'khao-rang', level: 'spot', townId: 'phuket-town', name: 'Khao Rang Viewpoint', blurb: 'Hilltop view over Phuket Town, with restaurants on the way up.', center: [98.3801, 7.8924], radiusKm: 0.3, wiki: ['Khao Rang'], categories: ['viewpoints', 'food'] },
  { id: 'weekend-market', level: 'spot', townId: 'phuket-town', name: 'Naka Weekend Market', blurb: 'Naka (Chao Fah) weekend market: street food, clothes and stalls on Saturday and Sunday evenings.', center: [98.3658, 7.8808], radiusKm: 0.3, categories: ['food', 'activities'] },
  { id: 'central-floresta', level: 'spot', townId: 'phuket-town', name: 'Central Phuket', blurb: 'The biggest mall on the island.', center: [98.3663, 7.8894], radiusKm: 0.35, categories: ['food', 'activities', 'fitness'] },
  // Karon / Kata
  { id: 'karon-beach', level: 'spot', townId: 'karon', name: 'Karon Beach', blurb: 'Wide sandy beach with bars and restaurants behind it.', center: [98.2946, 7.845], radiusKm: 0.9, wiki: ['Karon Beach'], categories: ['beaches', 'food', 'nightlife'] },
  { id: 'kata-beach', level: 'spot', townId: 'kata', name: 'Kata Beach', blurb: 'Surf school beach in low season, calm in high season.', center: [98.298, 7.8199], radiusKm: 0.55, wiki: ['Kata Beach'], categories: ['beaches', 'food', 'activities'] },
  { id: 'kata-noi', level: 'spot', townId: 'kata', name: 'Kata Noi', blurb: 'Small, quiet cove just south of Kata.', center: [98.2989, 7.8064], radiusKm: 0.35, wiki: ['Kata Noi Beach'], categories: ['beaches', 'food'] },
  // Chalong
  { id: 'fitness-street', level: 'spot', townId: 'chalong', name: 'Fitness Street', blurb: 'Soi Ta-iad: Muay Thai and MMA camps, healthy food and fitness cafés.', center: [98.3445, 7.8545], radiusKm: 0.6, wiki: ['Muay Thai'], categories: ['fitness', 'food', 'nightlife', 'medical-cannabis'], pinAnchor: 'left' },
  { id: 'wat-chalong', level: 'spot', townId: 'chalong', name: 'Wat Chalong', blurb: 'Phuket’s most important Buddhist temple.', center: [98.3367, 7.8467], radiusKm: 0.35, wiki: ['Wat Chalong'], categories: ['temples', 'food'], pinAnchor: 'right' },
  { id: 'big-buddha', level: 'spot', townId: 'chalong', name: 'Big Buddha', blurb: '45 m white marble Buddha on Nakkerd Hill with views over the island.', center: [98.3128, 7.8278], radiusKm: 0.5, wiki: ['Big Buddha (Phuket)'], categories: ['temples', 'viewpoints', 'activities'] },
  { id: 'chalong-pier', level: 'spot', townId: 'chalong', name: 'Chalong Pier', blurb: 'Where most island-hopping and diving boats leave from.', center: [98.3509, 7.8193], radiusKm: 0.35, wiki: ['Chalong Bay'], categories: ['activities', 'food'] },
  // Rawai / Nai Harn
  { id: 'rawai-seafood', level: 'spot', townId: 'rawai', name: 'Rawai Seafood Market', blurb: 'Pick your seafood and have it cooked next door.', center: [98.3289, 7.7757], radiusKm: 0.3, categories: ['food', 'activities'] },
  { id: 'rawai-beach', level: 'spot', townId: 'rawai', name: 'Rawai Beach', blurb: 'Longtail boats to Coral, Racha and other islands.', center: [98.3172, 7.7658], radiusKm: 0.4, wiki: ['Rawai Beach'], categories: ['activities', 'beaches', 'food'] },
  { id: 'promthep', level: 'spot', townId: 'rawai', name: 'Laem Phromthep', blurb: 'The famous sunset viewpoint at Phuket’s southern tip.', center: [98.3054, 7.7618], radiusKm: 0.35, wiki: ['Laem Phromthep'], categories: ['viewpoints', 'food'] },
  { id: 'windmill', level: 'spot', townId: 'rawai', name: 'Windmill Viewpoint', blurb: 'Hilltop view over Nai Harn and Yanui bays.', center: [98.3064, 7.7697], radiusKm: 0.22, categories: ['viewpoints'] },
  { id: 'nai-harn-beach', level: 'spot', townId: 'nai-harn', name: 'Nai Harn Beach', blurb: 'Clear water, few hotels, a favourite with locals.', center: [98.2995, 7.7775], radiusKm: 0.4, wiki: ['Nai Harn Beach'], categories: ['beaches', 'food'] },
  { id: 'nai-harn-lake', level: 'spot', townId: 'nai-harn', name: 'Nai Harn Lake', blurb: 'Running and walking loop around the lake, with cafés.', center: [98.3055, 7.7795], radiusKm: 0.35, categories: ['fitness', 'food'] },
  // Mai Khao
  { id: 'mai-khao-beach', level: 'spot', townId: 'mai-khao', name: 'Mai Khao Beach', blurb: 'Planes fly low over the sand on their way into the airport.', center: [98.3014, 8.1209], radiusKm: 0.9, wiki: ['Mai Khao Beach'], categories: ['beaches', 'viewpoints', 'food'] },
];

export const PHUKET_ZONES: Zone[] = [...PHUKET_TOWNS, ...PHUKET_SPOTS];

// zoneById / spotsInTown (for every city) live in src/data/cities.ts.

/** Zoom at which spots replace towns on the map. */
export const SPOT_ZOOM = 12.3;

/** Everything except licensed cannabis (only listed where Sabai has verified licensed shops). */
export const NO_CANNABIS: Category[] = ['food', 'nightlife', 'activities', 'fitness', 'beaches', 'viewpoints', 'temples', 'rentals'];
export const CITY_NO_BEACH: Category[] = ['food', 'nightlife', 'activities', 'fitness', 'temples', 'viewpoints', 'rentals'];
