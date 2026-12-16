// The Maldives: atolls and islands rather than cities, so the three "cities" are areas. Malé & the airport
// (Malé, Velana airport on Hulhulé, Hulhumalé and Villimalé), Maafushi & the local islands of Kaafu (the
// guesthouse side: Maafushi, Guraidhoo, Gulhi, Himmafushi, Huraa, Thulusdhoo and Dhiffushi) and Ari Atoll
// (whale sharks and mantas, sandbanks, resort islands, and the local islands of Dhigurah, Dhangethi, Rasdhoo,
// Ukulhas and Thoddoo).
// Prices are rough guides in Maldivian rufiyaa (Rf) per person, unless `per` says otherwise. Resorts, excursions,
// dive centres and speedboats usually quote in US dollars (about Rf 15.4 to the dollar), and resort bills add a
// service charge, tourism GST and a nightly green tax: review these every few months.
// Local islands are conservative Muslim communities: no alcohol (only at resorts and on liveaboard boats),
// swimwear only on the designated bikini beaches. Keep ideas respectful of that.
// Cannabis: drugs, cannabis and CBD included, are strictly illegal in the Maldives, with very long prison
// sentences, so no cannabis listings or ideas, ever.
// Keep this neutral travel content: sights, food, the sea, transport and festivals. No politics.

import type { City } from '../cities';
import type { Idea } from '../ideas';
import type { Region } from '../regions';
import type { SabaiEvent } from '../events';
import { MALE_ZONES } from '../cities/male';
import { MAAFUSHI_ZONES } from '../cities/maafushi';
import { ARI_ZONES } from '../cities/ari';

const LOCAL = 'This is a local island: cover shoulders and knees away from the bikini beach, and there is no alcohol.';
const REEF = 'Never stand on, touch or kick the coral, don’t feed or touch fish, turtles or rays, and use reef-safe sunscreen (or a rash vest).';
const SHARK = 'Whale-shark rules: keep at least 3 m away (4 m from the tail), never touch, chase or block its path, no flash, and limited swimmers per shark. Choose an operator that follows the code and briefs you first.';
const MANTA = 'Manta etiquette: float quietly above or to the side, never touch, chase or swim over a cleaning station, and no flash. Divers stay low behind the reef edge.';
const FERRY = 'Public ferries are cheap but slow and run on limited timetables, with no service on Fridays on many routes: check the current timetable with MTCC, or with your guesthouse, before you plan.';
const USD = 'Priced in US dollars (about Rf 15.4 to the dollar).';

const MALE_IDEAS: Idea[] = [
  { id: 'mle-i-friday-mosque', emoji: '🕌', name: 'Malé Friday Mosque (Hukuru Miskiy)', what: 'temples', zone: 'mle-friday-mosque', category: 'temples', price: [0, 0], note: 'Free to see from outside. Finished in 1658, it is built from coral-stone blocks carved with Arabic calligraphy and patterns, with a graveyard of carved headstones. Going inside usually needs permission (ask at the Ministry of Islamic Affairs nearby). Dress modestly, and avoid prayer times and Friday midday.' },
  { id: 'mle-i-islamic-centre', emoji: '🕌', name: 'The Islamic Centre and Republic Square', what: 'temples', zone: 'mle-islamic-centre', category: 'temples', price: [0, 0], note: 'Free. The golden dome of the Grand Friday Mosque rises over the square with the giant flag. Visitors are usually allowed in outside prayer times if dressed modestly (long trousers or skirt, covered shoulders; women cover their hair). Ask at the entrance.' },
  { id: 'mle-i-museum', emoji: '🏺', name: 'National Museum and Sultan Park', what: 'museums', zone: 'mle-national-museum', category: 'temples', price: [50, 200], note: 'A small fee for foreigners. Coral-stone carvings from the islands’ Buddhist past, sultans’ thrones, palanquins and lacquerwork, in the grounds of the old royal palace. Check opening hours, which are shorter on Fridays and change in Ramadan.' },
  { id: 'mle-i-art-gallery', emoji: '🖼️', name: 'National Art Gallery', what: 'museums', zone: 'mle-art-gallery', category: 'temples', price: [0, 50], note: 'Free or a small fee. Changing exhibitions of Maldivian art, photography and crafts, a quick and air-conditioned stop next to the museum.' },
  { id: 'mle-i-fish-market', emoji: '🐟', name: 'The fish market', what: 'markets', zone: 'mle-fish-market', category: 'food', price: [0, 0], note: 'Free. Come in the afternoon, when the dhonis unload skipjack and yellowfin tuna and men gut them at speed on the tiled floor. It is a working market: stay out of the way, and ask before you photograph people.' },
  { id: 'mle-i-local-market', emoji: '🥥', name: 'The local market', what: 'markets', zone: 'mle-local-market', category: 'food', price: [0, 300], note: 'Free to browse. Coconuts, bananas and chillies from the islands, smoked and dried tuna, betel leaves and sweets. Try a fresh coconut or a bag of local snacks.' },
  { id: 'mle-i-hedhikaa', emoji: '🥟', name: 'Short eats (hedhikaa) in a tea shop', what: 'food', zone: 'mle-male', category: 'food', price: [20, 100], note: 'About Rf 20–100. In the late afternoon, Malé’s tea shops lay out plates of hedhikaa: tuna patties (gulha), fish rolls, bajiya and sweets, with sweet black tea. You pay for what you eat.' },
  { id: 'mle-i-mas-huni', emoji: '🍳', name: 'Mas huni breakfast', what: 'food', zone: 'mle-male', category: 'food', price: [40, 120], note: 'About Rf 40–120. The national breakfast: tuna mixed with grated coconut, onion, chilli and lime, scooped up with warm roshi flatbread and a cup of tea.' },
  { id: 'mle-i-garudhiya', emoji: '🍲', name: 'Garudhiya, the tuna broth', what: 'food', zone: 'mle-male', category: 'food', price: [60, 180], note: 'About Rf 60–180. A clear tuna soup eaten with rice, lime, chilli and onion: simple, salty and the taste of the islands. Local cafés serve it at lunch; mas riha (tuna curry) is the richer cousin.' },
  { id: 'mle-i-souvenirs', emoji: '🛍️', name: 'Souvenir shops by the market', what: 'markets', zone: 'mle-local-market', category: 'activities', price: [100, 1500], note: 'About Rf 100–1,500. Lacquerwork boxes, woven mats, model dhonis and T-shirts in the shops near the markets. Prices are often in US dollars: ask, and don’t buy anything made from coral, turtle shell or shells, which you may not export.' },
  { id: 'mle-i-artificial-beach', emoji: '🏖️', name: 'Evening at the Artificial Beach', what: 'beach', zone: 'mle-artificial-beach', category: 'beaches', price: [0, 100], note: 'Free. Malé’s small city beach fills with families in the cooler evening, with kiosks and juice bars on the road behind. Swim covered up, as locals do. Around the corner at Raalhugandu, local surfers ride the waves off the tetrapods; it is only for experienced surfers.' },
  { id: 'mle-i-seafront', emoji: '🌅', name: 'Sunset walk past the Tsunami Monument', what: 'sunsets', zone: 'mle-tsunami-monument', category: 'viewpoints', price: [0, 0], note: 'Free. Walk the south-west seafront in the evening, past the tsunami memorial and the busy ferry terminal, as the sun sets over the atoll.' },
  { id: 'mle-i-king-salman', emoji: '🕌', name: 'King Salman Mosque', what: 'temples', zone: 'mle-king-salman', category: 'temples', price: [0, 0], note: 'Free to see from outside. A huge new mosque with five minarets and a tent-like roof, next to the Artificial Beach. It is a place of worship: dress modestly if you go near, and ask before going in.' },
  { id: 'mle-i-villimale', emoji: '🌴', name: 'Ferry to Villimalé', what: 'beach', zone: 'mle-villimale', category: 'beaches', price: [5, 30], note: 'A few rufiyaa each way on ferries that leave every few minutes from the Villingili ferry terminal. Walk the shady lanes, swim at the small beach (covered up: it is a local island) and stay for the sunset.' },
  { id: 'mle-i-hulhumale-beach', emoji: '🏖️', name: 'Hulhumalé beach and promenade', what: 'beach', zone: 'mle-hulhumale-beach', category: 'beaches', price: [0, 0], note: 'Free. A long sandy beach with shade trees and a promenade, lovely at sunrise. This is a local beach, so swim in shorts and a T-shirt rather than a bikini. ' + REEF },
  { id: 'mle-i-hulhumale-cafes', emoji: '☕', name: 'Cafés on the Hulhumalé seafront', what: 'food', zone: 'mle-hulhumale-beach', category: 'food', price: [100, 400], note: 'About Rf 100–400. Coffee, fresh juices, seafood and Maldivian food at the cafés behind the beach, busiest in the evening. There is no alcohol anywhere in Hulhumalé or Malé.' },
  { id: 'mle-i-dolphins', emoji: '🐬', name: 'Sunset dolphin cruise', what: 'trips', zone: 'mle-hulhumale', category: 'activities', price: [450, 900], note: 'About Rf 450–900 (US$30–60). Guesthouses in Hulhumalé run evening dhoni trips to look for spinner dolphins. ' + USD + ' Boats should slow down and let the dolphins come to them, not chase them.' },
  { id: 'mle-i-snorkel', emoji: '🤿', name: 'Snorkel trip from Hulhumalé', what: 'trips', zone: 'mle-hulhumale', category: 'activities', price: [600, 1200], note: 'About Rf 600–1,200 (US$40–80) for a half day with gear, visiting reefs and a sandbank in North Malé Atoll. ' + REEF },
  { id: 'mle-i-victory', emoji: '⚓', name: 'Dive the Maldive Victory wreck', what: 'trips', zone: 'mle-victory-wreck', category: 'activities', price: [1100, 1800], note: 'About Rf 1,100–1,800 (US$70–120) for one dive with gear, with dive centres in Malé and Hulhumalé. The cargo ship sank in 1981 and is now covered in coral and fish, but currents can be strong: for experienced, certified divers. Don’t fly within 18–24 hours of diving.' },
  { id: 'mle-i-airport-hotel', emoji: '🍺', name: 'A drink at the airport hotel', what: 'party', zone: 'mle-hulhule-hotel', category: 'nightlife', price: [120, 400], note: 'About Rf 120–400 a drink. Alcohol is banned in Malé, Hulhumalé and on all local islands; the Hulhulé Island Hotel on the airport island is one of the few places nearby that serves it to visitors, handy before a late flight. Never bring alcohol into the country: customs will take it.' },
  { id: 'mle-i-airport-ferry', emoji: '⛴️', name: 'The airport ferry to Malé', what: 'bike', zone: 'mle-airport-ferry', category: 'rentals', price: [10, 30], per: 'one way', note: 'A few rufiyaa, about 10–15 minutes across the lagoon, round the clock. Buses and taxis also cross the Sinamalé Bridge from the airport to Malé and Hulhumalé. Taxis in Malé charge low fixed fares; have small notes ready.' },
  { id: 'mle-i-seaplane', emoji: '🛩️', name: 'Seaplane to a resort', what: 'bike', zone: 'mle-velana', category: 'rentals', price: [7500, 16000], per: 'return', note: 'About Rf 7,500–16,000 (US$500–1,000+) return, booked through your resort. Seaplanes fly only in daylight, so late arrivals may have to stay a night near the airport. Baggage allowances are strict (often around 20 kg): check before you pack. The views of the atolls are unforgettable.' },
  { id: 'mle-i-boats', emoji: '🚤', name: 'Speedboats and public ferries to the islands', what: 'bike', zone: 'mle-villingili-ferry', category: 'rentals', price: [30, 1000], per: 'one way', note: 'Public ferries cost a few dollars, shared speedboats about Rf 400–1,000 (US$25–65) depending on the island. Speedboats leave from the jetties near the airport arrivals hall and around Malé; ask your guesthouse which. ' + FERRY },
  { id: 'mle-i-massage', emoji: '💆', name: 'Massage in Hulhumalé', what: 'chill', zone: 'mle-hulhumale', category: 'fitness', price: [600, 1500], note: 'About Rf 600–1,500 for an hour at the spas of Hulhumalé’s guesthouses and hotels: a good way to fill a long layover. Shops and cafés close briefly at prayer times, and much of Malé and Hulhumalé is quiet on Friday mornings and over midday prayers.' },
];

const MAAFUSHI_IDEAS: Idea[] = [
  { id: 'maf-i-bikini-beach', emoji: '🏝️', name: 'Swim at Maafushi’s bikini beach', what: 'beach', zone: 'maf-maafushi-beach', category: 'beaches', price: [0, 0], note: 'Free. The fenced-off tourist beach is the only place on the island to wear swimwear; cover up again when you walk back into the village. ' + REEF },
  { id: 'maf-i-sandbank', emoji: '🏖️', name: 'Sandbank picnic', what: 'trips', zone: 'maf-maafushi', category: 'activities', price: [400, 1000], note: 'About Rf 400–1,000 (US$25–65) for a half or full day by boat to a sandbank in the middle of the lagoon, often with snorkelling and a barbecue lunch. Bring water, a hat and a rash vest: there is no shade.' },
  { id: 'maf-i-nurse-sharks', emoji: '🦈', name: 'Snorkel with nurse sharks and stingrays', what: 'trips', zone: 'maf-maafushi', category: 'activities', price: [450, 900], note: 'About Rf 450–900 (US$30–60). A popular half-day boat trip to shallow spots where harmless nurse sharks and stingrays gather. Choose an operator that doesn’t feed them. ' + REEF },
  { id: 'maf-i-turtles', emoji: '🐢', name: 'Turtle snorkelling trip', what: 'trips', zone: 'maf-guraidhoo', category: 'activities', price: [450, 900], note: 'About Rf 450–900 (US$30–60) for a half day on the reefs of South Malé Atoll, where green and hawksbill turtles feed. Keep a few metres away and never touch or ride them. ' + REEF },
  { id: 'maf-i-dolphins', emoji: '🐬', name: 'Sunset dolphin cruise', what: 'sunsets', zone: 'maf-maafushi', category: 'viewpoints', price: [300, 700], note: 'About Rf 300–700 (US$20–45). A dhoni trip at sunset to look for spinner dolphins. Good boats let the dolphins come to them rather than chasing the pod.' },
  { id: 'maf-i-floating-bar', emoji: '🍹', name: 'Drinks on a floating bar boat', what: 'party', zone: 'maf-maafushi', category: 'nightlife', price: [150, 400], note: 'Drinks about Rf 150–400, plus a short boat ride. Alcohol is banned on Maafushi itself, so licensed safari boats anchored off the island serve drinks to visitors. Ask your guesthouse; don’t bring alcohol back onto the island, and never swim after drinking.' },
  { id: 'maf-i-resort-day', emoji: '🏨', name: 'Resort day pass', what: 'chill', zone: 'maf-maafushi', category: 'beaches', price: [1500, 4000], note: 'About Rf 1,500–4,000 (US$100–250) with the boat and usually lunch, and sometimes drinks. Guesthouses sell day visits to nearby resorts: a taste of the white-sand, over-water-villa Maldives without the nightly price. ' + USD },
  { id: 'maf-i-dive', emoji: '🤿', name: 'Dive the South Malé channels', what: 'trips', zone: 'maf-guraidhoo', category: 'activities', price: [1100, 2800], note: 'About Rf 1,100–2,800 (US$70–180) for one or two dives with gear. The channels around Guraidhoo and Maafushi bring sharks, eagle rays and big schools of fish; currents can be strong, so dive with a licensed centre and follow the guide. Beginners can do try-dives and courses.' },
  { id: 'maf-i-night-fishing', emoji: '🎣', name: 'Night fishing on a dhoni', what: 'trips', zone: 'maf-maafushi-harbour', category: 'activities', price: [400, 800], note: 'About Rf 400–800 (US$25–50). Traditional hand-line fishing at sunset and after dark; many guesthouses will grill your catch for dinner.' },
  { id: 'maf-i-grilled-fish', emoji: '🐟', name: 'Grilled reef fish for dinner', what: 'food', zone: 'maf-maafushi', category: 'food', price: [200, 500], note: 'About Rf 200–500 a person. Guesthouse restaurants and cafés serve the day’s catch grilled with garlic, chilli and lime, with rice or chips. No alcohol: try fresh juices or a coconut instead.' },
  { id: 'maf-i-mas-riha', emoji: '🍛', name: 'Mas riha with roshi', what: 'food', zone: 'maf-maafushi', category: 'food', price: [80, 250], note: 'About Rf 80–250. Tuna curry with coconut milk and curry leaves, scooped up with roshi flatbread; in the afternoon, try the island cafés’ hedhikaa (fish patties and fried snacks).' },
  { id: 'maf-i-water-sports', emoji: '🛶', name: 'Kayak, paddleboard or jet ski', what: 'beach', zone: 'maf-maafushi-beach', category: 'activities', price: [150, 1500], note: 'Kayaks and paddleboards about Rf 150–450 an hour; jet skis and parasailing about Rf 750–1,500 (US$50–100). Book at the kiosks on the tourist beach. Stay inside the marked area, away from swimmers and coral.' },
  { id: 'maf-i-sunset', emoji: '🌅', name: 'Sunset on the west shore', what: 'sunsets', zone: 'maf-maafushi-viewpoint', category: 'viewpoints', price: [0, 0], note: 'Free. Walk to the western shore as the sun sets over the lagoon; locals gather here too in the evening.' },
  { id: 'maf-i-ferry', emoji: '⛴️', name: 'Public ferry from Malé', what: 'bike', zone: 'maf-maafushi-harbour', category: 'rentals', price: [30, 80], per: 'one way', note: 'A few dollars and about 1.5 hours on the slow MTCC ferry, which usually runs once a day in each direction. ' + FERRY },
  { id: 'maf-i-speedboat', emoji: '🚤', name: 'Shared speedboat from the airport', what: 'bike', zone: 'maf-maafushi-harbour', category: 'rentals', price: [350, 600], per: 'one way', note: 'About Rf 350–600 (US$25–40) and 30–45 minutes, several times a day from the jetties near the airport. Book through your guesthouse; the sea can be rough, so sit at the back if you get seasick.' },
  { id: 'maf-i-guraidhoo', emoji: '🐢', name: 'A quiet day on Guraidhoo', what: 'beach', zone: 'maf-guraidhoo-beach', category: 'beaches', price: [0, 0], note: 'Free. A calmer island than Maafushi, with a small tourist beach and good snorkelling trips nearby. Speedboats link the two islands. ' + LOCAL },
  { id: 'maf-i-gulhi', emoji: '🌴', name: 'Lazy days on Gulhi', what: 'chill', zone: 'maf-gulhi-beach', category: 'beaches', price: [0, 0], note: 'Free. A tiny island where the beach, a café and the lagoon are the whole plan. ' + LOCAL },
  { id: 'maf-i-cokes', emoji: '🏄', name: 'Surf Cokes at Thulusdhoo', what: 'beach', zone: 'maf-cokes', category: 'beaches', price: [0, 650], note: 'Free to paddle out; boards about Rf 450–650 (US$30–40) a day. A fast, hollow right over a shallow reef: for experienced surfers, with reef boots and a helmet if you have them. The surf season in these atolls runs roughly from March to October, when the south-west swells arrive. The number of surfers on some breaks is limited: check locally.' },
  { id: 'maf-i-surf-lesson', emoji: '🏄‍♀️', name: 'Surf lesson or surf-boat trip', what: 'trips', zone: 'maf-thulusdhoo', category: 'activities', price: [750, 1600], note: 'About Rf 750–1,600 (US$50–100) for a lesson or a boat trip to the nearby breaks with a guide. Surf camps on Thulusdhoo and Himmafushi know which reef is working each day.' },
  { id: 'maf-i-thulusdhoo-beach', emoji: '🏝️', name: 'Thulusdhoo’s bikini beach', what: 'beach', zone: 'maf-thulusdhoo-beach', category: 'beaches', price: [0, 0], note: 'Free. A pretty beach close to the surf guesthouses, good for a swim between sessions. ' + LOCAL },
  { id: 'maf-i-himmafushi', emoji: '🌅', name: 'Sunset and surf on Himmafushi', what: 'sunsets', zone: 'maf-himmafushi-sunset', category: 'viewpoints', price: [0, 0], note: 'Free. Watch the sun go down from the western tip, after a swim at the bikini beach. Several breaks, Jailbreaks among them, lie close by. ' + LOCAL },
  { id: 'maf-i-huraa', emoji: '🌿', name: 'Village life on Huraa', what: 'chill', zone: 'maf-huraa-beach', category: 'beaches', price: [0, 0], note: 'Free. A peaceful island to see everyday Maldivian life, with a quiet bikini beach and surf breaks a short boat ride away. ' + LOCAL },
  { id: 'maf-i-stingrays', emoji: '🐠', name: 'Stingrays at Dhiffushi', what: 'beach', zone: 'maf-dhiffushi-stingrays', category: 'beaches', price: [0, 0], note: 'Free. Stingrays glide into the shallows when the fishermen clean their catch. Watch from the shore or the shallows: don’t touch or feed them, and shuffle your feet in the sand.' },
  { id: 'maf-i-dhiffushi', emoji: '🏝️', name: 'Dhiffushi’s long beach', what: 'beach', zone: 'maf-dhiffushi-beach', category: 'beaches', price: [0, 0], note: 'Free. One of the longest beaches on the local islands near Malé, with sunbeds and cafés. About an hour by speedboat from the airport. ' + LOCAL },
];

const ARI_IDEAS: Idea[] = [
  { id: 'ari-i-whale-sharks', emoji: '🦈', name: 'Snorkel with whale sharks', what: 'trips', zone: 'ari-whale-shark-reef', category: 'activities', price: [900, 1900], note: 'About Rf 900–1,900 (US$60–120) for a half-day trip from Dhigurah, Dhangethi or Maamigili. Whale sharks live along this reef all year, but sightings are never guaranteed; trips go when the sea allows. ' + SHARK },
  { id: 'ari-i-mantas', emoji: '🐟', name: 'Snorkel or dive with mantas', what: 'trips', zone: 'ari-dhangethi', category: 'activities', price: [900, 2000], note: 'About Rf 900–2,000 (US$60–130). Reef mantas visit cleaning stations around Ari; in this atoll the best season is usually from about December to April, when they gather on the western side, but guides know where they are each week. ' + MANTA },
  { id: 'ari-i-sandbank', emoji: '🏖️', name: 'Walk out on Dhigurah’s sandbank', what: 'beach', zone: 'ari-dhigurah-sandbank', category: 'beaches', price: [0, 0], note: 'Free. A long ribbon of white sand runs out from the island’s southern tip: walk it at low tide, and turn back before the tide comes in. No shade: bring water and a hat.' },
  { id: 'ari-i-dhigurah-beach', emoji: '🏝️', name: 'Dhigurah’s bikini beach', what: 'beach', zone: 'ari-dhigurah-beach', category: 'beaches', price: [0, 0], note: 'Free. Turquoise lagoon water and guesthouse cafés along the shore. ' + LOCAL + ' ' + REEF },
  { id: 'ari-i-dhigurah-dinner', emoji: '🐟', name: 'Fresh fish in Dhigurah', what: 'food', zone: 'ari-dhigurah', category: 'food', price: [200, 500], note: 'About Rf 200–500 a person. Guesthouse restaurants grill reef fish and tuna, and cook Maldivian curries on request. No alcohol on the island.' },
  { id: 'ari-i-ithaa', emoji: '🍽️', name: 'A meal at Ithaa, under the sea', what: 'food', zone: 'ari-ithaa', category: 'food', price: [5000, 12000], note: 'Several hundred US dollars a person (roughly Rf 5,000–12,000). Lunch or dinner in an acrylic tunnel 5 m below the surface, with reef fish all around. Book well ahead; non-guests need to arrange a visit and transfer through the resort.' },
  { id: 'ari-i-resort', emoji: '🏨', name: 'A night or two at a resort', what: 'chill', zone: 'ari-rangali', category: 'activities', price: [6000, 30000], per: 'a night', note: 'Roughly Rf 6,000–30,000+ (US$400–2,000+) a night for two, priced in US dollars, plus service charge, tourism GST and a green tax, and the seaplane or speedboat transfer. Resorts such as Conrad Maldives Rangali Island, Vilamendhoo and Kuramathi are their own islands, with bars, house reefs and spas: the only places, with liveaboard boats, where alcohol is served.' },
  { id: 'ari-i-dhangethi', emoji: '🌅', name: 'Sunset at Dhangethi’s bikini beach', what: 'sunsets', zone: 'ari-dhangethi-beach', category: 'viewpoints', price: [0, 0], note: 'Free. The tourist beach sits next to the island’s sunset point. ' + LOCAL },
  { id: 'ari-i-house-reef', emoji: '🐠', name: 'Snorkel a house reef', what: 'beach', zone: 'ari-dhangethi', category: 'beaches', price: [0, 300], note: 'Free with your own mask, or about Rf 150–300 to rent gear. Ask your guesthouse where it is safe to swim out to the reef edge, and go with a buddy: currents run in the channels. ' + REEF },
  { id: 'ari-i-fishing', emoji: '🎣', name: 'Sunset fishing trip', what: 'trips', zone: 'ari-dhigurah', category: 'activities', price: [400, 800], note: 'About Rf 400–800 (US$25–50). Hand-line fishing from a dhoni as the sun goes down; your guesthouse can cook the catch.' },
  { id: 'ari-i-course', emoji: '🤿', name: 'Learn to dive', what: 'trips', zone: 'ari-rasdhoo-harbour', category: 'activities', price: [6000, 9500], note: 'About Rf 6,000–9,500 (US$400–600) for an Open Water course over 3–4 days, at the dive centres of Rasdhoo, Dhigurah, Dhangethi or Ukulhas. Choose a PADI or SSI centre and check the equipment.' },
  { id: 'ari-i-rasdhoo-dive', emoji: '🦈', name: 'Dawn dive on Rasdhoo’s outer reef', what: 'trips', zone: 'ari-rasdhoo-harbour', category: 'activities', price: [1100, 1900], note: 'About Rf 1,100–1,900 (US$70–120) with gear. Early dives on the reef wall off tiny Rasdhoo Atoll are known for reef sharks, eagle rays and, with luck, hammerheads. For experienced divers; currents can be strong.' },
  { id: 'ari-i-rasdhoo-beach', emoji: '🏝️', name: 'Rasdhoo’s bikini beach', what: 'beach', zone: 'ari-rasdhoo-beach', category: 'beaches', price: [0, 0], note: 'Free. A calm lagoon beach, with a view across to the Kuramathi resort. ' + LOCAL },
  { id: 'ari-i-resort-day', emoji: '🏨', name: 'Resort day trip from Rasdhoo', what: 'chill', zone: 'ari-kuramathi', category: 'beaches', price: [1500, 3500], note: 'About Rf 1,500–3,500 (US$100–230). Guesthouses on Rasdhoo can often arrange a day visit to a nearby resort, with lunch and sometimes drinks. ' + USD },
  { id: 'ari-i-maaya-thila', emoji: '🌙', name: 'Night dive at Maaya Thila', what: 'trips', zone: 'ari-ukulhas', category: 'activities', price: [1400, 2400], note: 'About Rf 1,400–2,400 (US$90–150). One of the best-known dive sites in the Maldives: a small underwater pinnacle in North Ari where whitetip reef sharks hunt at night. Book with dive centres on Ukulhas or Rasdhoo; for certified divers.' },
  { id: 'ari-i-ukulhas', emoji: '♻️', name: 'Swim and stroll on Ukulhas', what: 'beach', zone: 'ari-ukulhas-beach', category: 'beaches', price: [0, 0], note: 'Free. A long, clean bikini beach on an island famous for its recycling. ' + LOCAL },
  { id: 'ari-i-dolphins', emoji: '🐬', name: 'Dolphin cruise from Ukulhas', what: 'sunsets', zone: 'ari-ukulhas', category: 'viewpoints', price: [400, 800], note: 'About Rf 400–800 (US$25–50). Evening dhoni trips in search of spinner dolphins. Good boats never chase the pod.' },
  { id: 'ari-i-thoddoo-farms', emoji: '🍉', name: 'Fresh fruit from Thoddoo’s farms', what: 'food', zone: 'ari-thoddoo', category: 'food', price: [30, 200], note: 'About Rf 30–200. Thoddoo grows most of the Maldives’ watermelons, plus papaya, bananas and chillies. Walk or cycle past the farms and buy fruit straight from the growers; ask before entering a field.' },
  { id: 'ari-i-thoddoo-sunset', emoji: '🌅', name: 'Thoddoo’s sunset beach', what: 'sunsets', zone: 'ari-thoddoo-beach', category: 'viewpoints', price: [0, 0], note: 'Free; sunbeds for a small fee. The bikini beach faces west over the open ocean. ' + LOCAL },
  { id: 'ari-i-thoddoo-ruins', emoji: '🏛️', name: 'Thoddoo’s Buddhist past', what: 'temples', zone: 'ari-thoddoo', category: 'temples', price: [0, 0], note: 'Free. Before Islam came in the 12th century, the Maldives were Buddhist, and the remains of an old Buddhist site lie on Thoddoo. Ask locally how to find them, and treat them with respect.' },
  { id: 'ari-i-speedboat-south', emoji: '🚤', name: 'Speedboat from Malé to South Ari', what: 'bike', zone: 'ari-dhigurah', category: 'rentals', price: [700, 1100], per: 'one way', note: 'About Rf 700–1,100 (US$45–70) and 1.5–2 hours on shared speedboats to Dhangethi, Dhigurah and Maamigili, usually once or twice a day. Book through your guesthouse; crossings can be rough.' },
  { id: 'ari-i-flight', emoji: '✈️', name: 'Domestic flight to Maamigili', what: 'bike', zone: 'ari-villa-airport', category: 'rentals', price: [1500, 4000], per: 'one way', note: 'Roughly Rf 1,500–4,000 one way, about 25–30 minutes from Malé, then a short boat ride. Fares and luggage allowances vary: check with the airline or your guesthouse.' },
  { id: 'ari-i-speedboat-north', emoji: '🚤', name: 'Boats to Rasdhoo, Ukulhas and Thoddoo', what: 'bike', zone: 'ari-rasdhoo-harbour', category: 'rentals', price: [30, 1000], per: 'one way', note: 'Shared speedboats about Rf 500–1,000 (US$35–65) and 1–1.5 hours; the public ferry costs a few dollars but takes several hours and runs only a few days a week. ' + FERRY },
  { id: 'ari-i-liveaboard', emoji: '🛥️', name: 'A liveaboard dive safari', what: 'trips', zone: 'ari-dhangethi', category: 'activities', price: [3000, 8000], per: 'a day', note: 'Roughly Rf 3,000–8,000 (US$200–500) a person a day, all dives and meals included, priced in US dollars. Week-long boat trips through Ari and the neighbouring atolls reach the best channels, mantas and whale sharks; alcohol is allowed on board.' },
];

export const MALDIVES_CITIES: City[] = [
  {
    id: 'male',
    name: 'Malé & the airport',
    country: 'maldives',
    zones: MALE_ZONES,
    ideas: MALE_IDEAS,
    moods: [
      { label: '🕌 Coral-stone mosque', town: 'mle-male', category: 'temples' },
      { label: '🐟 Fish market', town: 'mle-male', category: 'food' },
      { label: '🥟 Short eats', town: 'mle-male', category: 'food' },
      { label: '🏖️ City beach', town: 'mle-hulhumale', category: 'beaches' },
      { label: '☕ Seafront cafés', town: 'mle-hulhumale', category: 'food' },
      { label: '🌴 Villimalé', town: 'mle-villimale', category: 'beaches' },
      { label: '⚓ Wreck dive', town: 'mle-airport', category: 'activities' },
      { label: '🛩️ Seaplanes & boats', town: 'mle-airport', category: 'rentals' },
    ],
  },
  {
    id: 'maafushi',
    name: 'Maafushi & the local islands',
    country: 'maldives',
    zones: MAAFUSHI_ZONES,
    ideas: MAAFUSHI_IDEAS,
    moods: [
      { label: '🏝️ Bikini beach', town: 'maf-maafushi', category: 'beaches' },
      { label: '🦈 Snorkel trips', town: 'maf-maafushi', category: 'activities' },
      { label: '🏖️ Sandbanks', town: 'maf-maafushi', category: 'activities' },
      { label: '🍹 Floating bars', town: 'maf-maafushi', category: 'nightlife' },
      { label: '🐢 Guraidhoo', town: 'maf-guraidhoo', category: 'beaches' },
      { label: '🏄 Surf', town: 'maf-thulusdhoo', category: 'beaches' },
      { label: '🌅 Sunsets', town: 'maf-himmafushi', category: 'viewpoints' },
      { label: '🐠 Stingray beach', town: 'maf-dhiffushi', category: 'beaches' },
    ],
  },
  {
    id: 'ari',
    name: 'Ari Atoll',
    country: 'maldives',
    zones: ARI_ZONES,
    ideas: ARI_IDEAS,
    moods: [
      { label: '🦈 Whale sharks', town: 'ari-dhigurah', category: 'activities' },
      { label: '🏖️ Sandbank', town: 'ari-dhigurah', category: 'beaches' },
      { label: '🐟 Mantas', town: 'ari-dhangethi', category: 'activities' },
      { label: '🍽️ Undersea dining', town: 'ari-rangali', category: 'food' },
      { label: '🤿 Diving', town: 'ari-rasdhoo', category: 'activities' },
      { label: '🏝️ Bikini beaches', town: 'ari-ukulhas', category: 'beaches' },
      { label: '🍉 Farm island', town: 'ari-thoddoo', category: 'food' },
      { label: '🌅 Sunsets', town: 'ari-thoddoo', category: 'viewpoints' },
    ],
  },
];

export const MALDIVES_REGIONS: Region[] = [
  {
    id: 'male',
    name: 'Malé & the airport',
    tagline: 'The coral-stone Friday Mosque, the fish market and tea-shop short eats in the tiny capital, Hulhumalé’s beach and cafés, and the airport where every island trip begins.',
    status: 'live',
    country: 'maldives',
    circle: { center: [73.515, 4.19], radiusKm: 4 },
    pin: [73.512, 4.185],
    pinAnchor: 'right',
    camera: { center: [73.518, 4.19], zoom: 13.2, pitch: 55, bearing: -10 },
    // Malé, the airport island, Hulhumalé and Villimalé all sit within about 5 km.
    frameKm: 5,
    photoTitles: ['Malé', 'Malé Friday Mosque', 'Hulhumalé', 'Velana International Airport', 'Islamic Centre (Maldives)'],
    fallbackPhotos: [
      'https://upload.wikimedia.org/wikipedia/commons/thumb/b/b4/Male-total.jpg/960px-Male-total.jpg',
      'https://upload.wikimedia.org/wikipedia/commons/thumb/e/e9/Male_skyline.jpg/960px-Male_skyline.jpg',
      'https://upload.wikimedia.org/wikipedia/commons/thumb/5/5b/Male%27_Hukuru_Miskiy_1.jpg/960px-Male%27_Hukuru_Miskiy_1.jpg',
    ],
  },
  {
    id: 'maafushi',
    name: 'Maafushi & the local islands',
    tagline: 'The guesthouse Maldives: bikini beaches, sandbank picnics, snorkel trips with turtles, nurse sharks and stingrays, and surf off Thulusdhoo and Himmafushi.',
    status: 'live',
    country: 'maldives',
    circle: { center: [73.58, 4.18], radiusKm: 30 },
    pin: [73.49, 3.94],
    pinAnchor: 'bottom',
    camera: { center: [73.49, 3.94], zoom: 12.0, pitch: 55, bearing: -10 },
    // Open on Maafushi, Guraidhoo and Gulhi in South Malé Atoll; Himmafushi, Huraa, Thulusdhoo and Dhiffushi,
    // 40–60 km north across Malé, stay off-screen until you zoom out or pick them.
    frameKm: 8,
    photoTitles: ['Maafushi (Kaafu Atoll)', 'Guraidhoo (Kaafu Atoll)', 'Thulusdhoo', 'Dhiffushi (Kaafu Atoll)', 'Gulhi'],
    fallbackPhotos: [
      'https://upload.wikimedia.org/wikipedia/commons/thumb/6/69/Buiobuione_Maafushi_Port.jpg/960px-Buiobuione_Maafushi_Port.jpg',
      'https://upload.wikimedia.org/wikipedia/commons/thumb/a/a0/Bikini_Beach_Himmafushi.jpg/960px-Bikini_Beach_Himmafushi.jpg',
      'https://upload.wikimedia.org/wikipedia/commons/thumb/1/1e/Meeru_%26_Dhiffushi.jpg/960px-Meeru_%26_Dhiffushi.jpg',
    ],
  },
  {
    id: 'ari',
    name: 'Ari Atoll',
    tagline: 'Whale sharks all year in South Ari, mantas, sandbanks, the undersea restaurant at Rangali, and the local islands of Dhigurah, Rasdhoo, Ukulhas and Thoddoo.',
    status: 'live',
    country: 'maldives',
    circle: { center: [72.86, 3.95], radiusKm: 55 },
    pin: [72.86, 3.75],
    pinAnchor: 'left',
    camera: { center: [72.84, 3.55], zoom: 10.6, pitch: 55, bearing: -10 },
    // Open on South Ari (Dhigurah, Maamigili, Dhangethi, Rangali and the whale-shark reef); Rasdhoo, Ukulhas and
    // Thoddoo, 70–100 km north, stay off-screen until you zoom out.
    frameKm: 18,
    photoTitles: ['Dhigurah (Alif Dhaalu Atoll)', 'Ithaa', 'Ukulhas', 'Rasdhoo', 'Thoddoo'],
    fallbackPhotos: [
      'https://upload.wikimedia.org/wikipedia/commons/thumb/5/51/Walhai_Front_2.jpg/960px-Walhai_Front_2.jpg',
      'https://upload.wikimedia.org/wikipedia/commons/thumb/3/38/Dhangethi_from_above.jpg/960px-Dhangethi_from_above.jpg',
      'https://upload.wikimedia.org/wikipedia/commons/thumb/a/a4/Kuramathi_Sandbank_001.jpg/960px-Kuramathi_Sandbank_001.jpg',
    ],
  },
];

export const MALDIVES_EVENTS: SabaiEvent[] = [
  {
    id: 'mv-ramadan-2027',
    emoji: '🌙',
    name: 'Ramadan in the Maldives',
    teaser: 'The holy month of fasting: quiet days on the local islands, and busy evenings after iftar.',
    start: '2027-02-08',
    end: '2027-03-09',
    confirmed: false,
    dateText: 'Expected about 8 February – 9 March 2027 (it starts and ends with the sighting of the moon)',
    town: 'mle-male',
    where: 'Across the Maldives; most noticeable in Malé and on the local islands',
    about: 'During Ramadan Muslims fast from dawn to sunset. On local islands and in Malé, cafés close or serve discreetly during the day and life moves into the evening, when families break the fast and tea shops fill up. Resorts carry on as normal.',
    tips: [
      'On local islands, don’t eat, drink or smoke in public in daylight; your guesthouse will still serve you meals.',
      'Dress more modestly than usual away from the bikini beach, and keep music down.',
      'Office, museum and shop hours are shorter, and some ferry and excursion times change: check ahead.',
    ],
    kind: 'holiday',
    source: { label: 'Wikipedia: Public holidays in the Maldives', url: 'https://en.wikipedia.org/wiki/Public_holidays_in_the_Maldives' },
    planTitle: 'Ramadan in the Maldives',
  },
  {
    id: 'mv-eid-al-fitr-2027',
    emoji: '🎉',
    name: 'Eid al-Fitr',
    teaser: 'The end of Ramadan: prayers, family visits, sweets and holiday crowds on the islands.',
    start: '2027-03-10',
    end: '2027-03-12',
    confirmed: false,
    dateText: 'Expected about 10–12 March 2027, depending on the moon',
    town: 'mle-male',
    where: 'Across the Maldives',
    about: 'Kuda Eid, the "small Eid", is a public holiday of several days. Families dress up for morning prayers, visit relatives and share sweets and special dishes; many Malé residents head to the local islands and picnic islands, so boats and guesthouses fill up.',
    tips: [
      'Book ferries, speedboats and guesthouses early: it is a busy local travel time.',
      'Government offices and many shops close for the holiday.',
      'If you’re invited to a home, accept the food you’re offered and dress modestly.',
    ],
    kind: 'holiday',
    source: { label: 'Wikipedia: Public holidays in the Maldives', url: 'https://en.wikipedia.org/wiki/Public_holidays_in_the_Maldives' },
    planTitle: 'Eid al-Fitr in the Maldives',
  },
  {
    id: 'mv-eid-al-adha-2027',
    emoji: '🌙',
    name: 'Eid al-Adha',
    teaser: 'Bodu Eid, the "big Eid": several days of holiday, prayers and family feasts.',
    start: '2027-05-16',
    end: '2027-05-19',
    confirmed: false,
    dateText: 'Expected about 16–19 May 2027, depending on the moon',
    town: 'mle-male',
    where: 'Across the Maldives',
    about: 'The Feast of the Sacrifice, after the Day of Arafat, is a public holiday of several days. Expect closed offices, busy boats and local islands full of visiting families.',
    tips: [
      'Book transport and guesthouses early.',
      'Dress modestly in Malé and on the local islands, especially around the mosques at prayer times.',
    ],
    kind: 'holiday',
    source: { label: 'Wikipedia: Public holidays in the Maldives', url: 'https://en.wikipedia.org/wiki/Public_holidays_in_the_Maldives' },
    planTitle: 'Eid al-Adha in the Maldives',
  },
  {
    id: 'mv-independence-2027',
    big: true,
    emoji: '🇲🇻',
    name: 'Independence Day',
    teaser: 'Minivan Dhuvas: flags, parades and fireworks in Malé to mark independence in 1965.',
    start: '2027-07-26',
    end: '2027-07-27',
    confirmed: true,
    dateText: '26 July, with the public holiday usually running over 26–27 July',
    town: 'mle-male',
    where: 'Malé, around Republic Square and the seafront, and on islands across the country',
    at: [73.5111, 4.1791],
    about: 'The Maldives became independent on 26 July 1965. The country is hung with red-and-green flags, and Malé holds official ceremonies, parades, cultural shows and fireworks around the national day.',
    tips: [
      'Programmes are announced close to the day: check local news for parade and fireworks times.',
      'Roads around Republic Square close for ceremonies; walk.',
      'Offices and many shops close for the holiday, and boats are busy.',
    ],
    kind: 'holiday',
    source: { label: 'Wikipedia: Public holidays in the Maldives', url: 'https://en.wikipedia.org/wiki/Public_holidays_in_the_Maldives' },
    planTitle: 'Independence Day in Malé',
  },
];
