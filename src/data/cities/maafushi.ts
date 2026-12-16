// Maafushi & the local islands of Kaafu (the Malé atolls): the guesthouse side of the Maldives. Maafushi,
// Guraidhoo and Gulhi in South Malé Atoll; Himmafushi, Huraa, Thulusdhoo and Dhiffushi in North Malé Atoll,
// further trips kept off-screen on arrival by the region's frameKm.
// Coordinates checked against Mapbox (search and map data) and the Wikipedia articles of each island (WGS84).
// These are conservative Muslim communities: no alcohol on the islands, and swimwear only on the designated
// tourist ("bikini") beaches. Cannabis and all other drugs are strictly illegal, so nothing of the kind is listed.

import { NO_CANNABIS, type Zone } from '../phuketZones';

export const MAAFUSHI_TOWNS: Zone[] = [
  { id: 'maf-maafushi', level: 'town', name: 'Maafushi', emoji: '🏝️', vibes: ['Guesthouses', 'Boat trips', 'Bikini beach'], blurb: 'The island that started guesthouse tourism in the Maldives: a fishing village of sandy lanes with dozens of small hotels, a bikini beach, and daily boat trips to sandbanks, reefs and resorts.', center: [73.4899, 3.9413], radiusKm: 0.6, wiki: ['Maafushi (Kaafu Atoll)'], categories: NO_CANNABIS, pinAnchor: 'right' },
  { id: 'maf-guraidhoo', level: 'town', name: 'Guraidhoo', emoji: '🐢', vibes: ['Quieter', 'Snorkelling', 'Channel dives'], blurb: 'A quieter local island south of Maafushi, by a deep channel known to divers, with a small tourist beach and guesthouses.', center: [73.4675, 3.9006], radiusKm: 0.5, wiki: ['Guraidhoo (Kaafu Atoll)'], categories: NO_CANNABIS, pinAnchor: 'left' },
  { id: 'maf-gulhi', level: 'town', name: 'Gulhi', emoji: '🌴', vibes: ['Tiny', 'Laid-back', 'Beach cafés'], blurb: 'A tiny island between Malé and Maafushi, small enough to walk round in minutes, with a tourist beach and a handful of guesthouses.', center: [73.5093, 3.9913], radiusKm: 0.4, wiki: ['Gulhi'], categories: NO_CANNABIS, pinAnchor: 'right' },
  { id: 'maf-himmafushi', level: 'town', name: 'Himmafushi', emoji: '🏄', vibes: ['Surf', 'Boatbuilders', 'Sunsets'], blurb: 'A local island in North Malé Atoll close to several surf breaks, with boatbuilding yards, a bikini beach and a sunset viewpoint.', center: [73.5688, 4.3084], radiusKm: 0.6, wiki: ['Himmafushi'], categories: NO_CANNABIS, pinAnchor: 'left' },
  { id: 'maf-huraa', level: 'town', name: 'Huraa', emoji: '🌿', vibes: ['Quiet', 'Bikini beach', 'Village life'], blurb: 'A peaceful village island in North Malé Atoll, once home to a dynasty of sultans, with a public bikini beach and a few guesthouses.', center: [73.6029, 4.3337], radiusKm: 0.5, wiki: ['Huraa (Kaafu Atoll)'], categories: NO_CANNABIS, pinAnchor: 'bottom' },
  { id: 'maf-thulusdhoo', level: 'town', name: 'Thulusdhoo', emoji: '🏄', vibes: ['Cokes', 'Surf camps', 'Atoll capital'], blurb: 'The capital of Kaafu Atoll and the surf island of the Maldives: the famous Cokes break peels off its reef, and surf guesthouses line the lanes.', center: [73.6524, 4.3749], radiusKm: 0.6, wiki: ['Thulusdhoo'], categories: NO_CANNABIS, pinAnchor: 'right' },
  { id: 'maf-dhiffushi', level: 'town', name: 'Dhiffushi', emoji: '🐠', vibes: ['Long beach', 'Stingrays', 'Village'], blurb: 'A friendly island at the north-east edge of the atoll, with a long beach, a spot where stingrays come into the shallows and a growing choice of guesthouses.', center: [73.714, 4.442], radiusKm: 0.5, wiki: ['Dhiffushi (Kaafu Atoll)'], categories: NO_CANNABIS, pinAnchor: 'top' },
];

export const MAAFUSHI_SPOTS: Zone[] = [
  // Maafushi
  { id: 'maf-maafushi-beach', level: 'spot', townId: 'maf-maafushi', name: 'Maafushi tourist beach', blurb: 'The beach at the island’s north end where visitors can swim in swimwear, with water-sports kiosks and sunbeds; follow the signs to the designated bikini beach.', center: [73.4903, 3.9444], radiusKm: 0.15, categories: ['beaches', 'activities'] },
  { id: 'maf-maafushi-harbour', level: 'spot', townId: 'maf-maafushi', name: 'Maafushi harbour', blurb: 'Where ferries, speedboats and excursion dhonis come and go, with cafés along the waterfront.', center: [73.4896, 3.9425], radiusKm: 0.08, categories: ['rentals', 'food'] },
  { id: 'maf-maafushi-viewpoint', level: 'spot', townId: 'maf-maafushi', name: 'Maafushi west shore', blurb: 'The western shore of the island, the place to watch the sun go down over the lagoon.', center: [73.4879, 3.9418], radiusKm: 0.08, categories: ['viewpoints'] },
  // Guraidhoo
  { id: 'maf-guraidhoo-beach', level: 'spot', townId: 'maf-guraidhoo', name: 'Guraidhoo tourist beach', blurb: 'The island’s small designated beach for visitors, on the eastern shore.', center: [73.469, 3.9004], radiusKm: 0.1, categories: ['beaches'] },
  // Gulhi
  { id: 'maf-gulhi-beach', level: 'spot', townId: 'maf-gulhi', name: 'Gulhi tourist beach', blurb: 'A strip of white sand for guesthouse visitors at the island’s north end, with a beach café or two.', center: [73.5096, 3.9922], radiusKm: 0.1, categories: ['beaches', 'food'] },
  // Himmafushi
  { id: 'maf-himmafushi-beach', level: 'spot', townId: 'maf-himmafushi', name: 'Himmafushi bikini beach', blurb: 'The tourist beach on the north shore, with a café and water sports.', center: [73.5702, 4.312], radiusKm: 0.1, categories: ['beaches', 'activities'] },
  { id: 'maf-himmafushi-sunset', level: 'spot', townId: 'maf-himmafushi', name: 'Himmafushi sunset viewpoint', blurb: 'The western tip of the island, facing the sunset across the atoll.', center: [73.5681, 4.3114], radiusKm: 0.05, categories: ['viewpoints'] },
  // Huraa
  { id: 'maf-huraa-beach', level: 'spot', townId: 'maf-huraa', name: 'Huraa public bikini beach', blurb: 'A quiet stretch of sand on the north-east side of the island set aside for visitors.', center: [73.6048, 4.3364], radiusKm: 0.1, categories: ['beaches', 'viewpoints'] },
  // Thulusdhoo
  { id: 'maf-cokes', level: 'spot', townId: 'maf-thulusdhoo', name: 'Cokes surf break', blurb: 'A powerful right-hand reef break off the island’s south-east corner, named after the Coca-Cola bottling plant on the island; for experienced surfers.', center: [73.6554, 4.3719], radiusKm: 0.15, categories: ['beaches', 'viewpoints'] },
  { id: 'maf-thulusdhoo-beach', level: 'spot', townId: 'maf-thulusdhoo', name: 'Thulusdhoo bikini beach', blurb: 'The tourist beach on the eastern shore, a short walk from the surf guesthouses.', center: [73.6545, 4.3744], radiusKm: 0.1, categories: ['beaches', 'food'] },
  { id: 'maf-thulusdhoo-harbour', level: 'spot', townId: 'maf-thulusdhoo', name: 'Thulusdhoo harbour', blurb: 'The island’s harbour on the western shore, for ferries and speedboats from Malé.', center: [73.6456, 4.3756], radiusKm: 0.06, categories: ['rentals'] },
  // Dhiffushi
  { id: 'maf-dhiffushi-beach', level: 'spot', townId: 'maf-dhiffushi', name: 'Dhiffushi beach', blurb: 'The long beach on the island’s western side, with sunbeds and cafés behind the sand.', center: [73.7129, 4.4422], radiusKm: 0.2, categories: ['beaches', 'food'] },
  { id: 'maf-dhiffushi-stingrays', level: 'spot', townId: 'maf-dhiffushi', name: 'Stingray beach', blurb: 'The shore at the north end of the island where stingrays glide into the shallows when fishermen clean their catch.', center: [73.715, 4.4454], radiusKm: 0.06, categories: ['beaches', 'viewpoints'] },
];

export const MAAFUSHI_ZONES: Zone[] = [...MAAFUSHI_TOWNS, ...MAAFUSHI_SPOTS];
