// Florianópolis (Floripa): areas of the island (level 1) and spots (level 2). Coordinates checked against Mapbox search.
// Cannabis: not legal to buy in Brazil, so nothing is listed here.

import { CITY_NO_BEACH, type Category, type Zone } from '../phuketZones';

const BEACH_TOWN: Category[] = ['beaches', 'food', 'nightlife', 'activities', 'fitness', 'viewpoints', 'temples', 'rentals'];

export const FLORIPA_TOWNS: Zone[] = [
  { id: 'flp-centro', level: 'town', name: 'Centro', emoji: '🌉', vibes: ['Bridge', 'Market', 'City views'], blurb: 'The island’s small city centre: the Hercílio Luz suspension bridge, the old public market and the Morro da Cruz lookout.', center: [-48.55, -27.592], radiusKm: 1.4, wiki: ['Hercílio Luz Bridge', 'Florianópolis'], categories: CITY_NO_BEACH, pinAnchor: 'left' },
  { id: 'flp-santo-antonio', level: 'town', name: 'Santo Antônio de Lisboa', emoji: '🦪', vibes: ['Oysters', 'Azorean village', 'Sunsets'], blurb: 'A little Azorean fishing village on the calm bay side, with oyster restaurants on the water and sunset over the mainland.', center: [-48.5184, -27.507], radiusKm: 0.7, categories: BEACH_TOWN, pinAnchor: 'left' },
  { id: 'flp-north', level: 'town', name: 'Jurerê & the north', emoji: '🥂', vibes: ['Beach clubs', 'Calm sea', 'Fortress'], blurb: 'Calm, warm northern beaches: glamorous Jurerê Internacional with its beach clubs, busy Canasvieiras and an 18th-century fortress.', center: [-48.49, -27.435], radiusKm: 3.0, wiki: ['Jurerê', 'Canasvieiras'], categories: BEACH_TOWN, pinAnchor: 'top' },
  { id: 'flp-lagoa', level: 'town', name: 'Lagoa da Conceição', emoji: '🏄', vibes: ['Lagoon', 'Nightlife', 'Kitesurf'], blurb: 'The island’s social heart, on a big lagoon in the hills: bars and restaurants in the Centrinho, kitesurfing and boats to Costa da Lagoa.', center: [-48.47, -27.59], radiusKm: 2.2, wiki: ['Lagoa da Conceição'], categories: BEACH_TOWN, pinAnchor: 'bottom' },
  { id: 'flp-barra-lagoa', level: 'town', name: 'Barra da Lagoa', emoji: '🐟', vibes: ['Fishing village', 'Surf', 'Rock pools'], blurb: 'A fishing village where the lagoon meets the sea, with a laid-back surf beach and natural pools across the little bridge.', center: [-48.421, -27.574], radiusKm: 1.0, wiki: ['Barra da Lagoa'], categories: BEACH_TOWN, pinAnchor: 'right' },
  { id: 'flp-joaquina', level: 'town', name: 'Joaquina & Praia Mole', emoji: '🌊', vibes: ['Surf', 'Dunes', 'Beach bars'], blurb: 'The east-coast surf beaches: Joaquina with its giant sand dunes for sandboarding, and Praia Mole between green hills.', center: [-48.442, -27.615], radiusKm: 1.6, wiki: ['Santa Catarina Island', 'Praia Mole'], categories: BEACH_TOWN, pinAnchor: 'right' },
  { id: 'flp-campeche', level: 'town', name: 'Campeche', emoji: '🏝️', vibes: ['Long beach', 'Island trip', 'Surf'], blurb: 'A long open beach with a relaxed neighbourhood behind it, and boats in summer to the clear water of Campeche Island.', center: [-48.477, -27.685], radiusKm: 2.0, wiki: ['Campeche Island', 'Campeche, Florianópolis'], categories: BEACH_TOWN, pinAnchor: 'right' },
  { id: 'flp-south', level: 'town', name: 'The south', emoji: '🥾', vibes: ['Wild beaches', 'Hikes', 'Seafood'], blurb: 'The wilder south: the trail to Lagoinha do Leste, the fishing beach of Pântano do Sul and the oyster village of Ribeirão da Ilha.', center: [-48.53, -27.75], radiusKm: 4.0, categories: BEACH_TOWN, pinAnchor: 'bottom' },
];

export const FLORIPA_SPOTS: Zone[] = [
  // Centro
  { id: 'flp-ponte', level: 'spot', townId: 'flp-centro', name: 'Hercílio Luz Bridge', blurb: 'The 1926 suspension bridge, symbol of the city, reopened to walkers and cyclists. Lit up beautifully at night.', center: [-48.5661, -27.5939], radiusKm: 0.4, wiki: ['Hercílio Luz Bridge'], categories: ['viewpoints', 'temples', 'fitness'] },
  { id: 'flp-mercado', level: 'spot', townId: 'flp-centro', name: 'Public Market', blurb: 'The 19th-century market hall, with seafood bars in its central alley and live samba on Saturday afternoons.', center: [-48.5528, -27.5973], radiusKm: 0.1, categories: ['food', 'nightlife', 'activities'] },
  { id: 'flp-praca-xv', level: 'spot', townId: 'flp-centro', name: 'Praça XV de Novembro', blurb: 'The main square, shaded by a giant 150-year-old fig tree. Locals say walking round it brings luck.', center: [-48.5498, -27.5975], radiusKm: 0.1, categories: ['temples'] },
  { id: 'flp-morro-cruz', level: 'spot', townId: 'flp-centro', name: 'Morro da Cruz lookout', blurb: 'The hill above the city with a view over both bays and the bridges. Go by taxi or Uber at sunset.', center: [-48.5338, -27.5884], radiusKm: 0.2, categories: ['viewpoints'] },
  { id: 'flp-beira-mar', level: 'spot', townId: 'flp-centro', name: 'Beira-Mar Norte', blurb: 'The bayside promenade with cycle and running lanes, busy with joggers in the early morning and evening.', center: [-48.5393, -27.5735], radiusKm: 0.8, categories: ['fitness', 'viewpoints', 'rentals'] },
  // Santo Antônio de Lisboa
  { id: 'flp-sa-church', level: 'spot', townId: 'flp-santo-antonio', name: 'Nossa Senhora das Necessidades', blurb: 'The little whitewashed 18th-century church above the waterfront of Santo Antônio.', center: [-48.5184, -27.5081], radiusKm: 0.1, categories: ['temples', 'viewpoints'] },
  // North
  { id: 'flp-jurere', level: 'spot', townId: 'flp-north', name: 'Jurerê Internacional', blurb: 'Smart villas and beach clubs on a calm, clear beach. Summer weekends are a party.', center: [-48.4913, -27.438], radiusKm: 0.8, wiki: ['Jurerê Internacional'], categories: ['beaches', 'nightlife', 'food'] },
  { id: 'flp-fortaleza', level: 'spot', townId: 'flp-north', name: 'Ponta Grossa Fortress', blurb: 'A restored Portuguese fortress from 1740 on a headland, with views over Jurerê and the bay.', center: [-48.5178, -27.4317], radiusKm: 0.15, wiki: ['Fortaleza de São José da Ponta Grossa'], categories: ['temples', 'viewpoints'] },
  { id: 'flp-canasvieiras', level: 'spot', townId: 'flp-north', name: 'Canasvieiras', blurb: 'A busy, family-friendly beach town with gentle water and schooner trips around the northern bay.', center: [-48.4585, -27.4271], radiusKm: 0.8, wiki: ['Canasvieiras'], categories: ['beaches', 'food', 'activities'] },
  // Lagoa da Conceição
  { id: 'flp-centrinho', level: 'spot', townId: 'flp-lagoa', name: 'Centrinho da Lagoa', blurb: 'The little centre by the lagoon bridge: bars, restaurants and live music every night in summer.', center: [-48.4664, -27.6052], radiusKm: 0.3, categories: ['nightlife', 'food'] },
  { id: 'flp-rendeiras', level: 'spot', townId: 'flp-lagoa', name: 'Avenida das Rendeiras', blurb: 'The lakeside road where women still sell handmade bobbin lace, lined with seafood restaurants.', center: [-48.4619, -27.6068], radiusKm: 0.4, categories: ['food', 'activities', 'viewpoints'] },
  { id: 'flp-costa-lagoa', level: 'spot', townId: 'flp-lagoa', name: 'Costa da Lagoa', blurb: 'A car-free village on the far shore, reached by boat or a lovely trail, with a waterfall and fish restaurants.', center: [-48.4638, -27.5435], radiusKm: 0.6, categories: ['food', 'fitness', 'viewpoints'] },
  // Barra da Lagoa
  { id: 'flp-barra-beach', level: 'spot', townId: 'flp-barra-lagoa', name: 'Barra da Lagoa beach', blurb: 'A friendly surf beach with fishing boats and simple seafood restaurants. Good for beginner surfers.', center: [-48.4249, -27.5735], radiusKm: 0.5, categories: ['beaches', 'food', 'activities'] },
  { id: 'flp-piscinas', level: 'spot', townId: 'flp-barra-lagoa', name: 'Natural pools', blurb: 'Rock pools along the coast path beyond the canal bridge, calm enough to swim in when the sea is quiet.', center: [-48.4155, -27.5717], radiusKm: 0.2, categories: ['beaches', 'viewpoints'] },
  // Joaquina & Praia Mole
  { id: 'flp-joaquina-beach', level: 'spot', townId: 'flp-joaquina', name: 'Joaquina Beach', blurb: 'A famous surf beach with strong waves and rocks to climb at its southern end.', center: [-48.4479, -27.6287], radiusKm: 0.5, wiki: ['Santa Catarina Island'], categories: ['beaches', 'activities', 'food'] },
  { id: 'flp-dunas', level: 'spot', townId: 'flp-joaquina', name: 'Joaquina dunes', blurb: 'Huge white dunes between the lagoon and the sea. Rent a board for sandboarding at the foot of the dunes.', center: [-48.4562, -27.6082], radiusKm: 0.6, categories: ['activities', 'viewpoints', 'fitness'] },
  { id: 'flp-praia-mole', level: 'spot', townId: 'flp-joaquina', name: 'Praia Mole', blurb: 'A beautiful beach between green hills, popular with surfers, young locals and the LGBTQ+ crowd. Paragliders land here.', center: [-48.435, -27.6017], radiusKm: 0.5, wiki: ['Praia Mole'], categories: ['beaches', 'nightlife', 'activities'] },
  // Campeche
  { id: 'flp-campeche-beach', level: 'spot', townId: 'flp-campeche', name: 'Campeche Beach', blurb: 'A long, open beach with surf, kites and lots of space even in high summer.', center: [-48.4831, -27.6934], radiusKm: 1.0, categories: ['beaches', 'fitness'] },
  { id: 'flp-ilha-campeche', level: 'spot', townId: 'flp-campeche', name: 'Campeche Island', blurb: 'A protected island with turquoise water and ancient rock carvings. Visitor numbers are limited; boats run mainly in summer.', center: [-48.4656, -27.6989], radiusKm: 0.5, wiki: ['Campeche Island'], categories: ['beaches', 'activities'] },
  // South
  { id: 'flp-lagoinha', level: 'spot', townId: 'flp-south', name: 'Lagoinha do Leste', blurb: 'A wild beach with a small lagoon, reached only on foot. One of the most beautiful places on the island.', center: [-48.4864, -27.7732], radiusKm: 0.5, categories: ['beaches', 'fitness', 'viewpoints'] },
  { id: 'flp-pantano', level: 'spot', townId: 'flp-south', name: 'Pântano do Sul', blurb: 'A working fishing beach with Bar do Arante, whose walls are covered in notes left by visitors.', center: [-48.5075, -27.7799], radiusKm: 0.5, categories: ['beaches', 'food'] },
  { id: 'flp-ribeirao', level: 'spot', townId: 'flp-south', name: 'Ribeirão da Ilha', blurb: 'A colonial Azorean village on the quiet west shore, where most of the island’s oysters are farmed. Seafood on the waterfront.', center: [-48.5636, -27.7183], radiusKm: 0.5, categories: ['food', 'temples', 'viewpoints'] },
];

export const FLORIPA_ZONES: Zone[] = [...FLORIPA_TOWNS, ...FLORIPA_SPOTS];
