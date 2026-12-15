// Koh Samui: towns (level 1) and spots (level 2). Coordinates checked against Mapbox search.
// Licensed cannabis only for shops Sabai has verified (Big Buddha/Bangrak).

import { CITY_NO_BEACH, NO_CANNABIS, type Zone } from '../phuketZones';

export const SAMUI_TOWNS: Zone[] = [
  { id: 'chaweng', level: 'town', name: 'Chaweng', emoji: '🎉', vibes: ['Party', 'Long beach', 'Shopping'], blurb: 'Samui’s busiest beach: bars, clubs, beach parties, restaurants and the big mall.', center: [100.058, 9.531], radiusKm: 1.9, wiki: ['Chaweng Beach', 'Ko Samui'], categories: NO_CANNABIS, pinAnchor: 'left' },
  { id: 'lamai', level: 'town', name: 'Lamai', emoji: '🏖️', vibes: ['Beach', 'Relaxed', 'Muay Thai'], blurb: 'Second-biggest beach: calmer than Chaweng, with gyms, bars and the famous rocks.', center: [100.046, 9.466], radiusKm: 1.6, wiki: ['Lamai Beach'], categories: NO_CANNABIS, pinAnchor: 'left' },
  { id: 'bophut', level: 'town', name: 'Bophut', emoji: '🏮', vibes: ['Fisherman’s Village', 'Foodie', 'Sunsets'], blurb: 'Fisherman’s Village: old wooden shophouses, the Friday walking street and beach restaurants.', center: [100.03, 9.558], radiusKm: 1.4, wiki: ['Bophut'], categories: NO_CANNABIS },
  { id: 'big-buddha-samui', level: 'town', name: 'Big Buddha', emoji: '🙏', vibes: ['Temples', 'Airport side', 'Boats'], blurb: 'The north-east corner: the Big Buddha, Wat Plai Laem and boats to Koh Phangan.', center: [100.064, 9.572], radiusKm: 1.1, wiki: ['Wat Phra Yai'], categories: [...NO_CANNABIS, 'medical-cannabis'], pinAnchor: 'right' },
  { id: 'choeng-mon', level: 'town', name: 'Choeng Mon', emoji: '🐚', vibes: ['Calm bay', 'Families', 'Snorkelling'], blurb: 'Quiet, pretty bay in the north-east with calm water.', center: [100.08, 9.572], radiusKm: 0.8, wiki: ['Choeng Mon'], categories: ['beaches', 'food', 'activities', 'rentals'], pinAnchor: 'left' },
  { id: 'maenam', level: 'town', name: 'Maenam', emoji: '🌴', vibes: ['Quiet', 'Long beach', 'Local'], blurb: 'Long, quiet north-coast beach with a local Thursday walking street.', center: [99.997, 9.571], radiusKm: 1.8, wiki: ['Mae Nam'], categories: NO_CANNABIS },
  { id: 'nathon', level: 'town', name: 'Nathon', emoji: '⛴️', vibes: ['Ferry port', 'Local town', 'Markets'], blurb: 'The island’s main town and ferry port: markets, cheap food and sunsets.', center: [99.937, 9.534], radiusKm: 1.2, wiki: ['Nathon'], categories: CITY_NO_BEACH },
  { id: 'lipa-noi', level: 'town', name: 'Lipa Noi', emoji: '🌅', vibes: ['Sunsets', 'Shallow water', 'Peaceful'], blurb: 'West-coast beach with calm, shallow water and the best sunsets on Samui.', center: [99.934, 9.498], radiusKm: 1.3, wiki: ['Ko Samui'], categories: ['beaches', 'food', 'viewpoints', 'rentals'], pinAnchor: 'right' },
  { id: 'na-muang', level: 'town', name: 'Na Muang', emoji: '💦', vibes: ['Waterfalls', 'Jungle', 'Viewpoints'], blurb: 'Green inland hills: Na Muang waterfalls and the Secret Buddha Garden.', center: [99.988, 9.48], radiusKm: 2.0, wiki: ['Na Muang Waterfall'], categories: ['viewpoints', 'activities', 'food', 'temples'] },
];

export const SAMUI_SPOTS: Zone[] = [
  { id: 'chaweng-beach', level: 'spot', townId: 'chaweng', name: 'Chaweng Beach', blurb: 'White sand, beach clubs and fire shows at night.', center: [100.0606, 9.5297], radiusKm: 0.9, wiki: ['Chaweng Beach'], categories: ['beaches', 'nightlife', 'food', 'activities'] },
  { id: 'green-mango', level: 'spot', townId: 'chaweng', name: 'Soi Green Mango', blurb: 'Chaweng’s club street: the late-night party strip.', center: [100.059, 9.535], radiusKm: 0.25, categories: ['nightlife', 'food'] },
  { id: 'central-samui', level: 'spot', townId: 'chaweng', name: 'Central Samui', blurb: 'The island’s big mall: food court, cinema and shops.', center: [100.0611, 9.5322], radiusKm: 0.25, categories: ['food', 'activities'] },
  { id: 'lamai-beach', level: 'spot', townId: 'lamai', name: 'Lamai Beach', blurb: 'Wide, relaxed beach with bars and restaurants behind it.', center: [100.0497, 9.4683], radiusKm: 0.8, wiki: ['Lamai Beach'], categories: ['beaches', 'food', 'nightlife', 'fitness'] },
  { id: 'hin-ta-hin-yai', level: 'spot', townId: 'lamai', name: 'Hin Ta & Hin Yai', blurb: 'The famous Grandfather and Grandmother rocks at the south end of Lamai.', center: [100.0478, 9.4508], radiusKm: 0.25, wiki: ['Hin Ta and Hin Yai'], categories: ['viewpoints', 'food'] },
  { id: 'lad-koh-viewpoint', level: 'spot', townId: 'lamai', name: 'Lad Koh Viewpoint', blurb: 'Roadside lookout between Chaweng and Lamai.', center: [100.06, 9.499], radiusKm: 0.2, categories: ['viewpoints'] },
  { id: 'silver-beach', level: 'spot', townId: 'lamai', name: 'Silver Beach', blurb: 'Small, clear-water cove with snorkelling, between Chaweng and Lamai.', center: [100.0663, 9.4777], radiusKm: 0.25, categories: ['beaches', 'food'] },
  { id: 'fishermans-village', level: 'spot', townId: 'bophut', name: 'Fisherman’s Village', blurb: 'Old wooden shophouses, restaurants and the Friday night walking street.', center: [100.0305, 9.5603], radiusKm: 0.5, wiki: ['Bophut'], categories: ['food', 'nightlife', 'activities', 'beaches'] },
  { id: 'samui-big-buddha', level: 'spot', townId: 'big-buddha-samui', name: 'Big Buddha (Wat Phra Yai)', blurb: '12 m golden Buddha on a small island joined by a causeway.', center: [100.0606, 9.5708], radiusKm: 0.3, wiki: ['Wat Phra Yai'], categories: ['temples', 'viewpoints', 'food'] },
  { id: 'wat-plai-laem', level: 'spot', townId: 'big-buddha-samui', name: 'Wat Plai Laem', blurb: 'Colourful lake temple with an 18-armed Guanyin statue.', center: [100.0671, 9.5713], radiusKm: 0.25, wiki: ['Wat Plai Laem'], categories: ['temples'] },
  { id: 'choeng-mon-beach', level: 'spot', townId: 'choeng-mon', name: 'Choeng Mon Beach', blurb: 'Calm horseshoe bay, good for swimming.', center: [100.0825, 9.5722], radiusKm: 0.45, categories: ['beaches', 'food'] },
  { id: 'maenam-beach', level: 'spot', townId: 'maenam', name: 'Maenam Beach', blurb: 'Long, quiet beach with views of Koh Phangan.', center: [99.998, 9.573], radiusKm: 0.9, categories: ['beaches', 'food'] },
  { id: 'nathon-pier', level: 'spot', townId: 'nathon', name: 'Nathon Pier', blurb: 'Ferries to the mainland, plus the evening food market nearby.', center: [99.9343, 9.5363], radiusKm: 0.3, categories: ['food', 'activities'] },
  { id: 'lipa-noi-beach', level: 'spot', townId: 'lipa-noi', name: 'Lipa Noi Beach', blurb: 'Shallow, calm water and big sunsets.', center: [99.9344, 9.5007], radiusKm: 0.6, categories: ['beaches', 'food', 'viewpoints'] },
  { id: 'na-muang-waterfall', level: 'spot', townId: 'na-muang', name: 'Na Muang Waterfall', blurb: 'Two waterfalls with swimming pools; number 2 is a jungle walk up.', center: [99.983, 9.4705], radiusKm: 0.5, wiki: ['Na Muang Waterfall'], categories: ['viewpoints', 'activities'] },
  { id: 'secret-buddha-garden', level: 'spot', townId: 'na-muang', name: 'Secret Buddha Garden', blurb: 'Hilltop garden of statues in the jungle. Steep road: 4x4 or a tour.', center: [99.9955, 9.5005], radiusKm: 0.3, categories: ['viewpoints', 'temples'] },
];

export const SAMUI_ZONES: Zone[] = [...SAMUI_TOWNS, ...SAMUI_SPOTS];
