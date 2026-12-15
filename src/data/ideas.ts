// Things to do in Phuket with typical prices, for the ☰ Filters menu.
// Prices are rough guides in Thai baht per person (check before you go) and
// should be reviewed every few months. `price: null` = varies too much to say.

import type { Category } from './phuketZones';
import { formatMoney } from '../lib/land';
import { t } from '../i18n';

export type WhatId =
  | 'party' | 'beach' | 'temples' | 'bike' | 'food' | 'muaythai' | 'sunsets' | 'trips' | 'chill' | 'events' | 'cannabis'
  // Used mostly outside Thailand (UK, Poland):
  | 'football' | 'museums' | 'hiking' | 'markets';

export const WHATS: { id: WhatId; label: string }[] = [
  { id: 'party', label: '🎉 Party' },
  { id: 'beach', label: '🏖️ Beach' },
  { id: 'temples', label: '🛕 Temples' },
  { id: 'bike', label: '🛵 Rent a bike' },
  { id: 'food', label: '🍜 Food' },
  { id: 'muaythai', label: '🥊 Muay Thai' },
  { id: 'sunsets', label: '🌅 Sunsets & views' },
  { id: 'trips', label: '🚤 Boat trips & tours' },
  { id: 'chill', label: '💆 Massage & chill' },
  { id: 'football', label: '⚽ Football' },
  { id: 'museums', label: '🏛️ Museums' },
  { id: 'hiking', label: '🥾 Hiking' },
  { id: 'markets', label: '🛍️ Markets & shopping' },
  { id: 'events', label: '🎟️ Big events' },
  { id: 'cannabis', label: '🌿 Licensed cannabis' },
];

export type BudgetId = 'any' | 'free' | 'low' | 'mid' | 'high' | 'top';

/** Budget bands in baht: [from, to]. */
export const BUDGETS: { id: BudgetId; label: string; range: [number, number] }[] = [
  { id: 'any', label: 'Any budget', range: [0, Infinity] },
  { id: 'free', label: 'Free', range: [0, 0] },
  { id: 'low', label: 'Under ฿500', range: [1, 500] },
  { id: 'mid', label: '฿500 – 1,500', range: [500, 1500] },
  { id: 'high', label: '฿1,500 – 3,500', range: [1500, 3500] },
  { id: 'top', label: '฿3,500+', range: [3500, Infinity] },
];

export interface Idea {
  id: string;
  emoji: string;
  name: string;
  what: WhatId;
  /** Town or spot id from phuketZones. */
  zone: string;
  /** Map category to open there. */
  category: Category;
  /** Typical price per person in baht [from, to]; [0, 0] = free. */
  price: [number, number] | null;
  /** Shown after the price, e.g. "a day". */
  per?: string;
  note: string;
}

export const IDEAS: Idea[] = [
  // Party
  { id: 'bangla', emoji: '🎉', name: 'Night out on Bangla Road', what: 'party', zone: 'bangla-road', category: 'nightlife', price: [0, 500], note: 'Free to walk; drinks from about ฿100.' },
  { id: 'club', emoji: '🪩', name: 'Big club night in Patong', what: 'party', zone: 'bangla-road', category: 'nightlife', price: [300, 1000], note: 'Entry often includes a drink. Gets going after midnight.' },
  { id: 'beach-club', emoji: '🏝️', name: 'Beach club day', what: 'party', zone: 'bang-tao-beach', category: 'nightlife', price: [1000, 3500], note: 'Day beds usually have a minimum spend. Book at weekends.' },
  { id: 'sunset-bar', emoji: '🍹', name: 'Sunset drinks on the beach', what: 'party', zone: 'kamala-beach', category: 'nightlife', price: [150, 600], note: 'Bean bags on the sand at Kamala and Kata.' },
  // Beach
  { id: 'kata-day', emoji: '🏖️', name: 'Beach day at Kata', what: 'beach', zone: 'kata-beach', category: 'beaches', price: [0, 200], note: 'Free. Sunbed and umbrella about ฿100–200.' },
  { id: 'nai-harn', emoji: '🏊', name: 'Swim at Nai Harn + lake walk', what: 'beach', zone: 'nai-harn', category: 'beaches', price: [0, 0], note: 'Locals’ favourite beach. Watch for red flags in rainy season.' },
  { id: 'surin', emoji: '🌴', name: 'Surin Beach', what: 'beach', zone: 'surin-beach', category: 'beaches', price: [0, 0], note: 'Small, pretty bay with beach restaurants.' },
  { id: 'kata-noi', emoji: '🐚', name: 'Quiet cove at Kata Noi', what: 'beach', zone: 'kata-noi', category: 'beaches', price: [0, 0], note: 'Calmer and less busy than the big beaches.' },
  // Temples
  { id: 'wat-chalong', emoji: '🛕', name: 'Wat Chalong', what: 'temples', zone: 'wat-chalong', category: 'temples', price: [0, 0], note: 'Free (donations welcome). Cover shoulders and knees.' },
  { id: 'big-buddha', emoji: '🙏', name: 'Big Buddha', what: 'temples', zone: 'big-buddha', category: 'temples', price: [0, 0], note: 'Free, donations welcome. Sarongs to borrow at the top.' },
  { id: 'old-town-shrines', emoji: '🏮', name: 'Old Town shrines walk', what: 'temples', zone: 'old-town', category: 'temples', price: [0, 0], note: 'Colourful Chinese shrines between the cafés.' },
  // Rent a bike
  { id: 'scooter', emoji: '🛵', name: 'Rent a scooter', what: 'bike', zone: 'patong', category: 'rentals', price: [200, 350], per: 'a day', note: 'You need a motorbike licence and a helmet. Cheaper by the week.' },
  { id: 'big-bike', emoji: '🏍️', name: 'Rent a big bike', what: 'bike', zone: 'chalong', category: 'rentals', price: [800, 2000], per: 'a day', note: 'Full motorbike licence needed. Check the insurance.' },
  { id: 'car', emoji: '🚗', name: 'Rent a car', what: 'bike', zone: 'phuket-town', category: 'rentals', price: [800, 1500], per: 'a day', note: 'Driving licence plus International Driving Permit.' },
  // Food
  { id: 'night-market', emoji: '🍢', name: 'Naka Weekend Market', what: 'food', zone: 'weekend-market', category: 'food', price: [50, 300], note: 'Saturday and Sunday evenings. Street food from about ฿40.' },
  { id: 'seafood', emoji: '🦐', name: 'Rawai seafood market', what: 'food', zone: 'rawai', category: 'food', price: [300, 1000], note: 'Pick your seafood, a restaurant next door cooks it.' },
  { id: 'old-town-cafes', emoji: '☕', name: 'Old Town cafés', what: 'food', zone: 'old-town', category: 'food', price: [80, 300], note: 'Sunday walking street on Thalang Road too.' },
  { id: 'local-food', emoji: '🍜', name: 'Local Thai food', what: 'food', zone: 'phuket-town', category: 'food', price: [50, 150], note: 'Noodle soups and rice dishes from about ฿60.' },
  // Muay Thai
  { id: 'mt-class', emoji: '🥊', name: 'Muay Thai class', what: 'muaythai', zone: 'fitness-street', category: 'fitness', price: [400, 800], note: 'Drop-in group class. Weekly passes are better value.' },
  { id: 'fight-night', emoji: '🏟️', name: 'Watch a fight night', what: 'muaythai', zone: 'bangla-road', category: 'fitness', price: [1500, 2000], note: 'Bangla Boxing Stadium: about ฿1,500 for a stadium seat, ฿1,900–2,000 ringside.' },
  // Sunsets & views
  { id: 'promthep', emoji: '🌅', name: 'Sunset at Promthep Cape', what: 'sunsets', zone: 'rawai', category: 'viewpoints', price: [0, 0], note: 'Get there 30 minutes early, it gets busy.' },
  { id: 'khao-rang', emoji: '🌇', name: 'Khao Rang viewpoint', what: 'sunsets', zone: 'khao-rang', category: 'viewpoints', price: [0, 0], note: 'View over Phuket Town, with restaurants on the hill.' },
  { id: 'kathu-falls', emoji: '💦', name: 'Kathu Waterfall walk', what: 'sunsets', zone: 'kathu-waterfall', category: 'viewpoints', price: [0, 0], note: 'Short jungle walk. Best in rainy season.' },
  // Trips & tours
  { id: 'phi-phi', emoji: '🚤', name: 'Phi Phi islands speedboat trip', what: 'trips', zone: 'chalong', category: 'activities', price: [1500, 3500], note: 'Full day from the pier, often with hotel pickup. National park fee (฿400) extra.' },
  { id: 'snorkel', emoji: '🤿', name: 'Snorkelling trip', what: 'trips', zone: 'chalong', category: 'activities', price: [1000, 2500], note: 'Coral and Racha islands are the closest.' },
  { id: 'phang-nga', emoji: '🛶', name: 'Phang Nga Bay & James Bond Island', what: 'trips', zone: 'chalong', category: 'activities', price: [1500, 3500], note: 'Limestone cliffs and sea-cave kayaking. National park fee (฿300) often extra.' },
  { id: 'dive', emoji: '🐠', name: 'Scuba diving day', what: 'trips', zone: 'chalong', category: 'activities', price: [3500, 5000], note: 'Two or three dives, gear included.' },
  { id: 'elephants', emoji: '🐘', name: 'Ethical elephant sanctuary', what: 'trips', zone: 'thalang', category: 'activities', price: [2500, 3500], note: 'Choose a no-riding sanctuary. Phuket Elephant Sanctuary’s half day is from ฿3,000.' },
  // Markets, museums & hikes
  { id: 'pk-lard-yai', emoji: '🏮', name: 'Sunday walking street (Lard Yai)', what: 'markets', zone: 'old-town', category: 'food', price: [0, 300], note: 'Thalang Road, Sunday from about 4 pm: street food, crafts and music.' },
  { id: 'pk-thai-hua', emoji: '🏛️', name: 'Thai Hua Museum', what: 'museums', zone: 'old-town', category: 'activities', price: [200, 200], note: '฿200 for foreigners. Old Chinese school telling Phuket’s tin-mining and Peranakan story.' },
  { id: 'pk-bang-pae', emoji: '🥾', name: 'Khao Phra Thaeo jungle walk', what: 'hiking', zone: 'thalang', category: 'activities', price: [200, 200], note: 'National park fee ฿200 for foreigners. Walk to Bang Pae or Ton Sai waterfall; the Gibbon Project is by Bang Pae.' },
  { id: 'pk-black-rock', emoji: '⛰️', name: 'Black Rock Viewpoint hike', what: 'hiking', zone: 'nai-harn', category: 'viewpoints', price: [0, 0], note: 'Steep 30–40 minute climb above Nai Harn. Go early or for sunset; bring water.' },
  // Massage & chill
  { id: 'massage', emoji: '💆', name: 'Thai massage (1 hour)', what: 'chill', zone: 'patong', category: 'activities', price: [300, 500], note: 'Foot massage is usually a bit cheaper.' },
  { id: 'mall', emoji: '🛍️', name: 'Mall, cinema and food court', what: 'chill', zone: 'central-floresta', category: 'activities', price: [100, 500], note: 'Good on a rainy day.' },
  // Cannabis (licensed only)
  { id: 'cannabis', emoji: '🌿', name: 'Licensed cannabis shops', what: 'cannabis', zone: 'rawai', category: 'medical-cannabis', price: null, note: 'Licensed shops only. Thai rules need a medical certificate or prescription to buy (ask the shop). Never take it out of Thailand.' },
];

/** Does an idea's price fit a budget band? Ideas with no price only show under "Any budget". */
export function fitsBudget(price: Idea['price'], budget: BudgetId) {
  if (budget === 'any') return true;
  if (!price) return false;
  if (budget === 'free') return price[1] === 0;
  const [lo, hi] = BUDGETS.find((b) => b.id === budget)!.range;
  return price[1] >= lo && price[0] <= hi && price[1] > 0;
}

export function priceLabel(i: Idea) {
  if (!i.price) return t('Prices vary');
  const [a, b] = i.price;
  if (b === 0) return t('Free');
  const f = formatMoney;
  const base = a === 0 ? t('Free – {price}', { price: f(b) }) : a === b ? f(a) : `${f(a)} – ${f(b)}`;
  return i.per ? `${base} ${t(i.per)}` : base;
}
