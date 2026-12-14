// Cannabis shops listed by the Sabai team (known to the team and open for a long time).
// Locations come from Mapbox's place data unless noted. These are shown in the
// "Licensed cannabis" tab next to any DTAM-checked clinics from Supabase.
// Unlisted shops (from general map search) are never shown.

import type { Place } from '../lib/places';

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
];
