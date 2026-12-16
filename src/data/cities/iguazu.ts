// Iguazú: Puerto Iguazú town, the Argentine side of Iguazú National Park, and the Brazilian side of the falls.
// Coordinates checked against Mapbox search and Wikipedia. No cannabis listings: there is no legal market for visitors.

import { type Zone } from '../phuketZones';

const TOWN = ['food', 'nightlife', 'activities', 'fitness', 'viewpoints', 'temples', 'rentals'] as Zone['categories'];
const PARK = ['food', 'activities', 'viewpoints'] as Zone['categories'];

export const IGUAZU_TOWNS: Zone[] = [
  { id: 'igu-pueblo', level: 'town', name: 'Puerto Iguazú', emoji: '🌺', vibes: ['Jungle town', 'Three borders', 'Red earth'], blurb: 'A small, relaxed town of red earth and jungle gardens where the Iguazú meets the Paraná, with Brazil and Paraguay across the rivers. Base for the falls, 18 km away.', center: [-54.578, -25.6], radiusKm: 1.6, wiki: ['Puerto Iguazú'], categories: TOWN, pinAnchor: 'left' },
  { id: 'igu-parque', level: 'town', name: 'Iguazú Falls (Argentine side)', emoji: '💦', vibes: ['Waterfalls', 'Catwalks', 'Wildlife'], blurb: 'About 275 falls along nearly 3 km of cliffs, walked on long metal catwalks through the rainforest. The Argentine side gets you right over and among the falls, with the Devil’s Throat as the climax.', center: [-54.445, -25.688], radiusKm: 2, wiki: ['Iguazú Falls', 'Iguazú National Park'], categories: PARK, pinAnchor: 'bottom' },
  { id: 'igu-brasil', level: 'town', name: 'Brazilian side (Foz do Iguaçu)', emoji: '🇧🇷', vibes: ['Panorama', 'Birds', 'Half day'], blurb: 'Across the border, the Brazilian park shows the whole sweep of the falls from one walkway, and the Parque das Aves bird park is at its gate. Bring your passport.', center: [-54.465, -25.648], radiusKm: 3.5, wiki: ['Iguaçu National Park', 'Foz do Iguaçu'], categories: PARK, pinAnchor: 'top' },
];

export const IGUAZU_SPOTS: Zone[] = [
  // Puerto Iguazú
  { id: 'igu-tres-fronteras', level: 'spot', townId: 'igu-pueblo', name: 'Hito Tres Fronteras', blurb: 'The viewpoint where the Iguazú and Paraná rivers meet: Argentina, Brazil and Paraguay each have a painted obelisk on their bank. Busy at sunset.', center: [-54.588, -25.5945], radiusKm: 0.35, wiki: ['Triple Frontier'], categories: ['viewpoints'] },
  { id: 'igu-feirinha', level: 'spot', townId: 'igu-pueblo', name: 'La Feirinha', blurb: 'A small market of stalls selling cheese, salami, olives, wine and yerba mate, with cheap picadas and beer in the evening.', center: [-54.575, -25.5965], radiusKm: 0.1, categories: ['food', 'nightlife'] },
  { id: 'igu-guira-oga', level: 'spot', townId: 'igu-pueblo', name: 'Güirá Oga', blurb: 'A rescue and rehabilitation centre for injured jungle animals and birds, shown on guided walks.', center: [-54.5489, -25.6261], radiusKm: 0.3, categories: ['activities'] },
  // Argentine side
  { id: 'igu-estacion-central', level: 'spot', townId: 'igu-parque', name: 'Central station & visitor centre', blurb: 'Where you enter the park: ticket office, visitor centre, cafés and the jungle train’s first stop. The Macuco trail starts nearby.', center: [-54.4533, -25.6786], radiusKm: 0.3, categories: ['activities', 'food'] },
  { id: 'igu-circuitos', level: 'spot', townId: 'igu-parque', name: 'Upper & Lower circuits', blurb: 'Two loops of catwalks from Cataratas station: the Upper runs along the top edge of the falls, the Lower winds down among them, wet with spray.', center: [-54.4465, -25.6865], radiusKm: 0.5, categories: ['viewpoints'] },
  { id: 'igu-garganta', level: 'spot', townId: 'igu-parque', name: 'Devil’s Throat (Garganta del Diablo)', blurb: 'A U-shaped chasm where half the river thunders 80 m down, seen from the end of a 1 km catwalk over the upper river. Train to Garganta station, then walk.', center: [-54.4361, -25.6957], radiusKm: 0.25, wiki: ['Devil\'s Throat (Iguazu)'], categories: ['viewpoints'] },
  // Brazilian side
  { id: 'igu-br-trilha', level: 'spot', townId: 'igu-brasil', name: 'Trilha das Cataratas', blurb: 'The Brazilian walkway, starting by the Belmond Hotel das Cataratas, with a panorama of the falls and a platform into the spray below the Devil’s Throat.', center: [-54.4389, -25.6842], radiusKm: 0.5, categories: ['viewpoints'] },
  { id: 'igu-br-aves', level: 'spot', townId: 'igu-brasil', name: 'Parque das Aves', blurb: 'A bird park in the rainforest at the Brazilian park gate, with walk-through aviaries of toucans, macaws and butterflies.', center: [-54.4826, -25.6139], radiusKm: 0.25, wiki: ['Parque das Aves'], categories: ['activities'] },
];

export const IGUAZU_ZONES: Zone[] = [...IGUAZU_TOWNS, ...IGUAZU_SPOTS];
