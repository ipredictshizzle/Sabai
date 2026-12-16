// Goa: beach villages (level 1) and spots (level 2) from Arambol in the north to Palolem in the south,
// plus Panaji, the churches of Old Goa and the Dudhsagar Falls inland.
// Coordinates checked against Mapbox search.
// Cannabis is illegal in India (Goa included, whatever you may be offered on the beach), so nothing of the
// kind is listed here.

import { CITY_NO_BEACH, type Zone, type Category } from '../phuketZones';

const BEACH: Category[] = ['beaches', 'food', 'nightlife', 'activities', 'fitness', 'viewpoints', 'rentals'];

export const GOA_TOWNS: Zone[] = [
  { id: 'goa-arambol', level: 'town', name: 'Arambol, Mandrem & Morjim', emoji: '🧘', vibes: ['Yoga', 'Drum circles', 'Quiet beaches'], blurb: 'The laid-back far north: yoga schools, sunset drum circles on Arambol beach, and calm, wide beaches at Mandrem, Ashwem and Morjim.', center: [73.715, 15.66], radiusKm: 3.5, wiki: ['Arambol', 'Morjim'], categories: BEACH, pinAnchor: 'left' },
  { id: 'goa-anjuna', level: 'town', name: 'Anjuna & Vagator', emoji: '🎶', vibes: ['Flea market', 'Clubs', 'Cliffs'], blurb: 'Goa’s old hippie heart: the Wednesday flea market, clifftop clubs and shacks, and the ruined Chapora Fort above Vagator.', center: [73.739, 15.588], radiusKm: 2.0, wiki: ['Anjuna', 'Vagator'], categories: BEACH, pinAnchor: 'left' },
  { id: 'goa-calangute', level: 'town', name: 'Calangute & Baga', emoji: '🎉', vibes: ['Party', 'Water sports', 'Night market'], blurb: 'The busiest stretch of coast: beach shacks, water sports, the bars and clubs of Tito’s Lane and the Saturday Night Market.', center: [73.756, 15.553], radiusKm: 1.8, wiki: ['Calangute', 'Baga, Goa'], categories: BEACH, pinAnchor: 'left' },
  { id: 'goa-candolim', level: 'town', name: 'Candolim & Fort Aguada', emoji: '🏰', vibes: ['Calmer beach', 'Fort', 'Restaurants'], blurb: 'A long, quieter beach with good restaurants, ending at the Portuguese Fort Aguada and its lighthouse.', center: [73.767, 15.505], radiusKm: 1.6, wiki: ['Candolim', 'Fort Aguada'], categories: BEACH, pinAnchor: 'left' },
  { id: 'goa-panaji', level: 'town', name: 'Panaji', emoji: '⛪', vibes: ['Latin Quarter', 'River', 'Casinos'], blurb: 'Goa’s small, walkable capital on the Mandovi river: Portuguese houses in Fontainhas, the white church on the hill, river cruises and floating casinos.', center: [73.825, 15.494], radiusKm: 1.6, wiki: ['Panaji', 'Fontainhas'], categories: ['food', 'nightlife', 'activities', 'temples', 'viewpoints', 'beaches', 'rentals'], pinAnchor: 'right' },
  { id: 'goa-old-goa', level: 'town', name: 'Old Goa', emoji: '⛪', vibes: ['Churches', 'UNESCO', 'History'], blurb: 'The ghost of the Portuguese capital: huge 16th- and 17th-century churches and convents in green lawns, a UNESCO site.', center: [73.912, 15.503], radiusKm: 0.8, wiki: ['Old Goa', 'Churches and convents of Goa'], categories: CITY_NO_BEACH, pinAnchor: 'right' },
  { id: 'goa-colva', level: 'town', name: 'Colva & Benaulim', emoji: '🌴', vibes: ['Long beach', 'Families', 'Fishing boats'], blurb: 'South Goa’s long sandy coast: busy Colva, and quieter Benaulim with fishing boats pulled up on the sand.', center: [73.916, 15.266], radiusKm: 2.0, wiki: ['Colva', 'Benaulim'], categories: BEACH, pinAnchor: 'left' },
  { id: 'goa-palolem', level: 'town', name: 'Palolem & Agonda', emoji: '🏝️', vibes: ['Crescent bay', 'Beach huts', 'Kayaking'], blurb: 'The far south: palm-fringed Palolem bay with beach huts and silent-noise parties, quiet Agonda and hidden Butterfly Beach.', center: [74.0, 15.03], radiusKm: 3.0, wiki: ['Palolem', 'Agonda'], categories: BEACH, pinAnchor: 'left' },
  { id: 'goa-dudhsagar', level: 'town', name: 'Dudhsagar Falls', emoji: '💦', vibes: ['Waterfall', 'Jungle', 'Jeep safari'], blurb: 'A four-tiered, 310 m waterfall in the jungle on the Karnataka border, reached by jeep. At its best just after the monsoon.', center: [74.3143, 15.3144], radiusKm: 1.0, wiki: ['Dudhsagar Falls'], categories: ['viewpoints', 'activities'], pinAnchor: 'right' },
];

export const GOA_SPOTS: Zone[] = [
  // Arambol, Mandrem & Morjim
  { id: 'goa-arambol-beach', level: 'spot', townId: 'goa-arambol', name: 'Arambol Beach', blurb: 'A long beach of shacks, yoga and paragliding, with a drum circle at sunset most evenings.', center: [73.7033, 15.6847], radiusKm: 0.6, wiki: ['Arambol'], categories: ['beaches', 'food', 'nightlife', 'fitness'] },
  { id: 'goa-sweet-water-lake', level: 'spot', townId: 'goa-arambol', name: 'Sweet Water Lake', blurb: 'A freshwater lake just behind the sand at the north end of Arambol, ringed by jungle.', center: [73.698, 15.6979], radiusKm: 0.2, categories: ['viewpoints', 'beaches'] },
  { id: 'goa-ashwem-beach', level: 'spot', townId: 'goa-arambol', name: 'Ashwem & Mandrem', blurb: 'Wide, calm beaches with stylish beach huts and some of the north’s best restaurants.', center: [73.717, 15.6476], radiusKm: 0.8, categories: ['beaches', 'food', 'fitness'] },
  { id: 'goa-morjim-beach', level: 'spot', townId: 'goa-arambol', name: 'Morjim Beach', blurb: 'A quiet beach where olive ridley turtles nest in winter. Keep away from fenced nests.', center: [73.7295, 15.6242], radiusKm: 0.6, wiki: ['Morjim'], categories: ['beaches', 'food', 'activities'] },
  // Anjuna & Vagator
  { id: 'goa-anjuna-beach', level: 'spot', townId: 'goa-anjuna', name: 'Anjuna Beach', blurb: 'Rocky, red-cliffed beach lined with shacks and bars. Swimming is rough in places; check the flags.', center: [73.741, 15.5734], radiusKm: 0.6, wiki: ['Anjuna'], categories: ['beaches', 'food', 'nightlife'] },
  { id: 'goa-anjuna-flea-market', level: 'spot', townId: 'goa-anjuna', name: 'Anjuna Flea Market', blurb: 'Wednesdays in season (about November to April): stalls of clothes, jewellery and spices under the palms.', center: [73.7438, 15.5764], radiusKm: 0.25, categories: ['activities', 'food'] },
  { id: 'goa-chapora-fort', level: 'spot', townId: 'goa-anjuna', name: 'Chapora Fort', blurb: 'Ruined Portuguese laterite walls on a headland, famous from Dil Chahta Hai. A short steep climb for sunset.', center: [73.737, 15.6047], radiusKm: 0.2, wiki: ['Chapora Fort'], categories: ['viewpoints', 'temples'] },
  { id: 'goa-vagator-beach', level: 'spot', townId: 'goa-anjuna', name: 'Vagator Beach', blurb: 'Beaches below red cliffs, with clifftop clubs and cafés above that host big DJ nights in season.', center: [73.7336, 15.6032], radiusKm: 0.5, wiki: ['Vagator'], categories: ['beaches', 'nightlife', 'food'] },
  // Calangute & Baga
  { id: 'goa-baga-beach', level: 'spot', townId: 'goa-calangute', name: 'Baga Beach', blurb: 'Lively beach of shacks, parasailing and jet skis by day and beach parties at night.', center: [73.7517, 15.5554], radiusKm: 0.5, wiki: ['Baga, Goa'], categories: ['beaches', 'nightlife', 'food', 'activities'] },
  { id: 'goa-calangute-beach', level: 'spot', townId: 'goa-calangute', name: 'Calangute Beach', blurb: 'The “queen of beaches”: long, sandy and busy with Indian holidaymakers. Lifeguards on the main stretch.', center: [73.7547, 15.5448], radiusKm: 0.7, wiki: ['Calangute'], categories: ['beaches', 'food', 'activities'] },
  { id: 'goa-titos-lane', level: 'spot', townId: 'goa-calangute', name: 'Tito’s Lane', blurb: 'Baga’s nightclub strip, with Tito’s and Café Mambo and bars that stay loud until late.', center: [73.7546, 15.5566], radiusKm: 0.15, categories: ['nightlife', 'food'] },
  { id: 'goa-saturday-night-market', level: 'spot', townId: 'goa-calangute', name: 'Saturday Night Market, Arpora', blurb: 'Saturday evenings in season: hundreds of stalls, live music and food from around the world.', center: [73.7617, 15.5765], radiusKm: 0.2, categories: ['activities', 'food', 'nightlife'] },
  // Candolim & Fort Aguada
  { id: 'goa-candolim-beach', level: 'spot', townId: 'goa-candolim', name: 'Candolim Beach', blurb: 'A calmer stretch of sand with sunbeds, shacks and good seafood, popular with families.', center: [73.7626, 15.5181], radiusKm: 0.7, wiki: ['Candolim'], categories: ['beaches', 'food'] },
  { id: 'goa-fort-aguada', level: 'spot', townId: 'goa-candolim', name: 'Fort Aguada', blurb: 'A 17th-century Portuguese fort and lighthouse guarding the mouth of the Mandovi, with views along the coast.', center: [73.7737, 15.4923], radiusKm: 0.3, wiki: ['Fort Aguada'], categories: ['temples', 'viewpoints'] },
  // Panaji
  { id: 'goa-fontainhas', level: 'spot', townId: 'goa-panaji', name: 'Fontainhas', blurb: 'The Latin Quarter: narrow lanes of yellow, blue and red Portuguese houses, little cafés and art galleries.', center: [73.8313, 15.4954], radiusKm: 0.3, wiki: ['Fontainhas'], categories: ['temples', 'food', 'activities'] },
  { id: 'goa-panjim-church', level: 'spot', townId: 'goa-panaji', name: 'Immaculate Conception Church', blurb: 'The dazzling white church with a zigzag staircase that sits above Panaji’s main square.', center: [73.8273, 15.4985], radiusKm: 0.1, wiki: ['Our Lady of the Immaculate Conception Church, Panaji'], categories: ['temples'] },
  { id: 'goa-miramar-beach', level: 'spot', townId: 'goa-panaji', name: 'Miramar Beach', blurb: 'Panaji’s town beach where the river meets the sea. A sunset walk rather than a swimming beach.', center: [73.8074, 15.4827], radiusKm: 0.5, categories: ['beaches', 'viewpoints', 'fitness'] },
  // Old Goa
  { id: 'goa-bom-jesus', level: 'spot', townId: 'goa-old-goa', name: 'Basilica of Bom Jesus', blurb: 'The baroque basilica that holds the remains of St Francis Xavier. Free; dress modestly.', center: [73.9116, 15.5009], radiusKm: 0.12, wiki: ['Basilica of Bom Jesus'], categories: ['temples'] },
  { id: 'goa-se-cathedral', level: 'spot', townId: 'goa-old-goa', name: 'Sé Cathedral', blurb: 'One of Asia’s largest churches, finished in 1619, with the “golden bell” in its tower.', center: [73.9122, 15.5037], radiusKm: 0.12, wiki: ['Se Cathedral of Santa Catarina'], categories: ['temples'] },
  // Colva & Benaulim
  { id: 'goa-colva-beach', level: 'spot', townId: 'goa-colva', name: 'Colva Beach', blurb: 'A long, wide beach busy with Indian families at weekends; seafood shacks along the sand.', center: [73.9118, 15.2806], radiusKm: 0.7, wiki: ['Colva'], categories: ['beaches', 'food', 'activities'] },
  { id: 'goa-benaulim-beach', level: 'spot', townId: 'goa-colva', name: 'Benaulim Beach', blurb: 'Quieter sand south of Colva, with fishing boats, dolphin-spotting trips and simple beach shacks.', center: [73.9199, 15.2532], radiusKm: 0.6, wiki: ['Benaulim'], categories: ['beaches', 'food', 'activities'] },
  // Palolem & Agonda
  { id: 'goa-palolem-beach', level: 'spot', townId: 'goa-palolem', name: 'Palolem Beach', blurb: 'A perfect crescent of sand with calm water, kayaks and colourful beach huts. Headphone “silent noise” parties on Saturdays in season.', center: [74.0251, 15.0083], radiusKm: 0.6, wiki: ['Palolem'], categories: ['beaches', 'food', 'nightlife', 'activities'] },
  { id: 'goa-agonda-beach', level: 'spot', townId: 'goa-palolem', name: 'Agonda Beach', blurb: 'A long, quiet beach of yoga retreats and beach huts, with nesting turtles at the north end.', center: [73.9858, 15.0438], radiusKm: 0.7, wiki: ['Agonda'], categories: ['beaches', 'food', 'fitness'] },
  { id: 'goa-butterfly-beach', level: 'spot', townId: 'goa-palolem', name: 'Butterfly Beach', blurb: 'A tiny cove reached by boat from Palolem, often with dolphins on the way.', center: [74.0016, 15.0196], radiusKm: 0.2, categories: ['beaches', 'viewpoints'] },
  { id: 'goa-cabo-de-rama', level: 'spot', townId: 'goa-palolem', name: 'Cabo de Rama Fort', blurb: 'A crumbling clifftop fort with a little church and huge sea views. Free.', center: [73.9216, 15.0888], radiusKm: 0.3, wiki: ['Cabo de Rama'], categories: ['viewpoints', 'temples'] },
];

export const GOA_ZONES: Zone[] = [...GOA_TOWNS, ...GOA_SPOTS];
