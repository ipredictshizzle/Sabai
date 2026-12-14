// Manchester (with Salford Quays): areas (level 1) and spots (level 2). Coordinates checked
// against Mapbox search. 'temples' shows as Landmarks outside Thailand. No beaches, no cannabis.

import { CITY_NO_BEACH, type Zone } from '../phuketZones';

export const MANCHESTER_TOWNS: Zone[] = [
  { id: 'mcr-city-centre', level: 'town', name: 'City Centre', emoji: '🐝', vibes: ['Christmas markets', 'Landmarks', 'Shopping'], blurb: 'Deansgate, Albert Square and the cathedral: the Christmas markets, the National Football Museum and the big shops.', center: [-2.2435, 53.4815], radiusKm: 0.8, wiki: ['Manchester city centre', 'Manchester Cathedral'], categories: CITY_NO_BEACH, pinAnchor: 'left' },
  { id: 'mcr-northern-quarter', level: 'town', name: 'Northern Quarter', emoji: '🎨', vibes: ['Indie bars', 'Vintage', 'Street art'], blurb: 'Independent bars, record shops, street art and Afflecks. The best area for a night out.', center: [-2.2355, 53.4835], radiusKm: 0.45, wiki: ['Northern Quarter, Manchester', 'Afflecks'], categories: ['food', 'nightlife', 'activities', 'fitness'], pinAnchor: 'top' },
  { id: 'mcr-ancoats', level: 'town', name: 'Ancoats', emoji: '🍕', vibes: ['Foodie', 'Old mills', 'Marina'], blurb: 'Old cotton mills turned into some of the city’s best restaurants, bakeries and canal-side bars.', center: [-2.2275, 53.4845], radiusKm: 0.45, wiki: ['Ancoats', 'New Islington'], categories: ['food', 'nightlife', 'viewpoints'], pinAnchor: 'right' },
  { id: 'mcr-gay-village', level: 'town', name: 'Gay Village', emoji: '🏳️‍🌈', vibes: ['Canal Street', 'Late bars', 'Pride'], blurb: 'Canal Street’s bars and clubs, Mayfield Park and the big warehouse gigs at Depot Mayfield.', center: [-2.2345, 53.4765], radiusKm: 0.45, wiki: ['Canal Street, Manchester'], categories: ['nightlife', 'food', 'activities', 'temples'], pinAnchor: 'bottom' },
  { id: 'mcr-castlefield', level: 'town', name: 'Castlefield', emoji: '🚂', vibes: ['Canals', 'Viaducts', 'Beer gardens'], blurb: 'Canal basins, Victorian viaducts and the Science and Industry Museum. Great pub terraces in summer.', center: [-2.2545, 53.4755], radiusKm: 0.5, wiki: ['Castlefield', 'Science and Industry Museum'], categories: ['temples', 'viewpoints', 'nightlife', 'food', 'activities'], pinAnchor: 'left' },
  { id: 'mcr-salford-quays', level: 'town', name: 'Salford Quays', emoji: '📺', vibes: ['MediaCity', 'Waterfront', 'Museums'], blurb: 'The BBC at MediaCity, the Lowry arts centre and IWM North. Tram to MediaCityUK.', center: [-2.2975, 53.4715], radiusKm: 0.8, wiki: ['Salford Quays', 'MediaCityUK'], categories: ['temples', 'activities', 'food', 'viewpoints', 'fitness'], pinAnchor: 'top' },
  { id: 'mcr-old-trafford', level: 'town', name: 'Old Trafford', emoji: '🔴', vibes: ['Man United', 'Theatre of Dreams', 'Cricket'], blurb: 'Manchester United’s stadium and Lancashire’s cricket ground. Tram to Old Trafford or Exchange Quay.', center: [-2.289, 53.4605], radiusKm: 0.8, wiki: ['Old Trafford', 'Old Trafford Cricket Ground'], categories: ['activities', 'food', 'nightlife'], pinAnchor: 'bottom' },
  { id: 'mcr-etihad', level: 'town', name: 'Etihad Campus', emoji: '🩵', vibes: ['Man City', 'Co-op Live', 'Velodrome'], blurb: 'Manchester City’s stadium, the giant Co-op Live arena and the national velodrome. Tram to Etihad Campus.', center: [-2.1975, 53.4845], radiusKm: 0.7, wiki: ['Etihad Stadium', 'Co-op Live'], categories: ['activities', 'fitness', 'food', 'nightlife'], pinAnchor: 'right' },
];

export const MANCHESTER_SPOTS: Zone[] = [
  // City Centre
  { id: 'mcr-cathedral', level: 'spot', townId: 'mcr-city-centre', name: 'Manchester Cathedral', blurb: 'Medieval cathedral by Cathedral Gardens, free to visit.', center: [-2.2443, 53.4851], radiusKm: 0.15, wiki: ['Manchester Cathedral'], categories: ['temples'] },
  { id: 'mcr-football-museum', level: 'spot', townId: 'mcr-city-centre', name: 'National Football Museum', blurb: 'The story of English football in the glass Urbis building. Book a penalty shoot-out.', center: [-2.2422, 53.4858], radiusKm: 0.15, wiki: ['National Football Museum'], categories: ['temples', 'activities'] },
  { id: 'mcr-john-rylands', level: 'spot', townId: 'mcr-city-centre', name: 'John Rylands Library', blurb: 'Free gothic library on Deansgate that looks like Hogwarts.', center: [-2.2487, 53.4803], radiusKm: 0.15, wiki: ['John Rylands Research Institute and Library'], categories: ['temples'] },
  { id: 'mcr-albert-square', level: 'spot', townId: 'mcr-city-centre', name: 'Albert Square', blurb: 'The Town Hall square and the biggest Christmas market site.', center: [-2.245, 53.4797], radiusKm: 0.15, wiki: ['Manchester Town Hall'], categories: ['activities', 'food', 'temples'] },
  // Northern Quarter
  { id: 'mcr-afflecks', level: 'spot', townId: 'mcr-northern-quarter', name: 'Afflecks', blurb: 'Four floors of indie stalls, vintage clothes and odd things since 1982.', center: [-2.2362, 53.4826], radiusKm: 0.15, wiki: ['Afflecks'], categories: ['activities'] },
  { id: 'mcr-stevenson-square', level: 'spot', townId: 'mcr-northern-quarter', name: 'Stevenson Square', blurb: 'Bars and street art, with outdoor tables in summer.', center: [-2.2337, 53.4824], radiusKm: 0.15, categories: ['nightlife', 'food'] },
  { id: 'mcr-mackie-mayor', level: 'spot', townId: 'mcr-northern-quarter', name: 'Mackie Mayor', blurb: 'Food hall in a restored Victorian market. Busy at weekends.', center: [-2.2351, 53.4855], radiusKm: 0.12, categories: ['food', 'nightlife'] },
  // Ancoats
  { id: 'mcr-cutting-room-square', level: 'spot', townId: 'mcr-ancoats', name: 'Cutting Room Square', blurb: 'The heart of Ancoats, ringed by pizza, bakeries and bars.', center: [-2.2291, 53.4844], radiusKm: 0.15, categories: ['food', 'nightlife'] },
  { id: 'mcr-new-islington-marina', level: 'spot', townId: 'mcr-ancoats', name: 'New Islington Marina', blurb: 'Canal boats and waterside bars. A nice short walk.', center: [-2.2235, 53.4828], radiusKm: 0.2, wiki: ['New Islington'], categories: ['viewpoints', 'nightlife'] },
  // Gay Village
  { id: 'mcr-canal-street', level: 'spot', townId: 'mcr-gay-village', name: 'Canal Street', blurb: 'The heart of the Village. Bars along the canal, busiest on Friday and Saturday.', center: [-2.2363, 53.4768], radiusKm: 0.2, wiki: ['Canal Street, Manchester'], categories: ['nightlife', 'food'] },
  { id: 'mcr-sackville-gardens', level: 'spot', townId: 'mcr-gay-village', name: 'Sackville Gardens', blurb: 'Small park with the Alan Turing memorial.', center: [-2.2361, 53.4766], radiusKm: 0.12, wiki: ['Sackville Gardens'], categories: ['temples'] },
  { id: 'mcr-mayfield', level: 'spot', townId: 'mcr-gay-village', name: 'Mayfield Park & Depot', blurb: 'New riverside park next to Depot Mayfield, a huge warehouse for gigs and food festivals.', center: [-2.2272, 53.4757], radiusKm: 0.25, wiki: ['Mayfield Park'], categories: ['activities', 'nightlife'] },
  // Castlefield
  { id: 'mcr-science-museum', level: 'spot', townId: 'mcr-castlefield', name: 'Science and Industry Museum', blurb: 'Free. Steam engines and the world’s oldest passenger station.', center: [-2.2546, 53.4771], radiusKm: 0.2, wiki: ['Science and Industry Museum'], categories: ['temples', 'activities'] },
  { id: 'mcr-castlefield-basin', level: 'spot', townId: 'mcr-castlefield', name: 'Castlefield Basin', blurb: 'Canal basin with pub terraces under the railway arches.', center: [-2.2534, 53.474], radiusKm: 0.2, wiki: ['Castlefield'], categories: ['nightlife', 'viewpoints', 'food'] },
  { id: 'mcr-castlefield-viaduct', level: 'spot', townId: 'mcr-castlefield', name: 'Castlefield Viaduct', blurb: 'An old railway viaduct turned into a sky park. Free; book a slot at busy times.', center: [-2.2585, 53.4748], radiusKm: 0.15, categories: ['viewpoints'] },
  // Salford Quays
  { id: 'mcr-mediacity', level: 'spot', townId: 'mcr-salford-quays', name: 'MediaCityUK', blurb: 'BBC and ITV studios on the water, with bars and the Lowry Outlet.', center: [-2.2989, 53.4727], radiusKm: 0.3, wiki: ['MediaCityUK'], categories: ['activities', 'food'] },
  { id: 'mcr-the-lowry', level: 'spot', townId: 'mcr-salford-quays', name: 'The Lowry', blurb: 'Theatre and free gallery of L. S. Lowry’s matchstick paintings.', center: [-2.296, 53.4708], radiusKm: 0.15, wiki: ['The Lowry'], categories: ['temples', 'activities'] },
  { id: 'mcr-iwm-north', level: 'spot', townId: 'mcr-salford-quays', name: 'IWM North', blurb: 'Free war museum in a striking building. A 15-minute walk from Old Trafford.', center: [-2.299, 53.4698], radiusKm: 0.15, wiki: ['Imperial War Museum North'], categories: ['temples'] },
  // Old Trafford
  { id: 'mcr-old-trafford-stadium', level: 'spot', townId: 'mcr-old-trafford', name: 'Old Trafford', blurb: 'Manchester United’s 74,000-seat “Theatre of Dreams”. Museum and tours most non-match days.', center: [-2.2913, 53.4631], radiusKm: 0.35, wiki: ['Old Trafford'], categories: ['activities'] },
  { id: 'mcr-lancashire-cricket', level: 'spot', townId: 'mcr-old-trafford', name: 'Emirates Old Trafford', blurb: 'Lancashire’s cricket ground: Tests, T20 and The Hundred in summer.', center: [-2.2869, 53.4563], radiusKm: 0.3, wiki: ['Old Trafford Cricket Ground'], categories: ['activities'] },
  // Etihad Campus
  { id: 'mcr-etihad-stadium', level: 'spot', townId: 'mcr-etihad', name: 'Etihad Stadium', blurb: 'Manchester City’s home. Stadium tours most non-match days.', center: [-2.2004, 53.4832], radiusKm: 0.35, wiki: ['Etihad Stadium'], categories: ['activities'] },
  { id: 'mcr-co-op-live', level: 'spot', townId: 'mcr-etihad', name: 'Co-op Live', blurb: 'The UK’s biggest indoor arena, next to the stadium.', center: [-2.1999, 53.4864], radiusKm: 0.2, wiki: ['Co-op Live'], categories: ['activities', 'nightlife'] },
  { id: 'mcr-velodrome', level: 'spot', townId: 'mcr-etihad', name: 'National Cycling Centre', blurb: 'The velodrome where Team GB trains. Taster sessions on the track and BMX.', center: [-2.1919, 53.4856], radiusKm: 0.2, wiki: ['National Cycling Centre'], categories: ['fitness', 'activities'] },
];

export const MANCHESTER_ZONES: Zone[] = [...MANCHESTER_TOWNS, ...MANCHESTER_SPOTS];
