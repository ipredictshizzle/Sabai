// Málaga & the Costa del Sol (Málaga city, Torremolinos, Benalmádena, Fuengirola, Marbella, Puerto Banús, Nerja):
// areas (level 1) and spots (level 2). Coordinates checked against Mapbox search.
// Cannabis clubs are private members' associations, not public venues: never listed here.

import { NO_CANNABIS, type Zone } from '../phuketZones';

export const MALAGA_TOWNS: Zone[] = [
  { id: 'mlg-centro', level: 'town', name: 'Málaga Old Town', emoji: '⛪', vibes: ['Picasso', 'Tapas', 'Marble streets'], blurb: 'Shiny marble Calle Larios, the cathedral, Picasso’s birthplace and tapas bars in every lane.', center: [-4.4205, 36.7205], radiusKm: 0.6, wiki: ['Málaga Cathedral', 'Calle Marqués de Larios', 'Museo Picasso Málaga'], categories: ['temples', 'food', 'nightlife', 'activities', 'viewpoints', 'fitness', 'rentals'], pinAnchor: 'left' },
  { id: 'mlg-alcazaba', level: 'town', name: 'Alcazaba & Gibralfaro', emoji: '🏰', vibes: ['Moorish', 'Roman', 'Views'], blurb: 'A Moorish palace-fortress above a Roman theatre, and the castle on the hill with the best view in town.', center: [-4.4135, 36.7222], radiusKm: 0.5, wiki: ['Alcazaba of Málaga', 'Gibralfaro Castle'], categories: ['temples', 'viewpoints', 'activities'], pinAnchor: 'top' },
  { id: 'mlg-malagueta', level: 'town', name: 'Port & Malagueta', emoji: '⛱️', vibes: ['City beach', 'Promenade', 'Art'], blurb: 'Muelle Uno’s palm-lined promenade, the Pompidou cube and La Malagueta, the city beach.', center: [-4.408, 36.718], radiusKm: 0.8, wiki: ['Port of Málaga'], categories: NO_CANNABIS, pinAnchor: 'bottom' },
  { id: 'mlg-pedregalejo', level: 'town', name: 'Pedregalejo & El Palo', emoji: '🐟', vibes: ['Espetos', 'Fishing village', 'Locals'], blurb: 'Old fishermen’s districts east of the centre: sardines grilled on the sand and relaxed beach bars.', center: [-4.372, 36.7222], radiusKm: 1.4, categories: ['beaches', 'food', 'nightlife', 'fitness'], pinAnchor: 'right' },
  { id: 'mlg-torremolinos', level: 'town', name: 'Torremolinos', emoji: '🌈', vibes: ['Seaside', 'LGBTQ+', 'Lively'], blurb: 'Classic resort with long beaches, the Carihuela’s fish restaurants and Spain’s oldest gay scene.', center: [-4.5005, 36.6205], radiusKm: 1.5, wiki: ['Torremolinos'], categories: NO_CANNABIS, pinAnchor: 'top' },
  { id: 'mlg-benalmadena', level: 'town', name: 'Benalmádena', emoji: '🚡', vibes: ['Marina', 'Cable car', 'Families'], blurb: 'Puerto Marina’s bars and boats, a cable car up the mountain and a Buddhist stupa above the coast.', center: [-4.535, 36.595], radiusKm: 2.0, wiki: ['Benalmádena', 'Benalmádena Stupa'], categories: NO_CANNABIS, pinAnchor: 'bottom' },
  { id: 'mlg-fuengirola', level: 'town', name: 'Fuengirola', emoji: '🦒', vibes: ['Family beaches', 'Zoo', 'Expat pubs'], blurb: 'Busy family resort: a long promenade, the Bioparc zoo and a Moorish castle by the river.', center: [-4.627, 36.537], radiusKm: 1.8, wiki: ['Fuengirola', 'Sohail Castle'], categories: NO_CANNABIS, pinAnchor: 'top' },
  { id: 'mlg-marbella', level: 'town', name: 'Marbella', emoji: '🌴', vibes: ['Glamour', 'Old town', 'Golden Mile'], blurb: 'A whitewashed old town full of flowers, a long seafront and the luxury hotels of the Golden Mile.', center: [-4.895, 36.509], radiusKm: 1.8, wiki: ['Marbella'], categories: NO_CANNABIS, pinAnchor: 'top' },
  { id: 'mlg-puerto-banus', level: 'town', name: 'Puerto Banús', emoji: '🛥️', vibes: ['Superyachts', 'Supercars', 'Clubs'], blurb: 'Superyachts, designer shops and late-night clubs; Ocean Club and the beach clubs next door.', center: [-4.954, 36.486], radiusKm: 1.0, wiki: ['Puerto Banús'], categories: NO_CANNABIS, pinAnchor: 'bottom' },
  { id: 'mlg-nerja', level: 'town', name: 'Nerja', emoji: '🌊', vibes: ['Cliffs', 'Caves', 'Coves'], blurb: 'White town on the cliffs at the eastern end of the coast: the Balcón de Europa, coves and giant caves.', center: [-3.873, 36.748], radiusKm: 1.6, wiki: ['Nerja', 'Caves of Nerja'], categories: NO_CANNABIS, pinAnchor: 'top' },
];

export const MALAGA_SPOTS: Zone[] = [
  // Málaga Old Town
  { id: 'mlg-cathedral', level: 'spot', townId: 'mlg-centro', name: 'Málaga Cathedral', blurb: '“La Manquita”, the one-armed lady: its second tower was never finished. Rooftop tours available.', center: [-4.4194, 36.7201], radiusKm: 0.15, wiki: ['Málaga Cathedral'], categories: ['temples', 'viewpoints'] },
  { id: 'mlg-calle-larios', level: 'spot', townId: 'mlg-centro', name: 'Calle Larios', blurb: 'The marble shopping street, famous for its Christmas light show.', center: [-4.4216, 36.7194], radiusKm: 0.2, wiki: ['Calle Marqués de Larios'], categories: ['activities', 'food', 'nightlife'] },
  { id: 'mlg-picasso', level: 'spot', townId: 'mlg-centro', name: 'Picasso Museum', blurb: 'More than 200 Picasso works in a Renaissance palace, near the house where he was born.', center: [-4.4184, 36.7217], radiusKm: 0.15, wiki: ['Museo Picasso Málaga'], categories: ['temples', 'activities'] },
  { id: 'mlg-atarazanas', level: 'spot', townId: 'mlg-centro', name: 'Atarazanas Market', blurb: 'The central market under a Moorish gate: fresh fish, olives and tapas counters. Mornings only.', center: [-4.4241, 36.7184], radiusKm: 0.1, categories: ['food', 'activities'] },
  // Alcazaba & Gibralfaro
  { id: 'mlg-alcazaba-fortress', level: 'spot', townId: 'mlg-alcazaba', name: 'Alcazaba', blurb: 'Courtyards, fountains and walls from the 11th century. Free on Sunday afternoons.', center: [-4.4157, 36.7212], radiusKm: 0.15, wiki: ['Alcazaba of Málaga'], categories: ['temples', 'viewpoints'] },
  { id: 'mlg-gibralfaro', level: 'spot', townId: 'mlg-alcazaba', name: 'Gibralfaro Castle', blurb: 'Hilltop castle walls with the view over the bull ring, port and coast. Steep walk or bus 35.', center: [-4.411, 36.7235], radiusKm: 0.2, wiki: ['Gibralfaro Castle'], categories: ['viewpoints', 'temples'] },
  { id: 'mlg-roman-theatre', level: 'spot', townId: 'mlg-alcazaba', name: 'Roman Theatre', blurb: 'A 1st-century theatre at the foot of the Alcazaba, free to visit.', center: [-4.4169, 36.7213], radiusKm: 0.1, categories: ['temples'] },
  // Port & Malagueta
  { id: 'mlg-muelle-uno', level: 'spot', townId: 'mlg-malagueta', name: 'Muelle Uno', blurb: 'Harbour promenade of restaurants, shops and the lighthouse, under the Gibralfaro hill.', center: [-4.4131, 36.7174], radiusKm: 0.3, categories: ['food', 'activities', 'nightlife', 'viewpoints'] },
  { id: 'mlg-pompidou', level: 'spot', townId: 'mlg-malagueta', name: 'Centre Pompidou Málaga', blurb: 'The colourful glass cube on the quay, with modern art from Paris below.', center: [-4.4125, 36.719], radiusKm: 0.1, categories: ['temples', 'activities'] },
  { id: 'mlg-malagueta-beach', level: 'spot', townId: 'mlg-malagueta', name: 'La Malagueta Beach', blurb: 'The city beach, ten minutes’ walk from the cathedral, with chiringuitos and the big MÁLAGA letters.', center: [-4.4025, 36.7193], radiusKm: 0.4, wiki: ['Port of Málaga'], categories: ['beaches', 'food', 'fitness'] },
  // Pedregalejo & El Palo
  { id: 'mlg-pedregalejo-beach', level: 'spot', townId: 'mlg-pedregalejo', name: 'Pedregalejo Beach', blurb: 'Small sheltered beaches with a promenade of fish restaurants and bars.', center: [-4.3745, 36.7215], radiusKm: 0.5, categories: ['beaches', 'food', 'nightlife'] },
  { id: 'mlg-el-palo', level: 'spot', townId: 'mlg-pedregalejo', name: 'El Palo', blurb: 'Working fishing district with El Tintero, where waiters shout the dishes as they walk past.', center: [-4.3601, 36.7211], radiusKm: 0.5, categories: ['food', 'beaches'] },
  // Torremolinos
  { id: 'mlg-carihuela', level: 'spot', townId: 'mlg-torremolinos', name: 'La Carihuela', blurb: 'The old fishing quarter: a beachfront row of fried-fish restaurants.', center: [-4.5009, 36.614], radiusKm: 0.5, categories: ['beaches', 'food'] },
  { id: 'mlg-san-miguel', level: 'spot', townId: 'mlg-torremolinos', name: 'Calle San Miguel', blurb: 'Pedestrian shopping street running down to the sea.', center: [-4.4981, 36.6229], radiusKm: 0.2, categories: ['activities', 'food'] },
  { id: 'mlg-nogalera', level: 'spot', townId: 'mlg-torremolinos', name: 'La Nogalera', blurb: 'Square of gay bars and clubs that has led Spain’s LGBTQ+ scene since the 1960s.', center: [-4.4992, 36.6226], radiusKm: 0.15, categories: ['nightlife'] },
  // Benalmádena
  { id: 'mlg-puerto-marina', level: 'spot', townId: 'mlg-benalmadena', name: 'Puerto Marina', blurb: 'Fairy-tale marina buildings, bars, boat trips and the Sea Life aquarium.', center: [-4.5123, 36.598], radiusKm: 0.35, categories: ['nightlife', 'food', 'activities'] },
  { id: 'mlg-teleferico', level: 'spot', townId: 'mlg-benalmadena', name: 'Benalmádena Cable Car', blurb: 'Up Monte Calamorro for views to Gibraltar and Africa on clear days, with hiking trails at the top.', center: [-4.5407, 36.5982], radiusKm: 0.3, categories: ['viewpoints', 'activities', 'fitness'] },
  { id: 'mlg-stupa', level: 'spot', townId: 'mlg-benalmadena', name: 'Benalmádena Stupa', blurb: 'The largest Buddhist stupa in Western Europe, on a hill above the coast. Free.', center: [-4.5812, 36.5882], radiusKm: 0.2, wiki: ['Benalmádena Stupa'], categories: ['temples', 'viewpoints'] },
  // Fuengirola
  { id: 'mlg-bioparc', level: 'spot', townId: 'mlg-fuengirola', name: 'Bioparc Fuengirola', blurb: 'A zoo built as natural habitats, in the middle of town.', center: [-4.6278, 36.5368], radiusKm: 0.2, categories: ['activities'] },
  { id: 'mlg-sohail', level: 'spot', townId: 'mlg-fuengirola', name: 'Sohail Castle', blurb: 'Moorish castle on a hill by the river mouth; concerts in summer.', center: [-4.6289, 36.5253], radiusKm: 0.2, wiki: ['Sohail Castle'], categories: ['temples', 'viewpoints'] },
  // Marbella
  { id: 'mlg-old-town-marbella', level: 'spot', townId: 'mlg-marbella', name: 'Marbella Old Town', blurb: 'Whitewashed lanes and pots of flowers around Plaza de los Naranjos.', center: [-4.885, 36.5102], radiusKm: 0.3, wiki: ['Plaza de los Naranjos'], categories: ['temples', 'food', 'nightlife', 'activities'] },
  { id: 'mlg-venus', level: 'spot', townId: 'mlg-marbella', name: 'Playa de la Venus', blurb: 'Central beach below the old town, on the seafront promenade.', center: [-4.8845, 36.5075], radiusKm: 0.3, categories: ['beaches', 'food'] },
  { id: 'mlg-golden-mile', level: 'spot', townId: 'mlg-marbella', name: 'Golden Mile', blurb: 'The strip of luxury hotels and beach clubs like Puente Romano and Marbella Club.', center: [-4.92, 36.5045], radiusKm: 0.8, categories: ['nightlife', 'food', 'beaches', 'fitness'] },
  // Puerto Banús
  { id: 'mlg-banus-marina', level: 'spot', townId: 'mlg-puerto-banus', name: 'Puerto Banús Marina', blurb: 'Superyachts, designer boutiques and bars that stay open until dawn.', center: [-4.9547, 36.4861], radiusKm: 0.35, wiki: ['Puerto Banús'], categories: ['nightlife', 'food', 'activities'] },
  { id: 'mlg-ocean-club', level: 'spot', townId: 'mlg-puerto-banus', name: 'Ocean Club', blurb: 'Glamorous beach club with a huge pool and champagne parties. Book a bed ahead.', center: [-4.959, 36.4854], radiusKm: 0.15, categories: ['nightlife', 'beaches'] },
  // Nerja
  { id: 'mlg-balcon', level: 'spot', townId: 'mlg-nerja', name: 'Balcón de Europa', blurb: 'Palm-lined clifftop terrace with sea views and little beaches below.', center: [-3.8754, 36.7442], radiusKm: 0.2, categories: ['viewpoints', 'food'] },
  { id: 'mlg-nerja-caves', level: 'spot', townId: 'mlg-nerja', name: 'Caves of Nerja', blurb: 'Huge caverns with one of the world’s largest stalactite columns. Book a time slot.', center: [-3.8449, 36.762], radiusKm: 0.3, wiki: ['Caves of Nerja'], categories: ['activities', 'temples'] },
  { id: 'mlg-burriana', level: 'spot', townId: 'mlg-nerja', name: 'Burriana Beach', blurb: 'Nerja’s best beach, with Ayo’s famous paella cooked over fire.', center: [-3.8664, 36.7504], radiusKm: 0.4, categories: ['beaches', 'food', 'activities'] },
];

export const MALAGA_ZONES: Zone[] = [...MALAGA_TOWNS, ...MALAGA_SPOTS];
