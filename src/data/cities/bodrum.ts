// Bodrum peninsula: the old town and castle, the beach villages and the smart bays on the north coast.
// Towns (level 1) and spots (level 2). Coordinates checked against Mapbox search.
// Cannabis is illegal in Türkiye with heavy penalties, so nothing of the kind is listed here.

import { NO_CANNABIS, type Zone } from '../phuketZones';

export const BODRUM_TOWNS: Zone[] = [
  { id: 'bod-centre', level: 'town', name: 'Bodrum town', emoji: '🏰', vibes: ['Castle', 'Marina', 'Bar street'], blurb: 'White houses round two bays, split by the Crusader castle: the marina and gulets on one side, the bars and seafront on the other.', center: [27.428, 37.035], radiusKm: 1.2, wiki: ['Bodrum', 'Bodrum Castle'], categories: NO_CANNABIS, pinAnchor: 'right' },
  { id: 'bod-gumbet', level: 'town', name: 'Gümbet & Bitez', emoji: '🏄', vibes: ['Beaches', 'Windsurfing', 'Nightlife'], blurb: 'Two beach bays just west of town: busy, party-minded Gümbet, and calmer Bitez with its windsurfing and beach restaurants.', center: [27.39, 37.03], radiusKm: 2.2, wiki: ['Gümbet', 'Bitez'], categories: NO_CANNABIS, pinAnchor: 'bottom' },
  { id: 'bod-yalikavak', level: 'town', name: 'Yalıkavak', emoji: '🛥️', vibes: ['Superyachts', 'Designer shops', 'Sunsets'], blurb: 'A fishing village turned glossy resort on the north-west coast, with a superyacht marina, designer shops and smart restaurants.', center: [27.29, 37.104], radiusKm: 1.5, wiki: ['Yalıkavak'], categories: NO_CANNABIS, pinAnchor: 'left' },
  { id: 'bod-turkbuku', level: 'town', name: 'Göltürkbükü', emoji: '🍸', vibes: ['Beach clubs', 'Jet set', 'Wooden piers'], blurb: 'Twin bays on the north coast where Istanbul’s rich spend the summer, on wooden piers in front of beach clubs.', center: [27.375, 37.127], radiusKm: 2.0, wiki: ['Göltürkbükü'], categories: NO_CANNABIS, pinAnchor: 'top' },
  { id: 'bod-gumusluk', level: 'town', name: 'Gümüşlük', emoji: '🌅', vibes: ['Fish restaurants', 'Sunsets', 'Ancient Myndos'], blurb: 'A protected village on the ruins of ancient Myndos, with fish restaurants on the water and the best sunset on the peninsula.', center: [27.2364, 37.0527], radiusKm: 1.0, wiki: ['Gümüşlük', 'Myndus'], categories: NO_CANNABIS, pinAnchor: 'left' },
];

export const BODRUM_SPOTS: Zone[] = [
  // Bodrum town
  { id: 'bod-castle', level: 'spot', townId: 'bod-centre', name: 'Bodrum Castle', blurb: 'Castle of St Peter, built by the Knights Hospitaller from the stones of the Mausoleum. Inside is the Museum of Underwater Archaeology.', center: [27.4288, 37.0321], radiusKm: 0.15, wiki: ['Bodrum Castle', 'Bodrum Museum of Underwater Archaeology'], categories: ['temples', 'viewpoints'] },
  { id: 'bod-mausoleum', level: 'spot', townId: 'bod-centre', name: 'Mausoleum at Halicarnassus', blurb: 'The site of one of the Seven Wonders of the ancient world. Little is left, but a small museum shows what it looked like.', center: [27.4241, 37.0379], radiusKm: 0.08, wiki: ['Mausoleum at Halicarnassus'], categories: ['temples'] },
  { id: 'bod-theatre', level: 'spot', townId: 'bod-centre', name: 'Ancient theatre', blurb: 'A Greek theatre on the hillside above town, with a view over the castle and both bays.', center: [27.4216, 37.04], radiusKm: 0.1, wiki: ['Halicarnassus'], categories: ['temples', 'viewpoints'] },
  { id: 'bod-marina', level: 'spot', townId: 'bod-centre', name: 'Bodrum Marina', blurb: 'Gulets, yachts and the harbourfront promenade, where day boats leave each morning for the coves.', center: [27.4221, 37.0346], radiusKm: 0.25, categories: ['activities', 'food', 'nightlife'] },
  { id: 'bod-bar-street', level: 'spot', townId: 'bod-centre', name: 'Bar Street (Cumhuriyet Caddesi)', blurb: 'The narrow seafront street east of the castle, lined with bars and clubs that stay busy until dawn in summer.', center: [27.433, 37.0333], radiusKm: 0.35, categories: ['nightlife', 'food', 'beaches'] },
  { id: 'bod-windmills', level: 'spot', townId: 'bod-centre', name: 'Bodrum windmills', blurb: 'A row of old stone windmills on the ridge between Bodrum and Gümbet, with views over both bays.', center: [27.4146, 37.0259], radiusKm: 0.2, categories: ['viewpoints'] },
  // Gümbet & Bitez
  { id: 'bod-gumbet-beach', level: 'spot', townId: 'bod-gumbet', name: 'Gümbet Beach', blurb: 'A sheltered sandy bay of sunbeds, water sports and bars, the young party end of the peninsula.', center: [27.4082, 37.0294], radiusKm: 0.6, wiki: ['Gümbet'], categories: ['beaches', 'nightlife', 'activities', 'food'] },
  { id: 'bod-bitez-beach', level: 'spot', townId: 'bod-gumbet', name: 'Bitez Beach', blurb: 'A long, shallow bay with a reliable breeze for windsurfing, beach restaurants and mandarin gardens behind.', center: [27.3756, 37.028], radiusKm: 0.6, wiki: ['Bitez'], categories: ['beaches', 'activities', 'food'] },
  // Yalıkavak
  { id: 'bod-yalikavak-marina', level: 'spot', townId: 'bod-yalikavak', name: 'Yalıkavak Marina', blurb: 'Superyachts, designer boutiques and expensive restaurants on the water.', center: [27.2841, 37.1021], radiusKm: 0.3, categories: ['food', 'nightlife', 'activities'] },
  // Gümüşlük
  { id: 'bod-gumusluk-bay', level: 'spot', townId: 'bod-gumusluk', name: 'Gümüşlük bay & Rabbit Island', blurb: 'Tables on the water’s edge facing Rabbit Island, which you can wade out to along an ancient causeway.', center: [27.2367, 37.0539], radiusKm: 0.3, categories: ['food', 'viewpoints', 'beaches'] },
];

export const BODRUM_ZONES: Zone[] = [...BODRUM_TOWNS, ...BODRUM_SPOTS];
