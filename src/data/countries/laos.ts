// Laos: Luang Prabang (with Kuang Si Falls and the Pak Ou caves), Vang Vieng and Vientiane.
// Cities, map regions and big events. Prices are rough guides in Lao kip (₭) per person: the kip has
// lost value fast in recent years and entry fees are raised often, so treat every figure as "about"
// and check before you go. Many tourist businesses also quote or accept Thai baht and US dollars.
// Review every few months.
// Cannabis and all other drugs: illegal in Laos, with heavy penalties, whatever the "happy" menus in
// Vang Vieng suggest. No cannabis listings or ideas, ever.
// Keep this neutral travel content: sights, food, transport and festivals. No politics. The UXO
// (unexploded bombs) museums are described plainly, as places that explain a real, present danger.

import type { City } from '../cities';
import type { Idea } from '../ideas';
import type { Region } from '../regions';
import type { SabaiEvent } from '../events';
import { LUANGPRABANG_ZONES } from '../cities/luangprabang';
import { VANGVIENG_ZONES } from '../cities/vangvieng';
import { VIENTIANE_ZONES } from '../cities/vientiane';

const TEMPLE_DRESS = 'Cover shoulders and knees, take your shoes off before going into a temple hall, and never touch a monk or hand him something directly if you are a woman.';
const TRAIN_NOTE = 'Buy tickets ahead on the official LCR Ticket app (passport needed) or at a station: sales open only a few days before travel and trains sell out, especially at weekends and holidays. Stations are well outside town, there is an airport-style security check (no lighters, sprays or knives), and you should be there about an hour before departure.';
const SCOOTER_NOTE = 'Legally you need a motorbike licence valid in Laos, and without one your travel insurance probably won’t pay out after an accident. Always wear a helmet, ride slowly on the dirt roads and check the brakes before you leave.';
const UXO_NOTE = 'Laos still has unexploded bombs (UXO) from the Indochina wars in its countryside: stay on marked paths and tracks, and never pick up metal objects.';

const LUANGPRABANG_IDEAS: Idea[] = [
  { id: 'lp-i-tak-bat', emoji: '🙏', name: 'Watch the Tak Bat alms round at dawn', what: 'temples', zone: 'lp-tak-bat', category: 'temples', price: [0, 0], note: 'Free. From about 05:30 (a little later in the cool season), lines of monks walk barefoot to collect sticky rice from kneeling residents. This is a daily religious ritual, not a show: watch quietly from across the street, keep a few metres back, never use flash or step into the line, and dress modestly. Don’t buy rice from the sellers on the street just for a photo: only give if you mean it, kneel lower than the monks and stay silent. Quieter side streets away from Sakkaline Road are more respectful.' },
  { id: 'lp-i-xieng-thong', emoji: '🛕', name: 'Wat Xieng Thong', what: 'temples', zone: 'lp-xieng-thong', category: 'temples', price: [20000, 40000], note: 'About ₭20,000–40,000. The finest temple in Laos: see the tree-of-life mosaic on the back of the main hall and the royal funeral carriage in its own building. Go at opening time (about 08:00) before the tour groups. ' + TEMPLE_DRESS },
  { id: 'lp-i-royal-palace', emoji: '👑', name: 'Royal Palace Museum and Haw Pha Bang', what: 'museums', zone: 'lp-royal-palace', category: 'temples', price: [30000, 60000], note: 'About ₭30,000–60,000. The throne room with its glittering mirror-mosaic walls, the royal family’s rooms and gifts from foreign states, and the chapel of the Phra Bang Buddha. Closed at lunchtime; bags and cameras go in lockers, and shoulders and knees must be covered.' },
  { id: 'lp-i-phousi', emoji: '🌄', name: 'Sunset from Mount Phousi', what: 'sunsets', zone: 'lp-phousi', category: 'viewpoints', price: [20000, 40000], note: 'About ₭20,000–40,000 at the ticket booth. About 330 steps from the main street opposite the palace (the gentler way up is from the Nam Khan side). Very crowded at sunset: go 45 minutes early, or come at sunrise for a calmer view.' },
  { id: 'lp-i-night-market', emoji: '🏮', name: 'Night market on Sisavangvong Road', what: 'markets', zone: 'lp-night-market', category: 'activities', price: [0, 300000], note: 'Free to wander, every evening from about 17:00 to 22:00. Hand-woven scarves, paper lanterns, Hmong embroidery and silver. Bargain gently and with a smile; prices are already low for the work.' },
  { id: 'lp-i-food-alley', emoji: '🍢', name: 'Night market food alley', what: 'food', zone: 'lp-night-market', category: 'food', price: [20000, 60000], note: 'About ₭20,000–60,000. A narrow lane off the night market with an all-you-can-fit-in-one-bowl vegetarian buffet, grilled fish stuffed with lemongrass, sausages and fruit shakes.' },
  { id: 'lp-i-khao-soi', emoji: '🍜', name: 'Luang Prabang khao soi for breakfast', what: 'food', zone: 'lp-old-town', category: 'food', price: [25000, 45000], note: 'About ₭25,000–45,000. The local khao soi is wide rice noodles in clear broth with a spicy pork and tomato sauce, quite unlike the northern Thai curry soup. Noodle shops sell out by late morning.' },
  { id: 'lp-i-lao-food', emoji: '🥗', name: 'Lao dinner: larb, or lam and mok pa', what: 'food', zone: 'lp-old-town', category: 'food', price: [60000, 250000], note: 'About ₭60,000–250,000. Try larb (minced meat or fish salad with herbs), or lam (a peppery stew with chilli wood), mok pa (fish steamed in banana leaf), jaew bong (sweet chilli paste) and Mekong river weed (khai paen), all with sticky rice eaten by hand.' },
  { id: 'lp-i-morning-market', emoji: '🧺', name: 'Morning market by the palace', what: 'markets', zone: 'lp-morning-market', category: 'food', price: [0, 30000], note: 'Free to wander, from dawn until about 09:00: a good stop after the alms round. River fish, wild greens, sticky rice and local snacks. Ask before taking close-up photos of the stallholders.' },
  { id: 'lp-i-mekong-sunset', emoji: '🌅', name: 'Beerlao on the Mekong at sunset', what: 'sunsets', zone: 'lp-mekong-side', category: 'nightlife', price: [20000, 60000], note: 'A big bottle of Beerlao costs about ₭20,000–35,000 in the riverside cafés. Pick a terrace on the Mekong road and watch the sun go down over the hills on the far bank.' },
  { id: 'lp-i-sunset-cruise', emoji: '⛵', name: 'Sunset boat on the Mekong', what: 'trips', zone: 'lp-mekong-side', category: 'activities', price: [100000, 400000], note: 'Shared sunset cruises cost about ₭100,000–200,000 (some with a drink); a private boat for an hour or two more. Boats leave from the landings below the palace in the late afternoon.' },
  { id: 'lp-i-kuang-si', emoji: '💦', name: 'Swim at Kuang Si Falls', what: 'trips', zone: 'lp-kuang-si-falls', category: 'viewpoints', price: [40000, 80000], note: 'Entry about ₭40,000–80,000, plus transport: shared minivans and tuk-tuks from town cost about ₭60,000–100,000 a person return, or hire a whole tuk-tuk or van and agree the waiting time. Go when it opens (about 08:00) or late afternoon to miss the crowds. Swim only in the pools where it is allowed, and wear a swimsuit and a cover-up, not underwear. The pools are milkiest blue in the dry season.' },
  { id: 'lp-i-bears', emoji: '🐻', name: 'Tat Kuang Si Bear Rescue Centre', what: 'trips', zone: 'lp-bear-rescue', category: 'activities', price: [0, 0], note: 'Free with the waterfall ticket; donations and the little shop support the bears. Read the boards about the moon bears and sun bears saved from the bile trade on your way up to the falls.' },
  { id: 'lp-i-pak-ou', emoji: '🛶', name: 'Slow boat to the Pak Ou caves', what: 'trips', zone: 'lp-pak-ou-caves', category: 'temples', price: [100000, 250000], note: 'About ₭100,000–200,000 a person on a shared boat, plus a small cave entry fee (about ₭20,000–30,000). About two hours upstream on the Mekong and less coming back; many boats stop at Ban Xang Hai, the rice-whisky village. Bring a torch for the upper cave. It also works by road in an hour.' },
  { id: 'lp-i-chomphet', emoji: '⛴️', name: 'Cross the Mekong to Chomphet', what: 'temples', zone: 'lp-wat-chomphet', category: 'temples', price: [10000, 40000], note: 'The small passenger ferry costs about ₭10,000–20,000 each way, from the landing below Wat Xieng Thong; temple fees are small. Walk the village path between Wat Long Khoun, its cave and the hilltop Wat Chomphet, then watch the sun set over the town from the top.' },
  { id: 'lp-i-bamboo-bridge', emoji: '🎋', name: 'The bamboo bridge over the Nam Khan', what: 'chill', zone: 'lp-nam-khan', category: 'viewpoints', price: [10000, 20000], note: 'A small toll (about ₭10,000–20,000) to walk across. The bridge is built by hand each dry season, roughly from November to May, and washed away by the rains. On the far side are garden cafés and a path along the river.' },
  { id: 'lp-i-garden-bar', emoji: '🍹', name: 'Drinks in a Nam Khan garden bar', what: 'party', zone: 'lp-nam-khan', category: 'nightlife', price: [20000, 80000], note: 'Beers and cocktails about ₭20,000–80,000. Laid-back garden bars with cushions, yoga mats and volleyball above the river. Luang Prabang winds down early: bars close at about 23:00–23:30 by law.' },
  { id: 'lp-i-ock-pop-tok', emoji: '🧵', name: 'Weaving or dyeing class at Ock Pop Tok', what: 'markets', zone: 'lp-ock-pop-tok', category: 'activities', price: [0, 1500000], note: 'The free tour of the looms and natural-dye garden takes about 20 minutes. Half-day and full-day classes in weaving, natural dyeing or batik cost roughly ₭600,000–1,500,000 with lunch; book ahead. A free tuk-tuk often runs from their shop in town.' },
  { id: 'lp-i-cooking', emoji: '👩‍🍳', name: 'Lao cooking class', what: 'food', zone: 'lp-old-town', category: 'activities', price: [400000, 900000], note: 'About ₭400,000–900,000 for a half or full day, usually with a market visit first: larb, jaew dips, mok pa and sticky rice steamed in a bamboo basket.' },
  { id: 'lp-i-taec', emoji: '🏺', name: 'Traditional Arts & Ethnology Centre', what: 'museums', zone: 'lp-taec', category: 'temples', price: [25000, 50000], note: 'About ₭25,000–50,000. A small, very good museum of the costumes, crafts and rituals of Hmong, Khmu, Akha and other peoples of Laos. Closed on Mondays; allow an hour. The shop pays the village makers fairly.' },
  { id: 'lp-i-visoun', emoji: '🍉', name: 'Wat Visoun and the watermelon stupa', what: 'temples', zone: 'lp-visoun', category: 'temples', price: [10000, 30000], note: 'A small fee (about ₭10,000–30,000). The rounded That Makmo, the “watermelon stupa”, and a hall of old Buddha statues; Wat Aham next door has a shady courtyard with two huge banyan trees.' },
  { id: 'lp-i-wat-mai', emoji: '✨', name: 'The golden façade of Wat Mai', what: 'temples', zone: 'lp-wat-mai', category: 'temples', price: [10000, 30000], note: 'A small fee (about ₭10,000–30,000). The gilded relief panels on the front porch tell stories from the Ramayana and the life of the Buddha. Right next to the Royal Palace.' },
  { id: 'lp-i-uxo', emoji: '💣', name: 'UXO Lao Visitor Centre', what: 'museums', zone: 'lp-old-town', category: 'temples', price: [0, 0], note: 'Free (donations welcome). A small, clear exhibition on the millions of unexploded bombs left in Laos and the teams who clear them, in the south of the old town; check the address and opening hours locally. ' + UXO_NOTE },
  { id: 'lp-i-massage', emoji: '💆', name: 'Lao herbal massage', what: 'chill', zone: 'lp-old-town', category: 'activities', price: [80000, 200000], note: 'About ₭80,000–150,000 for an hour of Lao or foot massage in town, more at hotel spas. A herbal sauna and massage at the Red Cross is a long-running local favourite: check its current hours.' },
  { id: 'lp-i-big-brother-mouse', emoji: '📚', name: 'Read with students at Big Brother Mouse', what: 'chill', zone: 'lp-old-town', category: 'activities', price: [0, 0], note: 'Free. A Lao publisher of children’s books that runs casual sessions where young Lao people practise English with visitors; check the current days and times at their shop. You can also buy books to give to village schools.' },
  { id: 'lp-i-bike', emoji: '🚲', name: 'Cycle round the peninsula', what: 'bike', zone: 'lp-old-town', category: 'rentals', price: [20000, 120000], per: 'a day', note: 'Bicycles about ₭20,000–40,000 a day, e-bikes and scooters more. The old town is flat and small, and best seen at a slow pace; pedalling round both riverbanks takes about an hour. ' + SCOOTER_NOTE },
  { id: 'lp-i-train', emoji: '🚄', name: 'Fast train to Vang Vieng or Vientiane', what: 'trips', zone: 'lp-station', category: 'activities', price: null, note: 'About an hour to Vang Vieng and two hours to Vientiane on the Laos–China railway, far faster and safer than the mountain road. Fares depend on class and train. ' + TRAIN_NOTE },
];

const VANGVIENG_IDEAS: Idea[] = [
  { id: 'vv-i-tubing', emoji: '🛟', name: 'Tubing down the Nam Song', what: 'trips', zone: 'vv-tubing', category: 'activities', price: [50000, 120000], note: 'Tube hire about ₭50,000–100,000 with the ride to the start, plus a deposit you get back if you return the tube on time. The river is fast after rain and in the wet season (roughly June to October) and has drowned visitors: wear a life jacket, don’t drink and float, stay out of the water if it is high or brown, and finish before dark. Keep your phone and money in a dry bag.' },
  { id: 'vv-i-kayak', emoji: '🛶', name: 'Kayak the Nam Song', what: 'trips', zone: 'vv-river', category: 'activities', price: [200000, 500000], note: 'About ₭200,000–500,000 for a day trip with a guide, usually combined with the water cave and lunch. Calm and scenic in the dry season; wear the life jacket you are given.' },
  { id: 'vv-i-balloon', emoji: '🎈', name: 'Hot-air balloon over the karst', what: 'sunsets', zone: 'vv-airstrip', category: 'viewpoints', price: [1800000, 3000000], note: 'About ₭1,800,000–3,000,000 (often priced around US$90–140) for a flight of about 40 minutes at sunrise or in the late afternoon. Book a day or two ahead with an established operator and ask about their safety record and insurance. Flights don’t go up in rain or strong wind.' },
  { id: 'vv-i-blue-lagoon', emoji: '💧', name: 'Blue Lagoon 1 and Tham Phu Kham cave', what: 'beach', zone: 'vv-blue-lagoon', category: 'activities', price: [10000, 40000], note: 'Entry about ₭10,000–20,000, plus small bridge tolls on the way. Jump from the tree into the cool pool, then climb steep steps to the big cave with its reclining Buddha (bring a torch; guides wait at the entrance). About 7 km west: go by bicycle, scooter or tuk-tuk.' },
  { id: 'vv-i-blue-lagoon-3', emoji: '🌿', name: 'Blue Lagoon 3', what: 'beach', zone: 'vv-blue-lagoon-3', category: 'activities', price: [10000, 30000], note: 'Entry about ₭10,000–30,000. Quieter and further out on a rough road, with a cave above and zip lines nearby. Best by scooter, buggy or on a tour; slow down on the dusty, rutted tracks.' },
  { id: 'vv-i-nam-xay', emoji: '🏍️', name: 'Climb to the Nam Xay viewpoint', what: 'hiking', zone: 'vv-nam-xay', category: 'viewpoints', price: [10000, 20000], note: 'A small fee (about ₭10,000–20,000) at the bottom. About 30 minutes up a steep, rocky path to a platform with the famous motorbike prop and wide views of the rice fields and peaks. Wear proper shoes and take water; sunset is beautiful but bring a torch for the way down. ' + UXO_NOTE },
  { id: 'vv-i-pha-ngern', emoji: '🥾', name: 'Hike Pha Ngern viewpoint', what: 'hiking', zone: 'vv-pha-ngern', category: 'viewpoints', price: [10000, 20000], note: 'A small fee (about ₭10,000–20,000). About an hour up a steep, partly roped path to one of the highest views over the valley. Start early in the cool of the morning with plenty of water. ' + UXO_NOTE },
  { id: 'vv-i-tham-chang', emoji: '🦇', name: 'Tham Chang cave and spring', what: 'temples', zone: 'vv-tham-chang', category: 'activities', price: [15000, 40000], note: 'About ₭15,000–40,000 including the bridge. A lit path through the cave and a viewpoint over the town at the entrance, then a dip in the cold spring pool at the bottom. A short walk or bike ride south of town.' },
  { id: 'vv-i-water-cave', emoji: '🔦', name: 'Tube into Tham Nam water cave', what: 'trips', zone: 'vv-tham-nam', category: 'activities', price: [20000, 300000], note: 'Entry and tube about ₭20,000–50,000 if you go yourself, or part of a day tour (about ₭200,000–300,000) with kayaking. Lie in a tube and pull yourself along a rope into the dark cave with a head torch. Not after heavy rain, when the water rises.' },
  { id: 'vv-i-zipline', emoji: '🧗', name: 'Zip lines through the trees', what: 'trips', zone: 'vv-west', category: 'activities', price: [400000, 900000], note: 'About ₭400,000–900,000 for a half or full day, often combined with a lagoon or cave. Pick an established operator, check the gear and harness, and follow the guides’ instructions.' },
  { id: 'vv-i-buggy', emoji: '🚙', name: 'Buggy or scooter loop of the lagoons', what: 'bike', zone: 'vv-west', category: 'rentals', price: [100000, 1200000], per: 'a day', note: 'Scooters about ₭100,000–200,000 a day; off-road buggies much more, by the hour or day. The dirt roads west of the river are dusty, rutted and muddy after rain: ride slowly, check the brakes and photograph any damage before you leave, and keep your passport (don’t leave it as a deposit if you can avoid it). ' + SCOOTER_NOTE },
  { id: 'vv-i-bicycle', emoji: '🚲', name: 'Cycle through the rice fields', what: 'bike', zone: 'vv-west', category: 'rentals', price: [20000, 50000], per: 'a day', note: 'About ₭20,000–50,000 a day for a bicycle, more for a mountain bike. Cross the river and ride the flat road west through villages and rice fields towards the lagoons, with peaks all around.' },
  { id: 'vv-i-sunset-bar', emoji: '🌅', name: 'Sunset at a riverside bar', what: 'sunsets', zone: 'vv-riverside', category: 'nightlife', price: [20000, 80000], note: 'Drinks about ₭20,000–80,000. Grab a cushion on a riverbank terrace facing the cliffs as the sun sets behind them.' },
  { id: 'vv-i-nightlife', emoji: '🎉', name: 'A night out in Vang Vieng', what: 'party', zone: 'vv-main-street', category: 'nightlife', price: [20000, 150000], note: 'Drinks about ₭20,000–80,000; bars close at about midnight. Refuse anything “happy” on a menu (shakes, pizzas, mushrooms): drugs are illegal in Laos, the penalties are heavy, police checks happen, and the contents are unknown. Don’t go in the river at night or after drinking.' },
  { id: 'vv-i-street-food', emoji: '🥖', name: 'Baguette sandwiches and pancakes', what: 'food', zone: 'vv-main-street', category: 'food', price: [15000, 40000], note: 'About ₭15,000–40,000. The street stalls of the backpacker centre sell baguette sandwiches (khao jee) and banana pancakes all day and late at night.' },
  { id: 'vv-i-lao-bbq', emoji: '🍲', name: 'Lao barbecue hotpot (sindat)', what: 'food', zone: 'vv-town', category: 'food', price: [60000, 120000], note: 'About ₭60,000–120,000. Grill meat on the domed top of a charcoal pot while vegetables and noodles cook in the broth round the rim. Best shared, with Beerlao.' },
  { id: 'vv-i-organic-farm', emoji: '🥭', name: 'Mulberry shakes at a farm café', what: 'food', zone: 'vv-town', category: 'food', price: [20000, 60000], note: 'About ₭20,000–60,000. Farm cafés just outside town serve mulberry shakes, mulberry-leaf tea and fresh produce from their own fields; a good stop on a bike ride north along the river.' },
  { id: 'vv-i-massage', emoji: '💆', name: 'Massage after a day outdoors', what: 'chill', zone: 'vv-main-street', category: 'activities', price: [70000, 150000], note: 'About ₭70,000–150,000 for an hour of Lao, oil or foot massage. Good after a day of climbing and cycling.' },
  { id: 'vv-i-climbing', emoji: '🧗‍♀️', name: 'Rock climbing on the limestone', what: 'hiking', zone: 'vv-west', category: 'activities', price: [400000, 900000], note: 'About ₭400,000–900,000 for a half or full day with a guide and gear, for beginners and experienced climbers alike. Best in the dry season, from November to April.' },
  { id: 'vv-i-paramotor', emoji: '🪂', name: 'Paramotor flight', what: 'trips', zone: 'vv-airstrip', category: 'activities', price: [1000000, 2200000], note: 'About ₭1,000,000–2,200,000 for a short tandem flight from the airstrip, mostly at sunset. Weather-dependent; ask about the pilot’s experience and insurance.' },
  { id: 'vv-i-train', emoji: '🚄', name: 'Fast train to Luang Prabang or Vientiane', what: 'trips', zone: 'vv-station', category: 'activities', price: null, note: 'About an hour each way to Luang Prabang or Vientiane on the Laos–China railway. ' + TRAIN_NOTE },
];

const VIENTIANE_IDEAS: Idea[] = [
  { id: 'vte-i-that-luang', emoji: '🏯', name: 'Pha That Luang, the Great Stupa', what: 'temples', zone: 'vte-great-stupa', category: 'temples', price: [10000, 30000], note: 'A small fee (about ₭10,000–30,000). The golden stupa is the national symbol of Laos; it glows in the late-afternoon sun. Visit Wat That Luang Tai’s reclining Buddha nearby. ' + TEMPLE_DRESS },
  { id: 'vte-i-patuxai', emoji: '🏛️', name: 'Climb the Patuxai', what: 'sunsets', zone: 'vte-patuxai-gate', category: 'viewpoints', price: [10000, 30000], note: 'A small fee (about ₭10,000–30,000) to climb the stairs past souvenir floors to the top, with views down Lane Xang Avenue. The park around it has a musical fountain in the evening.' },
  { id: 'vte-i-si-saket', emoji: '🪷', name: 'The thousands of Buddhas at Wat Si Saket', what: 'temples', zone: 'vte-si-saket', category: 'temples', price: [10000, 30000], note: 'A small fee (about ₭10,000–30,000). The cloister walls hold thousands of tiny Buddha images in niches. Combine with Haw Phra Kaew across the road. Closed at lunchtime. ' + TEMPLE_DRESS },
  { id: 'vte-i-haw-phra-kaew', emoji: '🏺', name: 'Haw Phra Kaew museum', what: 'museums', zone: 'vte-haw-phra-kaew', category: 'temples', price: [10000, 30000], note: 'A small fee (about ₭10,000–30,000). The old royal temple holds a small collection of fine Buddha images and carvings in a quiet garden.' },
  { id: 'vte-i-cope', emoji: '🦿', name: 'COPE Visitor Centre', what: 'museums', zone: 'vte-cope', category: 'temples', price: [0, 0], note: 'Free (donations support survivors’ treatment). A moving, clearly told exhibition on the unexploded bombs that still kill and injure people in Laos, and on the artificial limbs made for survivors. Allow an hour; there is a small café. ' + UXO_NOTE },
  { id: 'vte-i-si-muang', emoji: '🕯️', name: 'Offerings at Wat Si Muang', what: 'temples', zone: 'vte-si-muang', category: 'temples', price: [0, 0], note: 'Free. The city’s favourite temple for blessings: people bring flowers and candles, and monks tie white cotton strings round wrists for luck. Visit respectfully and keep out of the way of worshippers.' },
  { id: 'vte-i-that-dam', emoji: '🐍', name: 'That Dam, the Black Stupa', what: 'temples', zone: 'vte-that-dam', category: 'temples', price: [0, 0], note: 'Free. A moss-dark old stupa on a quiet roundabout, a short walk from Nam Phou; best with a coffee in one of the cafés nearby.' },
  { id: 'vte-i-buddha-park', emoji: '🗿', name: 'Day trip to the Buddha Park', what: 'trips', zone: 'vte-xieng-khuan', category: 'temples', price: [15000, 40000], note: 'Entry about ₭15,000–40,000 (a little more with a camera). City bus 14 from the Talat Sao bus station takes about an hour; a taxi or tuk-tuk is quicker. Climb up through the giant pumpkin for the view over the statues. Shady and quiet in the morning.' },
  { id: 'vte-i-riverside', emoji: '🌅', name: 'Sunset on the Mekong riverside', what: 'sunsets', zone: 'vte-anouvong', category: 'viewpoints', price: [0, 0], note: 'Free. From about 17:00 the riverside park fills with joggers, mass aerobics, families and food stalls, with the sun setting over Thailand across the water.' },
  { id: 'vte-i-aerobics', emoji: '💃', name: 'Join the riverside aerobics', what: 'chill', zone: 'vte-anouvong', category: 'fitness', price: [0, 10000], note: 'Free or a tiny tip to the instructor. Outdoor dance-aerobics classes run at dusk by the river; just join in at the back.' },
  { id: 'vte-i-night-market', emoji: '🛍️', name: 'Riverside night market', what: 'markets', zone: 'vte-night-market', category: 'activities', price: [0, 200000], note: 'Free to wander, every evening from about 17:00 to 22:00. Mostly clothes and souvenirs for local shoppers; the fun is the atmosphere and the food stalls.' },
  { id: 'vte-i-beer-garden', emoji: '🍺', name: 'Beerlao in a riverside beer garden', what: 'party', zone: 'vte-riverside', category: 'nightlife', price: [20000, 80000], note: 'Big bottles of Beerlao about ₭20,000–35,000. Riverside beer gardens and restaurants fill up after sunset, with grilled fish and plates to share.' },
  { id: 'vte-i-nightlife', emoji: '🎶', name: 'Bars and live music in the centre', what: 'party', zone: 'vte-nam-phou', category: 'nightlife', price: [25000, 120000], note: 'Drinks about ₭25,000–120,000. Vientiane is a quiet capital: bars around Nam Phou and the riverside have live music and craft beer, and most close around midnight.' },
  { id: 'vte-i-talat-sao', emoji: '🧣', name: 'Silk and silver at Talat Sao', what: 'markets', zone: 'vte-talat-sao', category: 'activities', price: [0, 500000], note: 'Free to wander; open daytime. The old market hall has floors of hand-woven silk sinh skirts, scarves, silver and handicrafts. Bargain politely.' },
  { id: 'vte-i-sindat', emoji: '🍲', name: 'Lao barbecue (sindat)', what: 'food', zone: 'vte-riverside', category: 'food', price: [60000, 150000], note: 'About ₭60,000–150,000. Grill meat on the domed charcoal pot and cook greens and noodles in the broth round the edge; a favourite night out with friends.' },
  { id: 'vte-i-larb', emoji: '🥗', name: 'Larb, tam mak hoong and sticky rice', what: 'food', zone: 'vte-centre', category: 'food', price: [30000, 120000], note: 'About ₭30,000–120,000. Lao food at its best: larb (minced meat or fish salad with herbs and roasted rice), tam mak hoong (spicy green papaya salad), grilled chicken and sticky rice from a bamboo basket. Ask for “bo phet” if you want it less spicy.' },
  { id: 'vte-i-baguette', emoji: '🥖', name: 'Khao jee pâté and Lao coffee', what: 'food', zone: 'vte-centre', category: 'food', price: [15000, 60000], note: 'About ₭15,000–60,000. Baguettes filled with pâté, pickles and chilli sauce from street stalls, and strong Lao coffee from the Bolaven Plateau, served sweet with condensed milk or in the city’s many cafés and French bakeries.' },
  { id: 'vte-i-noodles', emoji: '🍜', name: 'Breakfast feu noodle soup', what: 'food', zone: 'vte-centre', category: 'food', price: [25000, 50000], note: 'About ₭25,000–50,000. Feu is the Lao take on pho, with a plate of fresh herbs, lime and chillies to add yourself. Also try khao piak sen, thick, slippery rice noodles in broth.' },
  { id: 'vte-i-nam-khao', emoji: '🍚', name: 'Nam khao crispy rice salad', what: 'food', zone: 'vte-nam-phou', category: 'food', price: [30000, 60000], note: 'About ₭30,000–60,000. Fried rice balls crumbled with sour pork sausage, herbs, peanuts and lime, wrapped in lettuce. Named after the Nam Phou fountain area where it became famous.' },
  { id: 'vte-i-herbal-sauna', emoji: '🌿', name: 'Herbal sauna and massage at Wat Sok Pa Luang', what: 'chill', zone: 'vte-centre', category: 'activities', price: [20000, 120000], note: 'About ₭20,000–40,000 for the herbal steam room and a little more for a massage, at a forest temple about 3 km south of the centre. Bring a sarong; afternoons are the time. Some days the monks also teach meditation.' },
  { id: 'vte-i-massage', emoji: '💆', name: 'Lao massage in the centre', what: 'chill', zone: 'vte-centre', category: 'activities', price: [80000, 200000], note: 'About ₭80,000–150,000 for an hour of Lao or foot massage, more at hotel spas.' },
  { id: 'vte-i-bike', emoji: '🚲', name: 'Cycle the riverside and temples', what: 'bike', zone: 'vte-riverside', category: 'rentals', price: [20000, 60000], per: 'a day', note: 'Bicycles about ₭20,000–60,000 a day from guesthouses. The centre is flat: ride the riverside path, then up Lane Xang Avenue to the Patuxai and That Luang. Avoid the midday heat.' },
  { id: 'vte-i-loca', emoji: '🚕', name: 'Get around with LOCA or a tuk-tuk', what: 'bike', zone: 'vte-centre', category: 'rentals', price: [20000, 150000], note: 'LOCA, the local ride-hailing app, shows car fares up front and is the easiest way to get around and to the airport or station. Tuk-tuk drivers quote high to visitors: agree the price before you get in.' },
  { id: 'vte-i-train', emoji: '🚄', name: 'Fast train north to Vang Vieng and Luang Prabang', what: 'trips', zone: 'vte-station', category: 'activities', price: null, note: 'About an hour to Vang Vieng and two hours to Luang Prabang on the Laos–China railway. The station is about 12 km from the centre: allow 30–40 minutes by LOCA, taxi or the station bus. ' + TRAIN_NOTE },
];

export const LAOS_CITIES: City[] = [
  {
    id: 'luangprabang',
    name: 'Luang Prabang',
    country: 'laos',
    zones: LUANGPRABANG_ZONES,
    ideas: LUANGPRABANG_IDEAS,
    moods: [
      { label: '🛕 Temples', town: 'lp-old-town', category: 'temples' },
      { label: '🙏 Alms giving at dawn', town: 'lp-old-town', category: 'temples' },
      { label: '🌄 Phousi sunset', town: 'lp-old-town', category: 'viewpoints' },
      { label: '🏮 Night market', town: 'lp-old-town', category: 'activities' },
      { label: '🍜 Lao food', town: 'lp-old-town', category: 'food' },
      { label: '💦 Kuang Si Falls', town: 'lp-kuang-si', category: 'viewpoints' },
      { label: '🛶 Pak Ou caves', town: 'lp-pak-ou', category: 'temples' },
      { label: '🧵 Weaving & crafts', town: 'lp-south', category: 'activities' },
    ],
  },
  {
    id: 'vangvieng',
    name: 'Vang Vieng',
    country: 'laos',
    zones: VANGVIENG_ZONES,
    ideas: VANGVIENG_IDEAS,
    moods: [
      { label: '🛟 Tubing & kayaking', town: 'vv-river', category: 'activities' },
      { label: '🎈 Hot-air balloons', town: 'vv-town', category: 'activities' },
      { label: '💧 Blue Lagoons', town: 'vv-west', category: 'activities' },
      { label: '🥾 Viewpoint hikes', town: 'vv-west', category: 'viewpoints' },
      { label: '🔦 Caves', town: 'vv-north', category: 'activities' },
      { label: '🌅 River sunsets', town: 'vv-river', category: 'viewpoints' },
      { label: '🍻 Bars', town: 'vv-town', category: 'nightlife' },
      { label: '🛵 Scooter & buggy hire', town: 'vv-town', category: 'rentals' },
    ],
  },
  {
    id: 'vientiane',
    name: 'Vientiane',
    country: 'laos',
    zones: VIENTIANE_ZONES,
    ideas: VIENTIANE_IDEAS,
    moods: [
      { label: '🏯 That Luang', town: 'vte-that-luang', category: 'temples' },
      { label: '🛕 Temples', town: 'vte-centre', category: 'temples' },
      { label: '🌅 Mekong sunsets', town: 'vte-riverside', category: 'viewpoints' },
      { label: '🛍️ Night market', town: 'vte-riverside', category: 'activities' },
      { label: '🍜 Lao food', town: 'vte-centre', category: 'food' },
      { label: '🍺 Beer gardens', town: 'vte-riverside', category: 'nightlife' },
      { label: '🏛️ Patuxai', town: 'vte-patuxai', category: 'viewpoints' },
      { label: '🗿 Buddha Park', town: 'vte-buddha-park', category: 'temples' },
    ],
  },
];

export const LAOS_REGIONS: Region[] = [
  {
    id: 'luangprabang',
    name: 'Luang Prabang',
    tagline: 'Gilded temples and saffron-robed monks at dawn, sunset from Mount Phousi, the night market, and the turquoise pools of Kuang Si Falls.',
    status: 'live',
    country: 'laos',
    circle: { center: [102.1, 19.85], radiusKm: 26 },
    pin: [102.137, 19.89],
    pinAnchor: 'top',
    camera: { center: [102.137, 19.889], zoom: 13.6, pitch: 55, bearing: -15 },
    // Kuang Si Falls, the Pak Ou caves and the railway station are trips out of town: open on the old town.
    frameKm: 4,
    photoTitles: ['Luang Prabang', 'Wat Xieng Thong', 'Kuang Si Falls', 'Mount Phou Si', 'Pak Ou Caves'],
    fallbackPhotos: [
      'https://upload.wikimedia.org/wikipedia/commons/thumb/e/e9/Temple_Wat_Xieng_Thong_-_Luang_Prabang_-_Laos.jpg/960px-Temple_Wat_Xieng_Thong_-_Luang_Prabang_-_Laos.jpg',
      'https://upload.wikimedia.org/wikipedia/commons/thumb/9/94/View_of_Luang_Prabang_from_Wat_Chomphet_5.jpg/960px-View_of_Luang_Prabang_from_Wat_Chomphet_5.jpg',
      'https://upload.wikimedia.org/wikipedia/commons/thumb/0/05/Kuang_Si_Falls_and_a_turquoise_water_pool_in_Luang_Prabang_province_Laos.jpg/960px-Kuang_Si_Falls_and_a_turquoise_water_pool_in_Luang_Prabang_province_Laos.jpg',
    ],
  },
  {
    id: 'vangvieng',
    name: 'Vang Vieng',
    tagline: 'Limestone peaks over the Nam Song: tubing and kayaking, hot-air balloons at sunrise, Blue Lagoons, caves and viewpoint climbs.',
    status: 'live',
    country: 'laos',
    circle: { center: [102.41, 18.94], radiusKm: 10 },
    pin: [102.449, 18.927],
    pinAnchor: 'right',
    camera: { center: [102.425, 18.935], zoom: 12.0, pitch: 55, bearing: -10 },
    // Blue Lagoon 3 and the northern water caves sit at the edge: open on the town and the near lagoons.
    frameKm: 9,
    photoTitles: ['Vang Vieng', 'Nam Song River', 'Tham Jang'],
    fallbackPhotos: [
      'https://upload.wikimedia.org/wikipedia/commons/thumb/d/d6/Karst_peaks_mist_and_colorful_clouds_at_sunrise_seen_from_Mount_Nam_Xay_in_Vang_Vieng_Laos.jpg/960px-Karst_peaks_mist_and_colorful_clouds_at_sunrise_seen_from_Mount_Nam_Xay_in_Vang_Vieng_Laos.jpg',
      'https://upload.wikimedia.org/wikipedia/commons/thumb/7/7e/Nam_Song_Vang_Vieng.jpg/960px-Nam_Song_Vang_Vieng.jpg',
      'https://upload.wikimedia.org/wikipedia/commons/thumb/0/0b/Wooden_walkway_leading_to_a_hut_with_straw_roof_in_front_of_karst_mountains_at_sunset%2C_Vang_Vieng%2C_Laos.jpg/960px-Wooden_walkway_leading_to_a_hut_with_straw_roof_in_front_of_karst_mountains_at_sunset%2C_Vang_Vieng%2C_Laos.jpg',
    ],
  },
  {
    id: 'vientiane',
    name: 'Vientiane',
    tagline: 'A laid-back capital on the Mekong: the golden Pha That Luang, Wat Si Saket, the Patuxai, riverside sunsets and night market, and Lao food and French bakeries.',
    status: 'live',
    country: 'laos',
    circle: { center: [102.64, 17.97], radiusKm: 12 },
    pin: [102.612, 17.965],
    pinAnchor: 'bottom',
    camera: { center: [102.616, 17.966], zoom: 13.2, pitch: 55, bearing: -10 },
    // The Buddha Park and the railway station are trips out of town: open on the centre.
    frameKm: 4,
    photoTitles: ['Pha That Luang', 'Patuxai', 'Wat Si Saket', 'Buddha Park', 'Vientiane'],
    fallbackPhotos: [
      'https://upload.wikimedia.org/wikipedia/commons/thumb/3/3b/Pha_That_Luang_Vientiane.jpg/960px-Pha_That_Luang_Vientiane.jpg',
      'https://upload.wikimedia.org/wikipedia/commons/thumb/e/ed/Vientiane_-_Patuxai_-_0005.jpg/960px-Vientiane_-_Patuxai_-_0005.jpg',
      'https://upload.wikimedia.org/wikipedia/commons/thumb/3/36/Wat_Si_Saket_in_its_paved_courtyard_Vientiane_Laos.jpg/960px-Wat_Si_Saket_in_its_paved_courtyard_Vientiane_Laos.jpg',
    ],
  },
];

const PI_MAI_SOURCE = { label: 'Wikipedia: Lao New Year', url: 'https://en.wikipedia.org/wiki/Lao_New_Year' };

export const LAOS_EVENTS: SabaiEvent[] = [
  {
    id: 'lao-pi-mai-2027',
    big: true,
    emoji: '💦',
    name: 'Pi Mai Lao (Lao New Year)',
    teaser: 'Water blessings and street water fights, sand stupas, processions and the Phra Bang Buddha brought out in Luang Prabang.',
    start: '2027-04-13',
    end: '2027-04-16',
    confirmed: false,
    dateText: 'Expected 13–16 April 2027 (the official holidays are usually 14–16 April); celebrations in Luang Prabang run over several days around them',
    town: 'lp-old-town',
    where: 'Across Laos; biggest and most traditional in Luang Prabang’s old town',
    at: [102.1356, 19.8921],
    about: 'The Lao New Year falls in the hottest weeks of the year. People wash Buddha images with scented water, pour water gently over the hands of elders and monks to wish them luck, and build small stupas of sand on the riverbanks and in temple grounds. In the streets it turns into a joyful nationwide water fight. Luang Prabang is the place to be: there are processions led by the Nang Sangkhan (Miss New Year), and the sacred Phra Bang Buddha is taken from the Royal Palace to Wat Mai for people to bless.',
    tips: [
      'Expect to be soaked in the streets: carry your phone and passport in a waterproof pouch.',
      'Splash gently and never throw water at monks, elders or people who are clearly not playing.',
      'Book rooms and train tickets well ahead: Luang Prabang fills up and many Lao people travel home.',
      'Say “Sok dee pi mai!” (Happy New Year).',
    ],
    kind: 'festival',
    source: PI_MAI_SOURCE,
    planTitle: 'Lao New Year in Luang Prabang',
  },
  {
    id: 'lao-bang-fai-2027',
    emoji: '🚀',
    name: 'Boun Bang Fai (rocket festival)',
    teaser: 'Villages launch huge home-made bamboo rockets into the sky to call for the rains, with music, dancing and plenty of fun.',
    start: '2027-05-14',
    end: '2027-05-16',
    confirmed: false,
    dateText: 'Held on different weekends from about late April to June, mostly in May; each village sets its own date',
    town: 'vte-centre',
    where: 'Villages across the Mekong plains, including around Vientiane',
    at: [102.61, 17.964],
    about: 'Before the rice-planting season, villages hold rocket festivals to remind the sky spirits to send the rains. Teams build bamboo or plastic-pipe rockets packed with black powder, parade them with music and dancing, and fire them from tall bamboo launch towers; the highest flight wins, and teams whose rockets fizzle are thrown in the mud. It is a loud, cheerful, quite bawdy village celebration.',
    tips: [
      'Ask your guesthouse or a local where and when a festival is on nearby: dates change every year.',
      'Watch from well back from the launch tower: rockets sometimes misfire or fly off sideways.',
      'Expect lots of drinking and mud by the afternoon.',
    ],
    kind: 'festival',
    source: { label: 'Wikipedia: Rocket Festival', url: 'https://en.wikipedia.org/wiki/Rocket_Festival' },
    planTitle: 'Rocket festival near Vientiane',
  },
  {
    id: 'lao-ok-phansa-2027',
    big: true,
    emoji: '🕯️',
    name: 'Boun Ok Phansa and the fire boats of Luang Prabang',
    teaser: 'The end of Buddhist Lent: candlelit temples, river offerings of floating lanterns and the procession of illuminated fire boats.',
    start: '2027-10-15',
    end: '2027-10-15',
    confirmed: false,
    dateText: 'Expected on the full moon of 15 October 2027 (lunar calendar); check the date closer to the time',
    town: 'lp-old-town',
    where: 'Temples and the Mekong riverfront, Luang Prabang',
    at: [102.1365, 19.8935],
    about: 'Ok Phansa marks the end of the three months of the monks’ rainy-season retreat. At dawn people bring offerings to the temples; at night temples and houses glow with candles and paper lanterns. In Luang Prabang this is Lai Heua Fai, the festival of fire boats: every neighbourhood builds a long boat of bamboo and paper lit with candles, parades it through the old town and launches it on the Mekong, while people float small banana-leaf baskets (heua fai) with candles and flowers on the river.',
    tips: [
      'The procession on the main street is crowded: find a spot early and keep your belongings close.',
      'Buy a small banana-leaf float from a stall to launch at the river steps, as the locals do.',
      'Dress modestly for the temple visits at dawn.',
    ],
    kind: 'festival',
    source: { label: 'Wikipedia: Boun Ok Phansa', url: 'https://en.wikipedia.org/wiki/Boun_Ok_Phansa' },
    planTitle: 'Fire boats in Luang Prabang',
  },
  {
    id: 'lao-boat-racing-2027',
    big: true,
    emoji: '🚣',
    name: 'Boat Racing Festival (Boun Suang Heua), Vientiane',
    teaser: 'Long dragon boats with dozens of rowers race on the Mekong the day after Ok Phansa, with a riverside fair.',
    start: '2027-10-16',
    end: '2027-10-16',
    confirmed: false,
    dateText: 'Expected on 16 October 2027, the day after Ok Phansa; the riverside fair runs for several days around it',
    town: 'vte-riverside',
    where: 'The Mekong riverside, Vientiane',
    at: [102.6045, 17.9608],
    about: 'The day after the end of Buddhist Lent, teams from villages and companies race long, painted boats along the Mekong in Vientiane, cheered on from the riverbanks. The whole riverside turns into a fair with food stalls, games and music, and on the evening before, people float candle-lit offerings on the river.',
    tips: [
      'Go in the morning for the heats and the afternoon for the finals.',
      'It is very crowded and hot: bring water and a hat, and keep valuables safe.',
      'Hotels in the centre book up; reserve early.',
    ],
    kind: 'festival',
    source: { label: 'Wikipedia: Boun Ok Phansa', url: 'https://en.wikipedia.org/wiki/Boun_Ok_Phansa' },
    planTitle: 'Boat racing in Vientiane',
  },
  {
    id: 'lao-that-luang-2027',
    big: true,
    emoji: '🏯',
    name: 'That Luang Festival',
    teaser: 'The biggest religious festival in Laos: processions to the golden stupa, a vast dawn alms giving and a week-long fair.',
    start: '2027-11-08',
    end: '2027-11-14',
    confirmed: false,
    dateText: 'Expected in the week up to the November full moon, around 8–14 November 2027 (lunar calendar); check the dates nearer the time',
    town: 'vte-that-luang',
    where: 'Pha That Luang, Vientiane',
    at: [102.6342, 17.9762],
    about: 'For a week the square around Pha That Luang hosts a fair of food, crafts and concerts. Pilgrims from all over Laos come to pay their respects; on the evening of the procession people carry offerings (phasat pheung, wax castles) around the stupa with candles, and on the morning of the full moon thousands kneel on the square to give alms to hundreds of monks. The festival ends with a traditional game of tikhy, a kind of hockey.',
    tips: [
      'For the dawn alms giving, arrive before 06:00, dress modestly and watch quietly from the side if you are not taking part.',
      'Traffic around That Luang is closed or jammed: walk or use LOCA and get dropped off nearby.',
      'Respect the stupa: walk round it clockwise and don’t climb on anything.',
    ],
    kind: 'festival',
    source: { label: 'Wikipedia: Pha That Luang', url: 'https://en.wikipedia.org/wiki/Pha_That_Luang' },
    planTitle: 'That Luang Festival in Vientiane',
  },
];
