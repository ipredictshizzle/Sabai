// Singapore: one city-state, with neighbourhoods from Marina Bay to Sentosa, Mandai and Changi.
// City, map region and big events. Prices are rough guides in Singapore dollars (S$, SGD) per person;
// check before you go and review every few months.
// Cannabis and all other drugs: illegal in Singapore, with some of the harshest drug laws in the world: long prison
// sentences and caning, the death penalty for trafficking, and residents can be charged for drugs taken abroad.
// No cannabis listings or ideas, ever.
// Keep this neutral travel content: sights, food, transport and festivals. No politics.

import type { City } from '../cities';
import type { Idea } from '../ideas';
import type { Region } from '../regions';
import type { SabaiEvent } from '../events';
import { SINGAPORE_ZONES } from '../cities/singapore';

const HAWKER_NOTE = 'Hawker etiquette: grab a table first (locals “chope” one with a packet of tissues), order at each stall, and return your tray afterwards. Many stalls now take cards or contactless, but carry some cash.';

const SINGAPORE_IDEAS: Idea[] = [
  { id: 'sg-i-supertrees', emoji: '🌳', name: 'Garden Rhapsody at the Supertrees', what: 'sunsets', zone: 'sg-gardens-bay', category: 'viewpoints', price: [0, 0], note: 'Free. The Supertree Grove lights up to music at 19:45 and 20:45 every evening: lie on the ground for the best view. The OCBC Skyway between the trees costs extra.' },
  { id: 'sg-i-domes', emoji: '🌺', name: 'Flower Dome and Cloud Forest', what: 'chill', zone: 'sg-gardens-bay', category: 'activities', price: [45, 60], note: 'About S$45–60 for non-residents for both cooled conservatories. The Cloud Forest’s indoor mountain and waterfall are the highlight; a perfect escape from the midday heat.' },
  { id: 'sg-i-spectra', emoji: '💡', name: 'Spectra light and water show', what: 'sunsets', zone: 'sg-mbs', category: 'viewpoints', price: [0, 0], note: 'Free, on the Event Plaza in front of Marina Bay Sands at 20:00 and 21:00 (plus 22:00 on Fridays and Saturdays). Easy to combine with Garden Rhapsody.' },
  { id: 'sg-i-skypark', emoji: '🏙️', name: 'SkyPark Observation Deck', what: 'sunsets', zone: 'sg-mbs', category: 'viewpoints', price: [32, 40], note: 'About S$32–40 for adults, 56 floors up on Marina Bay Sands. The infinity pool is for hotel guests only; for the view, a drink at the rooftop bar can be a good alternative.' },
  { id: 'sg-i-merlion', emoji: '🦁', name: 'Merlion and the bay walk', what: 'sunsets', zone: 'sg-merlion', category: 'viewpoints', price: [0, 0], note: 'Free. Walk the 3.5 km loop round Marina Bay via the Helix Bridge; prettiest at dusk.' },
  { id: 'sg-i-esplanade', emoji: '🎶', name: 'Free concert at the Esplanade', what: 'events', zone: 'sg-marina-bay', category: 'activities', price: [0, 0], note: 'Free shows on the outdoor stage of the Esplanade, the spiky “durian” theatres by the bay, on many evenings; check its programme.' },
  { id: 'sg-i-satay', emoji: '🍢', name: 'Satay Street at Lau Pa Sat', what: 'food', zone: 'sg-lau-pa-sat', category: 'food', price: [10, 25], note: 'About S$10–25. From 19:00 Boon Tat Street closes and the satay grills come out next to the old market hall. ' + HAWKER_NOTE },
  { id: 'sg-i-chicken-rice', emoji: '🍗', name: 'Hainanese chicken rice at Maxwell', what: 'food', zone: 'sg-maxwell', category: 'food', price: [5, 8], note: 'About S$5–8. Tian Tian is the famous stall (closed on Mondays); there are other good ones in the same hall with shorter queues. ' + HAWKER_NOTE },
  { id: 'sg-i-chinatown-complex', emoji: '🥢', name: 'Hawker feast at Chinatown Complex', what: 'food', zone: 'sg-chinatown', category: 'food', price: [4, 12], note: 'About S$4–12 a dish. Claypot rice, char siew, dumplings and a craft-beer corner upstairs. ' + HAWKER_NOTE },
  { id: 'sg-i-buddha-tooth', emoji: '🛕', name: 'Buddha Tooth Relic Temple', what: 'temples', zone: 'sg-buddha-tooth', category: 'temples', price: [0, 0], note: 'Free. Cover shoulders and knees (shawls are lent at the door). Don’t miss the quiet orchid garden on the roof.' },
  { id: 'sg-i-chinatown-walk', emoji: '🏮', name: 'Chinatown shophouses and temples', what: 'markets', zone: 'sg-chinatown', category: 'activities', price: [0, 0], note: 'Free. Wander Pagoda and Temple streets, then see the Sri Mariamman Hindu temple and the Masjid Jamae mosque, all on South Bridge Road.' },
  { id: 'sg-i-tiong-bahru', emoji: '🥐', name: 'Breakfast in Tiong Bahru', what: 'food', zone: 'sg-tiong-bahru', category: 'food', price: [5, 25], note: 'About S$5–25. Local kopi and chwee kueh at the market upstairs, or croissants at the bakeries, then a walk round the Art Deco flats.' },
  { id: 'sg-i-national-gallery', emoji: '🖼️', name: 'National Gallery Singapore', what: 'museums', zone: 'sg-national-gallery', category: 'temples', price: [20, 30], note: 'About S$20–30 for non-residents. Two grand colonial courthouses joined by a glass roof; the free rooftop garden has views over the Padang to the bay.' },
  { id: 'sg-i-singapore-sling', emoji: '🍹', name: 'Singapore Sling at Raffles', what: 'party', zone: 'sg-civic', category: 'nightlife', price: [35, 45], note: 'About S$35–45 at the Long Bar in Raffles Hotel, where the cocktail was invented, and where you can throw peanut shells on the floor. Smart-casual dress.' },
  { id: 'sg-i-river-cruise', emoji: '🚤', name: 'Bumboat river cruise', what: 'trips', zone: 'sg-clarke-quay', category: 'activities', price: [25, 30], note: 'About S$25–30 for about 40 minutes from Clarke Quay past Boat Quay to Marina Bay. Go after dark for the lights.' },
  { id: 'sg-i-clarke-quay', emoji: '🍻', name: 'Night out at Clarke Quay', what: 'party', zone: 'sg-clarke-quay', category: 'nightlife', price: [15, 40], note: 'A pint costs about S$15–20: alcohol is pricey in Singapore, so look for happy hours. Buying alcohol in shops is banned from 22:30 to 07:00, and drinking in public places then is banned too.' },
  { id: 'sg-i-rooftop', emoji: '🍸', name: 'Rooftop bar over the bay', what: 'party', zone: 'sg-marina-bay', category: 'nightlife', price: [25, 40], note: 'Cocktails about S$25–40, sometimes with a cover charge. Dress smart: no shorts or flip-flops at the smarter rooftops.' },
  { id: 'sg-i-tekka', emoji: '🍛', name: 'Biryani and prata at Tekka Centre', what: 'food', zone: 'sg-tekka', category: 'food', price: [5, 12], note: 'About S$5–12. Follow it with a teh tarik (pulled milk tea). ' + HAWKER_NOTE },
  { id: 'sg-i-little-india', emoji: '🪔', name: 'Little India and the Kali temple', what: 'temples', zone: 'sg-veeramakaliamman', category: 'temples', price: [0, 0], note: 'Free. Take off your shoes and cover your shoulders. Then walk Serangoon Road past the garland stalls to Mustafa Centre, a huge 24-hour department store.' },
  { id: 'sg-i-sultan-mosque', emoji: '🕌', name: 'Sultan Mosque', what: 'temples', zone: 'sg-sultan-mosque', category: 'temples', price: [0, 0], note: 'Free. Visitors are welcome outside prayer times (not on Friday lunchtime); robes are provided. In Ramadan, the street outside becomes a food bazaar in the evenings.' },
  { id: 'sg-i-haji-lane', emoji: '🎨', name: 'Haji Lane and Arab Street', what: 'markets', zone: 'sg-haji-lane', category: 'activities', price: [0, 0], note: 'Free to wander. Murals, small boutiques, textile shops and bars, then Middle Eastern or Malay food on Arab Street and Kandahar Street.' },
  { id: 'sg-i-orchard', emoji: '🛍️', name: 'Shopping on Orchard Road', what: 'markets', zone: 'sg-orchard', category: 'activities', price: [0, 0], note: 'Free to browse. Tourists can claim GST back on bigger purchases: ask the shop and use the eTRS kiosks at Changi before check-in.' },
  { id: 'sg-i-botanic', emoji: '🌿', name: 'Botanic Gardens and the Orchid Garden', what: 'chill', zone: 'sg-botanic', category: 'viewpoints', price: [0, 15], note: 'The gardens are free; the National Orchid Garden is about S$15 for non-residents. Go early in the morning, when it’s cooler.' },
  { id: 'sg-i-chilli-crab', emoji: '🦀', name: 'Chilli crab by the sea', what: 'food', zone: 'sg-east-coast', category: 'food', price: [50, 120], note: 'About S$50–120 a person: crab is sold by weight, so ask the price per kilo before ordering. Mop up the sauce with fried mantou buns. The seafood restaurants along East Coast Park are famous for it.' },
  { id: 'sg-i-uss', emoji: '🎢', name: 'Universal Studios Singapore', what: 'trips', zone: 'sg-uss', category: 'activities', price: [80, 90], note: 'About S$80–90 for a one-day ticket, more on peak days. Buy online and arrive at opening; Express passes cut the queues.' },
  { id: 'sg-i-siloso', emoji: '🏖️', name: 'Beach day on Sentosa', what: 'beach', zone: 'sg-siloso', category: 'beaches', price: [0, 0], note: 'Free beaches; Sentosa Express from VivoCity or walking across the boardwalk are the cheapest ways in. Siloso is the liveliest, Palawan and Tanjong are calmer.' },
  { id: 'sg-i-cable-car', emoji: '🚡', name: 'Cable car from Mount Faber', what: 'sunsets', zone: 'sg-mount-faber', category: 'viewpoints', price: [33, 40], note: 'About S$33–40 return. Ride across the harbour to Sentosa; sunset is the prettiest time.' },
  { id: 'sg-i-zoo', emoji: '🦧', name: 'Singapore Zoo', what: 'chill', zone: 'sg-zoo', category: 'activities', price: [45, 55], note: 'About S$45–55 for adults; combination tickets with the Night Safari or Bird Paradise save money. Mandai is a long way out: take the Mandai Khatib shuttle bus from the MRT, or a Grab.' },
  { id: 'sg-i-night-safari', emoji: '🐆', name: 'Night Safari', what: 'trips', zone: 'sg-night-safari', category: 'activities', price: [50, 60], note: 'About S$50–60 for adults. Book a time slot online; the tram ride and the walking trails both take about an hour. No flash photography.' },
  { id: 'sg-i-katong-laksa', emoji: '🍜', name: 'Katong laksa and Peranakan houses', what: 'food', zone: 'sg-joo-chiat', category: 'food', price: [6, 12], note: 'About S$6–12. Rich coconut curry noodle soup eaten with a spoon only, then a walk to the pastel houses of Koon Seng Road.' },
  { id: 'sg-i-east-coast', emoji: '🚲', name: 'Cycle East Coast Park', what: 'bike', zone: 'sg-east-coast', category: 'rentals', price: [8, 20], per: 'an hour', note: 'About S$8–20 an hour from rental kiosks in the park. Finish with satay and seafood at East Coast Lagoon Food Village.' },
  { id: 'sg-i-jewel', emoji: '💧', name: 'Rain Vortex at Jewel Changi', what: 'chill', zone: 'sg-changi', category: 'activities', price: [0, 0], note: 'Free. The world’s tallest indoor waterfall, with a light-and-sound show in the evening. Allow time before your flight; it is connected to Terminals 1–3.' },
];

export const SINGAPORE_CITIES: City[] = [
  {
    id: 'singapore',
    name: 'Singapore',
    country: 'singapore',
    zones: SINGAPORE_ZONES,
    ideas: SINGAPORE_IDEAS,
    moods: [
      { label: '🌃 Marina Bay', town: 'sg-marina-bay', category: 'viewpoints' },
      { label: '🍜 Hawker centres', town: 'sg-chinatown', category: 'food' },
      { label: '🍸 Rooftop bars', town: 'sg-marina-bay', category: 'nightlife' },
      { label: '🏮 Chinatown', town: 'sg-chinatown', category: 'temples' },
      { label: '🪔 Little India', town: 'sg-little-india', category: 'food' },
      { label: '🕌 Kampong Glam', town: 'sg-kampong-glam', category: 'activities' },
      { label: '🛍️ Orchard Road', town: 'sg-orchard', category: 'activities' },
      { label: '🎢 Sentosa', town: 'sg-sentosa', category: 'beaches' },
      { label: '🦧 Zoo & Night Safari', town: 'sg-mandai', category: 'activities' },
    ],
  },
];

export const SINGAPORE_REGIONS: Region[] = [
  {
    id: 'singapore',
    name: 'Singapore',
    tagline: 'Marina Bay’s skyline and Supertrees, the best hawker food in Asia, Chinatown, Little India, Sentosa and the Night Safari.',
    status: 'live',
    country: 'singapore',
    circle: { center: [103.85, 1.3], radiusKm: 12 },
    pin: [103.8575, 1.2835],
    pinAnchor: 'bottom',
    camera: { center: [103.852, 1.29], zoom: 12.8, pitch: 55, bearing: -10 },
    // Sentosa, Mandai and Changi are trips across the island: open on the centre.
    frameKm: 4,
    photoTitles: ['Marina Bay Sands', 'Gardens by the Bay', 'Singapore', 'Merlion Park', 'Chinatown, Singapore'],
    fallbackPhotos: [
      'https://upload.wikimedia.org/wikipedia/commons/thumb/1/16/Supertree_Grove%2C_Gardens_by_the_Bay%2C_Singapore1.jpg/960px-Supertree_Grove%2C_Gardens_by_the_Bay%2C_Singapore1.jpg',
      'https://upload.wikimedia.org/wikipedia/commons/thumb/f/f9/Marina_Bay_Sands_in_the_evening_-_20101120.jpg/960px-Marina_Bay_Sands_in_the_evening_-_20101120.jpg',
      'https://upload.wikimedia.org/wikipedia/commons/thumb/c/c0/Skyline_of_the_Central_Business_District_of_Singapore_seen_from_across_Marina_Bay_-_20140129.jpg/960px-Skyline_of_the_Central_Business_District_of_Singapore_seen_from_across_Marina_Bay_-_20140129.jpg',
    ],
  },
];

const CNY_SOURCE = { label: 'Wikipedia: Chinese New Year', url: 'https://en.wikipedia.org/wiki/Chinese_New_Year' };

export const SINGAPORE_EVENTS: SabaiEvent[] = [
  {
    id: 'sg-christmas-2026',
    big: true,
    emoji: '🎄',
    name: 'Christmas on A Great Street',
    teaser: 'Orchard Road’s Christmas light-up, with festive villages, light shows and a Christmas Eve street party.',
    start: '2026-11-17',
    end: '2027-01-03',
    confirmed: true,
    town: 'sg-orchard',
    where: 'Orchard Road, from Tanglin to Plaza Singapura',
    at: [103.832, 1.304],
    about: 'Every year since the 1980s, Orchard Road has been lit up for Christmas: the 2026 edition runs from 17 November to 3 January, with lights from about 18:30 every evening, Christmas villages with rides and market stalls outside Ngee Ann City and Shaw House, and the malls competing with giant trees and window displays.',
    tips: [
      'On Christmas Eve part of Orchard Road closes to traffic for a street party from 20:00; it gets very crowded, so take the MRT.',
      'Walk from Orchard MRT towards Somerset after dark for the best of the lights.',
      'Free to see; some rides and attractions in the villages charge.',
    ],
    kind: 'festival',
    source: { label: 'Christmas on A Great Street', url: 'https://christmas.orchardroad.org' },
    planTitle: 'Christmas lights on Orchard Road',
  },
  {
    id: 'sg-nye-2026',
    big: true,
    emoji: '🎆',
    name: 'New Year’s Eve countdown at Marina Bay',
    teaser: 'Fireworks over the bay at midnight, seen from the Merlion, the promenade and the rooftops.',
    start: '2026-12-31',
    end: '2026-12-31',
    confirmed: true,
    town: 'sg-marina-bay',
    where: 'Around Marina Bay: the Merlion, the Esplanade, the Bayfront promenade and Gardens by the Bay',
    at: [103.857, 1.285],
    about: 'Singapore’s biggest party: hundreds of thousands of people gather round Marina Bay for live music and a fireworks display at midnight over the water.',
    tips: [
      'Arrive by about 20:00 for a spot on the waterfront; some areas close when full.',
      'Some roads and MRT exits round the bay close; trains run late on New Year’s Eve.',
      'Rooftop bars and restaurants with a view sell out early.',
    ],
    kind: 'party',
    source: { label: 'Wikipedia: Marina Bay, Singapore', url: 'https://en.wikipedia.org/wiki/Marina_Bay,_Singapore' },
    planTitle: 'New Year’s Eve at Marina Bay',
  },
  {
    id: 'sg-cny-2027',
    big: true,
    emoji: '🧧',
    name: 'Chinese New Year and River Hongbao',
    teaser: 'Chinatown’s street light-up and festive market, then River Hongbao’s giant lanterns, food and fireworks.',
    start: '2027-01-15',
    end: '2027-02-20',
    confirmed: false,
    dateText: 'New Year’s Day is 6 February 2027. Chinatown’s lights usually go up about a month before; River Hongbao runs for about ten days around the New Year, with dates announced in January.',
    town: 'sg-chinatown',
    where: 'Chinatown (Eu Tong Sen Street, New Bridge Road and the street market), and River Hongbao by Marina Bay',
    at: [103.8443, 1.2834],
    about: 'In the weeks before Chinese New Year, Chinatown is hung with lanterns and the year’s zodiac animal, and its streets fill with a festive market selling bak kwa, pineapple tarts and decorations. River Hongbao, Singapore’s big New Year festival since 1987, adds giant lantern sculptures, stage shows, food stalls and fireworks by the bay.',
    tips: [
      'The Chinatown market is busiest in the evenings of the last week before New Year’s Eve.',
      'Many hawker stalls and small shops close for the first two or three days of the New Year; malls and hotels stay open.',
      'Say “Gong xi fa cai” (Happy New Year), and give red packets (hongbao) with even amounts if you visit friends.',
    ],
    kind: 'festival',
    source: CNY_SOURCE,
    planTitle: 'Chinese New Year in Singapore',
  },
  {
    id: 'sg-national-day-2027',
    big: true,
    emoji: '🇸🇬',
    name: 'National Day',
    teaser: 'Singapore’s birthday: the National Day Parade, flypasts and fireworks over Marina Bay.',
    start: '2027-08-09',
    end: '2027-08-09',
    confirmed: true,
    town: 'sg-marina-bay',
    where: 'The parade is held at the Padang or the bay (the venue changes); fireworks over Marina Bay',
    at: [103.8545, 1.2868],
    about: 'On 9 August Singapore celebrates its independence with the National Day Parade: military flypasts, the Red Lions parachute team, shows and fireworks. The whole city is decked in red and white flags.',
    tips: [
      'Parade tickets are balloted for residents; visitors watch from around Marina Bay, which gets very crowded.',
      'Full-dress rehearsals with fireworks take place on several Saturdays in July and August: a quieter way to see the show.',
      'It is a public holiday: expect crowds on the MRT round the bay.',
    ],
    kind: 'holiday',
    source: { label: 'Wikipedia: National Day (Singapore)', url: 'https://en.wikipedia.org/wiki/National_Day_(Singapore)' },
    planTitle: 'National Day in Singapore',
  },
  {
    id: 'sg-f1-2027',
    big: true,
    emoji: '🏎️',
    name: 'Singapore Grand Prix',
    teaser: 'Formula 1’s original night race, on the streets round Marina Bay, with big concerts after the racing.',
    start: '2027-10-08',
    end: '2027-10-10',
    confirmed: true,
    town: 'sg-marina-bay',
    where: 'Marina Bay Street Circuit, round the Padang, the Esplanade and Marina Bay',
    at: [103.859, 1.2915],
    about: 'The Singapore Grand Prix races under floodlights through the city centre, past the colonial buildings and the bay. A ticket also gets you into concerts by big international acts on stages inside the circuit. Race day is Sunday 10 October 2027.',
    tips: [
      'Buy tickets from the official F1 ticketing site; hotel prices round Marina Bay soar that week.',
      'Roads round the circuit close for several days, and some of the bay is fenced off: use the MRT.',
      'Even at night it is hot and humid: drink lots of water.',
    ],
    kind: 'show',
    source: { label: 'Formula 1: 2027 calendar', url: 'https://www.formula1.com/en/racing/2027' },
    planTitle: 'F1 night race in Singapore',
  },
  {
    id: 'sg-deepavali-2027',
    big: true,
    emoji: '🪔',
    name: 'Deepavali in Little India',
    teaser: 'The festival of lights: Serangoon Road glows with arches of lights, and a bazaar sells sweets, saris and garlands.',
    start: '2027-10-27',
    end: '2027-10-28',
    confirmed: false,
    dateText: 'Deepavali is on 28 October 2027 (a public holiday); the Little India light-up usually starts about a month before',
    town: 'sg-little-india',
    where: 'Serangoon Road and the streets of Little India',
    at: [103.8523, 1.3079],
    about: 'Deepavali celebrates the triumph of light over darkness. Weeks ahead, Serangoon Road is decorated with lit-up arches, and the festive bazaars fill with sweets, clothes, lamps and flower garlands. On the day, Hindu families visit the temples and open their homes to friends.',
    tips: [
      'Go on a weekday evening in the weeks before: the eve of Deepavali is extremely crowded.',
      'Take off your shoes and dress modestly to visit the temples.',
      'Say “Happy Deepavali”.',
    ],
    kind: 'festival',
    source: { label: 'Wikipedia: Diwali', url: 'https://en.wikipedia.org/wiki/Diwali' },
    planTitle: 'Deepavali in Little India',
  },
];
