// Cambodia: Siem Reap and the temples of Angkor, Phnom Penh, Kampot & Kep, and Koh Rong and the islands.
// Cities, map regions and big events. Prices are rough guides in US dollars (US$) per person: the dollar is
// used day to day everywhere in Cambodia, with Cambodian riel (4,000 riel ≈ US$1) given as small change.
// Check before you go and review every few months.
// Cannabis and all other drugs: illegal in Cambodia, whatever the "happy pizza" signs and myths suggest.
// No cannabis listings or ideas, ever.
// Keep this neutral travel content: sights, food, transport and festivals. No politics. The Khmer Rouge
// memorials are described plainly and respectfully, as places of remembrance.

import type { City } from '../cities';
import type { Idea } from '../ideas';
import type { Region } from '../regions';
import type { SabaiEvent } from '../events';
import { SIEMREAP_ZONES } from '../cities/siemreap';
import { PHNOMPENH_ZONES } from '../cities/phnompenh';
import { KAMPOT_ZONES } from '../cities/kampot';
import { KOHRONG_ZONES } from '../cities/kohrong';

const ANGKOR_PASS_NOTE = 'You need an Angkor Pass: US$37 for 1 day, US$62 for 3 days or US$72 for 7 days (each used within a set period; check the terms when you buy). Buy it only at the official Angkor Enterprise ticket centre on Road 60 or on the official Angkor Enterprise website; resellers charge more. Under-12s are free with a passport. Passes are checked at every temple, so keep yours on you.';
const TEMPLE_DRESS = 'Cover shoulders and knees: you can be refused entry to the upper levels of Angkor Wat and other temples in shorts or a vest top.';
const SCOOTER_NOTE = 'Riding legally needs a licence valid in Cambodia for motorbikes, and police checks happen. Without one, travel insurance usually won’t pay out after an accident. Always wear a helmet; tuk-tuks via PassApp or Grab are cheap and easy.';

const SIEMREAP_IDEAS: Idea[] = [
  { id: 'sr-i-pass', emoji: '🎫', name: 'Buy your Angkor Pass', what: 'temples', zone: 'sr-angkor', category: 'temples', price: [37, 72], note: ANGKOR_PASS_NOTE + ' The ticket centre opens before dawn for sunrise visitors; your photo is taken at the counter for multi-day passes.' },
  { id: 'sr-i-sunrise', emoji: '🌅', name: 'Sunrise at Angkor Wat', what: 'sunsets', zone: 'sr-angkor-wat', category: 'viewpoints', price: [37, 37], note: 'Included in your Angkor Pass. Angkor Wat opens at 05:00: be at the left-hand pond by the west entrance by about 05:15 for the reflection of the towers. Bring a torch and mosquito repellent; breakfast stalls set up by the pond.' },
  { id: 'sr-i-angkor-wat', emoji: '🛕', name: 'Explore Angkor Wat’s galleries', what: 'temples', zone: 'sr-angkor-wat', category: 'temples', price: [37, 37], note: 'On the Angkor Pass. Walk the bas-reliefs of the outer gallery (the Churning of the Ocean of Milk is on the east side), then climb to the top level, Bakan, if it is open. ' + TEMPLE_DRESS },
  { id: 'sr-i-bayon', emoji: '🗿', name: 'The smiling faces of the Bayon', what: 'temples', zone: 'sr-bayon', category: 'temples', price: [37, 37], note: 'On the Angkor Pass. Go straight after Angkor Wat sunrise while the tour groups are at breakfast, or late afternoon. Enter Angkor Thom through the South Gate, with its causeway of gods and demons.' },
  { id: 'sr-i-ta-prohm', emoji: '🌳', name: 'Ta Prohm, the jungle temple', what: 'temples', zone: 'sr-ta-prohm', category: 'temples', price: [37, 37], note: 'On the Angkor Pass. Best at opening time (07:30) before the crowds reach the famous root-wrapped doorways. Follow the wooden walkways and don’t climb on the ruins.' },
  { id: 'sr-i-angkor-thom', emoji: '🐘', name: 'Angkor Thom: Baphuon and the royal terraces', what: 'temples', zone: 'sr-elephants', category: 'temples', price: [37, 37], note: 'On the Angkor Pass. From the Bayon walk north past the Baphuon and Phimeanakas to the Terrace of the Elephants and the Leper King: allow two hours.' },
  { id: 'sr-i-small-circuit', emoji: '🛺', name: 'Small Circuit by tuk-tuk', what: 'trips', zone: 'sr-angkor', category: 'activities', price: [15, 25], per: 'a tuk-tuk', note: 'About US$15–25 for a tuk-tuk and driver for the day (more with sunrise). The classic loop: Angkor Wat, Angkor Thom and the Bayon, Ta Keo, Ta Prohm and Banteay Kdei. Book through your hotel, PassApp or Grab; agree the route and price first. The driver waits at each temple.' },
  { id: 'sr-i-grand-circuit', emoji: '🗺️', name: 'Grand Circuit temples', what: 'trips', zone: 'sr-preah-khan', category: 'temples', price: [20, 30], per: 'a tuk-tuk', note: 'About US$20–30 for the tuk-tuk, plus your Angkor Pass. Preah Khan, Neak Pean, Ta Som, East Mebon and Pre Rup: quieter temples, best on your second day.' },
  { id: 'sr-i-guide', emoji: '🧑‍🏫', name: 'A licensed temple guide', what: 'temples', zone: 'sr-angkor', category: 'temples', price: [35, 60], per: 'a day', note: 'About US$35–60 a day for a guide licensed by the authorities (several languages). A good guide brings the carvings and history to life and knows how to dodge the crowds. Book through your hotel or a reputable agency.' },
  { id: 'sr-i-bike', emoji: '🚲', name: 'Cycle round the temples', what: 'bike', zone: 'sr-angkor', category: 'rentals', price: [2, 12], per: 'a day', note: 'Bicycles about US$2–5 a day in town, e-bikes about US$8–12. Angkor is flat with shady roads: Angkor Wat is 6 km from town. Start early, carry lots of water and lock your bike at the temple car parks. Guided bike tours are also popular.' },
  { id: 'sr-i-bakheng', emoji: '🌄', name: 'Sunset from Phnom Bakheng or Pre Rup', what: 'sunsets', zone: 'sr-bakheng', category: 'viewpoints', price: [37, 37], note: 'On the Angkor Pass. Phnom Bakheng allows a limited number of people up at a time for sunset, so arrive by about 16:00. Pre Rup is the more relaxed alternative, with views over rice fields.' },
  { id: 'sr-i-banteay-srei', emoji: '🌺', name: 'Banteay Srei and Kbal Spean', what: 'trips', zone: 'sr-banteay-srei-temple', category: 'temples', price: [25, 40], per: 'a tuk-tuk', note: 'About US$25–40 for a tuk-tuk for the half day; Banteay Srei is on the Angkor Pass. Go early or late for the soft light on the pink carvings. Kbal Spean is a 45-minute walk uphill through forest: wear proper shoes.' },
  { id: 'sr-i-kulen', emoji: '💦', name: 'Phnom Kulen waterfall and reclining Buddha', what: 'trips', zone: 'sr-kulen', category: 'viewpoints', price: [20, 70], note: 'A separate ticket of about US$20 (not on the Angkor Pass), plus a car for the day (about US$45–60) or a tour. The waterfall is best in the rainy season and after; bring swimwear. Stay on the main paths: this area was mined in the past.' },
  { id: 'sr-i-beng-mealea', emoji: '🌿', name: 'Beng Mealea, the lost temple', what: 'trips', zone: 'sr-beng-mealea', category: 'temples', price: [5, 10], note: 'A separate ticket of about US$5–10 (not on the Angkor Pass). About 1.5 hours by car; combine it with Kulen or the Roluos temples. Stay on the wooden walkways and marked paths.' },
  { id: 'sr-i-roluos', emoji: '🧱', name: 'The Roluos temples', what: 'temples', zone: 'sr-bakong', category: 'temples', price: [37, 37], note: 'On the Angkor Pass. Bakong, Preah Ko and Lolei are the oldest of the big Angkor temples, and usually quiet. Easy to combine with a sunset boat trip on the Tonlé Sap.' },
  { id: 'sr-i-floating', emoji: '🛶', name: 'Floating village on the Tonlé Sap', what: 'trips', zone: 'sr-kampong-phluk', category: 'activities', price: [20, 45], note: 'About US$20–45 with transport and the boat. Kampong Phluk is best from about July to January, when the water is high and you can glide through the flooded forest by small boat. Book with a reputable operator: at Chong Kneas, the nearest village to town, tourists have been pushed into overpriced donations.' },
  { id: 'sr-i-pub-street', emoji: '🍻', name: 'Night out on Pub Street', what: 'party', zone: 'sr-pub-street', category: 'nightlife', price: [1, 10], note: 'Draught beers from about US$1, cocktails about US$2–5 at happy hour. Busy from about 21:00 and loudest at weekends. Keep your bag zipped in the crowds.' },
  { id: 'sr-i-night-market', emoji: '🛍️', name: 'Night markets and the Old Market', what: 'markets', zone: 'sr-old-market', category: 'activities', price: [0, 30], note: 'Free to wander. Silk scarves, krama, pepper, carvings and clothes; bargain politely and with a smile. Look for fair-trade shops whose sales support local artisans.' },
  { id: 'sr-i-amok', emoji: '🍛', name: 'Fish amok and Khmer food', what: 'food', zone: 'sr-town', category: 'food', price: [3, 12], note: 'About US$3–12. Amok is fish steamed in coconut curry in a banana-leaf cup; also try lok lak (peppered beef), Khmer red curry and nom banh chok, rice noodles with a fish-and-lemongrass sauce, for breakfast. Several training restaurants in town support young people learning a trade.' },
  { id: 'sr-i-cooking', emoji: '👩‍🍳', name: 'Khmer cooking class', what: 'food', zone: 'sr-town', category: 'activities', price: [25, 40], note: 'About US$25–40 for a half-day class, often with a market visit first: amok, spring rolls and a curry paste made by hand.' },
  { id: 'sr-i-phare', emoji: '🤸', name: 'Phare, The Cambodian Circus', what: 'events', zone: 'sr-town', category: 'activities', price: [18, 40], note: 'Tickets about US$18–40. An hour of theatre, acrobatics and live music by young Cambodian artists trained by a non-profit school. Shows in the evening in a big top in town; book ahead in high season.' },
  { id: 'sr-i-apsara', emoji: '💃', name: 'Apsara dance show', what: 'events', zone: 'sr-town', category: 'activities', price: [12, 35], note: 'About US$12–35, often with a buffet dinner. Classical Khmer dance, the art of the celestial dancers carved on the temple walls.' },
  { id: 'sr-i-museum', emoji: '🏺', name: 'Angkor National Museum', what: 'museums', zone: 'sr-national-museum', category: 'temples', price: [12, 12], note: 'About US$12. Air-conditioned galleries that explain Angkor’s kings, gods and architecture: a good first stop or a rainy-afternoon plan. Allow two hours.' },
  { id: 'sr-i-war-museum', emoji: '🪖', name: 'War Museum Cambodia', what: 'museums', zone: 'sr-war-museum', category: 'temples', price: [5, 5], note: 'About US$5, with a free guide who explains the weapons and the decades of war; some guides share their own stories. Leave a tip if you can.' },
  { id: 'sr-i-pagoda', emoji: '🙏', name: 'Riverside pagodas and the Royal Gardens', what: 'temples', zone: 'sr-wat-preah-prom-rath', category: 'temples', price: [0, 0], note: 'Free. Wat Preah Prom Rath is a short walk from Pub Street; carry on along the river to the Royal Gardens and the shrine of Preah Ang Chek Preah Ang Chorm, where locals bring offerings. Watch the fruit bats leave the trees at dusk.' },
  { id: 'sr-i-west-baray', emoji: '🏖️', name: 'Picnic at the West Baray', what: 'chill', zone: 'sr-west-baray', category: 'viewpoints', price: [0, 10], note: 'Free to visit (it is outside the Angkor Pass checkpoints on the south shore). Rent a hammock hut and order grilled fish, like Cambodian families do at weekends.' },
  { id: 'sr-i-massage', emoji: '💆', name: 'Khmer massage after the temples', what: 'chill', zone: 'sr-town', category: 'activities', price: [7, 25], note: 'About US$7–15 for an hour of foot or Khmer massage, more at hotel spas. A tip of a dollar or two is appreciated.' },
];

const PHNOMPENH_IDEAS: Idea[] = [
  { id: 'pp-i-palace', emoji: '👑', name: 'Royal Palace and Silver Pagoda', what: 'temples', zone: 'pp-royal-palace', category: 'temples', price: [10, 10], note: 'About US$10 for both. Open mornings and afternoons, closed over lunch; parts close for royal ceremonies. Shoulders and knees must be covered (you can buy a T-shirt or sarong at the gate).' },
  { id: 'pp-i-museum', emoji: '🏺', name: 'National Museum of Cambodia', what: 'museums', zone: 'pp-national-museum', category: 'temples', price: [10, 10], note: 'About US$10. Khmer sculpture from before, during and after Angkor, around a calm garden courtyard. An audio guide is available. Allow 1–2 hours.' },
  { id: 'pp-i-tuol-sleng', emoji: '🕯️', name: 'Tuol Sleng Genocide Museum (S-21)', what: 'museums', zone: 'pp-tuol-sleng', category: 'temples', price: [5, 10], note: 'About US$5–10 including the audio guide, which is excellent. Between 1975 and 1979 this school was a Khmer Rouge prison; the rooms, cells and thousands of prisoner photographs are shown as they were found. A deeply moving visit: allow 2–3 hours, keep your voice low, and don’t take smiling photos. Not suitable for young children.' },
  { id: 'pp-i-choeung-ek', emoji: '🕊️', name: 'Choeung Ek memorial (the Killing Fields)', what: 'museums', zone: 'pp-choeung-ek', category: 'temples', price: [6, 8], note: 'About US$6–8 including an audio tour that tells survivors’ stories as you walk. The memorial stupa holds the skulls of victims; walk only on the paths and treat the site as a place of remembrance. About 40 minutes by tuk-tuk (around US$12–18 return with waiting time); many people visit with Tuol Sleng on the same day.' },
  { id: 'pp-i-wat-phnom', emoji: '🛕', name: 'Wat Phnom', what: 'temples', zone: 'pp-wat-phnom-temple', category: 'temples', price: [1, 1], note: 'About US$1. The hill temple of the city’s founder, Lady Penh. Locals bring offerings for luck in exams and business; walk round clockwise and dress modestly.' },
  { id: 'pp-i-wat-ounalom', emoji: '🙏', name: 'Wat Ounalom', what: 'temples', zone: 'pp-wat-ounalom', category: 'temples', price: [0, 0], note: 'Free. A working monastery facing the river: take your shoes off before entering a temple hall, and women shouldn’t touch monks or hand things to them directly.' },
  { id: 'pp-i-riverside', emoji: '🌅', name: 'Sunset walk on Sisowath Quay', what: 'sunsets', zone: 'pp-sisowath', category: 'viewpoints', price: [0, 0], note: 'Free. From about 17:00 the riverfront fills with families, kite flyers, group aerobics and snack sellers, with the palace lit up behind.' },
  { id: 'pp-i-river-cruise', emoji: '🚤', name: 'Sunset cruise on the Mekong', what: 'trips', zone: 'pp-sisowath', category: 'activities', price: [5, 30], note: 'Shared sunset boats cost about US$5–10 a person with a drink; a private boat for an hour about US$20–30. Boats leave from the riverside near Wat Ounalom around 17:00.' },
  { id: 'pp-i-night-market', emoji: '🏮', name: 'Riverside night market', what: 'markets', zone: 'pp-wat-phnom', category: 'food', price: [0, 10], note: 'Free to wander; snacks from about US$1. On Sisowath Quay near Street 108, on Friday to Sunday evenings: clothes, snacks and a stage, with mats to sit and eat on. Mostly Cambodian families.' },
  { id: 'pp-i-central-market', emoji: '🏛️', name: 'Central Market under the dome', what: 'markets', zone: 'pp-central-market', category: 'activities', price: [0, 0], note: 'Free. See the art-deco dome, then the food section for noodles, fresh fruit and num pang (Khmer baguettes). Mornings are liveliest.' },
  { id: 'pp-i-russian-market', emoji: '🧺', name: 'Shop and eat at the Russian Market', what: 'markets', zone: 'pp-toul-tom-poung', category: 'activities', price: [0, 30], note: 'Free to wander. Silk, krama, carvings, clothes and spices in a hot, dense maze; the food stalls in the middle serve kuy teav and iced coffee. Bargain politely. The streets around are full of cafés and boutiques.' },
  { id: 'pp-i-kuy-teav', emoji: '🍜', name: 'Breakfast kuy teav or bai sach chrouk', what: 'food', zone: 'pp-wat-phnom', category: 'food', price: [2, 4], note: 'About US$2–4. Kuy teav is pork-broth rice-noodle soup; bai sach chrouk is grilled pork on rice with pickles. Both are breakfast dishes, sold from early morning at street stalls and markets.' },
  { id: 'pp-i-khmer-dinner', emoji: '🍛', name: 'Dinner at a Khmer training restaurant', what: 'food', zone: 'pp-riverside', category: 'food', price: [8, 20], note: 'About US$8–20. Several restaurants run by non-profits train young Cambodians in cooking and service: try amok, lok lak, and banana-flower salad. Check current addresses before you go, as they sometimes move.' },
  { id: 'pp-i-cafes', emoji: '☕', name: 'Café-hopping in Toul Tom Poung', what: 'food', zone: 'pp-toul-tom-poung', category: 'food', price: [2, 6], note: 'About US$2–6. Phnom Penh has a lively café scene: try kafe toek doh koh toek kork (iced coffee with condensed milk), or speciality coffee from Cambodian beans in the lanes around the Russian Market.' },
  { id: 'pp-i-rooftop', emoji: '🍸', name: 'Rooftop bar at sunset', what: 'party', zone: 'pp-vattanac', category: 'nightlife', price: [5, 20], note: 'Cocktails about US$5–20, highest in the tower bars like Vattanac Capital. Smart-casual dress at the smarter ones. Riverside rooftop bars are cheaper and look over the water.' },
  { id: 'pp-i-bassac', emoji: '🍹', name: 'Bars of Bassac Lane', what: 'party', zone: 'pp-bkk', category: 'nightlife', price: [2, 8], note: 'Drinks about US$2–8. A narrow lane off Street 308 with tiny bars side by side, and good restaurants nearby in BKK1.' },
  { id: 'pp-i-independence', emoji: '🪷', name: 'Independence Monument by night', what: 'sunsets', zone: 'pp-independence', category: 'viewpoints', price: [0, 0], note: 'Free. Lit up after dark, with the King Father Norodom Sihanouk statue and the long park of Wat Botum beside it, busy with evening exercise classes.' },
  { id: 'pp-i-meditation', emoji: '🧘', name: 'Meditation with monks at Wat Langka', what: 'chill', zone: 'pp-wat-langka', category: 'fitness', price: [0, 0], note: 'Free (a donation is welcome). Monks lead meditation sessions open to everyone on some evenings; ask at the pagoda for the current days and times. Dress modestly.' },
  { id: 'pp-i-olympic', emoji: '🏃', name: 'Sunrise aerobics at the Olympic Stadium', what: 'chill', zone: 'pp-olympic', category: 'fitness', price: [0, 0], note: 'Free. At dawn and dusk the stands fill with joggers and outdoor aerobics groups; join in at the back. The 1964 stadium is a landmark of New Khmer Architecture.' },
  { id: 'pp-i-dance', emoji: '💃', name: 'Khmer dance and shadow puppets', what: 'events', zone: 'pp-national-museum', category: 'activities', price: [15, 25], note: 'Tickets about US$15–25. Performances of classical and folk dance by young artists, including the Plae Pakaa season at the National Museum; shows run mainly in the high season, so check the schedule.' },
  { id: 'pp-i-massage', emoji: '💆', name: 'Massage by blind therapists', what: 'chill', zone: 'pp-bkk', category: 'activities', price: [8, 15], note: 'About US$8–15 an hour. Several massage centres train and employ visually impaired therapists; a good, fair-paying way to unwind.' },
  { id: 'pp-i-koh-dach', emoji: '🧵', name: 'Cycle Koh Dach, the Silk Island', what: 'trips', zone: 'pp-koh-dach', category: 'activities', price: [1, 40], note: 'The car ferry from the Chroy Changvar side costs about US$1 with a bike; half-day bike or tuk-tuk tours cost about US$25–40. Watch weavers at their looms under the stilt houses and buy silk directly from them.' },
  { id: 'pp-i-oudong', emoji: '⛰️', name: 'Day trip to Oudong', what: 'trips', zone: 'pp-oudong', category: 'temples', price: [30, 50], per: 'a car', note: 'A car with driver for the half day costs about US$30–50. Climb the steps along the ridge of stupas of the old royal capital; go in the morning before the heat.' },
  { id: 'pp-i-phnom-tamao', emoji: '🐘', name: 'Phnom Tamao Wildlife Rescue Centre', what: 'trips', zone: 'pp-phnom-tamao', category: 'activities', price: null, note: 'A small entry fee for foreigners; tours run with the rescue organisations that work there cost more but go behind the scenes, and the money supports the animals. About 1.5 hours from the city. Avoid places anywhere that offer elephant rides.' },
  { id: 'pp-i-tuk-tuk', emoji: '🛺', name: 'Get around by tuk-tuk', what: 'bike', zone: 'pp-riverside', category: 'rentals', price: [1, 5], note: 'About US$1–5 across the centre with PassApp or Grab, which show the fare up front; both also offer cars. With street tuk-tuks, agree the price before you get in. Keep bags away from the open sides.' },
];

const KAMPOT_IDEAS: Idea[] = [
  { id: 'kp-i-sunset-boat', emoji: '🛶', name: 'Sunset boat on the Kampot River', what: 'sunsets', zone: 'kp-kampot-town', category: 'activities', price: [5, 10], note: 'About US$5–10 a person for a two-hour sunset cruise upriver, with Bokor Mountain on the horizon. Some boats stay out after dark to see fireflies in the mangroves.' },
  { id: 'kp-i-kayak', emoji: '🚣', name: 'Kayak or paddleboard the river', what: 'trips', zone: 'kp-kampot-town', category: 'activities', price: [8, 20], note: 'About US$8–20 to rent a kayak or SUP for a few hours from the riverside guesthouses upstream. Paddle in the morning or late afternoon, when the river is calm and cool.' },
  { id: 'kp-i-riverside', emoji: '🌉', name: 'Riverside, old town and the Durian Roundabout', what: 'sunsets', zone: 'kp-kampot-town', category: 'viewpoints', price: [0, 0], note: 'Free. Walk the riverfront promenade by the old bridge, then the lanes of French shophouses to the old market and the Durian Roundabout, the town’s quirky landmark.' },
  { id: 'kp-i-riverside-bars', emoji: '🍹', name: 'Sundowners on the riverside', what: 'party', zone: 'kp-kampot-town', category: 'nightlife', price: [1, 6], note: 'Beers from about US$1, cocktails about US$3–6. Kampot’s nightlife is relaxed: riverside bars, live music some nights, and guesthouses with decks over the water.' },
  { id: 'kp-i-pepper', emoji: '🌶️', name: 'Visit a Kampot pepper farm', what: 'food', zone: 'kp-countryside', category: 'activities', price: [0, 15], note: 'Many farms offer free guided tours and tastings of green, black, red and white pepper; buy a bag to take home. Kampot pepper has a protected geographical indication, like Champagne. Combine with the Secret Lake and the salt fields.' },
  { id: 'kp-i-salt', emoji: '🧂', name: 'Salt fields at sunrise', what: 'sunsets', zone: 'kp-countryside', category: 'viewpoints', price: [0, 0], note: 'Free to see from the road. Salt is raked by hand from the flats between about January and May; in the rainy season the fields are flooded. Don’t walk on the beds.' },
  { id: 'kp-i-caves', emoji: '🕳️', name: 'Phnom Chhnork cave temple', what: 'temples', zone: 'kp-phnom-chhnork', category: 'temples', price: [1, 3], note: 'A small fee of about US$1–3; village children may offer to guide you for a tip. The brick temple inside the cave dates from the 7th century. Bring a torch and shoes with grip.' },
  { id: 'kp-i-sorsia', emoji: '🐘', name: 'Phnom Sorsia caves', what: 'temples', zone: 'kp-phnom-sorsia', category: 'temples', price: [0, 1], note: 'Free or a small donation. Steps up to a hilltop pagoda and caves with stalactites, one said to look like a white elephant; on the way to Kep.' },
  { id: 'kp-i-bokor', emoji: '⛰️', name: 'Bokor Mountain by tour or scooter', what: 'trips', zone: 'kp-bokor', category: 'viewpoints', price: [15, 25], note: 'Group tours cost about US$15–25 with transport and often a sunset boat. The 30 km road is smooth, but the weather changes fast: bring a jacket and rain cover. Stops include the old church, Bokor Palace, Wat Sampov Pram and the Lok Yeay Mao statue.' },
  { id: 'kp-i-bokor-palace', emoji: '🏚️', name: 'The French hill station ruins', what: 'museums', zone: 'kp-bokor-palace', category: 'temples', price: [0, 0], note: 'Free to see from outside. The abandoned Catholic church and the restored Bokor Palace are the remains of a 1920s mountain resort for French colonial officials, later fought over in the wars. Eerie in the fog.' },
  { id: 'kp-i-secret-lake', emoji: '🚲', name: 'Cycle to the Secret Lake', what: 'bike', zone: 'kp-countryside', category: 'rentals', price: [2, 5], per: 'a day', note: 'Bicycles about US$2–5 a day. Flat back roads past pepper farms and rice fields to the reservoir; bring water and sun cream, and ask your guesthouse for the route.' },
  { id: 'kp-i-scooter', emoji: '🛵', name: 'Rent a scooter for Bokor and Kep', what: 'bike', zone: 'kp-kampot-town', category: 'rentals', price: [5, 10], per: 'a day', note: 'About US$5–10 a day. ' + SCOOTER_NOTE },
  { id: 'kp-i-cooking', emoji: '👩‍🍳', name: 'Khmer cooking class with pepper', what: 'food', zone: 'kp-kampot-town', category: 'activities', price: [20, 30], note: 'About US$20–30 for a half-day class with a market visit: amok, lok lak with Kampot pepper and fresh spring rolls.' },
  { id: 'kp-i-market', emoji: '🥭', name: 'Breakfast at Kampot’s market', what: 'food', zone: 'kp-kampot-town', category: 'food', price: [1, 4], note: 'About US$1–4 for noodle soup, num banh chok or rice with pork. Kampot is famous for its durians in season (about May–August) and its fish sauce.' },
  { id: 'kp-i-crab', emoji: '🦀', name: 'Crab with green pepper at the Kep crab market', what: 'food', zone: 'kp-crab-market', category: 'food', price: [10, 25], note: 'About US$10–25 a person at the seafront restaurants by the crab market. The classic is crab fried with fresh green Kampot pepper. You can also buy crab by the kilo from the women at the market and have it cooked on the spot.' },
  { id: 'kp-i-kep-np', emoji: '🥾', name: 'Hike the Kep National Park loop', what: 'hiking', zone: 'kp-kep-np', category: 'viewpoints', price: [1, 1], note: 'A small entry fee of about US$1. An 8 km loop through forest round the hill, with signposted viewpoints over the sea and the Vietnamese islands; start early or in the late afternoon.' },
  { id: 'kp-i-kep-sunset', emoji: '🌅', name: 'Sunset over the sea in Kep', what: 'sunsets', zone: 'kp-kep', category: 'viewpoints', price: [0, 8], note: 'Free from the seafront, or with a drink at one of the bars on the water. The French-era villas of the old resort, some still in ruins, line the coast road.' },
  { id: 'kp-i-rabbit', emoji: '🐇', name: 'Day trip to Rabbit Island', what: 'beach', zone: 'kp-koh-tonsay', category: 'beaches', price: [8, 15], note: 'Shared boats from Kep pier cost about US$8–15 return, usually leaving in the morning and coming back in the afternoon. Hammocks, swimming and grilled seafood; there are simple bungalows if you want to stay the night. Bring cash.' },
  { id: 'kp-i-kep-beach', emoji: '🏖️', name: 'Swim at Kep Beach', what: 'beach', zone: 'kp-kep-beach', category: 'beaches', price: [0, 0], note: 'Free. A small, calm beach busy with Cambodian families at weekends, with snack sellers and shady huts.' },
  { id: 'kp-i-tuk', emoji: '🛺', name: 'Tuk-tuk day: caves, salt, pepper and Kep', what: 'trips', zone: 'kp-countryside', category: 'activities', price: [20, 30], per: 'a tuk-tuk', note: 'About US$20–30 for a tuk-tuk for the day from Kampot. A classic loop: salt fields, Phnom Chhnork, a pepper farm, the Secret Lake and lunch at the Kep crab market.' },
];

const KOHRONG_IDEAS: Idea[] = [
  { id: 'kr-i-ferry', emoji: '⛴️', name: 'Speedboat to the islands', what: 'trips', zone: 'kr-serendipity', category: 'activities', price: [15, 25], note: 'About US$15–25 each way from Serendipity pier in Sihanoukville to Koh Touch on Koh Rong or to Saracen Bay and M’Pai Bay on Koh Rong Sanloem; 45 minutes to 1.5 hours. Book a day ahead in high season, and expect cancellations in rough weather (mostly June–October).' },
  { id: 'kr-i-koh-touch', emoji: '🍹', name: 'Beach bars at Koh Touch and Police Beach', what: 'party', zone: 'kr-koh-rong', category: 'nightlife', price: [1, 8], note: 'Beers from about US$1–2. Koh Touch village is the island’s little hub, and Police Beach, a short walk away, hosts the beach parties. Ignore “happy” shakes and pizzas: drugs are illegal in Cambodia, and what is sold is often unknown and risky.' },
  { id: 'kr-i-long-beach', emoji: '🏝️', name: 'Long Beach (Sok San)', what: 'beach', zone: 'kr-koh-rong', category: 'beaches', price: [0, 15], note: 'Free. A 7 km stretch of white sand on the west coast, with sunsets over the sea. Reach it by boat or a hot, steep jungle trail from Koh Touch (about 1.5 hours; bring water and go with others).' },
  { id: 'kr-i-plankton', emoji: '✨', name: 'Swim with glowing plankton', what: 'trips', zone: 'kr-koh-rong', category: 'activities', price: [0, 15], note: 'Free from the beach on a dark, moonless night: swish your arms in the water and it sparkles. Boat trips with a sunset and a plankton swim cost about US$10–15.' },
  { id: 'kr-i-snorkel', emoji: '🤿', name: 'Island-hopping and snorkelling trip', what: 'trips', zone: 'kr-krs', category: 'activities', price: [15, 30], note: 'About US$15–30 for a day on a boat with snorkelling, fishing and a barbecue. Water clarity varies with the season and the weather.' },
  { id: 'kr-i-diving', emoji: '🐠', name: 'Scuba diving around Koh Rong Sanloem', what: 'trips', zone: 'kr-mpai', category: 'activities', price: [70, 110], note: 'About US$70–110 for two dives with gear; open-water courses run over 3–4 days. Choose a PADI or SSI dive shop with good reviews and well-kept equipment.' },
  { id: 'kr-i-saracen', emoji: '🌴', name: 'Lazy day on Saracen Bay', what: 'beach', zone: 'kr-saracen', category: 'beaches', price: [0, 10], note: 'Free; buy a drink or lunch for a sunbed. Calm, shallow water perfect for swimming. Walk the jungle trail across the island to Lazy Beach for sunset (about 30–45 minutes).' },
  { id: 'kr-i-mpai', emoji: '🎣', name: 'M’Pai Bay village', what: 'chill', zone: 'kr-mpai', category: 'food', price: [3, 10], note: 'Meals about US$3–10. A fishing village with laid-back guesthouses and cafés, and a sandbar to wade out to at low tide.' },
  { id: 'kr-i-sunset', emoji: '🌅', name: 'Sunset at Lazy Beach', what: 'sunsets', zone: 'kr-krs', category: 'viewpoints', price: [0, 0], note: 'Free. On the west coast of Koh Rong Sanloem, facing the sunset. Bring a torch for the trail back to Saracen Bay after dark.' },
  { id: 'kr-i-kayak', emoji: '🛶', name: 'Kayak round the bays', what: 'beach', zone: 'kr-krs', category: 'activities', price: [5, 15], note: 'About US$5–15 for a few hours from most resorts. Paddle along the coast in the calm of the morning.' },
  { id: 'kr-i-seafood', emoji: '🦑', name: 'Seafood barbecue on the beach', what: 'food', zone: 'kr-koh-rong', category: 'food', price: [5, 15], note: 'About US$5–15 for grilled fish, squid or prawns with rice. Look for the evening barbecues set up along the sand at Koh Touch.' },
  { id: 'kr-i-ream', emoji: '🌿', name: 'Mangrove boat trip in Ream National Park', what: 'trips', zone: 'kr-ream', category: 'viewpoints', price: [15, 40], note: 'About US$15–40 depending on group size, with a ranger or local guide: a boat through mangrove rivers, a walk in the forest and a quiet beach. Easy from Sihanoukville or the airport.' },
  { id: 'kr-i-otres', emoji: '🏖️', name: 'Otres Beach before or after the ferry', what: 'beach', zone: 'kr-sihanoukville', category: 'beaches', price: [0, 10], note: 'Free. The quieter beach south of Sihanoukville, handy if you have a night to wait for a boat or a flight.' },
];

export const CAMBODIA_CITIES: City[] = [
  {
    id: 'siemreap',
    name: 'Siem Reap & Angkor',
    country: 'cambodia',
    zones: SIEMREAP_ZONES,
    ideas: SIEMREAP_IDEAS,
    moods: [
      { label: '🛕 Angkor temples', town: 'sr-angkor', category: 'temples' },
      { label: '🌅 Angkor Wat sunrise', town: 'sr-angkor', category: 'viewpoints' },
      { label: '🍻 Pub Street', town: 'sr-town', category: 'nightlife' },
      { label: '🍛 Khmer food', town: 'sr-town', category: 'food' },
      { label: '🌺 Banteay Srei', town: 'sr-banteay-srei', category: 'temples' },
      { label: '🌳 Jungle temples', town: 'sr-beng-mealea', category: 'temples' },
      { label: '💦 Kulen waterfall', town: 'sr-kulen', category: 'viewpoints' },
      { label: '🛶 Floating villages', town: 'sr-tonle-sap', category: 'activities' },
    ],
  },
  {
    id: 'phnompenh',
    name: 'Phnom Penh',
    country: 'cambodia',
    zones: PHNOMPENH_ZONES,
    ideas: PHNOMPENH_IDEAS,
    moods: [
      { label: '👑 Royal Palace', town: 'pp-riverside', category: 'temples' },
      { label: '🌅 Riverside sunsets', town: 'pp-riverside', category: 'viewpoints' },
      { label: '🍜 Street food', town: 'pp-wat-phnom', category: 'food' },
      { label: '🍸 Rooftop bars', town: 'pp-bkk', category: 'nightlife' },
      { label: '☕ Cafés', town: 'pp-toul-tom-poung', category: 'food' },
      { label: '🧺 Markets', town: 'pp-toul-tom-poung', category: 'activities' },
      { label: '🕊️ History & memorials', town: 'pp-choeung-ek', category: 'temples' },
      { label: '🧵 Silk Island', town: 'pp-koh-dach', category: 'activities' },
    ],
  },
  {
    id: 'kampot',
    name: 'Kampot & Kep',
    country: 'cambodia',
    zones: KAMPOT_ZONES,
    ideas: KAMPOT_IDEAS,
    moods: [
      { label: '🌉 Riverside town', town: 'kp-kampot-town', category: 'viewpoints' },
      { label: '🛶 River sunsets', town: 'kp-kampot-town', category: 'activities' },
      { label: '⛰️ Bokor Mountain', town: 'kp-bokor', category: 'viewpoints' },
      { label: '🌶️ Pepper farms', town: 'kp-countryside', category: 'activities' },
      { label: '🕳️ Cave temples', town: 'kp-countryside', category: 'temples' },
      { label: '🦀 Kep crab', town: 'kp-kep', category: 'food' },
      { label: '🐇 Rabbit Island', town: 'kp-koh-tonsay', category: 'beaches' },
      { label: '🛵 Scooter hire', town: 'kp-kampot-town', category: 'rentals' },
    ],
  },
  {
    id: 'kohrong',
    name: 'Koh Rong & the islands',
    country: 'cambodia',
    zones: KOHRONG_ZONES,
    ideas: KOHRONG_IDEAS,
    moods: [
      { label: '🏝️ Beaches', town: 'kr-koh-rong', category: 'beaches' },
      { label: '🌴 Saracen Bay', town: 'kr-krs', category: 'beaches' },
      { label: '🤿 Snorkelling & diving', town: 'kr-krs', category: 'activities' },
      { label: '✨ Glowing plankton', town: 'kr-koh-rong', category: 'activities' },
      { label: '🍹 Beach bars', town: 'kr-koh-rong', category: 'nightlife' },
      { label: '🌅 Sunsets', town: 'kr-krs', category: 'viewpoints' },
      { label: '⛴️ Ferries', town: 'kr-sihanoukville', category: 'activities' },
      { label: '🌿 Mangroves', town: 'kr-ream', category: 'viewpoints' },
    ],
  },
];

export const CAMBODIA_REGIONS: Region[] = [
  {
    id: 'siemreap',
    name: 'Siem Reap & Angkor',
    tagline: 'Sunrise at Angkor Wat, the faces of the Bayon, jungle-wrapped Ta Prohm, Pub Street and the floating villages of the Tonlé Sap.',
    status: 'live',
    country: 'cambodia',
    circle: { center: [103.9, 13.42], radiusKm: 16 },
    pin: [103.865, 13.4],
    pinAnchor: 'bottom',
    camera: { center: [103.866, 13.395], zoom: 11.7, pitch: 55, bearing: -10 },
    // Kulen, Beng Mealea, Kbal Spean and the lake villages are day trips: open on the town and the main temples.
    frameKm: 10,
    photoTitles: ['Angkor Wat', 'Bayon', 'Ta Prohm', 'Banteay Srei', 'Siem Reap'],
    fallbackPhotos: [
      'https://upload.wikimedia.org/wikipedia/commons/thumb/2/25/Angkor_Wat_with_its_reflection_%28cropped%29.jpg/960px-Angkor_Wat_with_its_reflection_%28cropped%29.jpg',
      'https://upload.wikimedia.org/wikipedia/commons/thumb/f/f5/Bayon_Temple_Exterior_View.jpg/960px-Bayon_Temple_Exterior_View.jpg',
      'https://upload.wikimedia.org/wikipedia/commons/thumb/8/82/Ta_Prohm_-_TaProhm1265.jpg/960px-Ta_Prohm_-_TaProhm1265.jpg',
    ],
  },
  {
    id: 'phnompenh',
    name: 'Phnom Penh',
    tagline: 'The Royal Palace and Silver Pagoda, riverside sunsets, markets and cafés, and the memorials of Tuol Sleng and Choeung Ek.',
    status: 'live',
    country: 'cambodia',
    circle: { center: [104.92, 11.56], radiusKm: 8 },
    pin: [104.925, 11.565],
    pinAnchor: 'top',
    camera: { center: [104.924, 11.562], zoom: 12.9, pitch: 55, bearing: -10 },
    // Choeung Ek, Koh Dach, Oudong and Phnom Tamao are half-day trips: open on the centre.
    frameKm: 6,
    photoTitles: ['Royal Palace of Cambodia', 'Silver Pagoda', 'Wat Phnom', 'Independence Monument (Cambodia)', 'Phnom Penh'],
    fallbackPhotos: [
      'https://upload.wikimedia.org/wikipedia/commons/thumb/f/fb/Throne_Hall_of_Royal_Palace_in_Phnom_Penh_%283%29.jpg/960px-Throne_Hall_of_Royal_Palace_in_Phnom_Penh_%283%29.jpg',
      'https://upload.wikimedia.org/wikipedia/commons/thumb/a/a6/2016_Phnom_Penh%2C_Pa%C5%82ac_Kr%C3%B3lewski%2C_Srebrna_Pagoda_%2802%29.jpg/960px-2016_Phnom_Penh%2C_Pa%C5%82ac_Kr%C3%B3lewski%2C_Srebrna_Pagoda_%2802%29.jpg',
      'https://upload.wikimedia.org/wikipedia/commons/thumb/0/04/Wat_Phnom_%281%29.jpg/960px-Wat_Phnom_%281%29.jpg',
    ],
  },
  {
    id: 'kampot',
    name: 'Kampot & Kep',
    tagline: 'A sleepy river town, Bokor Mountain in the clouds, pepper farms and cave temples, and fresh crab by the sea in Kep.',
    status: 'live',
    country: 'cambodia',
    circle: { center: [104.2, 10.56], radiusKm: 16 },
    pin: [104.2, 10.58],
    pinAnchor: 'left',
    camera: { center: [104.19, 10.56], zoom: 10.4, pitch: 50, bearing: -10 },
    photoTitles: ['Kampot (city)', 'Bokor Hill Station', 'Kep, Cambodia', 'Koh Tonsay'],
    fallbackPhotos: [
      'https://upload.wikimedia.org/wikipedia/commons/thumb/f/f6/Sunset_Boat_along_Kampot_River_-_Kampot_-_Cambodia_%2848528860111%29.jpg/960px-Sunset_Boat_along_Kampot_River_-_Kampot_-_Cambodia_%2848528860111%29.jpg',
      'https://upload.wikimedia.org/wikipedia/commons/thumb/6/61/Kampot_%28Cambodia%29_-_Old_bridge_DSC_7587_b.jpg/960px-Kampot_%28Cambodia%29_-_Old_bridge_DSC_7587_b.jpg',
      'https://upload.wikimedia.org/wikipedia/commons/thumb/7/7b/Panoramic_View_from_Bokor_Hill_Station_-_Near_Kampot_-_Cambodia_%2848529020882%29.jpg/960px-Panoramic_View_from_Bokor_Hill_Station_-_Near_Kampot_-_Cambodia_%2848529020882%29.jpg',
    ],
  },
  {
    id: 'kohrong',
    name: 'Koh Rong & the islands',
    tagline: 'White-sand bays, glowing plankton and beach bars on Koh Rong and Koh Rong Sanloem, a speedboat from Sihanoukville.',
    status: 'live',
    country: 'cambodia',
    circle: { center: [103.42, 10.64], radiusKm: 22 },
    pin: [103.27, 10.68],
    pinAnchor: 'right',
    camera: { center: [103.36, 10.65], zoom: 10.0, pitch: 50, bearing: -10 },
    photoTitles: ['Koh Rong', 'Koh Rong Sanloem', 'Sihanoukville', 'Ream National Park'],
    fallbackPhotos: [
      'https://upload.wikimedia.org/wikipedia/commons/thumb/9/99/View_to_the_south_of_Saracen_Bay%2C_Koh_Rong_Sanloem.jpg/960px-View_to_the_south_of_Saracen_Bay%2C_Koh_Rong_Sanloem.jpg',
      'https://upload.wikimedia.org/wikipedia/commons/thumb/f/f9/Lazy_Beach%2C_Koh_Rong_Sanloem.jpg/960px-Lazy_Beach%2C_Koh_Rong_Sanloem.jpg',
    ],
  },
];

const KHMER_NEW_YEAR_SOURCE = { label: 'Wikipedia: Cambodian New Year', url: 'https://en.wikipedia.org/wiki/Cambodian_New_Year' };
const ANGKOR_SOURCE = { label: 'Wikipedia: Angkor Wat', url: 'https://en.wikipedia.org/wiki/Angkor_Wat' };

/** At the equinoxes the sun rises straight over Angkor Wat’s central tower, seen from the western entrance. */
function equinox(id: string, start: string, end: string, dateText: string): SabaiEvent {
  return {
    id,
    big: true,
    emoji: '🌄',
    name: 'Equinox sunrise at Angkor Wat',
    teaser: 'The sun rises directly over the central tower of Angkor Wat, as its builders planned.',
    start,
    end,
    confirmed: true,
    dateText,
    town: 'sr-angkor',
    where: 'Angkor Wat, from the western causeway',
    at: [103.8667, 13.4125],
    about: 'Angkor Wat faces west and is aligned with the sun: around the spring and autumn equinoxes, the sun seen from the western entrance rises right above the central lotus tower. The alignment is good for a few days either side of the equinox, and the crowds are biggest on the day itself.',
    tips: [
      'You need a valid Angkor Pass; Angkor Wat opens at 05:00.',
      'Stand on the causeway in front of the west entrance, roughly in line with the central tower, and get there by about 05:00.',
      'Clouds can hide the sunrise, especially in September: a multi-day pass gives you a second chance.',
    ],
    kind: 'culture',
    source: ANGKOR_SOURCE,
    planTitle: 'Equinox sunrise at Angkor Wat',
  };
}

export const CAMBODIA_EVENTS: SabaiEvent[] = [
  {
    id: 'sr-nye-2026',
    big: true,
    emoji: '🎇',
    name: 'New Year’s Eve on Pub Street',
    teaser: 'Siem Reap’s biggest street party: music, crowds and a midnight countdown around Pub Street.',
    start: '2026-12-31',
    end: '2026-12-31',
    confirmed: true,
    town: 'sr-town',
    where: 'Pub Street and the Old Market area, Siem Reap',
    at: [103.8545, 13.3547],
    about: 'Pub Street and the lanes around it close to traffic and fill with travellers and locals for DJs, live music and the countdown to midnight. The town is at its busiest in late December, in the cool, dry high season.',
    tips: [
      'Book your room early: Siem Reap is fully booked over New Year.',
      'Keep phones and wallets in front pockets in the crowds.',
      'If you want sunrise at Angkor Wat on 1 January, buy your pass the day before.',
    ],
    kind: 'party',
    source: { label: 'Wikipedia: Siem Reap', url: 'https://en.wikipedia.org/wiki/Siem_Reap' },
    planTitle: 'New Year’s Eve in Siem Reap',
  },
  equinox('sr-equinox-2027-03', '2027-03-19', '2027-03-22', 'The March equinox is on 21 March 2027 (local time); the sun lines up over the central tower for a few days either side'),
  {
    id: 'kh-khmer-new-year-2027',
    big: true,
    emoji: '💦',
    name: 'Khmer New Year (Choul Chnam Thmey)',
    teaser: 'Three days of water fights, talcum powder, pagoda visits and traditional games at the end of the dry season.',
    start: '2027-04-14',
    end: '2027-04-16',
    confirmed: false,
    dateText: 'Expected 14–16 April 2027; the dates follow the traditional calendar and are confirmed by the government',
    town: 'sr-angkor',
    where: 'Across Cambodia; in Siem Reap, around the temples and town',
    at: [103.8667, 13.4125],
    about: 'The Khmer New Year marks the end of the harvest, in the hottest weeks of the year. Families visit pagodas to make offerings and build sand stupas, people splash each other with water and powder in the streets, and villages play traditional games such as tug-of-war and bas angkunh. In Siem Reap a big festival with concerts and games is often held near the Angkor temples, and the temples are at their busiest with Cambodian visitors. Phnom Penh empties as many people go home to their provinces.',
    tips: [
      'Expect to get wet in the streets: keep your phone in a waterproof pouch.',
      'Many shops and restaurants close and buses fill up: book transport early.',
      'Greet people with “Suosdei chhnam thmey!” (Happy New Year).',
    ],
    kind: 'festival',
    source: KHMER_NEW_YEAR_SOURCE,
    planTitle: 'Khmer New Year in Siem Reap',
  },
  equinox('sr-equinox-2027-09', '2027-09-21', '2027-09-24', 'The September equinox is on 23 September 2027; the sun lines up over the central tower for a few days either side'),
  {
    id: 'kh-pchum-ben-2027',
    emoji: '🍚',
    name: 'Pchum Ben, the festival of the ancestors',
    teaser: 'Families visit pagodas before dawn to make offerings of rice for the spirits of their ancestors.',
    start: '2027-09-29',
    end: '2027-10-01',
    confirmed: false,
    dateText: 'The 15-day festival ends with the main public holiday, expected 29 September – 1 October 2027 (lunar calendar)',
    town: 'pp-wat-ounalom',
    where: 'Pagodas across Cambodia, such as Wat Ounalom in Phnom Penh',
    at: [104.9297, 11.5681],
    about: 'One of the most important Cambodian festivals: for fifteen days people bring food to the monks, and on the last days families go home to their provinces and visit up to seven pagodas, throwing balls of sticky rice for the spirits of the dead before dawn. It is a family and religious occasion rather than a show.',
    tips: [
      'You are welcome to watch quietly at a pagoda; dress modestly and ask before taking photos.',
      'Phnom Penh empties and many businesses close for the holiday days; long-distance buses are packed.',
    ],
    kind: 'holiday',
    source: { label: 'Wikipedia: Pchum Ben', url: 'https://en.wikipedia.org/wiki/Pchum_Ben' },
    planTitle: 'Pchum Ben in Phnom Penh',
  },
  {
    id: 'pp-water-festival-2027',
    big: true,
    emoji: '🚣',
    name: 'Water Festival (Bon Om Touk)',
    teaser: 'Hundreds of long dragon boats race on the river in front of the Royal Palace, with illuminated floats at night.',
    start: '2027-11-12',
    end: '2027-11-14',
    confirmed: false,
    dateText: 'Expected 12–14 November 2027, at the November full moon; the government confirms the dates each year',
    town: 'pp-riverside',
    where: 'Sisowath Quay and the Tonlé Sap river, Phnom Penh',
    at: [104.932, 11.5667],
    about: 'Bon Om Touk celebrates the end of the rainy season, when the Tonlé Sap river reverses its flow. Teams of rowers from all over the country race long, painted boats in front of the Royal Palace; at night illuminated floats glide past, fireworks go off and crowds fill the riverside for concerts and street food. Some years the races are cancelled or scaled down, so check closer to the time.',
    tips: [
      'The riverfront is extremely crowded: agree a meeting point, and keep valuables safe.',
      'A riverside restaurant balcony or rooftop is the comfortable way to watch the races.',
      'Hotels near the river book up and raise prices for the festival days.',
    ],
    kind: 'festival',
    source: { label: 'Wikipedia: Bon Om Touk', url: 'https://en.wikipedia.org/wiki/Bon_Om_Touk' },
    planTitle: 'Water Festival in Phnom Penh',
  },
];
