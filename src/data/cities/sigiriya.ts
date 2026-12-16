// The Cultural Triangle: Sigiriya (with Pidurangala), Dambulla, Habarana, Minneriya and Polonnaruwa, with
// Anuradhapura and Mihintale further north (kept off-screen on arrival by the region's frameKm).
// Coordinates checked against Mapbox search and the Wikipedia articles of each site (WGS84).
// Cannabis: there is no legal way for tourists to buy cannabis in Sri Lanka, so nothing of the kind is listed here.

import { CITY_NO_BEACH, type Zone } from '../phuketZones';

const RUINS: Zone['categories'] = ['temples', 'viewpoints', 'activities', 'food'];

export const SIGIRIYA_TOWNS: Zone[] = [
  { id: 'sig-sigiriya', level: 'town', name: 'Sigiriya', emoji: '🦁', vibes: ['Lion Rock', 'Water gardens', 'Sunrise climbs'], blurb: 'A 5th-century royal citadel on top of a 200 m rock, reached through water gardens, past frescoes and between two giant lion’s paws. The village at its foot has guesthouses and the rival viewpoint of Pidurangala.', center: [80.752, 7.954], radiusKm: 1.5, wiki: ['Sigiriya'], categories: RUINS, pinAnchor: 'left' },
  { id: 'sig-dambulla', level: 'town', name: 'Dambulla', emoji: '🪷', vibes: ['Cave temples', 'Buddha statues', 'Market town'], blurb: 'A market town known for its cave temple complex: five caves full of Buddha statues and painted ceilings, high on a rock with views over the plains.', center: [80.6492, 7.86], radiusKm: 1.0, wiki: ['Dambulla cave temple'], categories: CITY_NO_BEACH, pinAnchor: 'bottom' },
  { id: 'sig-habarana', level: 'town', name: 'Habarana', emoji: '🐘', vibes: ['Safari base', 'Crossroads', 'Village tours'], blurb: 'A crossroads village between Sigiriya, Polonnaruwa and the national parks, where most elephant safaris start.', center: [80.7555, 8.0399], radiusKm: 1.0, wiki: ['Habarana'], categories: ['food', 'activities', 'viewpoints'], pinAnchor: 'top' },
  { id: 'sig-minneriya', level: 'town', name: 'Minneriya', emoji: '🐘', vibes: ['The Gathering', 'Jeep safari', 'Ancient tank'], blurb: 'A national park around a huge ancient reservoir where hundreds of wild elephants gather on the grass in the dry season, usually from about July to October. When the herds move on, safaris go to nearby Kaudulla or Hurulu Eco Park.', center: [80.86, 8.01], radiusKm: 5, wiki: ['Minneriya National Park'], categories: ['activities', 'viewpoints'], pinAnchor: 'right' },
  { id: 'sig-polonnaruwa', level: 'town', name: 'Polonnaruwa', emoji: '🗿', vibes: ['Medieval capital', 'Gal Vihara', 'By bike'], blurb: 'The island’s medieval capital (11th–13th centuries), a UNESCO site of palaces, stupas and the great rock-cut Buddhas of Gal Vihara spread along a vast reservoir. Best seen by bicycle.', center: [81.002, 7.948], radiusKm: 2.0, wiki: ['Polonnaruwa'], categories: RUINS, pinAnchor: 'bottom' },
  { id: 'sig-anuradhapura', level: 'town', name: 'Anuradhapura', emoji: '☸️', vibes: ['Sacred city', 'Giant stupas', 'Bodhi tree'], blurb: 'The first great capital, founded more than 2,000 years ago and still a living pilgrimage city: enormous white and brick stupas, ancient pools and the Sri Maha Bodhi, grown from a cutting of the Buddha’s tree. About 1.5–2 hours from Sigiriya.', center: [80.396, 8.352], radiusKm: 2.5, wiki: ['Anuradhapura'], categories: RUINS, pinAnchor: 'left' },
  { id: 'sig-mihintale', level: 'town', name: 'Mihintale', emoji: '🏔️', vibes: ['Birthplace of Buddhism', 'Stone stairs', 'Poson'], blurb: 'The mountain where Buddhism came to Sri Lanka in the 3rd century BC: a long stone stairway to stupas and a rock summit with wide views, 13 km east of Anuradhapura.', center: [80.5117, 8.3535], radiusKm: 0.8, wiki: ['Mihintale'], categories: ['temples', 'viewpoints'], pinAnchor: 'right' },
];

export const SIGIRIYA_SPOTS: Zone[] = [
  // Sigiriya
  { id: 'sig-lion-rock', level: 'spot', townId: 'sig-sigiriya', name: 'Sigiriya Lion Rock', blurb: 'The climb of about 1,200 steps past the frescoes and the Mirror Wall to the palace ruins on the summit.', center: [80.7597, 7.957], radiusKm: 0.25, wiki: ['Sigiriya'], categories: ['temples', 'viewpoints'] },
  { id: 'sig-water-gardens', level: 'spot', townId: 'sig-sigiriya', name: 'Water gardens', blurb: 'Some of the oldest landscaped gardens in the world, with pools, fountains and boulder gardens leading to the rock.', center: [80.7535, 7.9567], radiusKm: 0.2, categories: ['temples', 'viewpoints'] },
  { id: 'sig-pidurangala', level: 'spot', townId: 'sig-sigiriya', name: 'Pidurangala Rock', blurb: 'The neighbouring rock, with a temple at its foot and a scramble to the top for the classic view of Lion Rock.', center: [80.7619, 7.9656], radiusKm: 0.2, categories: ['viewpoints', 'temples'] },
  // Dambulla
  { id: 'sig-cave-temple', level: 'spot', townId: 'sig-dambulla', name: 'Dambulla cave temple', blurb: 'Five caves with more than 150 Buddha statues and 2,000 m² of paintings, reached by a stair up the rock from the Golden Temple.', center: [80.6492, 7.8567], radiusKm: 0.15, wiki: ['Dambulla cave temple'], categories: ['temples', 'viewpoints'] },
  // Polonnaruwa
  { id: 'sig-quadrangle', level: 'spot', townId: 'sig-polonnaruwa', name: 'The Quadrangle', blurb: 'A raised terrace crowded with the finest buildings of the city, including the round Vatadage relic house.', center: [81.001, 7.9475], radiusKm: 0.12, wiki: ['Polonnaruwa Vatadage'], categories: ['temples'] },
  { id: 'sig-royal-palace', level: 'spot', townId: 'sig-polonnaruwa', name: 'Royal Palace', blurb: 'The thick brick walls of King Parakramabahu’s palace and his elegant council chamber.', center: [81.0003, 7.9436], radiusKm: 0.12, categories: ['temples'] },
  { id: 'sig-rankoth', level: 'spot', townId: 'sig-polonnaruwa', name: 'Rankoth Vehera', blurb: 'The biggest stupa in Polonnaruwa, 54 m high.', center: [81.0034, 7.9582], radiusKm: 0.1, wiki: ['Rankoth Vehera'], categories: ['temples'] },
  { id: 'sig-gal-vihara', level: 'spot', townId: 'sig-polonnaruwa', name: 'Gal Vihara', blurb: 'Four Buddhas carved from one granite rock in the 12th century, including a 14 m reclining Buddha.', center: [81.005, 7.9659], radiusKm: 0.08, wiki: ['Gal Vihara'], categories: ['temples'] },
  { id: 'sig-parakrama', level: 'spot', townId: 'sig-polonnaruwa', name: 'Parakrama Samudra', blurb: 'The vast 12th-century reservoir beside the ruins, lovely at sunset from the embankment road.', center: [80.975, 7.915], radiusKm: 2.0, wiki: ['Parakrama Samudra'], categories: ['viewpoints'] },
  // Anuradhapura
  { id: 'sig-sri-maha-bodhi', level: 'spot', townId: 'sig-anuradhapura', name: 'Sri Maha Bodhi', blurb: 'The sacred fig tree planted in the 3rd century BC from a branch of the tree under which the Buddha found enlightenment.', center: [80.3967, 8.3447], radiusKm: 0.08, wiki: ['Jaya Sri Maha Bodhi'], categories: ['temples'] },
  { id: 'sig-ruwanwelisaya', level: 'spot', townId: 'sig-anuradhapura', name: 'Ruwanwelisaya', blurb: 'A brilliant white stupa ringed by a wall of elephants, busy with pilgrims in white at dusk.', center: [80.3964, 8.35], radiusKm: 0.12, wiki: ['Ruwanwelisaya'], categories: ['temples'] },
  { id: 'sig-thuparamaya', level: 'spot', townId: 'sig-anuradhapura', name: 'Thuparamaya', blurb: 'The first stupa built in Sri Lanka after Buddhism arrived, surrounded by slender stone pillars.', center: [80.3961, 8.3553], radiusKm: 0.06, wiki: ['Thuparamaya'], categories: ['temples'] },
  { id: 'sig-jetavanaramaya', level: 'spot', townId: 'sig-anuradhapura', name: 'Jetavanaramaya', blurb: 'A colossal brick stupa, once the third-tallest building in the ancient world.', center: [80.4036, 8.3517], radiusKm: 0.12, wiki: ['Jetavanaramaya'], categories: ['temples'] },
  { id: 'sig-abhayagiri', level: 'spot', townId: 'sig-anuradhapura', name: 'Abhayagiri', blurb: 'A great stupa and ruined monastery in the forest north of the city, with moonstones and guardstones.', center: [80.3953, 8.3709], radiusKm: 0.2, wiki: ['Abhayagiri Vihāra'], categories: ['temples'] },
  { id: 'sig-isurumuniya', level: 'spot', townId: 'sig-anuradhapura', name: 'Isurumuniya', blurb: 'A rock temple by a pool, with carvings of elephants and the famous “Lovers” relief.', center: [80.3869, 8.3339], radiusKm: 0.08, wiki: ['Isurumuniya'], categories: ['temples'] },
];

export const SIGIRIYA_ZONES: Zone[] = [...SIGIRIYA_TOWNS, ...SIGIRIYA_SPOTS];
