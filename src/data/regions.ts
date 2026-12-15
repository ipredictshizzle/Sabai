// Regions shown on the country map. Live regions open as a city (see src/data/cities.ts).

import { ABROAD_REGIONS } from './countries/live';

export type RegionStatus = 'live' | 'coming-soon';

export interface Region {
  id: string;
  name: string;
  tagline: string;
  status: RegionStatus;
  /** Country id (see lands.ts). Default 'thailand'. */
  country?: string;
  /** Province name in thailand-provinces.geojson to highlight (omit for islands). */
  province?: string;
  /** Custom highlight circle for places that are not a whole province (e.g. Koh Samui). */
  circle?: { center: [number, number]; radiusKm: number };
  /** Where the label pin sits. [lng, lat] */
  pin: [number, number];
  /** Which side of the point the pin sits on, so neighbouring pins don't overlap. */
  pinAnchor?: 'bottom' | 'top' | 'left' | 'right';
  /** Camera when you "visit" the region. */
  camera?: { center: [number, number]; zoom: number; pitch: number; bearing: number };
  /** Only frame towns within this many km of the camera centre on arrival (far day trips stay off-screen). */
  frameKm?: number;
  /** Wikipedia article titles to pull rotating photos from. */
  photoTitles: string[];
  /** Photos already confirmed to exist, used if the live lookup fails. */
  fallbackPhotos: string[];
}

export const REGIONS: Region[] = [
  {
    id: 'phuket',
    name: 'Phuket',
    tagline: 'Beaches, Big Buddha, Muay Thai and the best sunsets in the Andaman.',
    status: 'live',
    province: 'Phuket',
    pin: [98.3, 7.95],
    pinAnchor: 'bottom',
    camera: { center: [98.33, 7.9], zoom: 10.9, pitch: 60, bearing: -15 },
    photoTitles: ['Big Buddha (Phuket)', 'Wat Chalong', 'Patong', 'Laem Phromthep', 'Phuket City'],
    fallbackPhotos: [
      'https://upload.wikimedia.org/wikipedia/commons/8/84/Wat_chalong_pagoda.jpg',
      'https://upload.wikimedia.org/wikipedia/commons/thumb/8/88/Patong_Beach.jpg/960px-Patong_Beach.jpg',
    ],
  },
  {
    id: 'bangkok',
    name: 'Bangkok',
    tagline: 'Temples, rooftop bars and street food that never sleeps.',
    status: 'live',
    camera: { center: [100.525, 13.75], zoom: 12.0, pitch: 55, bearing: -10 },
    province: 'Bangkok Metropolis',
    pin: [100.52, 13.75],
    photoTitles: ['Wat Arun', 'Grand Palace', 'Bangkok'],
    fallbackPhotos: [
      'https://upload.wikimedia.org/wikipedia/commons/thumb/c/c7/0005574_-_Wat_Phra_Kaew_006.jpg/960px-0005574_-_Wat_Phra_Kaew_006.jpg',
      'https://upload.wikimedia.org/wikipedia/commons/thumb/7/7d/4Y1A1159_Bangkok_%2833536795515%29.jpg/1280px-4Y1A1159_Bangkok_%2833536795515%29.jpg',
      'https://upload.wikimedia.org/wikipedia/commons/thumb/b/be/Phra_Thinang_Chakri_Maha_Prasat_%28II%29_BKK.jpg/1280px-Phra_Thinang_Chakri_Maha_Prasat_%28II%29_BKK.jpg',
      'https://upload.wikimedia.org/wikipedia/commons/thumb/a/a5/Giant_swing_-_Sao_Chingcha_crop_2013-05-20.jpg/1280px-Giant_swing_-_Sao_Chingcha_crop_2013-05-20.jpg',
      'https://upload.wikimedia.org/wikipedia/commons/thumb/1/1b/0000140_-_Wat_Arun_Ratchawararam_005.jpg/1280px-0000140_-_Wat_Arun_Ratchawararam_005.jpg',
    ],
  },
  {
    id: 'pattaya',
    name: 'Pattaya',
    tagline: 'Beach city nightlife, islands and the Sanctuary of Truth.',
    status: 'live',
    camera: { center: [100.86, 12.905], zoom: 11.4, pitch: 55, bearing: -10 },
    province: 'Chon Buri',
    pin: [100.88, 12.93],
    pinAnchor: 'top',
    photoTitles: ['Sanctuary of Truth', 'Pattaya'],
    fallbackPhotos: [
      'https://upload.wikimedia.org/wikipedia/commons/thumb/e/ec/Pattaya_beach_from_view_point.jpg/960px-Pattaya_beach_from_view_point.jpg',
      'https://upload.wikimedia.org/wikipedia/commons/thumb/e/ec/Pattaya_beach_from_view_point.jpg/1280px-Pattaya_beach_from_view_point.jpg',
      'https://upload.wikimedia.org/wikipedia/commons/thumb/6/61/The_Sancturay_of_Truth%2C_Pattaya%2C_Thailand.JPG/1280px-The_Sancturay_of_Truth%2C_Pattaya%2C_Thailand.JPG',
      'https://upload.wikimedia.org/wikipedia/commons/thumb/b/b6/Pattaya%2C_Walking_Street_at_night%2C_Thailand.jpg/1280px-Pattaya%2C_Walking_Street_at_night%2C_Thailand.jpg',
    ],
  },
  {
    id: 'samui',
    name: 'Koh Samui',
    tagline: 'Palm-lined beaches, full-moon parties next door and island hopping.',
    status: 'live',
    camera: { center: [100.0, 9.5], zoom: 10.85, pitch: 55, bearing: -10 },
    circle: { center: [100.03, 9.5], radiusKm: 16 },
    pin: [100.03, 9.5],
    photoTitles: ['Ko Samui', 'Ang Thong National Marine Park'],
    fallbackPhotos: [
      'https://upload.wikimedia.org/wikipedia/commons/thumb/8/80/Koh_Samui_Lipa_Noi2.jpg/960px-Koh_Samui_Lipa_Noi2.jpg',
      'https://upload.wikimedia.org/wikipedia/commons/thumb/8/80/Koh_Samui_Lipa_Noi2.jpg/1280px-Koh_Samui_Lipa_Noi2.jpg',
      'https://upload.wikimedia.org/wikipedia/commons/thumb/d/d0/Bo_Phut_Beach.jpg/1280px-Bo_Phut_Beach.jpg',
      'https://upload.wikimedia.org/wikipedia/commons/thumb/5/51/Sunrise_thailand_ko_samui.jpg/1280px-Sunrise_thailand_ko_samui.jpg',
      'https://upload.wikimedia.org/wikipedia/commons/thumb/2/2a/Namuang_Waterfall.jpg/1280px-Namuang_Waterfall.jpg',
    ],
  },
  {
    id: 'krabi',
    name: 'Krabi',
    tagline: 'Limestone cliffs, Railay and boat trips to Phi Phi.',
    status: 'live',
    camera: { center: [98.88, 7.86], zoom: 9.7, pitch: 45, bearing: -10 },
    province: 'Krabi',
    pin: [98.95, 8.1],
    pinAnchor: 'top',
    photoTitles: ['Railay Beach', 'Phi Phi Islands'],
    fallbackPhotos: [
      'https://upload.wikimedia.org/wikipedia/commons/thumb/4/40/Railay_Beach_5.jpg/960px-Railay_Beach_5.jpg',
      'https://upload.wikimedia.org/wikipedia/commons/thumb/e/e7/KohPhiPhi.JPG/960px-KohPhiPhi.JPG',
    ],
  },
  {
    id: 'chiangmai',
    name: 'Chiang Mai',
    tagline: 'Mountain temples, night markets and cooking classes.',
    status: 'live',
    camera: { center: [98.955, 18.83], zoom: 11.4, pitch: 55, bearing: -10 },
    province: 'Chiang Mai',
    pin: [98.98, 18.79],
    photoTitles: ['Wat Phra That Doi Suthep', 'Chiang Mai', 'Wat Chedi Luang'],
    fallbackPhotos: [
      'https://upload.wikimedia.org/wikipedia/commons/thumb/1/18/Wat_Phra_That_Doi_Suthep_-_Chiang_Mai.jpg/1280px-Wat_Phra_That_Doi_Suthep_-_Chiang_Mai.jpg',
      'https://upload.wikimedia.org/wikipedia/commons/thumb/8/85/0020-%E0%B8%A7%E0%B8%B1%E0%B8%94%E0%B8%9E%E0%B8%A3%E0%B8%B0%E0%B8%AA%E0%B8%B4%E0%B8%87%E0%B8%AB%E0%B9%8C%E0%B8%A7%E0%B8%A3%E0%B8%A1%E0%B8%AB%E0%B8%B2%E0%B8%A7%E0%B8%B4%E0%B8%AB%E0%B8%B2%E0%B8%A3.jpg/1280px-0020-%E0%B8%A7%E0%B8%B1%E0%B8%94%E0%B8%9E%E0%B8%A3%E0%B8%B0%E0%B8%AA%E0%B8%B4%E0%B8%87%E0%B8%AB%E0%B9%8C%E0%B8%A7%E0%B8%A3%E0%B8%A1%E0%B8%AB%E0%B8%B2%E0%B8%A7%E0%B8%B4%E0%B8%AB%E0%B8%B2%E0%B8%A3.jpg',
      'https://upload.wikimedia.org/wikipedia/commons/thumb/c/cc/LN-Wat_Chediluang.png/1280px-LN-Wat_Chediluang.png',
    ],
  },
  ...ABROAD_REGIONS,
];

export const THAILAND_CAMERA = {
  center: [100.5, 12.4] as [number, number],
  zoom: 5.3,
  pitch: 40,
  bearing: 0,
};

/** Approximate a circle as a polygon ring (good enough for highlight areas). */
export function circlePolygon(center: [number, number], radiusKm: number, steps = 48): number[][] {
  const [lng, lat] = center;
  const ring: number[][] = [];
  const dLat = radiusKm / 110.574;
  const dLng = radiusKm / (111.32 * Math.cos((lat * Math.PI) / 180));
  for (let i = 0; i <= steps; i++) {
    const a = (i / steps) * Math.PI * 2;
    ring.push([lng + dLng * Math.cos(a), lat + dLat * Math.sin(a)]);
  }
  return ring;
}
