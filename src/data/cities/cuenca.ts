// Cuenca: the colonial centre around Parque Calderón, El Barranco and Calle Larga along the Tomebamba river, and the
// Turi lookout (framed on arrival), plus the hot springs of Baños de Cuenca, Cajas National Park, the craft towns of
// Gualaceo and Chordeleg and the Inca site of Ingapirca as trips.
// Coordinates checked against Mapbox search and Wikipedia. The flower market, the 10 de Agosto market and the Cajas
// visitor centre at Laguna Toreadora are placed from maps to within a couple of hundred metres.
// Cannabis: there is no legal way for tourists to buy cannabis in Ecuador, so nothing of the kind is listed here.

import { CITY_NO_BEACH, type Zone } from '../phuketZones';

export const CUENCA_TOWNS: Zone[] = [
  { id: 'cue-centro', level: 'town', name: 'Historic centre', emoji: '⛪', vibes: ['Blue domes', 'Flower market', 'Colonial'], blurb: 'A UNESCO World Heritage grid of colonial and 19th-century streets around Parque Calderón, with the blue-domed New Cathedral, the flower market, busy food markets and the quiet square of San Sebastián.', center: [-79.0044, -2.8974], radiusKm: 0.8, wiki: ['Cuenca, Ecuador'], categories: CITY_NO_BEACH, pinAnchor: 'top' },
  { id: 'cue-barranco', level: 'town', name: 'El Barranco & Calle Larga', emoji: '🌉', vibes: ['Riverside', 'Museums', 'Bars'], blurb: 'The old houses hanging over the Tomebamba river, the cafés, museums and bars of Calle Larga, the riverside path, and the Inca ruins and gardens of Pumapungo.', center: [-79.0, -2.904], radiusKm: 0.7, categories: CITY_NO_BEACH, pinAnchor: 'right' },
  { id: 'cue-turi', level: 'town', name: 'Turi', emoji: '🌄', vibes: ['City view', 'Sunset', 'Church on the hill'], blurb: 'A hill on the south side of the city with a church, a lookout over all of Cuenca’s domes and red roofs, and craft workshops.', center: [-79.0101, -2.9223], radiusKm: 0.5, categories: ['viewpoints', 'temples', 'food', 'activities'], pinAnchor: 'bottom' },
  { id: 'cue-banos', level: 'town', name: 'Baños de Cuenca', emoji: '♨️', vibes: ['Hot springs', 'Mud baths', 'Spa day'], blurb: 'A village on the western edge of the city with natural hot springs, steam caves and mud pools in several spa hotels.', center: [-79.0659, -2.9233], radiusKm: 0.8, categories: ['activities', 'fitness', 'food'], pinAnchor: 'left' },
  { id: 'cue-cajas', level: 'town', name: 'Cajas National Park', emoji: '🏞️', vibes: ['Lakes', 'Páramo', 'Hiking'], blurb: 'High moorland at 3,100–4,450 m about 45 minutes west of the city, with hundreds of glacial lakes and twisted polylepis forests. Free to enter; register at the visitor centre.', center: [-79.224, -2.78], radiusKm: 4, wiki: ['Cajas National Park'], categories: ['viewpoints', 'activities', 'fitness'], pinAnchor: 'left' },
  { id: 'cue-gualaceo', level: 'town', name: 'Gualaceo & Chordeleg', emoji: '💍', vibes: ['Crafts', 'Silver filigree', 'Weaving'], blurb: 'Two craft towns about an hour east: ikat-dyed shawls (paños) and a big market in Gualaceo, and the gold and silver filigree jewellery shops of Chordeleg.', center: [-78.775, -2.905], radiusKm: 2.5, categories: ['activities', 'food', 'temples'], pinAnchor: 'right' },
  { id: 'cue-ingapirca', level: 'town', name: 'Ingapirca', emoji: '🏛️', vibes: ['Inca ruins', 'Temple of the Sun', 'Cañari'], blurb: 'Ecuador’s largest Inca site, about two hours north: an oval Temple of the Sun of fitted Inca stonework, built over an older Cañari ceremonial centre.', center: [-78.8719, -2.5486], radiusKm: 0.6, wiki: ['Ingapirca'], categories: ['temples', 'viewpoints'], pinAnchor: 'right' },
];

export const CUENCA_SPOTS: Zone[] = [
  // Historic centre
  { id: 'cue-calderon', level: 'spot', townId: 'cue-centro', name: 'Parque Calderón', blurb: 'The main square, shaded by tall pines, between the old and new cathedrals.', center: [-79.0044, -2.8974], radiusKm: 0.1, categories: ['temples', 'food', 'activities'] },
  { id: 'cue-new-cathedral', level: 'spot', townId: 'cue-centro', name: 'New Cathedral', blurb: 'The Cathedral of the Immaculate Conception, with three sky-blue tiled domes, an enormous gilded canopy over the altar and a rooftop terrace you can climb.', center: [-79.005, -2.8975], radiusKm: 0.08, categories: ['temples', 'viewpoints'] },
  { id: 'cue-old-cathedral', level: 'spot', townId: 'cue-centro', name: 'Old Cathedral (El Sagrario)', blurb: 'Cuenca’s first church, begun in 1557, now a museum of religious art and a concert venue.', center: [-79.0038, -2.8978], radiusKm: 0.06, wiki: ['Old Cathedral of Cuenca'], categories: ['temples'] },
  { id: 'cue-flower-market', level: 'spot', townId: 'cue-centro', name: 'Flower market', blurb: 'A tiny, colourful square of flower stalls in front of the Carmen de la Asunción convent, where cloistered nuns sell tonics and sweets through a turnstile.', center: [-79.0057, -2.8968], radiusKm: 0.05, categories: ['activities', 'temples'] },
  { id: 'cue-10-agosto', level: 'spot', townId: 'cue-centro', name: 'Mercado 10 de Agosto', blurb: 'A covered market of fruit, juices and lunch counters, with whole roast pigs (hornado) on the top floor.', center: [-79.0068, -2.901], radiusKm: 0.08, categories: ['food', 'activities'] },
  { id: 'cue-san-sebastian', level: 'spot', townId: 'cue-centro', name: 'Plaza San Sebastián', blurb: 'A quiet square at the west end of the centre, with a white church and the Museum of Modern Art in a former temperance house.', center: [-79.0115, -2.8961], radiusKm: 0.1, categories: ['temples', 'food'] },
  // El Barranco & Calle Larga
  { id: 'cue-pumapungo', level: 'spot', townId: 'cue-barranco', name: 'Pumapungo', blurb: 'A free national museum of Ecuador’s cultures, with Inca terraces, gardens of Andean crops and a bird rescue aviary behind it on the river.', center: [-78.9968, -2.9061], radiusKm: 0.25, categories: ['temples', 'viewpoints', 'activities'] },
  { id: 'cue-puente-roto', level: 'spot', townId: 'cue-barranco', name: 'Puente Roto', blurb: 'The half of an old bridge left standing after a flood in 1950, now a stage and lookout over the Tomebamba river.', center: [-79.0012, -2.904], radiusKm: 0.06, categories: ['viewpoints', 'temples'] },
  { id: 'cue-todos-santos', level: 'spot', townId: 'cue-barranco', name: 'Todos Santos', blurb: 'A pretty corner of churches above the river, with a historic bakery of wood-fired breads run by nuns.', center: [-79.0017, -2.9033], radiusKm: 0.06, categories: ['temples', 'food'] },
  { id: 'cue-remigio-crespo', level: 'spot', townId: 'cue-barranco', name: 'Museo Remigio Crespo Toral', blurb: 'A free city museum in an early 20th-century mansion on Calle Larga, with a café terrace over the river.', center: [-79.0039, -2.9025], radiusKm: 0.06, categories: ['temples', 'food'] },
  // Gualaceo & Chordeleg
  { id: 'cue-chordeleg', level: 'spot', townId: 'cue-gualaceo', name: 'Chordeleg', blurb: 'A small town square lined with jewellery shops selling silver and gold filigree, plus ceramics and Panama hats.', center: [-78.7759, -2.9227], radiusKm: 0.3, wiki: ['Chordeleg'], categories: ['activities', 'food'] },
];

export const CUENCA_ZONES: Zone[] = [...CUENCA_TOWNS, ...CUENCA_SPOTS];
