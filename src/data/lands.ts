// Countries you can fly into on Sabai (the "country" view). Everything that differs per
// country lives here: camera, time zone, currency and budget bands, and how map categories
// are labelled (temples in Thailand, landmarks in Europe).

import type { Category } from './phuketZones';
import type { WhatId } from './ideas';

export type BudgetId = 'any' | 'free' | 'low' | 'mid' | 'high' | 'top';

export interface Land {
  id: string;
  name: string;
  /** ISO 3166-1 code in Mapbox's country boundaries. */
  iso: string;
  flag: string;
  /** The camera centre can't wander outside this box inside the country. [[w, s], [e, n]] */
  bounds: [[number, number], [number, number]];
  /** Camera on phones (narrow screens). */
  phoneCamera: { center: [number, number]; zoom: number };
  /** IANA time zone: the map light, "Tonight" and event days follow it. */
  tz: string;
  camera: { center: [number, number]; zoom: number; pitch: number; bearing: number };
  currency: {
    /** Formats a whole amount, e.g. ฿1,500 / £15 / 40 zł. */
    format: (n: number) => string;
    budgets: { id: BudgetId; label: string; range: [number, number] }[];
  };
  /** Category labels/icons that differ from the Thai defaults. */
  categoryLabels?: Partial<Record<Category, string>>;
  categoryIcons?: Partial<Record<Category, string>>;
  /** Mapbox category ids that differ from the Thai defaults. */
  mapboxCategories?: Partial<Record<Category, string[]>>;
  /** Filter-menu labels that differ from the defaults. */
  whatLabels?: Partial<Record<WhatId, string>>;
  /** Legal note shown with cannabis listings. Only set where it is legal. */
  cannabisNote?: string;
  /** This country's own Telegram group. Without one, the main Sabai channel is shown. */
  telegram?: { url: string; handle: string };
}

const num = (n: number) => n.toLocaleString('en-GB');

const EUROPE: Pick<Land, 'categoryLabels' | 'categoryIcons' | 'mapboxCategories'> = {
  categoryLabels: {
    food: '🍽️ Food',
    nightlife: '🍺 Pubs & bars',
    activities: '🎟️ Things to do',
    fitness: '🏋️ Fitness',
    temples: '🏰 Landmarks',
    viewpoints: '🌄 Views & parks',
    rentals: '🚲 Bike & car hire',
  },
  categoryIcons: { food: '🍽️', nightlife: '🍺', activities: '🎟️', fitness: '🏋️', temples: '🏰', viewpoints: '🌄', rentals: '🚲' },
  mapboxCategories: {
    nightlife: ['pub', 'bar', 'nightclub'],
    fitness: ['fitness_center', 'climbing_gym', 'boxing_gym'],
    temples: ['historic_site', 'monument', 'museum', 'church'],
    viewpoints: ['viewpoint', 'park', 'trailhead'],
    rentals: ['bike_rental', 'car_rental'],
    activities: ['tourist_attraction', 'museum', 'market', 'theatre'],
  },
};

const EUROPE_WHATS: Partial<Record<WhatId, string>> = {
  temples: '🏰 Castles & landmarks',
  bike: '🚲 Hire a bike or car',
  food: '🍽️ Food',
  sunsets: '🌄 Views & parks',
  trips: '🚌 Tours & day trips',
  chill: '💆 Spa & chill',
  party: '🍻 Pubs & nights out',
};

const EURO_BUDGETS: Land['currency']['budgets'] = [
  { id: 'any', label: 'Any budget', range: [0, Infinity] },
  { id: 'free', label: 'Free', range: [0, 0] },
  { id: 'low', label: 'Under €10', range: [1, 10] },
  { id: 'mid', label: '€10 – 30', range: [10, 30] },
  { id: 'high', label: '€30 – 75', range: [30, 75] },
  { id: 'top', label: '€75+', range: [75, Infinity] },
];

export const LANDS: Land[] = [
  {
    id: 'thailand',
    telegram: { url: 'https://t.me/SabaiSabaiTH', handle: '@SabaiSabaiTH' },
    name: 'Thailand',
    iso: 'TH',
    flag: '🇹🇭',
    bounds: [[97.0, 5.5], [106.0, 20.5]],
    phoneCamera: { center: [100.1, 10.8], zoom: 4.7 },
    tz: 'Asia/Bangkok',
    camera: { center: [100.5, 12.4], zoom: 5.3, pitch: 40, bearing: 0 },
    currency: {
      format: (n) => `฿${num(n)}`,
      budgets: [
        { id: 'any', label: 'Any budget', range: [0, Infinity] },
        { id: 'free', label: 'Free', range: [0, 0] },
        { id: 'low', label: 'Under ฿500', range: [1, 500] },
        { id: 'mid', label: '฿500 – 1,500', range: [500, 1500] },
        { id: 'high', label: '฿1,500 – 3,500', range: [1500, 3500] },
        { id: 'top', label: '฿3,500+', range: [3500, Infinity] },
      ],
    },
  },
  {
    id: 'uk',
    telegram: { url: 'https://t.me/sabaiUK', handle: '@sabaiUK' },
    name: 'United Kingdom',
    iso: 'GB',
    flag: '🇬🇧',
    bounds: [[-11.0, 49.0], [3.5, 61.5]],
    phoneCamera: { center: [-3.2, 53.6], zoom: 4.3 },
    tz: 'Europe/London',
    camera: { center: [-3.0, 54.2], zoom: 4.9, pitch: 35, bearing: 0 },
    currency: {
      format: (n) => `£${num(n)}`,
      budgets: [
        { id: 'any', label: 'Any budget', range: [0, Infinity] },
        { id: 'free', label: 'Free', range: [0, 0] },
        { id: 'low', label: 'Under £10', range: [1, 10] },
        { id: 'mid', label: '£10 – 30', range: [10, 30] },
        { id: 'high', label: '£30 – 75', range: [30, 75] },
        { id: 'top', label: '£75+', range: [75, Infinity] },
      ],
    },
    ...EUROPE,
    whatLabels: EUROPE_WHATS,
  },
  {
    id: 'poland',
    telegram: { url: 'https://t.me/SabaiPL', handle: '@SabaiPL' },
    name: 'Poland',
    iso: 'PL',
    flag: '🇵🇱',
    bounds: [[13.0, 48.0], [25.5, 56.0]],
    phoneCamera: { center: [19.2, 52.3], zoom: 4.8 },
    tz: 'Europe/Warsaw',
    camera: { center: [19.3, 52.6], zoom: 5.4, pitch: 35, bearing: 0 },
    currency: {
      format: (n) => `${num(n)} zł`,
      budgets: [
        { id: 'any', label: 'Any budget', range: [0, Infinity] },
        { id: 'free', label: 'Free', range: [0, 0] },
        { id: 'low', label: 'Under 50 zł', range: [1, 50] },
        { id: 'mid', label: '50 – 150 zł', range: [50, 150] },
        { id: 'high', label: '150 – 350 zł', range: [150, 350] },
        { id: 'top', label: '350 zł+', range: [350, Infinity] },
      ],
    },
    ...EUROPE,
    whatLabels: { ...EUROPE_WHATS, temples: '⛪ Old Town & landmarks', party: '🍻 Bars & nights out' },
  },
  {
    id: 'netherlands',
    name: 'Netherlands',
    iso: 'NL',
    flag: '🇳🇱',
    bounds: [[2.8, 50.5], [7.6, 53.8]],
    phoneCamera: { center: [5.2, 52.1], zoom: 6.0 },
    tz: 'Europe/Amsterdam',
    camera: { center: [5.3, 52.2], zoom: 6.7, pitch: 35, bearing: 0 },
    currency: { format: (n) => `€${num(n)}`, budgets: EURO_BUDGETS },
    ...EUROPE,
    categoryLabels: { ...EUROPE.categoryLabels, 'medical-cannabis': '🌿 Coffeeshops' },
    whatLabels: { ...EUROPE_WHATS, bike: '🚲 Hire a bike', trips: '🚤 Canal boats & tours', cannabis: '🌿 Coffeeshops' },
    cannabisNote: 'Coffeeshops are tolerated in the Netherlands: 18+ with ID, up to 5 g a day. Don’t smoke on the street in the Red Light District, and never take cannabis across a border.',
  },
  {
    id: 'spain',
    name: 'Spain',
    iso: 'ES',
    flag: '🇪🇸',
    bounds: [[-10.0, 35.0], [5.0, 44.5]],
    phoneCamera: { center: [-2.4, 39.2], zoom: 4.6 },
    tz: 'Europe/Madrid',
    camera: { center: [-3.0, 39.8], zoom: 5.3, pitch: 35, bearing: 0 },
    currency: { format: (n) => `€${num(n)}`, budgets: EURO_BUDGETS },
    ...EUROPE,
    categoryLabels: { ...EUROPE.categoryLabels, nightlife: '🍸 Bars & clubs' },
    categoryIcons: { ...EUROPE.categoryIcons, nightlife: '🍸' },
    whatLabels: { ...EUROPE_WHATS, party: '🎉 Clubs & nights out', temples: '🏛️ Landmarks' },
  },
  {
    id: 'germany',
    name: 'Germany',
    iso: 'DE',
    flag: '🇩🇪',
    bounds: [[5.5, 47.0], [15.5, 55.2]],
    phoneCamera: { center: [10.4, 51.2], zoom: 4.9 },
    tz: 'Europe/Berlin',
    camera: { center: [10.4, 51.2], zoom: 5.5, pitch: 35, bearing: 0 },
    currency: { format: (n) => `€${num(n)}`, budgets: EURO_BUDGETS },
    ...EUROPE,
    categoryLabels: { ...EUROPE.categoryLabels, nightlife: '🍺 Bars & clubs' },
    whatLabels: { ...EUROPE_WHATS, party: '🍺 Beer halls & clubs' },
  },
  {
    id: 'portugal',
    name: 'Portugal',
    iso: 'PT',
    flag: '🇵🇹',
    bounds: [[-10.2, 36.5], [-5.8, 42.4]],
    phoneCamera: { center: [-8.1, 39.6], zoom: 5.4 },
    tz: 'Europe/Lisbon',
    camera: { center: [-8.2, 39.5], zoom: 6.1, pitch: 35, bearing: 0 },
    currency: { format: (n) => `€${num(n)}`, budgets: EURO_BUDGETS },
    ...EUROPE,
    categoryLabels: { ...EUROPE.categoryLabels, nightlife: '🍷 Bars & fado' },
    categoryIcons: { ...EUROPE.categoryIcons, nightlife: '🍷' },
    whatLabels: { ...EUROPE_WHATS, party: '🍷 Bars, fado & nights out', trips: '⛵ Boat trips & day trips' },
  },
  {
    id: 'greece',
    name: 'Greece',
    iso: 'GR',
    flag: '🇬🇷',
    bounds: [[19.3, 34.7], [29.8, 41.8]],
    phoneCamera: { center: [24.6, 37.8], zoom: 5.0 },
    tz: 'Europe/Athens',
    camera: { center: [24.4, 38.0], zoom: 5.7, pitch: 35, bearing: 0 },
    currency: { format: (n) => `€${num(n)}`, budgets: EURO_BUDGETS },
    ...EUROPE,
    categoryLabels: { ...EUROPE.categoryLabels, nightlife: '🍸 Bars & beach clubs', temples: '🏛️ Ancient sites', rentals: '🛵 Car, scooter & ATV hire' },
    categoryIcons: { ...EUROPE.categoryIcons, nightlife: '🍸', temples: '🏛️', rentals: '🛵' },
    mapboxCategories: { ...EUROPE.mapboxCategories, rentals: ['car_rental', 'bike_rental', 'boat_rental'] },
    whatLabels: { ...EUROPE_WHATS, party: '🍸 Bars & beach clubs', temples: '🏛️ Ancient sites & churches', trips: '⛴️ Ferries, boats & day trips', bike: '🛵 Hire a car, scooter or ATV' },
  },
  {
    id: 'france',
    name: 'France',
    iso: 'FR',
    flag: '🇫🇷',
    bounds: [[-5.5, 41.2], [9.8, 51.3]],
    phoneCamera: { center: [2.4, 46.6], zoom: 4.7 },
    tz: 'Europe/Paris',
    camera: { center: [2.4, 46.6], zoom: 5.3, pitch: 35, bearing: 0 },
    currency: { format: (n) => `€${num(n)}`, budgets: EURO_BUDGETS },
    ...EUROPE,
    categoryLabels: { ...EUROPE.categoryLabels, nightlife: '🍷 Bars & clubs' },
    categoryIcons: { ...EUROPE.categoryIcons, nightlife: '🍷' },
    whatLabels: { ...EUROPE_WHATS, party: '🍷 Bars & nights out', temples: '🏛️ Landmarks' },
  },
  {
    id: 'italy',
    name: 'Italy',
    iso: 'IT',
    flag: '🇮🇹',
    bounds: [[6.0, 36.4], [18.8, 47.2]],
    phoneCamera: { center: [12.5, 42.3], zoom: 4.6 },
    tz: 'Europe/Rome',
    camera: { center: [12.5, 42.4], zoom: 5.2, pitch: 35, bearing: 0 },
    currency: { format: (n) => `€${num(n)}`, budgets: EURO_BUDGETS },
    ...EUROPE,
    categoryLabels: { ...EUROPE.categoryLabels, nightlife: '🍷 Bars & aperitivo', temples: '🏛️ Landmarks' },
    categoryIcons: { ...EUROPE.categoryIcons, nightlife: '🍷', temples: '🏛️' },
    whatLabels: { ...EUROPE_WHATS, party: '🍷 Aperitivo & nights out', temples: '🏛️ Ruins & landmarks', trips: '⛴️ Day trips & boats' },
  },
  {
    id: 'uae',
    name: 'UAE',
    iso: 'AE',
    flag: '🇦🇪',
    bounds: [[51.0, 22.5], [56.6, 26.5]],
    phoneCamera: { center: [55.0, 24.6], zoom: 6.3 },
    tz: 'Asia/Dubai',
    camera: { center: [54.8, 24.5], zoom: 6.9, pitch: 35, bearing: 0 },
    currency: {
      format: (n) => `AED ${num(n)}`,
      budgets: [
        { id: 'any', label: 'Any budget', range: [0, Infinity] },
        { id: 'free', label: 'Free', range: [0, 0] },
        { id: 'low', label: 'Under AED 50', range: [1, 50] },
        { id: 'mid', label: 'AED 50 – 150', range: [50, 150] },
        { id: 'high', label: 'AED 150 – 400', range: [150, 400] },
        { id: 'top', label: 'AED 400+', range: [400, Infinity] },
      ],
    },
    categoryLabels: { ...EUROPE.categoryLabels, nightlife: '🍸 Bars & clubs', temples: '🕌 Landmarks', rentals: '🚗 Car hire' },
    categoryIcons: { ...EUROPE.categoryIcons, nightlife: '🍸', temples: '🕌', rentals: '🚗' },
    mapboxCategories: { ...EUROPE.mapboxCategories, nightlife: ['bar', 'nightclub'], temples: ['historic_site', 'monument', 'museum', 'mosque'], rentals: ['car_rental', 'boat_rental'] },
    whatLabels: { ...EUROPE_WHATS, temples: '🕌 Landmarks & mosques', party: '🎉 Clubs & nights out', bike: '🚗 Hire a car', trips: '🏜️ Desert & boat trips' },
  },
  {
    id: 'usa',
    name: 'United States',
    iso: 'US',
    flag: '🇺🇸',
    bounds: [[-126.0, 23.0], [-65.0, 50.5]],
    phoneCamera: { center: [-100.5, 37.0], zoom: 2.0 },
    tz: 'America/Los_Angeles',
    camera: { center: [-98.5, 38.5], zoom: 3.4, pitch: 30, bearing: 0 },
    currency: {
      format: (n) => `$${num(n)}`,
      budgets: [
        { id: 'any', label: 'Any budget', range: [0, Infinity] },
        { id: 'free', label: 'Free', range: [0, 0] },
        { id: 'low', label: 'Under $15', range: [1, 15] },
        { id: 'mid', label: '$15 – 40', range: [15, 40] },
        { id: 'high', label: '$40 – 100', range: [40, 100] },
        { id: 'top', label: '$100+', range: [100, Infinity] },
      ],
    },
    ...EUROPE,
    categoryLabels: { ...EUROPE.categoryLabels, nightlife: '🍸 Bars & clubs', temples: '🏛️ Landmarks', rentals: '🚗 Car & bike hire', 'medical-cannabis': '🌿 Dispensaries' },
    categoryIcons: { ...EUROPE.categoryIcons, nightlife: '🍸', temples: '🏛️', rentals: '🚗' },
    whatLabels: { ...EUROPE_WHATS, temples: '🏛️ Landmarks', party: '🎉 Bars & nights out', bike: '🚗 Hire a car or bike', cannabis: '🌿 Dispensaries' },
    cannabisNote: 'Legal for adults 21+ with ID in California, Nevada and New York, from licensed dispensaries only; in Florida it is medical-only. Use it in private: not in public, in a car or in a casino or hotel, and never take it through an airport or across state lines.',
  },
  {
    id: 'japan',
    name: 'Japan',
    iso: 'JP',
    flag: '🇯🇵',
    bounds: [[128.5, 30.0], [146.5, 46.0]],
    phoneCamera: { center: [137.2, 35.6], zoom: 5.0 },
    tz: 'Asia/Tokyo',
    camera: { center: [137.4, 35.4], zoom: 5.9, pitch: 35, bearing: 0 },
    currency: {
      format: (n) => `¥${num(n)}`,
      budgets: [
        { id: 'any', label: 'Any budget', range: [0, Infinity] },
        { id: 'free', label: 'Free', range: [0, 0] },
        { id: 'low', label: 'Under ¥1,000', range: [1, 1000] },
        { id: 'mid', label: '¥1,000 – 3,000', range: [1000, 3000] },
        { id: 'high', label: '¥3,000 – 8,000', range: [3000, 8000] },
        { id: 'top', label: '¥8,000+', range: [8000, Infinity] },
      ],
    },
    categoryLabels: { ...EUROPE.categoryLabels, food: '🍜 Food', nightlife: '🏮 Bars & izakaya', temples: '⛩️ Temples & shrines', viewpoints: '🌸 Views & gardens', rentals: '🚲 Bike hire' },
    categoryIcons: { ...EUROPE.categoryIcons, food: '🍜', nightlife: '🏮', temples: '⛩️', viewpoints: '🌸' },
    mapboxCategories: {
      ...EUROPE.mapboxCategories,
      nightlife: ['bar', 'nightclub', 'pub', 'karaoke_bar'],
      temples: ['buddhist_temple', 'temple', 'place_of_worship', 'historic_site'],
      viewpoints: ['viewpoint', 'park', 'garden'],
      rentals: ['bike_rental'],
    },
    whatLabels: { ...EUROPE_WHATS, temples: '⛩️ Temples & shrines', party: '🏮 Izakaya & nights out', food: '🍜 Food', bike: '🚲 Hire a bike', sunsets: '🌄 Views & gardens', trips: '🚄 Trains & day trips', chill: '♨️ Baths & chill', football: '🤼 Sumo & baseball' },
  },
  {
    id: 'china',
    name: 'China',
    iso: 'CN',
    flag: '🇨🇳',
    bounds: [[73.5, 18.0], [135.0, 53.6]],
    phoneCamera: { center: [108.0, 33.0], zoom: 2.9 },
    tz: 'Asia/Shanghai',
    camera: { center: [110.0, 33.0], zoom: 3.7, pitch: 30, bearing: 0 },
    currency: {
      format: (n) => `¥${num(n)}`,
      budgets: [
        { id: 'any', label: 'Any budget', range: [0, Infinity] },
        { id: 'free', label: 'Free', range: [0, 0] },
        { id: 'low', label: 'Under ¥50', range: [1, 50] },
        { id: 'mid', label: '¥50 – 150', range: [50, 150] },
        { id: 'high', label: '¥150 – 400', range: [150, 400] },
        { id: 'top', label: '¥400+', range: [400, Infinity] },
      ],
    },
    categoryLabels: { ...EUROPE.categoryLabels, food: '🍜 Food', nightlife: '🍸 Bars & clubs', temples: '🏯 Temples & landmarks', rentals: '🚲 Bike hire' },
    categoryIcons: { ...EUROPE.categoryIcons, food: '🍜', nightlife: '🍸', temples: '🏯', rentals: '🚲' },
    mapboxCategories: {
      ...EUROPE.mapboxCategories,
      nightlife: ['bar', 'nightclub', 'pub', 'karaoke_bar'],
      temples: ['historic_site', 'monument', 'museum', 'buddhist_temple', 'temple'],
      rentals: ['bike_rental'],
    },
    whatLabels: { ...EUROPE_WHATS, temples: '🏯 Temples & landmarks', party: '🍸 Bars & nights out', food: '🍜 Food', bike: '🚲 Shared bikes', trips: '🚄 Trains & day trips', chill: '💆 Massage & teahouses' },
  },
  {
    id: 'russia',
    name: 'Russia',
    iso: 'RU',
    flag: '🇷🇺',
    bounds: [[19.5, 41.0], [62.0, 70.0]],
    phoneCamera: { center: [35.5, 51.6], zoom: 3.7 },
    tz: 'Europe/Moscow',
    camera: { center: [35.5, 51.8], zoom: 4.3, pitch: 35, bearing: 0 },
    currency: {
      format: (n) => `${num(n)} ₽`,
      budgets: [
        { id: 'any', label: 'Any budget', range: [0, Infinity] },
        { id: 'free', label: 'Free', range: [0, 0] },
        { id: 'low', label: 'Under 1,000 ₽', range: [1, 1000] },
        { id: 'mid', label: '1,000 – 3,000 ₽', range: [1000, 3000] },
        { id: 'high', label: '3,000 – 7,500 ₽', range: [3000, 7500] },
        { id: 'top', label: '7,500 ₽+', range: [7500, Infinity] },
      ],
    },
    ...EUROPE,
    categoryLabels: { ...EUROPE.categoryLabels, nightlife: '🍸 Bars & clubs', temples: '🏛️ Landmarks' },
    categoryIcons: { ...EUROPE.categoryIcons, nightlife: '🍸', temples: '🏛️' },
    whatLabels: { ...EUROPE_WHATS, temples: '🏛️ Landmarks', party: '🎉 Bars & nights out', chill: '🧖 Banya, spa & chill', trips: '🚌 Tours, day trips & skiing' },
  },
  {
    id: 'south-korea',
    name: 'South Korea',
    iso: 'KR',
    flag: '🇰🇷',
    bounds: [[124.5, 32.8], [131.0, 38.7]],
    phoneCamera: { center: [127.6, 35.8], zoom: 5.6 },
    tz: 'Asia/Seoul',
    camera: { center: [127.6, 35.9], zoom: 6.3, pitch: 35, bearing: 0 },
    currency: {
      format: (n) => `₩${num(n)}`,
      budgets: [
        { id: 'any', label: 'Any budget', range: [0, Infinity] },
        { id: 'free', label: 'Free', range: [0, 0] },
        { id: 'low', label: 'Under ₩10,000', range: [1, 10000] },
        { id: 'mid', label: '₩10,000 – 30,000', range: [10000, 30000] },
        { id: 'high', label: '₩30,000 – 80,000', range: [30000, 80000] },
        { id: 'top', label: '₩80,000+', range: [80000, Infinity] },
      ],
    },
    categoryLabels: { ...EUROPE.categoryLabels, food: '🍜 Food', nightlife: '🍻 Bars & karaoke', temples: '🏯 Palaces & temples' },
    categoryIcons: { ...EUROPE.categoryIcons, food: '🍜', nightlife: '🍻', temples: '🏯' },
    mapboxCategories: {
      ...EUROPE.mapboxCategories,
      nightlife: ['bar', 'nightclub', 'pub', 'karaoke_bar'],
      temples: ['historic_site', 'monument', 'museum', 'buddhist_temple', 'temple'],
    },
    whatLabels: { ...EUROPE_WHATS, temples: '🏯 Palaces & temples', party: '🍻 Chimaek, karaoke & nights out', food: '🍜 Food', bike: '🚗 Hire a bike or car', trips: '🚄 Trains & day trips', chill: '♨️ Jjimjilbang & chill', football: '⚾ Baseball' },
  },
  {
    id: 'turkey',
    name: 'Türkiye',
    iso: 'TR',
    flag: '🇹🇷',
    bounds: [[25.5, 35.7], [45.0, 42.3]],
    phoneCamera: { center: [31.0, 38.6], zoom: 4.9 },
    tz: 'Europe/Istanbul',
    camera: { center: [31.2, 38.7], zoom: 5.6, pitch: 35, bearing: 0 },
    // Lira prices move fast with inflation: review these bands along with the prices in countries/turkey.ts.
    currency: {
      format: (n) => `₺${num(n)}`,
      budgets: [
        { id: 'any', label: 'Any budget', range: [0, Infinity] },
        { id: 'free', label: 'Free', range: [0, 0] },
        { id: 'low', label: 'Under ₺500', range: [1, 500] },
        { id: 'mid', label: '₺500 – 1,500', range: [500, 1500] },
        { id: 'high', label: '₺1,500 – 4,000', range: [1500, 4000] },
        { id: 'top', label: '₺4,000+', range: [4000, Infinity] },
      ],
    },
    categoryLabels: { ...EUROPE.categoryLabels, nightlife: '🍸 Bars & meyhanes', temples: '🕌 Mosques & landmarks', fitness: '🛁 Hamams & fitness', rentals: '🚗 Car & scooter hire' },
    categoryIcons: { ...EUROPE.categoryIcons, nightlife: '🍸', temples: '🕌', rentals: '🚗' },
    mapboxCategories: { ...EUROPE.mapboxCategories, nightlife: ['bar', 'nightclub', 'pub'], temples: ['historic_site', 'monument', 'museum', 'mosque'], rentals: ['car_rental', 'bike_rental', 'boat_rental'] },
    whatLabels: { ...EUROPE_WHATS, temples: '🕌 Mosques & landmarks', party: '🎉 Bars & nights out', chill: '🛁 Hamam & chill', trips: '⛵ Boat & day trips', bike: '🚗 Hire a car or scooter' },
  },
  {
    id: 'indonesia',
    name: 'Indonesia',
    iso: 'ID',
    flag: '🇮🇩',
    // Only Bali, the Nusa islands, the Gilis and Lombok are live, so the camera stays over them.
    bounds: [[114.3, -9.2], [116.8, -7.9]],
    phoneCamera: { center: [115.6, -8.5], zoom: 7.3 },
    tz: 'Asia/Makassar',
    camera: { center: [115.65, -8.55], zoom: 8.4, pitch: 40, bearing: 0 },
    currency: {
      format: (n) => `Rp ${num(n)}`,
      budgets: [
        { id: 'any', label: 'Any budget', range: [0, Infinity] },
        { id: 'free', label: 'Free', range: [0, 0] },
        { id: 'low', label: 'Under Rp 100,000', range: [1, 100000] },
        { id: 'mid', label: 'Rp 100,000 – 300,000', range: [100000, 300000] },
        { id: 'high', label: 'Rp 300,000 – 750,000', range: [300000, 750000] },
        { id: 'top', label: 'Rp 750,000+', range: [750000, Infinity] },
      ],
    },
    categoryLabels: { nightlife: '🍹 Bars & beach clubs', fitness: '🧘 Yoga & fitness', rentals: '🛵 Scooter & car hire', activities: '🌊 Things to do' },
    categoryIcons: { nightlife: '🍹', fitness: '🧘', activities: '🌊' },
    mapboxCategories: {
      temples: ['temple', 'place_of_worship'],
      fitness: ['yoga_studio', 'fitness_center', 'martial_arts_studio'],
      viewpoints: ['viewpoint', 'waterfall'],
      activities: ['tourist_attraction', 'tours', 'market', 'surf_spot', 'scuba_diving_shop'],
    },
    whatLabels: { party: '🍹 Beach clubs & nights out', beach: '🏄 Beaches & surf', bike: '🛵 Rent a scooter or bike', trips: '🚤 Boats, tours & day trips', chill: '🧘 Yoga, spa & chill', hiking: '🌋 Hikes, volcanoes & waterfalls', sunsets: '🌅 Sunsets & views' },
  },
  {
    id: 'mexico',
    name: 'Mexico',
    iso: 'MX',
    flag: '🇲🇽',
    bounds: [[-118.5, 14.0], [-86.0, 33.0]],
    phoneCamera: { center: [-97.5, 21.0], zoom: 3.9 },
    // Mexico City time. Cancún (Quintana Roo) is an hour ahead all year: its city sets its own tz.
    tz: 'America/Mexico_City',
    camera: { center: [-97.0, 21.3], zoom: 4.7, pitch: 35, bearing: 0 },
    // "MX$", so peso prices are never mistaken for US dollars.
    currency: {
      format: (n) => `MX$${num(n)}`,
      budgets: [
        { id: 'any', label: 'Any budget', range: [0, Infinity] },
        { id: 'free', label: 'Free', range: [0, 0] },
        { id: 'low', label: 'Under MX$200', range: [1, 200] },
        { id: 'mid', label: 'MX$200 – 600', range: [200, 600] },
        { id: 'high', label: 'MX$600 – 1,500', range: [600, 1500] },
        { id: 'top', label: 'MX$1,500+', range: [1500, Infinity] },
      ],
    },
    ...EUROPE,
    categoryLabels: { ...EUROPE.categoryLabels, food: '🌮 Food', nightlife: '🍹 Bars & mezcalerías', temples: '🏛️ Ruins & landmarks', rentals: '🚗 Car & bike hire', activities: '🎟️ Things to do & cenotes' },
    categoryIcons: { ...EUROPE.categoryIcons, food: '🌮', nightlife: '🍹', temples: '🏛️', rentals: '🚗' },
    mapboxCategories: { ...EUROPE.mapboxCategories, nightlife: ['bar', 'nightclub', 'pub'], rentals: ['car_rental', 'bike_rental'] },
    whatLabels: { ...EUROPE_WHATS, temples: '🏛️ Ruins & landmarks', food: '🌮 Food', party: '🍹 Bars, mezcal & nights out', bike: '🚗 Hire a car, bike or cart', trips: '💧 Cenotes, tours & day trips', football: '🤼 Lucha libre & football', beach: '🏖️ Beaches & snorkelling' },
  },
  {
    id: 'vietnam',
    name: 'Vietnam',
    iso: 'VN',
    flag: '🇻🇳',
    bounds: [[102.0, 8.3], [110.0, 23.5]],
    phoneCamera: { center: [106.2, 15.9], zoom: 4.5 },
    tz: 'Asia/Ho_Chi_Minh',
    camera: { center: [106.6, 16.0], zoom: 5.2, pitch: 35, bearing: 0 },
    currency: {
      format: (n) => `${num(n)} ₫`,
      budgets: [
        { id: 'any', label: 'Any budget', range: [0, Infinity] },
        { id: 'free', label: 'Free', range: [0, 0] },
        { id: 'low', label: 'Under 100,000 ₫', range: [1, 100000] },
        { id: 'mid', label: '100,000 – 300,000 ₫', range: [100000, 300000] },
        { id: 'high', label: '300,000 – 1,000,000 ₫', range: [300000, 1000000] },
        { id: 'top', label: '1,000,000 ₫+', range: [1000000, Infinity] },
      ],
    },
    categoryLabels: { nightlife: '🍻 Bars & bia hơi', temples: '🛕 Pagodas & landmarks', rentals: '🛵 Scooter & bike hire', activities: '🎟️ Things to do' },
    categoryIcons: { nightlife: '🍻', activities: '🎟️' },
    mapboxCategories: {
      nightlife: ['bar', 'pub', 'nightclub', 'karaoke_bar'],
      temples: ['buddhist_temple', 'temple', 'place_of_worship', 'historic_site', 'museum'],
      viewpoints: ['viewpoint', 'park', 'garden'],
      activities: ['tourist_attraction', 'museum', 'market', 'theatre', 'tours'],
    },
    whatLabels: { temples: '🛕 Pagodas & landmarks', party: '🍻 Bia hơi & nights out', bike: '🛵 Rent a scooter or bike', trips: '🚤 Boats, tours & day trips', sunsets: '🌅 Sunsets & views' },
  },
  {
    id: 'australia',
    name: 'Australia',
    iso: 'AU',
    flag: '🇦🇺',
    // Only east-coast cities are live, so the camera stays over the east of the country.
    bounds: [[128.0, -44.0], [156.0, -10.0]],
    phoneCamera: { center: [147.5, -29.0], zoom: 3.4 },
    // The country runs on Sydney time; Cairns and the Gold Coast & Brisbane set Australia/Brisbane (no daylight saving) per city.
    tz: 'Australia/Sydney',
    camera: { center: [148.0, -29.8], zoom: 4.0, pitch: 25, bearing: 0 },
    currency: {
      format: (n) => `A$${num(n)}`,
      budgets: [
        { id: 'any', label: 'Any budget', range: [0, Infinity] },
        { id: 'free', label: 'Free', range: [0, 0] },
        { id: 'low', label: 'Under A$20', range: [1, 20] },
        { id: 'mid', label: 'A$20 – 50', range: [20, 50] },
        { id: 'high', label: 'A$50 – 120', range: [50, 120] },
        { id: 'top', label: 'A$120+', range: [120, Infinity] },
      ],
    },
    ...EUROPE,
    categoryLabels: { ...EUROPE.categoryLabels, temples: '🏛️ Landmarks & galleries', viewpoints: '🌿 Views & nature', rentals: '🚗 Car & bike hire', fitness: '🏄 Surf & fitness' },
    categoryIcons: { ...EUROPE.categoryIcons, temples: '🏛️', viewpoints: '🌿', rentals: '🚗', fitness: '🏄' },
    mapboxCategories: { ...EUROPE.mapboxCategories, temples: ['historic_site', 'monument', 'museum'], rentals: ['car_rental', 'bike_rental'] },
    whatLabels: { ...EUROPE_WHATS, temples: '🏛️ Landmarks & galleries', beach: '🏄 Beaches & surf', bike: '🚗 Hire a car or bike', sunsets: '🌅 Sunsets & views', trips: '🐠 Reef, tours & day trips', football: '🏉 Footy, cricket & tennis' },
  },
  {
    id: 'egypt',
    name: 'Egypt',
    iso: 'EG',
    flag: '🇪🇬',
    // Only Cairo, the Nile valley from Luxor to Abu Simbel and the Red Sea coast are live.
    bounds: [[29.5, 21.8], [35.0, 31.6]],
    phoneCamera: { center: [32.4, 26.2], zoom: 4.9 },
    tz: 'Africa/Cairo',
    camera: { center: [32.2, 26.4], zoom: 5.6, pitch: 35, bearing: 0 },
    // Prices for foreign visitors rise often: review these bands along with the prices in countries/egypt.ts.
    currency: {
      format: (n) => `E£${num(n)}`,
      budgets: [
        { id: 'any', label: 'Any budget', range: [0, Infinity] },
        { id: 'free', label: 'Free', range: [0, 0] },
        { id: 'low', label: 'Under E£300', range: [1, 300] },
        { id: 'mid', label: 'E£300 – 1,000', range: [300, 1000] },
        { id: 'high', label: 'E£1,000 – 3,000', range: [1000, 3000] },
        { id: 'top', label: 'E£3,000+', range: [3000, Infinity] },
      ],
    },
    categoryLabels: { ...EUROPE.categoryLabels, nightlife: '🍸 Bars & lounges', temples: '🏛️ Temples, mosques & landmarks', fitness: '🤿 Diving & fitness', rentals: '🚗 Car & bike hire' },
    categoryIcons: { ...EUROPE.categoryIcons, nightlife: '🍸', temples: '🏛️', fitness: '🤿', rentals: '🚗' },
    mapboxCategories: { ...EUROPE.mapboxCategories, nightlife: ['bar', 'nightclub', 'pub'], temples: ['historic_site', 'monument', 'museum', 'mosque', 'church'], rentals: ['car_rental', 'bike_rental', 'boat_rental'] },
    whatLabels: { ...EUROPE_WHATS, temples: '🏛️ Temples, tombs & mosques', party: '🍸 Bars & nights out', trips: '⛵ Nile, reef & day trips', bike: '🚗 Taxis & bike hire', sunsets: '🌅 Sunsets & views' },
  },
  {
    id: 'malaysia',
    name: 'Malaysia',
    iso: 'MY',
    flag: '🇲🇾',
    // Only Peninsular Malaysia (Kuala Lumpur, Penang, Langkawi) is live, so the camera stays over the peninsula.
    // The north edge stops short of southern Thailand's live cities.
    bounds: [[99.4, 1.25], [104.5, 6.7]],
    phoneCamera: { center: [101.0, 4.4], zoom: 5.6 },
    tz: 'Asia/Kuala_Lumpur',
    camera: { center: [101.1, 4.4], zoom: 6.3, pitch: 35, bearing: 0 },
    currency: {
      format: (n) => `RM${num(n)}`,
      budgets: [
        { id: 'any', label: 'Any budget', range: [0, Infinity] },
        { id: 'free', label: 'Free', range: [0, 0] },
        { id: 'low', label: 'Under RM20', range: [1, 20] },
        { id: 'mid', label: 'RM20 – 60', range: [20, 60] },
        { id: 'high', label: 'RM60 – 150', range: [60, 150] },
        { id: 'top', label: 'RM150+', range: [150, Infinity] },
      ],
    },
    categoryLabels: { ...EUROPE.categoryLabels, food: '🍜 Food & hawkers', nightlife: '🍸 Bars & rooftops', temples: '🕌 Mosques, temples & landmarks', viewpoints: '🌄 Views & nature', rentals: '🚗 Car & scooter hire' },
    categoryIcons: { ...EUROPE.categoryIcons, food: '🍜', nightlife: '🍸', temples: '🕌', rentals: '🚗' },
    mapboxCategories: {
      ...EUROPE.mapboxCategories,
      nightlife: ['bar', 'nightclub', 'pub'],
      temples: ['historic_site', 'monument', 'museum', 'mosque', 'buddhist_temple', 'temple', 'place_of_worship'],
      viewpoints: ['viewpoint', 'park', 'garden', 'trailhead'],
      rentals: ['car_rental', 'bike_rental', 'boat_rental'],
    },
    whatLabels: { ...EUROPE_WHATS, temples: '🕌 Mosques, temples & landmarks', food: '🍜 Hawker food', party: '🍸 Bars & nights out', bike: '🚗 Hire a car, scooter or bike', trips: '⛵ Boats, tours & day trips', sunsets: '🌅 Sunsets & views' },
  },
  {
    id: 'singapore',
    name: 'Singapore',
    iso: 'SG',
    flag: '🇸🇬',
    // A tight box, so the camera over Johor Bahru still counts as Malaysia.
    bounds: [[103.6, 1.2], [104.05, 1.47]],
    phoneCamera: { center: [103.84, 1.33], zoom: 9.6 },
    tz: 'Asia/Singapore',
    camera: { center: [103.84, 1.33], zoom: 10.4, pitch: 35, bearing: 0 },
    currency: {
      format: (n) => `S$${num(n)}`,
      budgets: [
        { id: 'any', label: 'Any budget', range: [0, Infinity] },
        { id: 'free', label: 'Free', range: [0, 0] },
        { id: 'low', label: 'Under S$10', range: [1, 10] },
        { id: 'mid', label: 'S$10 – 30', range: [10, 30] },
        { id: 'high', label: 'S$30 – 80', range: [30, 80] },
        { id: 'top', label: 'S$80+', range: [80, Infinity] },
      ],
    },
    categoryLabels: { ...EUROPE.categoryLabels, food: '🍜 Food & hawkers', nightlife: '🍸 Bars & rooftops', temples: '🕌 Temples, mosques & museums', viewpoints: '🌿 Views & gardens', rentals: '🚲 Bike hire' },
    categoryIcons: { ...EUROPE.categoryIcons, food: '🍜', nightlife: '🍸', temples: '🕌', viewpoints: '🌿' },
    mapboxCategories: {
      ...EUROPE.mapboxCategories,
      nightlife: ['bar', 'nightclub', 'pub'],
      temples: ['historic_site', 'monument', 'museum', 'mosque', 'buddhist_temple', 'temple', 'place_of_worship'],
      viewpoints: ['viewpoint', 'park', 'garden'],
      rentals: ['bike_rental'],
    },
    whatLabels: { ...EUROPE_WHATS, temples: '🕌 Temples, mosques & museums', food: '🍜 Hawker food', party: '🍸 Bars & nights out', bike: '🚲 Hire a bike', trips: '🎢 Theme parks, boats & tours', sunsets: '🌃 Views & light shows' },
  },
  {
    id: 'cambodia',
    name: 'Cambodia',
    iso: 'KH',
    flag: '🇰🇭',
    bounds: [[102.3, 9.9], [107.7, 14.7]],
    phoneCamera: { center: [104.4, 12.0], zoom: 5.7 },
    tz: 'Asia/Phnom_Penh',
    camera: { center: [104.4, 12.1], zoom: 6.4, pitch: 35, bearing: 0 },
    // US dollars are what everyone uses day to day (riel only as small change), so prices are in US$.
    // "US$" rather than "$", so nobody mistakes them for another dollar.
    currency: {
      format: (n) => `US$${num(n)}`,
      budgets: [
        { id: 'any', label: 'Any budget', range: [0, Infinity] },
        { id: 'free', label: 'Free', range: [0, 0] },
        { id: 'low', label: 'Under US$10', range: [1, 10] },
        { id: 'mid', label: 'US$10 – 30', range: [10, 30] },
        { id: 'high', label: 'US$30 – 75', range: [30, 75] },
        { id: 'top', label: 'US$75+', range: [75, Infinity] },
      ],
    },
    categoryLabels: { nightlife: '🍻 Bars & nightlife', temples: '🛕 Temples & landmarks', rentals: '🛵 Scooter & bike hire', activities: '🎟️ Things to do' },
    categoryIcons: { nightlife: '🍻', activities: '🎟️' },
    mapboxCategories: {
      nightlife: ['bar', 'pub', 'nightclub'],
      temples: ['buddhist_temple', 'temple', 'place_of_worship', 'historic_site', 'museum'],
      viewpoints: ['viewpoint', 'park', 'garden'],
      activities: ['tourist_attraction', 'museum', 'market', 'theatre', 'tours'],
    },
    whatLabels: { temples: '🛕 Temples & landmarks', party: '🍻 Bars & nights out', bike: '🛵 Rent a scooter or bike', trips: '🚤 Boats, tours & day trips', sunsets: '🌅 Sunsets & views' },
  },
  {
    id: 'laos',
    name: 'Laos',
    iso: 'LA',
    flag: '🇱🇦',
    // Live cities run along the railway from Vientiane up to Luang Prabang.
    bounds: [[100.0, 13.9], [107.7, 22.5]],
    phoneCamera: { center: [102.5, 18.9], zoom: 5.6 },
    tz: 'Asia/Vientiane',
    camera: { center: [102.9, 18.9], zoom: 6.3, pitch: 35, bearing: 0 },
    // Prices in Lao kip, which come in big numbers (about ₭20,000–22,000 to US$1 in 2025–26).
    // Many tourist businesses also take Thai baht and US dollars; the ideas say so where it matters.
    currency: {
      format: (n) => `₭${num(n)}`,
      budgets: [
        { id: 'any', label: 'Any budget', range: [0, Infinity] },
        { id: 'free', label: 'Free', range: [0, 0] },
        { id: 'low', label: 'Under ₭100,000', range: [1, 100000] },
        { id: 'mid', label: '₭100,000 – 400,000', range: [100000, 400000] },
        { id: 'high', label: '₭400,000 – 1,500,000', range: [400000, 1500000] },
        { id: 'top', label: '₭1,500,000+', range: [1500000, Infinity] },
      ],
    },
    categoryLabels: { nightlife: '🍻 Bars & nightlife', temples: '🛕 Temples & museums', rentals: '🛵 Scooter & bike hire', activities: '🎟️ Things to do', viewpoints: '🌄 Views & waterfalls' },
    categoryIcons: { nightlife: '🍻', activities: '🎟️', viewpoints: '🌄' },
    mapboxCategories: {
      nightlife: ['bar', 'pub', 'nightclub'],
      temples: ['buddhist_temple', 'temple', 'place_of_worship', 'historic_site', 'museum'],
      viewpoints: ['viewpoint', 'park', 'waterfall'],
      activities: ['tourist_attraction', 'museum', 'market', 'tours'],
    },
    whatLabels: { temples: '🛕 Temples & landmarks', party: '🍻 Bars & nights out', bike: '🛵 Rent a scooter or bike', trips: '🛶 Rivers, caves & day trips', sunsets: '🌅 Sunsets & views', beach: '💧 Lagoons & swimming', hiking: '🥾 Viewpoint hikes & climbing' },
  },
  {
    id: 'philippines',
    name: 'Philippines',
    iso: 'PH',
    flag: '🇵🇭',
    // Live cities run from Manila down to Cebu, Bohol, Boracay and northern Palawan.
    bounds: [[117.5, 8.5], [126.0, 16.5]],
    phoneCamera: { center: [121.6, 12.0], zoom: 5.0 },
    tz: 'Asia/Manila',
    camera: { center: [121.7, 12.1], zoom: 5.7, pitch: 35, bearing: 0 },
    currency: {
      format: (n) => `₱${num(n)}`,
      budgets: [
        { id: 'any', label: 'Any budget', range: [0, Infinity] },
        { id: 'free', label: 'Free', range: [0, 0] },
        { id: 'low', label: 'Under ₱300', range: [1, 300] },
        { id: 'mid', label: '₱300 – 1,000', range: [300, 1000] },
        { id: 'high', label: '₱1,000 – 3,000', range: [1000, 3000] },
        { id: 'top', label: '₱3,000+', range: [3000, Infinity] },
      ],
    },
    categoryLabels: { nightlife: '🍹 Bars & nightlife', temples: '⛪ Churches & landmarks', rentals: '🛵 Scooter & car hire', activities: '🏝️ Things to do' },
    categoryIcons: { nightlife: '🍹', temples: '⛪', activities: '🏝️' },
    mapboxCategories: {
      nightlife: ['bar', 'pub', 'nightclub', 'karaoke_bar'],
      temples: ['church', 'place_of_worship', 'historic_site', 'museum', 'monument'],
      viewpoints: ['viewpoint', 'park', 'waterfall'],
      activities: ['tourist_attraction', 'tours', 'market', 'scuba_diving_shop', 'museum'],
    },
    whatLabels: { temples: '⛪ Churches & heritage', party: '🍹 Bars & nights out', beach: '🏖️ Beaches & snorkelling', bike: '🛵 Rent a scooter or car', trips: '🏝️ Island hopping & tours', sunsets: '🌅 Sunsets & views', hiking: '🧗 Hikes, falls & climbs' },
  },
  {
    id: 'india',
    name: 'India',
    iso: 'IN',
    flag: '🇮🇳',
    // Live cities run from Goa and Mumbai in the west up to Delhi and Agra, so the camera stays over
    // the north and west of the country.
    bounds: [[68.0, 12.0], [85.0, 31.5]],
    phoneCamera: { center: [76.0, 21.8], zoom: 3.7 },
    tz: 'Asia/Kolkata',
    camera: { center: [76.3, 22.2], zoom: 4.4, pitch: 35, bearing: 0 },
    // Indian digit grouping (₹1,00,000) only matters above ₹99,999, which no idea reaches.
    currency: {
      format: (n) => `₹${n.toLocaleString('en-IN')}`,
      budgets: [
        { id: 'any', label: 'Any budget', range: [0, Infinity] },
        { id: 'free', label: 'Free', range: [0, 0] },
        { id: 'low', label: 'Under ₹500', range: [1, 500] },
        { id: 'mid', label: '₹500 – 1,500', range: [500, 1500] },
        { id: 'high', label: '₹1,500 – 4,000', range: [1500, 4000] },
        { id: 'top', label: '₹4,000+', range: [4000, Infinity] },
      ],
    },
    categoryLabels: { food: '🍛 Food', nightlife: '🍸 Bars & nightlife', temples: '🛕 Temples, forts & landmarks', viewpoints: '🌄 Views & gardens', fitness: '🧘 Yoga & fitness', rentals: '🛺 Taxis & scooter hire', activities: '🎟️ Things to do' },
    categoryIcons: { food: '🍛', viewpoints: '🌄', fitness: '🧘', rentals: '🛺', activities: '🎟️' },
    mapboxCategories: {
      nightlife: ['bar', 'pub', 'nightclub'],
      temples: ['temple', 'place_of_worship', 'historic_site', 'monument', 'museum', 'mosque', 'church'],
      viewpoints: ['viewpoint', 'park', 'garden'],
      fitness: ['fitness_center', 'yoga_studio'],
      rentals: ['car_rental', 'bike_rental'],
      activities: ['tourist_attraction', 'museum', 'market', 'theatre', 'tours'],
    },
    whatLabels: { temples: '🛕 Temples, forts & palaces', food: '🍛 Food', party: '🍸 Bars & nights out', bike: '🛺 Taxis, metro & scooters', trips: '🚂 Day trips & tours', sunsets: '🌅 Sunsets & views', chill: '🧘 Yoga, Ayurveda & chill', football: '🏏 Cricket' },
  },
  {
    id: 'argentina',
    name: 'Argentina',
    iso: 'AR',
    flag: '🇦🇷',
    // Live cities run from Iguazú in the north-east to Bariloche in Patagonia, so the camera skips the far south.
    bounds: [[-73.6, -45.0], [-53.6, -22.0]],
    phoneCamera: { center: [-63.0, -33.2], zoom: 3.4 },
    // Buenos Aires time. The whole country is on UTC−3 all year; each city sets its own IANA zone.
    tz: 'America/Argentina/Buenos_Aires',
    camera: { center: [-63.3, -34.8], zoom: 4.0, pitch: 35, bearing: 0 },
    // "AR$", so peso prices are never mistaken for US dollars (local price tags use a plain "$").
    // Inflation moves prices fast: review these bands with the prices in countries/argentina.ts.
    currency: {
      format: (n) => `AR$${num(n)}`,
      budgets: [
        { id: 'any', label: 'Any budget', range: [0, Infinity] },
        { id: 'free', label: 'Free', range: [0, 0] },
        { id: 'low', label: 'Under AR$15,000', range: [1, 15000] },
        { id: 'mid', label: 'AR$15,000 – 50,000', range: [15000, 50000] },
        { id: 'high', label: 'AR$50,000 – 150,000', range: [50000, 150000] },
        { id: 'top', label: 'AR$150,000+', range: [150000, Infinity] },
      ],
    },
    ...EUROPE,
    categoryLabels: { ...EUROPE.categoryLabels, food: '🥩 Food', nightlife: '🍷 Bars & wine', temples: '🏛️ Landmarks & museums', rentals: '🚲 Bike & car hire', beaches: '🏖️ Lake beaches' },
    categoryIcons: { ...EUROPE.categoryIcons, food: '🥩', nightlife: '🍷', temples: '🏛️' },
    mapboxCategories: { ...EUROPE.mapboxCategories, nightlife: ['bar', 'nightclub', 'pub', 'winery'], rentals: ['bike_rental', 'car_rental'] },
    whatLabels: { ...EUROPE_WHATS, temples: '🏛️ Landmarks', food: '🥩 Food & steak', party: '🍷 Wine, tango & nights out', bike: '🚲 Hire a bike, car or skis', trips: '🍇 Wineries, boats & day trips', sunsets: '🌄 Views & waterfalls', hiking: '🥾 Hiking', beach: '🏖️ Lake beaches' },
  },
  {
    id: 'uruguay',
    name: 'Uruguay',
    iso: 'UY',
    flag: '🇺🇾',
    // Live cities (Colonia, Montevideo, Punta del Este) all sit on the south coast, so the camera leans south.
    bounds: [[-58.6, -35.1], [-53.0, -30.0]],
    phoneCamera: { center: [-56.0, -33.4], zoom: 5.9 },
    // UTC−3 all year (no summer time since 2015).
    tz: 'America/Montevideo',
    camera: { center: [-56.0, -33.3], zoom: 6.6, pitch: 35, bearing: 0 },
    // "UY$ 500", so peso prices are never mistaken for US dollars (local price tags use a plain "$"; dollars are "U$S").
    currency: {
      format: (n) => `UY$ ${num(n)}`,
      budgets: [
        { id: 'any', label: 'Any budget', range: [0, Infinity] },
        { id: 'free', label: 'Free', range: [0, 0] },
        { id: 'low', label: 'Under UY$ 500', range: [1, 500] },
        { id: 'mid', label: 'UY$ 500 – 1,500', range: [500, 1500] },
        { id: 'high', label: 'UY$ 1,500 – 4,000', range: [1500, 4000] },
        { id: 'top', label: 'UY$ 4,000+', range: [4000, Infinity] },
      ],
    },
    ...EUROPE,
    categoryLabels: { ...EUROPE.categoryLabels, food: '🥩 Food', nightlife: '🍷 Bars & nightlife', temples: '🏛️ Landmarks & museums', viewpoints: '🌅 Views & parks', rentals: '🚲 Bike & car hire', beaches: '🏖️ Beaches' },
    categoryIcons: { ...EUROPE.categoryIcons, food: '🥩', nightlife: '🍷', temples: '🏛️', viewpoints: '🌅' },
    mapboxCategories: { ...EUROPE.mapboxCategories, nightlife: ['bar', 'nightclub', 'pub', 'winery'], temples: ['historic_site', 'monument', 'museum', 'church', 'place_of_worship'], rentals: ['bike_rental', 'car_rental'] },
    whatLabels: { ...EUROPE_WHATS, temples: '🏛️ Landmarks', food: '🥩 Asado & food', party: '🍷 Bars, carnival & nights out', bike: '🚲 Hire a bike, car or cart', trips: '⛴️ Boats, wineries & day trips', sunsets: '🌅 Sunsets & views', beach: '🏖️ Beaches & surf', chill: '🧉 Mate & chill' },
  },
  {
    id: 'peru',
    name: 'Peru',
    iso: 'PE',
    flag: '🇵🇪',
    // Live cities run from Lima on the coast to Cusco, Arequipa and Lake Titicaca in the south, so the
    // camera stays over the central and southern half of the country.
    bounds: [[-80.0, -18.5], [-68.5, -8.0]],
    phoneCamera: { center: [-73.8, -13.0], zoom: 4.4 },
    tz: 'America/Lima',
    camera: { center: [-74.0, -12.6], zoom: 5.1, pitch: 35, bearing: 0 },
    // "S/" is how soles are written on every Peruvian price tag.
    currency: {
      format: (n) => `S/${num(n)}`,
      budgets: [
        { id: 'any', label: 'Any budget', range: [0, Infinity] },
        { id: 'free', label: 'Free', range: [0, 0] },
        { id: 'low', label: 'Under S/30', range: [1, 30] },
        { id: 'mid', label: 'S/30 – 100', range: [30, 100] },
        { id: 'high', label: 'S/100 – 300', range: [100, 300] },
        { id: 'top', label: 'S/300+', range: [300, Infinity] },
      ],
    },
    ...EUROPE,
    categoryLabels: { ...EUROPE.categoryLabels, food: '🐟 Food', nightlife: '🍸 Bars & peñas', temples: '🏛️ Inca sites, churches & museums', viewpoints: '🏔️ Views & nature', rentals: '🚲 Bike & car hire', activities: '🎟️ Things to do & tours' },
    categoryIcons: { ...EUROPE.categoryIcons, food: '🐟', nightlife: '🍸', temples: '🏛️', viewpoints: '🏔️' },
    mapboxCategories: { ...EUROPE.mapboxCategories, nightlife: ['bar', 'nightclub', 'pub'], temples: ['historic_site', 'monument', 'museum', 'church', 'place_of_worship'], rentals: ['bike_rental', 'car_rental'], activities: ['tourist_attraction', 'museum', 'market', 'tours'] },
    whatLabels: { ...EUROPE_WHATS, temples: '🏛️ Inca sites & churches', food: '🐟 Ceviche & Peruvian food', party: '🍸 Pisco, peñas & nights out', bike: '🚲 Hire a bike', trips: '🚆 Trains, tours & day trips', sunsets: '🏔️ Views & sunsets', hiking: '🥾 Treks & hikes', beach: '🏄 Surf & beaches' },
  },
  {
    id: 'bolivia',
    name: 'Bolivia',
    iso: 'BO',
    flag: '🇧🇴',
    // Live cities are La Paz, Uyuni (with the lagoons route down to the Chilean border) and Sucre/Potosí, so the
    // camera stays over the Andean west and south-west of the country.
    bounds: [[-70.0, -23.2], [-63.0, -14.5]],
    phoneCamera: { center: [-66.9, -18.7], zoom: 4.9 },
    // UTC−4 all year (no summer time).
    tz: 'America/La_Paz',
    camera: { center: [-66.8, -18.6], zoom: 5.5, pitch: 35, bearing: 0 },
    // "Bs" is how bolivianos are written on Bolivian price tags (also "Bs." or "BOB").
    currency: {
      format: (n) => `Bs ${num(n)}`,
      budgets: [
        { id: 'any', label: 'Any budget', range: [0, Infinity] },
        { id: 'free', label: 'Free', range: [0, 0] },
        { id: 'low', label: 'Under Bs 50', range: [1, 50] },
        { id: 'mid', label: 'Bs 50 – 200', range: [50, 200] },
        { id: 'high', label: 'Bs 200 – 700', range: [200, 700] },
        { id: 'top', label: 'Bs 700+', range: [700, Infinity] },
      ],
    },
    ...EUROPE,
    categoryLabels: { ...EUROPE.categoryLabels, food: '🍲 Food', nightlife: '🍻 Bars & peñas', temples: '⛪ Churches, ruins & museums', viewpoints: '🏔️ Views & nature', rentals: '🚲 Bike & car hire', activities: '🎟️ Things to do & tours' },
    categoryIcons: { ...EUROPE.categoryIcons, food: '🍲', nightlife: '🍻', temples: '⛪', viewpoints: '🏔️' },
    mapboxCategories: { ...EUROPE.mapboxCategories, nightlife: ['bar', 'nightclub', 'pub'], temples: ['historic_site', 'monument', 'museum', 'church', 'place_of_worship'], rentals: ['bike_rental', 'car_rental'], activities: ['tourist_attraction', 'museum', 'market', 'tours'] },
    whatLabels: { ...EUROPE_WHATS, temples: '⛪ Churches & landmarks', food: '🥟 Salteñas & Bolivian food', party: '🍻 Peñas, bars & nights out', bike: '🚲 Hire a bike', trips: '🚙 Salt-flat tours & day trips', sunsets: '🏔️ Views & sunsets', hiking: '🥾 Treks & hikes', chill: '♨️ Hot springs & chill' },
  },
  {
    id: 'brazil',
    name: 'Brazil',
    iso: 'BR',
    flag: '🇧🇷',
    bounds: [[-74.0, -34.0], [-34.5, 5.5]],
    phoneCamera: { center: [-44.0, -20.5], zoom: 4.3 },
    // Brasília time, which Rio, São Paulo and Florianópolis use. Salvador sets America/Bahia (same offset).
    tz: 'America/Sao_Paulo',
    camera: { center: [-44.0, -20.5], zoom: 5.0, pitch: 35, bearing: 0 },
    currency: {
      format: (n) => `R$${num(n)}`,
      budgets: [
        { id: 'any', label: 'Any budget', range: [0, Infinity] },
        { id: 'free', label: 'Free', range: [0, 0] },
        { id: 'low', label: 'Under R$50', range: [1, 50] },
        { id: 'mid', label: 'R$50 – 150', range: [50, 150] },
        { id: 'high', label: 'R$150 – 400', range: [150, 400] },
        { id: 'top', label: 'R$400+', range: [400, Infinity] },
      ],
    },
    ...EUROPE,
    categoryLabels: { ...EUROPE.categoryLabels, nightlife: '🍹 Bars & samba', temples: '⛪ Landmarks & museums', rentals: '🚲 Bike & car hire' },
    categoryIcons: { ...EUROPE.categoryIcons, nightlife: '🍹', temples: '⛪' },
    mapboxCategories: { ...EUROPE.mapboxCategories, nightlife: ['bar', 'nightclub', 'pub'], temples: ['historic_site', 'monument', 'museum', 'church', 'place_of_worship'], rentals: ['bike_rental', 'car_rental'] },
    whatLabels: { ...EUROPE_WHATS, temples: '⛪ Landmarks & churches', party: '🍹 Samba, bars & nights out', beach: '🏖️ Beaches & surf', trips: '⛵ Boat trips & day trips', sunsets: '🌅 Sunsets & views', muaythai: '🤸 Capoeira' },
  },
  {
    id: 'colombia',
    name: 'Colombia',
    iso: 'CO',
    flag: '🇨🇴',
    // Live cities run from Bogotá and Medellín in the Andes to Cartagena and Santa Marta on the Caribbean.
    bounds: [[-78.5, 2.5], [-71.0, 12.5]],
    phoneCamera: { center: [-74.8, 8.0], zoom: 4.6 },
    tz: 'America/Bogota',
    camera: { center: [-74.8, 7.8], zoom: 5.4, pitch: 35, bearing: 0 },
    // "COP$", so peso prices are never mistaken for US dollars (local price tags use a plain "$").
    currency: {
      format: (n) => `COP$${num(n)}`,
      budgets: [
        { id: 'any', label: 'Any budget', range: [0, Infinity] },
        { id: 'free', label: 'Free', range: [0, 0] },
        { id: 'low', label: 'Under COP$30,000', range: [1, 30000] },
        { id: 'mid', label: 'COP$30,000 – 100,000', range: [30000, 100000] },
        { id: 'high', label: 'COP$100,000 – 300,000', range: [100000, 300000] },
        { id: 'top', label: 'COP$300,000+', range: [300000, Infinity] },
      ],
    },
    ...EUROPE,
    categoryLabels: { ...EUROPE.categoryLabels, food: '🫓 Food', nightlife: '💃 Bars & salsa', temples: '⛪ Landmarks & museums', viewpoints: '⛰️ Views & nature', rentals: '🚲 Bike & car hire' },
    categoryIcons: { ...EUROPE.categoryIcons, food: '🫓', nightlife: '💃', temples: '⛪', viewpoints: '⛰️' },
    mapboxCategories: { ...EUROPE.mapboxCategories, nightlife: ['bar', 'nightclub', 'pub'], temples: ['historic_site', 'monument', 'museum', 'church', 'place_of_worship'], rentals: ['bike_rental', 'car_rental'] },
    whatLabels: { ...EUROPE_WHATS, temples: '⛪ Landmarks & street art', food: '🫓 Food & coffee', party: '🍹 Bars, rooftops & nights out', bike: '🚲 Bikes, boards & Ciclovía', trips: '🏝️ Islands, tours & day trips', sunsets: '🌅 Sunsets & views', beach: '🏖️ Beaches & kitesurf', hiking: '🥾 Hikes & treks', muaythai: '💃 Salsa' },
  },
  {
    id: 'chile',
    name: 'Chile',
    iso: 'CL',
    flag: '🇨🇱',
    // Live cities run from San Pedro de Atacama in the north to Torres del Paine in Patagonia.
    bounds: [[-76.0, -53.5], [-66.0, -17.5]],
    phoneCamera: { center: [-70.5, -37.0], zoom: 3.3 },
    // Santiago time (summer time from September to April). Patagonia sets America/Punta_Arenas, which stays on UTC−3 all year.
    tz: 'America/Santiago',
    camera: { center: [-70.5, -37.0], zoom: 3.9, pitch: 35, bearing: 0 },
    // "CLP$ 5.000": local price tags use a plain "$", which means pesos, never US dollars.
    currency: {
      format: (n) => `CLP$ ${num(n).replace(/,/g, '.')}`,
      budgets: [
        { id: 'any', label: 'Any budget', range: [0, Infinity] },
        { id: 'free', label: 'Free', range: [0, 0] },
        { id: 'low', label: 'Under CLP$ 10.000', range: [1, 10000] },
        { id: 'mid', label: 'CLP$ 10.000 – 30.000', range: [10000, 30000] },
        { id: 'high', label: 'CLP$ 30.000 – 80.000', range: [30000, 80000] },
        { id: 'top', label: 'CLP$ 80.000+', range: [80000, Infinity] },
      ],
    },
    ...EUROPE,
    categoryLabels: { ...EUROPE.categoryLabels, nightlife: '🍷 Bars & wine', temples: '🏛️ Landmarks & museums', viewpoints: '🏔️ Views & nature', rentals: '🚲 Bike & car hire', activities: '🎟️ Things to do & tours' },
    categoryIcons: { ...EUROPE.categoryIcons, nightlife: '🍷', temples: '🏛️', viewpoints: '🏔️' },
    mapboxCategories: { ...EUROPE.mapboxCategories, nightlife: ['bar', 'nightclub', 'pub', 'winery'], temples: ['historic_site', 'monument', 'museum', 'church', 'place_of_worship'], rentals: ['bike_rental', 'car_rental'], activities: ['tourist_attraction', 'museum', 'market', 'tours'] },
    whatLabels: { ...EUROPE_WHATS, temples: '🏛️ Landmarks & street art', food: '🦐 Seafood, empanadas & food', party: '🍷 Wine, pisco & nights out', bike: '🚲 Hire a bike, car or gear', trips: '🍇 Wineries, tours & day trips', sunsets: '🌄 Views, sunsets & stars', hiking: '🥾 Treks & hikes', beach: '🏖️ Beaches & surf' },
  },
  {
    id: 'ecuador',
    name: 'Ecuador',
    iso: 'EC',
    flag: '🇪🇨',
    // Live cities: Quito, Baños and Cuenca in the Andes, and the Galápagos about 1,000 km out in the Pacific,
    // so the box and cameras reach west far enough to take in the islands.
    bounds: [[-92.0, -5.0], [-75.0, 1.6]],
    phoneCamera: { center: [-84.3, -1.4], zoom: 3.8 },
    // Mainland time (UTC−5, no summer time). The Galápagos city sets Pacific/Galapagos (UTC−6).
    tz: 'America/Guayaquil',
    camera: { center: [-84.3, -1.3], zoom: 4.7, pitch: 35, bearing: 0 },
    // Ecuador's own currency is the US dollar (since 2000), so prices are real dollars. "US$", as for Cambodia,
    // so nobody mistakes them for another dollar.
    currency: {
      format: (n) => `US$${num(n)}`,
      budgets: [
        { id: 'any', label: 'Any budget', range: [0, Infinity] },
        { id: 'free', label: 'Free', range: [0, 0] },
        { id: 'low', label: 'Under US$10', range: [1, 10] },
        { id: 'mid', label: 'US$10 – 30', range: [10, 30] },
        { id: 'high', label: 'US$30 – 100', range: [30, 100] },
        { id: 'top', label: 'US$100+', range: [100, Infinity] },
      ],
    },
    ...EUROPE,
    categoryLabels: { ...EUROPE.categoryLabels, food: '🍲 Food', nightlife: '🍹 Bars & nightlife', temples: '⛪ Churches, museums & landmarks', viewpoints: '🌋 Volcanoes, views & nature', rentals: '🚲 Bike & car hire', activities: '🎟️ Things to do & tours' },
    categoryIcons: { ...EUROPE.categoryIcons, food: '🍲', nightlife: '🍹', temples: '⛪', viewpoints: '🌋' },
    mapboxCategories: { ...EUROPE.mapboxCategories, nightlife: ['bar', 'nightclub', 'pub'], temples: ['historic_site', 'monument', 'museum', 'church', 'place_of_worship'], rentals: ['bike_rental', 'car_rental'], activities: ['tourist_attraction', 'museum', 'market', 'tours'] },
    whatLabels: { ...EUROPE_WHATS, temples: '⛪ Churches & landmarks', food: '🍲 Food, markets & chocolate', party: '🍹 Canelazo, bars & nights out', bike: '🚲 Hire a bike or buggy', trips: '🐢 Tours, boats & day trips', sunsets: '🌋 Views & volcanoes', hiking: '🥾 Hikes & treks', beach: '🤿 Beaches & snorkelling', chill: '♨️ Hot springs & chill' },
  },
  {
    id: 'costarica',
    name: 'Costa Rica',
    iso: 'CR',
    flag: '🇨🇷',
    bounds: [[-86.2, 8.0], [-82.5, 11.3]],
    phoneCamera: { center: [-84.4, 9.9], zoom: 6.4 },
    // UTC−6 all year (no summer time).
    tz: 'America/Costa_Rica',
    camera: { center: [-84.4, 9.85], zoom: 7.1, pitch: 35, bearing: 0 },
    // Colón (₡). US dollars are widely accepted for tours, hotels and parks, with change usually given in colones.
    currency: {
      format: (n) => `₡${num(n)}`,
      budgets: [
        { id: 'any', label: 'Any budget', range: [0, Infinity] },
        { id: 'free', label: 'Free', range: [0, 0] },
        { id: 'low', label: 'Under ₡5,000', range: [1, 5000] },
        { id: 'mid', label: '₡5,000 – 15,000', range: [5000, 15000] },
        { id: 'high', label: '₡15,000 – 50,000', range: [15000, 50000] },
        { id: 'top', label: '₡50,000+', range: [50000, Infinity] },
      ],
    },
    ...EUROPE,
    categoryLabels: { ...EUROPE.categoryLabels, food: '🍲 Food', nightlife: '🍹 Bars & nightlife', temples: '⛪ Churches, museums & landmarks', viewpoints: '🌋 Volcanoes, views & nature', fitness: '♨️ Hot springs, yoga & fitness', rentals: '🚙 Car & 4x4 hire', activities: '🎟️ Things to do & tours' },
    categoryIcons: { ...EUROPE.categoryIcons, food: '🍲', nightlife: '🍹', temples: '⛪', viewpoints: '🌋', fitness: '♨️', rentals: '🚙' },
    mapboxCategories: { ...EUROPE.mapboxCategories, nightlife: ['bar', 'nightclub', 'pub'], temples: ['historic_site', 'monument', 'museum', 'church', 'place_of_worship'], viewpoints: ['viewpoint', 'park', 'trailhead', 'waterfall'], fitness: ['fitness_center', 'yoga_studio', 'spa'], rentals: ['car_rental', 'bike_rental'], activities: ['tourist_attraction', 'museum', 'market', 'tours', 'scuba_diving_shop'] },
    whatLabels: { ...EUROPE_WHATS, temples: '⛪ Churches & landmarks', food: '🍲 Casados, sodas & seafood', party: '🍹 Bars & beach nights', bike: '🚙 Car hire, shuttles & buses', trips: '🦥 Wildlife, zip lines & rafting', sunsets: '🌅 Sunsets & views', hiking: '🥾 Hikes & treks', beach: '🏄 Beaches, surf & snorkelling', chill: '♨️ Hot springs & chill' },
  },
  {
    id: 'nepal',
    name: 'Nepal',
    iso: 'NP',
    flag: '🇳🇵',
    // Live cities (Kathmandu, Pokhara, Chitwan) sit in the middle of the country, so the camera stays there.
    bounds: [[80.0, 26.3], [88.3, 30.5]],
    phoneCamera: { center: [84.5, 28.0], zoom: 5.8 },
    // UTC+5:45 all year (no summer time); the app works from real tz offsets, so the 45 minutes are handled.
    tz: 'Asia/Kathmandu',
    camera: { center: [84.5, 27.95], zoom: 6.6, pitch: 35, bearing: 0 },
    currency: {
      format: (n) => `Rs ${num(n)}`,
      budgets: [
        { id: 'any', label: 'Any budget', range: [0, Infinity] },
        { id: 'free', label: 'Free', range: [0, 0] },
        { id: 'low', label: 'Under Rs 500', range: [1, 500] },
        { id: 'mid', label: 'Rs 500 – 2,000', range: [500, 2000] },
        { id: 'high', label: 'Rs 2,000 – 6,000', range: [2000, 6000] },
        { id: 'top', label: 'Rs 6,000+', range: [6000, Infinity] },
      ],
    },
    categoryLabels: { food: '🥟 Food', nightlife: '🍺 Bars & live music', temples: '🛕 Temples & stupas', viewpoints: '🏔️ Views & nature', fitness: '🧘 Yoga & fitness', rentals: '🛵 Taxis & bike hire', activities: '🎟️ Things to do' },
    categoryIcons: { food: '🥟', nightlife: '🍺', viewpoints: '🏔️', fitness: '🧘', activities: '🎟️' },
    mapboxCategories: {
      nightlife: ['bar', 'pub', 'nightclub'],
      temples: ['temple', 'buddhist_temple', 'place_of_worship', 'historic_site', 'monument', 'museum'],
      viewpoints: ['viewpoint', 'park', 'garden'],
      fitness: ['fitness_center', 'yoga_studio'],
      rentals: ['bike_rental', 'car_rental'],
      activities: ['tourist_attraction', 'museum', 'market', 'tours'],
    },
    whatLabels: { temples: '🛕 Temples, stupas & squares', food: '🥟 Momos, dal bhat & food', party: '🍺 Bars & live music', bike: '🛵 Ride apps & bike hire', trips: '🚙 Safaris, flights & tours', sunsets: '🏔️ Mountain views & sunsets', chill: '🧘 Yoga, meditation & massage', hiking: '🥾 Treks & hikes' },
  },
  {
    id: 'srilanka',
    name: 'Sri Lanka',
    iso: 'LK',
    flag: '🇱🇰',
    bounds: [[79.3, 5.6], [82.2, 10.0]],
    phoneCamera: { center: [80.7, 7.6], zoom: 6.2 },
    // UTC+5:30 all year (no summer time).
    tz: 'Asia/Colombo',
    camera: { center: [80.7, 7.55], zoom: 7.0, pitch: 35, bearing: 0 },
    // "Rs" is how rupees are written on Sri Lankan price tags (also "Rs." or "LKR").
    currency: {
      format: (n) => `Rs ${num(n)}`,
      budgets: [
        { id: 'any', label: 'Any budget', range: [0, Infinity] },
        { id: 'free', label: 'Free', range: [0, 0] },
        { id: 'low', label: 'Under Rs 1,500', range: [1, 1500] },
        { id: 'mid', label: 'Rs 1,500 – 5,000', range: [1500, 5000] },
        { id: 'high', label: 'Rs 5,000 – 15,000', range: [5000, 15000] },
        { id: 'top', label: 'Rs 15,000+', range: [15000, Infinity] },
      ],
    },
    categoryLabels: { food: '🍛 Food', nightlife: '🍹 Bars & nightlife', temples: '🛕 Temples, ruins & landmarks', viewpoints: '🌄 Views & nature', fitness: '🧘 Yoga, Ayurveda & fitness', rentals: '🛺 Tuk-tuks & scooter hire', activities: '🎟️ Things to do & tours' },
    categoryIcons: { food: '🍛', nightlife: '🍹', viewpoints: '🌄', fitness: '🧘', rentals: '🛺', activities: '🎟️' },
    mapboxCategories: {
      nightlife: ['bar', 'pub', 'nightclub'],
      temples: ['temple', 'buddhist_temple', 'place_of_worship', 'historic_site', 'monument', 'museum'],
      viewpoints: ['viewpoint', 'park', 'garden', 'waterfall'],
      fitness: ['fitness_center', 'yoga_studio', 'spa'],
      rentals: ['car_rental', 'bike_rental'],
      activities: ['tourist_attraction', 'museum', 'market', 'tours', 'scuba_diving_shop'],
    },
    whatLabels: { temples: '🛕 Temples & ancient cities', food: '🍛 Rice & curry, hoppers & seafood', party: '🍹 Bars & beach nights', bike: '🛺 Tuk-tuks, drivers & scooters', trips: '🐋 Safaris, whales, trains & tours', sunsets: '🌅 Sunsets & views', chill: '🧘 Yoga, Ayurveda & chill', beach: '🏄 Beaches, surf & snorkelling', hiking: '🥾 Hikes & climbs', football: '🏏 Cricket' },
  },
  {
    id: 'maldives',
    name: 'Maldives',
    iso: 'MV',
    flag: '🇲🇻',
    // The live areas (Ari Atoll, Malé and the Kaafu islands) sit in the middle of the chain, so the box stays there.
    bounds: [[72.3, 2.9], [74.2, 5.0]],
    phoneCamera: { center: [73.2, 3.95], zoom: 7.6 },
    // UTC+5 all year (no summer time).
    tz: 'Indian/Maldives',
    camera: { center: [73.2, 3.95], zoom: 8.4, pitch: 35, bearing: 0 },
    // The rufiyaa is written "Rf" (or MVR). Resorts, dive centres and speedboats quote in US dollars (about
    // Rf 15.4 to the dollar); ideas give both, and the bands are wide because resorts cost many times a guesthouse.
    currency: {
      format: (n) => `Rf ${num(n)}`,
      budgets: [
        { id: 'any', label: 'Any budget', range: [0, Infinity] },
        { id: 'free', label: 'Free', range: [0, 0] },
        { id: 'low', label: 'Under Rf 150', range: [1, 150] },
        { id: 'mid', label: 'Rf 150 – 750', range: [150, 750] },
        { id: 'high', label: 'Rf 750 – 2,500', range: [750, 2500] },
        { id: 'top', label: 'Rf 2,500+', range: [2500, Infinity] },
      ],
    },
    categoryLabels: { food: '🐟 Food', nightlife: '🍹 Resort & boat bars', temples: '🕌 Mosques, museums & landmarks', viewpoints: '🌅 Views & sunsets', beaches: '🏝️ Beaches & bikini beaches', fitness: '💆 Spa & fitness', rentals: '🚤 Ferries, speedboats & seaplanes', activities: '🤿 Diving, snorkelling & trips' },
    categoryIcons: { food: '🐟', nightlife: '🍹', temples: '🕌', viewpoints: '🌅', beaches: '🏝️', fitness: '💆', rentals: '🚤', activities: '🤿' },
    mapboxCategories: {
      nightlife: ['bar'],
      temples: ['mosque', 'historic_site', 'monument', 'museum'],
      viewpoints: ['viewpoint', 'park'],
      fitness: ['fitness_center', 'spa'],
      rentals: ['boat_rental'],
      activities: ['tourist_attraction', 'museum', 'market', 'tours', 'scuba_diving_shop'],
    },
    whatLabels: { temples: '🕌 Mosques & history', museums: '🏺 Museums & galleries', food: '🐟 Mas huni, short eats & seafood', party: '🍹 Resort & floating bars', bike: '🚤 Ferries, speedboats & seaplanes', trips: '🦈 Whale sharks, mantas, diving & boat trips', sunsets: '🌅 Sunsets & dolphins', chill: '💆 Resort days, spas & chill', beach: '🏝️ Beaches, sandbanks & surf', markets: '🛍️ Markets & souvenirs' },
  },
];

/** The country a region/city belongs to (default Thailand). */
export const landOf = (x: { country?: string } | null | undefined): string => x?.country ?? 'thailand';

export const landById = (id: string | null | undefined): Land => LANDS.find((l) => l.id === id) ?? LANDS[0];

/** Today's date (YYYY-MM-DD) in a time zone. */
export function localDate(tz: string, now = new Date()): string {
  return new Intl.DateTimeFormat('en-CA', { timeZone: tz, year: 'numeric', month: '2-digit', day: '2-digit' }).format(now);
}

/** Hours (0–24, fractional) in a time zone. */
export function localHour(tz: string, now = new Date()): number {
  const parts = new Intl.DateTimeFormat('en-GB', { timeZone: tz, hour: '2-digit', minute: '2-digit', hourCycle: 'h23' }).formatToParts(now);
  const h = Number(parts.find((p) => p.type === 'hour')?.value ?? 0);
  const m = Number(parts.find((p) => p.type === 'minute')?.value ?? 0);
  return h + m / 60;
}
