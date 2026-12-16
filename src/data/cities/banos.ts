// Baños de Agua Santa: the town in its gorge under Tungurahua volcano, the swing at Casa del Árbol on the slopes above,
// and the Ruta de las Cascadas down the Pastaza valley to the Pailón del Diablo at Río Verde.
// Coordinates checked against Mapbox search and Wikipedia. Casa del Árbol and the Bellavista lookout, which neither lists,
// are placed from maps to within a few hundred metres.
// Cannabis: there is no legal way for tourists to buy cannabis in Ecuador, so nothing of the kind is listed here.

import { CITY_NO_BEACH, type Zone } from '../phuketZones';

export const BANOS_TOWNS: Zone[] = [
  { id: 'ban-centro', level: 'town', name: 'Baños town', emoji: '♨️', vibes: ['Hot springs', 'Adventure', 'Backpackers'], blurb: 'A small town at 1,800 m in a green gorge, named for its volcanic hot springs: the basilica, thermal pools under a waterfall, adventure agencies, taffy pullers in the doorways and a lively bar street.', center: [-78.4235, -1.397], radiusKm: 0.8, wiki: ['Baños de Agua Santa'], categories: CITY_NO_BEACH, pinAnchor: 'left' },
  { id: 'ban-runtun', level: 'town', name: 'Casa del Árbol & Runtún', emoji: '🌳', vibes: ['Swing', 'Volcano views', 'Hikes'], blurb: 'The hillside above town on the slopes of Tungurahua: the famous “swing at the end of the world” at Casa del Árbol, viewpoints, and steep trails back down through farms.', center: [-78.414, -1.37], radiusKm: 1.5, categories: ['viewpoints', 'activities', 'fitness'], pinAnchor: 'top' },
  { id: 'ban-cascadas', level: 'town', name: 'Ruta de las Cascadas', emoji: '💦', vibes: ['Waterfalls', 'Bike ride', 'Cable cars'], blurb: 'The road down the Pastaza valley towards the Amazon, lined with waterfalls, tunnels and little cable cars over the gorge: the classic downhill bike ride from Baños.', center: [-78.355, -1.402], radiusKm: 2.5, categories: ['viewpoints', 'activities', 'rentals', 'fitness'], pinAnchor: 'bottom' },
  { id: 'ban-rio-verde', level: 'town', name: 'Río Verde & Pailón del Diablo', emoji: '🌊', vibes: ['Thundering falls', 'Suspension bridges', 'Cloud forest'], blurb: 'The village at the end of the bike ride, and the Devil’s Cauldron: a waterfall that pounds into a rocky bowl, reached by forest paths and swaying suspension bridges.', center: [-78.2996, -1.4024], radiusKm: 1.0, wiki: ['Pailón del Diablo'], categories: ['viewpoints', 'activities', 'food'], pinAnchor: 'right' },
];

export const BANOS_SPOTS: Zone[] = [
  // Baños town
  { id: 'ban-basilica', level: 'spot', townId: 'ban-centro', name: 'Basilica of Our Lady of the Holy Water', blurb: 'The dark-stone basilica on the main square, with paintings of the miracles credited to the Virgin of the Holy Water: eruptions, floods and bus crashes survived.', center: [-78.4235, -1.3965], radiusKm: 0.06, categories: ['temples'] },
  { id: 'ban-piscinas-virgen', level: 'spot', townId: 'ban-centro', name: 'Piscinas de la Virgen', blurb: 'The town’s public thermal pools at the foot of a waterfall at the east end of town: hot, warm and cold pools, busiest at night and at weekends.', center: [-78.4198, -1.3938], radiusKm: 0.1, categories: ['activities', 'fitness'] },
  { id: 'ban-el-salado', level: 'spot', townId: 'ban-centro', name: 'Termas El Salado', blurb: 'Mineral-rich thermal pools in a valley just outside town, a little quieter than the ones in the centre.', center: [-78.4315, -1.4], radiusKm: 0.15, categories: ['activities', 'fitness'] },
  { id: 'ban-bellavista', level: 'spot', townId: 'ban-centro', name: 'Bellavista cross', blurb: 'A white cross on the ridge right above town, reached by a steep 45-minute climb of steps and paths, with the whole valley below.', center: [-78.4195, -1.3905], radiusKm: 0.15, categories: ['viewpoints', 'fitness'] },
  // Casa del Árbol & Runtún
  { id: 'ban-casa-arbol', level: 'spot', townId: 'ban-runtun', name: 'Casa del Árbol swing', blurb: 'A tree house at about 2,600 m, once a volcano-watch post, with swings that fly out over the drop; on a clear morning Tungurahua is right in front of you.', center: [-78.414, -1.362], radiusKm: 0.25, categories: ['viewpoints', 'activities'] },
  // Ruta de las Cascadas
  { id: 'ban-agoyan', level: 'spot', townId: 'ban-cascadas', name: 'Agoyán waterfall', blurb: 'A powerful waterfall just below the Agoyán dam, the first big stop on the road east of town.', center: [-78.375, -1.398], radiusKm: 0.3, categories: ['viewpoints'] },
  { id: 'ban-manto-novia', level: 'spot', townId: 'ban-cascadas', name: 'Manto de la Novia', blurb: 'The Bride’s Veil, a long white fall across the gorge, seen from a little open cable car (tarabita) that swings over the river.', center: [-78.3362, -1.4052], radiusKm: 0.3, categories: ['viewpoints', 'activities'] },
  // Río Verde & Pailón del Diablo
  { id: 'ban-pailon', level: 'spot', townId: 'ban-rio-verde', name: 'Pailón del Diablo', blurb: 'An 80 m waterfall in the cloud forest; paths and stairs lead to platforms and a crawl-through passage right next to the falling water. Expect to get soaked.', center: [-78.2953, -1.4038], radiusKm: 0.3, wiki: ['Pailón del Diablo'], categories: ['viewpoints', 'activities'] },
];

export const BANOS_ZONES: Zone[] = [...BANOS_TOWNS, ...BANOS_SPOTS];
