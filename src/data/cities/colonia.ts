// Colonia del Sacramento: the historic quarter, the port side of town, Real de San Carlos and Carmelo (level 1), and spots (level 2).
// Coordinates checked against Mapbox search. Uruguay's legal cannabis sales are only for registered residents,
// so nothing of the kind is listed here.

import { CITY_NO_BEACH, type Category, type Zone } from '../phuketZones';

const BEACH_TOWN: Category[] = ['beaches', 'food', 'nightlife', 'activities', 'fitness', 'viewpoints', 'temples', 'rentals'];

export const COLONIA_TOWNS: Zone[] = [
  { id: 'cds-barrio-historico', level: 'town', name: 'Barrio Histórico', emoji: '🏰', vibes: ['Cobbled lanes', 'Lighthouse', 'Sunsets'], blurb: 'The UNESCO-listed old town founded by the Portuguese in 1680: cobbled lanes, old stone and adobe houses, a lighthouse on convent ruins, small museums and sunsets over the Río de la Plata.', center: [-57.851, -34.4722], radiusKm: 0.45, wiki: ['Colonia del Sacramento'], categories: CITY_NO_BEACH, pinAnchor: 'left' },
  { id: 'cds-centro', level: 'town', name: 'Centro & the port', emoji: '⛴️', vibes: ['Ferries', 'Main street', 'Bike & cart hire'], blurb: 'The newer grid of the town around Avenida General Flores, with the ferry port for Buenos Aires, the bus station next door and the cart and bike hire shops.', center: [-57.846, -34.4715], radiusKm: 0.6, wiki: ['Colonia del Sacramento'], categories: CITY_NO_BEACH, pinAnchor: 'bottom' },
  { id: 'cds-real-san-carlos', level: 'town', name: 'Real de San Carlos', emoji: '🐂', vibes: ['Bullring', 'Racecourse', 'River beaches'], blurb: 'Five kilometres north along the river: an early-1900s resort built by an Argentine businessman, with a Moorish-style bullring, now restored, a racecourse and beaches along the Rambla on the way.', center: [-57.8648, -34.4385], radiusKm: 1.0, wiki: ['Plaza de toros Real de San Carlos'], categories: BEACH_TOWN, pinAnchor: 'top' },
  { id: 'cds-carmelo', level: 'town', name: 'Carmelo', emoji: '🍷', vibes: ['Wineries', 'Swing bridge', 'Delta'], blurb: 'A quiet river town about 75 km up the coast, with wineries around it, a hand-turned swing bridge and boats from Tigre near Buenos Aires.', center: [-58.2847, -33.9973], radiusKm: 1.5, wiki: ['Carmelo, Uruguay'], categories: CITY_NO_BEACH, pinAnchor: 'right' },
];

export const COLONIA_SPOTS: Zone[] = [
  // Barrio Histórico
  { id: 'cds-porton', level: 'spot', townId: 'cds-barrio-historico', name: 'Portón de Campo', blurb: 'The old town gate, with its wooden drawbridge and a stretch of the rebuilt city wall.', center: [-57.8504, -34.4727], radiusKm: 0.05, wiki: ['Colonia del Sacramento'], categories: ['temples'] },
  { id: 'cds-suspiros', level: 'spot', townId: 'cds-barrio-historico', name: 'Calle de los Suspiros', blurb: 'The “Street of Sighs”, a sloping lane of uneven stones and low colonial houses running down to the river. The town’s most photographed spot.', center: [-57.8512, -34.4729], radiusKm: 0.05, categories: ['temples', 'viewpoints'] },
  { id: 'cds-plaza-mayor', level: 'spot', townId: 'cds-barrio-historico', name: 'Plaza Mayor 25 de Mayo', blurb: 'The shady main square of the old town, with café tables, old trees and the museums around it.', center: [-57.8512, -34.4723], radiusKm: 0.07, categories: ['temples', 'food'] },
  { id: 'cds-faro', level: 'spot', townId: 'cds-barrio-historico', name: 'Lighthouse & convent ruins', blurb: 'The 1857 lighthouse, built into the ruins of a 17th-century Franciscan convent. Climb it for a view over the rooftops and the river.', center: [-57.8517, -34.4728], radiusKm: 0.05, wiki: ['Colonia del Sacramento Lighthouse'], categories: ['viewpoints', 'temples'] },
  { id: 'cds-museo-portugues', level: 'spot', townId: 'cds-barrio-historico', name: 'Museo Portugués', blurb: 'One of the small town museums, on Plaza Mayor, about Colonia’s Portuguese years: furniture, maps, uniforms and tiles.', center: [-57.8514, -34.4726], radiusKm: 0.03, categories: ['temples'] },
  { id: 'cds-nacarello', level: 'spot', townId: 'cds-barrio-historico', name: 'Casa de Nacarello', blurb: 'A tiny 18th-century Portuguese house, furnished as it would have been, by the river side of the old town.', center: [-57.8525, -34.4722], radiusKm: 0.03, categories: ['temples'] },
  { id: 'cds-azulejo', level: 'spot', townId: 'cds-barrio-historico', name: 'Museo del Azulejo', blurb: 'A small stone cottage by the river with a collection of French, Spanish and Uruguayan tiles.', center: [-57.8534, -34.4723], radiusKm: 0.03, categories: ['temples'] },
  { id: 'cds-basilica', level: 'spot', townId: 'cds-barrio-historico', name: 'Basílica del Santísimo Sacramento', blurb: 'The whitewashed church on the Plaza de Armas, among the oldest in Uruguay, rebuilt over the centuries.', center: [-57.8509, -34.4711], radiusKm: 0.04, wiki: ['Basílica del Santísimo Sacramento, Colonia del Sacramento'], categories: ['temples'] },
  // Centro & the port
  { id: 'cds-general-flores', level: 'spot', townId: 'cds-centro', name: 'Avenida General Flores', blurb: 'The main street of the newer town, with shops, bakeries, banks and cheaper places to eat.', center: [-57.8496, -34.4706], radiusKm: 0.3, categories: ['food', 'activities', 'rentals'] },
  { id: 'cds-puerto', level: 'spot', townId: 'cds-centro', name: 'Ferry port', blurb: 'The terminal for the ferries to and from Buenos Aires (about an hour or a little more), with the bus station a short walk away.', center: [-57.8438, -34.4746], radiusKm: 0.1, categories: ['activities'] },
  // Real de San Carlos
  { id: 'cds-plaza-toros', level: 'spot', townId: 'cds-real-san-carlos', name: 'Real de San Carlos bullring', blurb: 'A 1910 Moorish-style bullring, used for only a couple of years before bullfighting was banned, restored and reopened as a venue for events and visits.', center: [-57.8652, -34.4365], radiusKm: 0.08, wiki: ['Plaza de toros Real de San Carlos'], categories: ['temples', 'activities'] },
  // Carmelo
  { id: 'cds-carmelo-bridge', level: 'spot', townId: 'cds-carmelo', name: 'Carmelo swing bridge', blurb: 'The first swing bridge in Uruguay, from 1912, still turned by hand to let boats through on the Arroyo de las Vacas.', center: [-58.2849, -34.0037], radiusKm: 0.08, wiki: ['Carmelo Bridge'], categories: ['viewpoints', 'temples'] },
];

export const COLONIA_ZONES: Zone[] = [...COLONIA_TOWNS, ...COLONIA_SPOTS];
