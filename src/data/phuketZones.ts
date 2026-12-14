// Phuket zones for the region view. Places inside each zone are loaded live
// (src/lib/places.ts); licensed medical cannabis clinics come only from Sabai's
// verified list (src/lib/cannabis.ts).

export type Category =
  | 'food'
  | 'activities'
  | 'nightlife'
  | 'viewpoints'
  | 'temples'
  | 'fitness'
  | 'beaches'
  | 'medical-cannabis';

export const CATEGORY_LABELS: Record<Category, string> = {
  food: '🍜 Food',
  activities: '🚤 Activities',
  nightlife: '🍸 Nightlife',
  viewpoints: '🌅 Viewpoints',
  temples: '🛕 Temples',
  fitness: '🥊 Fitness',
  beaches: '🏖️ Beaches',
  'medical-cannabis': '🌿 Licensed medical cannabis',
};

export interface Zone {
  id: string;
  name: string;
  area: string;
  blurb: string;
  center: [number, number]; // [lng, lat]
  radiusKm: number;
  categories: Category[];
  /** Small spots only get a label once you zoom in, so labels don't pile up. */
  labelMinZoom?: number;
  /** Which side of the area its label sits on. */
  pinAnchor?: 'bottom' | 'top' | 'left' | 'right';
}

export const PHUKET_ZONES: Zone[] = [
  {
    id: 'boat-avenue',
    name: 'Boat Avenue',
    area: 'Bang Tao / Cherngtalay',
    blurb: 'Restaurants, cafés and bars near Bang Tao beach and Laguna.',
    center: [98.3055, 7.9958],
    radiusKm: 0.6,
    categories: ['food', 'nightlife', 'fitness', 'medical-cannabis'],
    labelMinZoom: 12.3,
  },
  {
    id: 'bang-tao-beach',
    name: 'Bang Tao Beach',
    area: 'Bang Tao',
    blurb: 'Long, calm beach with beach clubs and sunset spots.',
    center: [98.2905, 8.003],
    radiusKm: 1.3,
    categories: ['beaches', 'food', 'nightlife', 'viewpoints'],
  },
  {
    id: 'patong',
    name: 'Patong',
    area: 'Patong / Kathu',
    blurb: 'Bangla Road nightlife, the busiest beach on the island and Muay Thai fight nights.',
    center: [98.2985, 7.8955],
    radiusKm: 1.5,
    categories: ['nightlife', 'food', 'beaches', 'fitness', 'activities', 'medical-cannabis'],
  },
  {
    id: 'old-town',
    name: 'Phuket Old Town',
    area: 'Phuket City',
    blurb: 'Sino-Portuguese streets, cafés, street art and the Sunday walking market.',
    center: [98.388, 7.8855],
    radiusKm: 1.0,
    categories: ['food', 'temples', 'activities'],
  },
  {
    id: 'fitness-street',
    name: 'Fitness Street (Soi Ta-iad)',
    area: 'Chalong',
    blurb: 'Muay Thai and MMA gyms, healthy food and fitness cafés.',
    center: [98.3445, 7.8545],
    radiusKm: 0.75,
    categories: ['fitness', 'food'],
    pinAnchor: 'left',
  },
  {
    id: 'big-buddha',
    name: 'Big Buddha',
    area: 'Nakkerd Hill, Karon / Chalong',
    blurb: '45 m white marble Buddha with 360° views over the island.',
    center: [98.3138, 7.8278],
    radiusKm: 0.7,
    categories: ['temples', 'viewpoints', 'activities'],
    labelMinZoom: 12.3,
  },
  {
    id: 'wat-chalong',
    name: 'Wat Chalong',
    area: 'Chalong',
    blurb: "Phuket's most important Buddhist temple.",
    center: [98.3365, 7.8465],
    radiusKm: 0.45,
    categories: ['temples'],
    labelMinZoom: 12.3,
  },
  {
    id: 'kata-karon',
    name: 'Kata & Karon',
    area: 'Karon',
    blurb: 'Family-friendly beaches, surfing in low season and laid-back bars.',
    center: [98.2965, 7.827],
    radiusKm: 1.6,
    categories: ['beaches', 'food', 'activities'],
  },
  {
    id: 'promthep',
    name: 'Promthep Cape',
    area: 'Rawai',
    blurb: "The island's famous sunset viewpoint at the southern tip.",
    center: [98.3055, 7.7615],
    radiusKm: 0.6,
    categories: ['viewpoints'],
    labelMinZoom: 12.3,
  },
  {
    id: 'rawai',
    name: 'Rawai',
    area: 'Rawai',
    blurb: 'Seafood market, longtail boats to nearby islands and expat cafés.',
    center: [98.326, 7.776],
    radiusKm: 1.1,
    categories: ['food', 'activities', 'beaches'],
    pinAnchor: 'left',
  },
];
