// Birmingham: areas (level 1) and spots (level 2). Coordinates checked against Mapbox search.
// 'temples' shows as Landmarks outside Thailand. No beaches, no cannabis.

import { CITY_NO_BEACH, type Zone } from '../phuketZones';

export const BIRMINGHAM_TOWNS: Zone[] = [
  { id: 'bham-city-centre', level: 'town', name: 'City Centre', emoji: '🛍️', vibes: ['Bullring', 'Christmas market', 'Landmarks'], blurb: 'The Bullring and Selfridges, New Street, the German Christmas market and the Library of Birmingham.', center: [-1.9, 52.479], radiusKm: 0.8, wiki: ['Birmingham city centre', 'Bull Ring, Birmingham'], categories: CITY_NO_BEACH, pinAnchor: 'top' },
  { id: 'bham-jewellery-quarter', level: 'town', name: 'Jewellery Quarter', emoji: '💍', vibes: ['Jewellers', 'Old pubs', 'Heritage'], blurb: 'Hundreds of jewellers in old workshops, a time-capsule museum, catacombs and good pubs.', center: [-1.91, 52.4875], radiusKm: 0.6, wiki: ['Jewellery Quarter'], categories: ['temples', 'activities', 'food', 'nightlife'], pinAnchor: 'left' },
  { id: 'bham-brindleyplace', level: 'town', name: 'Canals & Brindleyplace', emoji: '🛶', vibes: ['Canals', 'Bars', 'Arena'], blurb: 'Gas Street Basin, canal-side bars, the Mailbox and the arena. Birmingham has more canals than Venice.', center: [-1.9095, 52.4775], radiusKm: 0.6, wiki: ['Brindleyplace', 'Gas Street Basin'], categories: ['food', 'nightlife', 'activities', 'viewpoints', 'fitness'], pinAnchor: 'left' },
  { id: 'bham-southside', level: 'town', name: 'Southside', emoji: '🏮', vibes: ['Chinatown', 'Gay Village', 'Theatre'], blurb: 'Chinese Quarter restaurants, the Hippodrome theatre and the Hurst Street gay village.', center: [-1.8965, 52.4735], radiusKm: 0.4, wiki: ['Southside, Birmingham', 'Birmingham Chinatown'], categories: ['food', 'nightlife', 'activities'], pinAnchor: 'bottom' },
  { id: 'bham-digbeth', level: 'town', name: 'Digbeth', emoji: '🎨', vibes: ['Street art', 'Clubs', 'Warehouses'], blurb: 'Creative quarter of street art, warehouses, gig venues and street food. Birmingham City’s St Andrew’s is nearby.', center: [-1.882, 52.4755], radiusKm: 0.7, wiki: ['Digbeth', 'Custard Factory'], categories: ['nightlife', 'food', 'activities', 'fitness'], pinAnchor: 'right' },
  { id: 'bham-aston', level: 'town', name: 'Aston', emoji: '🦁', vibes: ['Aston Villa', 'Villa Park', 'Jacobean hall'], blurb: 'Aston Villa’s Villa Park and the Jacobean Aston Hall next door. Train to Witton or Aston.', center: [-1.8835, 52.508], radiusKm: 0.7, wiki: ['Villa Park', 'Aston Hall'], categories: ['activities', 'temples', 'food', 'nightlife'], pinAnchor: 'right' },
  { id: 'bham-edgbaston', level: 'town', name: 'Edgbaston', emoji: '🏏', vibes: ['Cricket', 'Gardens', 'Leafy'], blurb: 'Edgbaston cricket ground, the Botanical Gardens and leafy Victorian streets.', center: [-1.915, 52.461], radiusKm: 1.2, wiki: ['Edgbaston', 'Edgbaston Cricket Ground'], categories: ['activities', 'viewpoints', 'food', 'fitness'], pinAnchor: 'left' },
  { id: 'bham-bournville', level: 'town', name: 'Bournville', emoji: '🍫', vibes: ['Cadbury World', 'Model village', 'Family day'], blurb: 'The chocolate village built by the Cadburys, with Cadbury World. Train to Bournville.', center: [-1.9335, 52.4295], radiusKm: 0.7, wiki: ['Bournville', 'Cadbury World'], categories: ['activities', 'food', 'temples', 'viewpoints'], pinAnchor: 'bottom' },
];

export const BIRMINGHAM_SPOTS: Zone[] = [
  // City Centre
  { id: 'bham-bullring', level: 'spot', townId: 'bham-city-centre', name: 'Bullring & Selfridges', blurb: 'Big shopping centre with the famous silver-disc Selfridges building.', center: [-1.8935, 52.4772], radiusKm: 0.25, wiki: ['Bull Ring, Birmingham', 'Selfridges Birmingham'], categories: ['activities', 'food'] },
  { id: 'bham-library', level: 'spot', townId: 'bham-city-centre', name: 'Library of Birmingham', blurb: 'Free library with roof gardens and a city view from the top floor.', center: [-1.9085, 52.4797], radiusKm: 0.15, wiki: ['Library of Birmingham'], categories: ['temples', 'viewpoints'] },
  { id: 'bham-museum', level: 'spot', townId: 'bham-city-centre', name: 'Birmingham Museum & Art Gallery', blurb: 'Free. Pre-Raphaelite paintings and the Staffordshire Hoard.', center: [-1.9033, 52.4804], radiusKm: 0.15, wiki: ['Birmingham Museum and Art Gallery'], categories: ['temples', 'activities'] },
  { id: 'bham-victoria-square', level: 'spot', townId: 'bham-city-centre', name: 'Victoria Square', blurb: 'Council House square and the heart of the Frankfurt Christmas Market.', center: [-1.9027, 52.4796], radiusKm: 0.15, categories: ['activities', 'food', 'temples'] },
  // Jewellery Quarter
  { id: 'bham-jq-museum', level: 'spot', townId: 'bham-jewellery-quarter', name: 'Museum of the Jewellery Quarter', blurb: 'A jewellery workshop left as it was when it closed in 1981. Guided tours.', center: [-1.9121, 52.4906], radiusKm: 0.12, wiki: ['Museum of the Jewellery Quarter'], categories: ['temples', 'activities'] },
  { id: 'bham-st-pauls-square', level: 'spot', townId: 'bham-jewellery-quarter', name: 'St Paul’s Square', blurb: 'Georgian square with bars and restaurants around the church.', center: [-1.9058, 52.4852], radiusKm: 0.15, wiki: ['St Paul\'s Square, Birmingham'], categories: ['nightlife', 'food', 'temples'] },
  { id: 'bham-warstone-lane', level: 'spot', townId: 'bham-jewellery-quarter', name: 'Warstone Lane Cemetery', blurb: 'Victorian cemetery with terraced catacombs. Free.', center: [-1.9148, 52.4885], radiusKm: 0.15, wiki: ['Warstone Lane Cemetery'], categories: ['temples'] },
  // Canals & Brindleyplace
  { id: 'bham-gas-street', level: 'spot', townId: 'bham-brindleyplace', name: 'Gas Street Basin', blurb: 'Narrowboats, canal-side pubs and towpath walks.', center: [-1.9097, 52.477], radiusKm: 0.15, wiki: ['Gas Street Basin'], categories: ['viewpoints', 'nightlife', 'food'] },
  { id: 'bham-mailbox', level: 'spot', townId: 'bham-brindleyplace', name: 'The Mailbox', blurb: 'Old Royal Mail building with restaurants and bars on the canal.', center: [-1.9043, 52.4762], radiusKm: 0.15, wiki: ['Mailbox Birmingham'], categories: ['food', 'nightlife', 'activities'] },
  { id: 'bham-arena', level: 'spot', townId: 'bham-brindleyplace', name: 'Utilita Arena Birmingham', blurb: 'Big indoor arena for concerts and sport, by the canal.', center: [-1.915, 52.4797], radiusKm: 0.15, wiki: ['Arena Birmingham'], categories: ['activities'] },
  // Southside
  { id: 'bham-arcadian', level: 'spot', townId: 'bham-southside', name: 'The Arcadian', blurb: 'Bars, karaoke and Chinese restaurants around a courtyard.', center: [-1.8969, 52.4748], radiusKm: 0.12, categories: ['nightlife', 'food'] },
  { id: 'bham-hippodrome', level: 'spot', townId: 'bham-southside', name: 'Birmingham Hippodrome', blurb: 'Big theatre for touring musicals, ballet and the Christmas panto.', center: [-1.8981, 52.4743], radiusKm: 0.1, wiki: ['Birmingham Hippodrome'], categories: ['activities'] },
  // Digbeth
  { id: 'bham-custard-factory', level: 'spot', townId: 'bham-digbeth', name: 'Custard Factory', blurb: 'Old Bird’s Custard works: indie shops, cafés and street art.', center: [-1.884, 52.4753], radiusKm: 0.15, wiki: ['Custard Factory'], categories: ['activities', 'food', 'nightlife'] },
  { id: 'bham-o2-institute', level: 'spot', townId: 'bham-digbeth', name: 'O2 Institute', blurb: 'Gig venue in a grand old building on Digbeth High Street.', center: [-1.8874, 52.4756], radiusKm: 0.1, wiki: ['Digbeth Institute'], categories: ['nightlife', 'activities'] },
  { id: 'bham-st-andrews', level: 'spot', townId: 'bham-digbeth', name: 'St Andrew’s', blurb: 'Birmingham City’s ground, a 20-minute walk from Digbeth.', center: [-1.8682, 52.4757], radiusKm: 0.3, wiki: ['St Andrew\'s (stadium)'], categories: ['activities'] },
  // Aston
  { id: 'bham-villa-park', level: 'spot', townId: 'bham-aston', name: 'Villa Park', blurb: 'Aston Villa’s home since 1897. Stadium tours on non-match days.', center: [-1.885, 52.5091], radiusKm: 0.3, wiki: ['Villa Park'], categories: ['activities'] },
  { id: 'bham-aston-hall', level: 'spot', townId: 'bham-aston', name: 'Aston Hall', blurb: 'Jacobean mansion in Aston Park. Open some days from spring to autumn.', center: [-1.882, 52.5065], radiusKm: 0.2, wiki: ['Aston Hall'], categories: ['temples', 'viewpoints'] },
  // Edgbaston
  { id: 'bham-edgbaston-cricket', level: 'spot', townId: 'bham-edgbaston', name: 'Edgbaston Stadium', blurb: 'Warwickshire’s ground and one of England’s loudest Test venues.', center: [-1.9027, 52.4559], radiusKm: 0.3, wiki: ['Edgbaston Cricket Ground'], categories: ['activities'] },
  { id: 'bham-botanical-gardens', level: 'spot', townId: 'bham-edgbaston', name: 'Birmingham Botanical Gardens', blurb: 'Glasshouses and 15 acres of gardens.', center: [-1.9293, 52.4665], radiusKm: 0.2, wiki: ['Birmingham Botanical Gardens'], categories: ['viewpoints', 'activities'] },
  // Bournville
  { id: 'bham-cadbury-world', level: 'spot', townId: 'bham-bournville', name: 'Cadbury World', blurb: 'Chocolate-making tour with free samples. Book ahead, especially in school holidays.', center: [-1.9322, 52.43], radiusKm: 0.2, wiki: ['Cadbury World'], categories: ['activities', 'food'] },
  { id: 'bham-bournville-green', level: 'spot', townId: 'bham-bournville', name: 'Bournville Village Green', blurb: 'The model village’s green, Rest House and carillon. Pretty and quiet.', center: [-1.9356, 52.4299], radiusKm: 0.2, wiki: ['Bournville'], categories: ['temples', 'viewpoints'] },
];

export const BIRMINGHAM_ZONES: Zone[] = [...BIRMINGHAM_TOWNS, ...BIRMINGHAM_SPOTS];
