// Cannabis shops listed by the Sabai team (known to the team and open for a long time).
// Locations come from Mapbox's place data unless noted. These are shown in the
// "Licensed cannabis" tab next to any DTAM-checked clinics from Supabase.
// Only in countries where buying is legal or tolerated (Thailand, Netherlands, California).
// Unlisted shops (from general map search) are never shown.

import type { Place } from '../lib/places';
import type { Photo } from '../lib/photos';

/** A shop-front photo sent by the Sabai team (public/photos/places/<file>.webp). */
const front = (file: string, name: string): Photo[] => [
  { src: `${import.meta.env.BASE_URL}photos/places/${file}.webp`, caption: `${name} entrance`, credit: 'Sabai' },
];

export interface ListedShop extends Omit<Place, 'category' | 'source'> {
  /** Towns whose panel lists this shop. */
  towns: string[];
}

export const LISTED_CANNABIS_SHOPS: ListedShop[] = [
  {
    id: 'sabai-shop:growland',
    name: 'GrowLand',
    kind: 'cannabis dispensary & grow shop',
    lng: 98.33262714,
    lat: 7.82306045,
    address: '82/26 Rawai, Mueang Phuket, Phuket 83130',
    phone: '+66917403276',
    website: 'https://growland.asia/',
    photos: front('growland', 'GrowLand'),
    towns: ['rawai', 'chalong'],
  },
  {
    id: 'sabai-shop:the-plug',
    name: 'The Plug Phuket',
    kind: 'cannabis coffeeshop & lounge',
    lng: 98.32024546,
    lat: 7.79223778,
    address: '69/97 Moo 1, Rawai, Mueang Phuket, Phuket 83130',
    phone: '+66805316879',
    website: 'https://www.theplug-official.com/',
    towns: ['rawai', 'nai-harn'],
  },
  {
    // Location from a directory listing (ganja.com): confirm with the shop's Google Maps pin.
    id: 'sabai-shop:drewissharing',
    name: 'Drewissharing Coffeeshop Phuket',
    kind: 'cannabis coffeeshop & lounge',
    lng: 98.29875,
    lat: 7.89478,
    address: '143 Rat-U-Thit 200 Pi Rd, Patong, Kathu, Phuket 83150',
    phone: '+66627458941',
    towns: ['patong'],
  },
  {
    // Pin from the shop's own Google Maps location (sent by the Sabai team).
    id: 'sabai-shop:cali-kingz',
    name: 'Cali Kingz',
    kind: 'cannabis club',
    lng: 98.3386753,
    lat: 7.8224841,
    photos: front('cali-kingz', 'Cali Kingz'),
    towns: ['chalong', 'rawai'],
  },
  {
    // Pin from the shop's own Google Maps location (sent by the Sabai team).
    id: 'sabai-shop:cali-kingz-rawai',
    name: 'Cali Kingz Rawai',
    kind: 'cannabis shop',
    lng: 98.3203659,
    lat: 7.7923239,
    towns: ['rawai', 'nai-harn'],
  },
  // ── Thailand: Bangkok & Koh Samui ──
  {
    id: 'sabai-shop:cookies-bangkok',
    name: 'Cookies Bangkok',
    kind: 'licensed cannabis shop',
    lng: 100.5491,
    lat: 13.7374,
    address: 'Soi Ruam Rudi, Lumphini, Pathum Wan, Bangkok 10330',
    website: 'https://cookies.co/',
    towns: ['siam', 'sukhumvit'],
  },
  {
    // Exact pin from the shop's Google Maps listing (sent by the Sabai team).
    id: 'sabai-shop:living-room-samui',
    name: 'Living Room Cannabis Samui',
    kind: 'licensed cannabis shop',
    lng: 100.0433878,
    lat: 9.5596553,
    address: 'Angel Plaza, 67/17 Bangrak, Ko Samui, Surat Thani 84320',
    towns: ['big-buddha-samui'],
  },

  // ── Netherlands: Amsterdam coffeeshops ──
  { id: 'sabai-shop:the-plug-amsterdam', name: 'The Plug Utopia', kind: 'coffeeshop', lng: 4.8916, lat: 52.3751, address: 'Nieuwezijds Voorburgwal 132, 1012 SH Amsterdam', towns: ['ams-centrum'] },
  { id: 'sabai-shop:family-first-amsterdam', name: 'Family First', kind: 'coffeeshop', lng: 4.8954, lat: 52.3669, address: 'Amstel 36, 1017 AB Amsterdam (by Rembrandtplein)', towns: ['ams-canal-ring', 'ams-centrum'] },
  { id: 'sabai-shop:tyson-amsterdam', name: 'Coffeeshop Tyson 2.0', kind: 'coffeeshop', lng: 4.8891, lat: 52.3715, address: 'Spuistraat 222, 1012 VT Amsterdam', phone: '+31207713140', towns: ['ams-centrum', 'ams-canal-ring'] },
  { id: 'sabai-shop:boerejongens-centre', name: 'Boerejongens Centre', kind: 'coffeeshop', lng: 4.898, lat: 52.3649, address: 'Utrechtsestraat 21, 1017 VH Amsterdam', website: 'https://www.boerejongens.com/', towns: ['ams-canal-ring'] },
  { id: 'sabai-shop:grey-area', name: 'Grey Area', kind: 'coffeeshop', lng: 4.8889, lat: 52.3747, address: 'Oude Leliestraat 2, 1015 AW Amsterdam', towns: ['ams-jordaan', 'ams-canal-ring'] },
  { id: 'sabai-shop:barneys', name: 'Barney’s Coffeeshop', kind: 'coffeeshop', lng: 4.8909, lat: 52.3807, address: 'Haarlemmerstraat 102, 1013 EW Amsterdam', towns: ['ams-jordaan', 'ams-centrum'] },
  { id: 'sabai-shop:bulldog-first', name: 'The Bulldog The First', kind: 'coffeeshop', lng: 4.8977, lat: 52.3737, address: 'Oudezijds Voorburgwal 90, 1012 GG Amsterdam', website: 'https://www.thebulldog.com/', towns: ['ams-centrum'] },
  { id: 'sabai-shop:dampkring', name: 'Dampkring', kind: 'coffeeshop', lng: 4.8905, lat: 52.3677, address: 'Handboogstraat 29, 1012 XM Amsterdam', towns: ['ams-canal-ring'] },

  // ── USA: Los Angeles (state-licensed dispensaries) ──
  { id: 'sabai-shop:off-the-charts-weho', name: 'Off The Charts West Hollywood', kind: 'licensed dispensary', lng: -118.3751, lat: 34.0899, address: '8448 Santa Monica Blvd, West Hollywood, CA 90069', towns: ['la-west-hollywood'] },
  { id: 'sabai-shop:the-woods-weho', name: 'The Woods', kind: 'licensed dispensary & lounge', lng: -118.3858, lat: 34.0829, address: '8873 Santa Monica Blvd, West Hollywood, CA 90069', towns: ['la-west-hollywood'] },
  { id: 'sabai-shop:stiiizy-dtla', name: 'STIIIZY DTLA', kind: 'licensed dispensary', lng: -118.232, lat: 34.0522, address: 'Downtown Los Angeles, CA 90012', towns: ['la-downtown'] },
];
