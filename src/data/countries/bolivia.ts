// Bolivia: La Paz (with El Alto, the Death Road, Tiwanaku and Lake Titicaca), Uyuni & the salt flat (with the
// lagoons route to the Chilean border), and Sucre (with Tarabuco and Potosí). Cities, map regions and big events.
// Prices are rough guides in bolivianos (Bs) per person, unless `per` says otherwise. Exchange rates, card fees
// and prices have moved a lot in recent years: check before you go and review every few months.
// Cannabis: there is no legal way for tourists to buy cannabis in Bolivia, and cocaine is illegal, so no
// cannabis or other drug listings or ideas, ever. Coca leaf and coca tea are legal and traditional (an
// altitude custom); they are not listed as drugs.
// Keep this neutral travel content: sights, food, transport and festivals. No politics.

import type { City } from '../cities';
import type { Idea } from '../ideas';
import type { Region } from '../regions';
import type { SabaiEvent } from '../events';
import { LAPAZ_ZONES } from '../cities/lapaz';
import { UYUNI_ZONES } from '../cities/uyuni';
import { SUCRE_ZONES } from '../cities/sucre';

const ALTITUDE = 'Altitude: take the first day or two easy, drink plenty of water, go slowly on alcohol and heavy meals, and see a doctor if a headache, nausea or breathlessness gets worse.';
const CAB = 'Use a ride app such as Uber or InDrive where it works, a radio taxi your hotel or restaurant calls, or a registered taxi with a company name and phone number on the roof, especially at night.';
const OPERATOR = 'Choose your operator carefully: read recent reviews, and ask about the driver (sober and experienced), the state of the vehicle (tyres, spare wheel), a first-aid kit, oxygen and a satellite phone or radio. Agree in writing what is included, and don’t just pick the cheapest.';
const COLD = 'Nights on the altiplano are bitterly cold, often well below freezing (down to about −15 °C or colder in June–August): bring a warm jacket, hat, gloves, thermal layers and a good sleeping bag (many agencies rent them). The sun and glare off the salt are fierce by day: sunglasses and sun cream are essential.';
const MIRROR = 'The famous mirror effect appears when a thin layer of rainwater covers the salt, usually from about January to March (sometimes from late December into April). In the dry months (about May to November) the flat is bright white and hexagon-patterned, and every part of it can be reached.';
const PARK = 'The Eduardo Avaroa reserve charges foreign visitors an entrance fee (about Bs 150), usually paid in cash at the gate and not included in tour prices: check the current fee.';

const LAPAZ_IDEAS: Idea[] = [
  { id: 'lpz-i-teleferico', emoji: '🚡', name: 'Ride Mi Teleférico up to El Alto', what: 'trips', zone: 'lpz-estacion-central', category: 'activities', price: [3, 15], note: 'A few bolivianos a ride (about Bs 3 per line, with a cheaper transfer between lines; check the current fares at the station). The Red Line from Estación Central climbs to El Alto in about 10 minutes, past rooftops and football pitches; the Yellow and Silver lines run along the rim with huge views. Lines usually run from early morning to late evening. Hold your bag on your lap.' },
  { id: 'lpz-i-brujas', emoji: '🔮', name: 'Wander the Witches’ Market', what: 'markets', zone: 'lpz-brujas', category: 'activities', price: [0, 50], note: 'Free to wander. Stalls on Calle Linares and the lanes around it sell herbs, amulets, love potions, little figures and the offerings Aymara families burn for Pachamama (Mother Earth) to bless a new house or business, including dried llama foetuses. Ask before taking photos of the stallholders, and buy something small if you do. Calle Sagárnaga next door is lined with craft and alpaca shops.' },
  { id: 'lpz-i-san-francisco', emoji: '⛪', name: 'San Francisco basilica and its rooftops', what: 'temples', zone: 'lpz-san-francisco', category: 'temples', price: [20, 30], note: 'The church is free outside Mass times; the museum tour, with the cloisters and the roof, costs about Bs 20–30. Look for the Andean faces, plants and animals carved into the stone façade. The plaza in front is a meeting point for marches, buskers and street food.' },
  { id: 'lpz-i-murillo', emoji: '🏛️', name: 'Plaza Murillo and the old centre', what: 'temples', zone: 'lpz-plaza-murillo', category: 'temples', price: [0, 0], note: 'Free. The heart of the city, with the cathedral and the government palaces, guards in historic uniforms and flocks of pigeons. Keep your bag closed and your phone out of sight in the busy streets around it.' },
  { id: 'lpz-i-jaen', emoji: '🏘️', name: 'Calle Jaén and its little museums', what: 'museums', zone: 'lpz-jaen', category: 'temples', price: [10, 30], note: 'Free to walk; one ticket of about Bs 10–30 usually covers the four small municipal museums on the street (costume dioramas of old La Paz, pre-Columbian gold, the house of the independence hero Pedro Domingo Murillo, and the Litoral museum). Usually closed on Mondays. Quiet in the evening, with a few bars and cafés.' },
  { id: 'lpz-i-musef', emoji: '🎭', name: 'Masks and textiles at MUSEF', what: 'museums', zone: 'lpz-musef', category: 'temples', price: [15, 30], note: 'About Bs 15–30. The National Museum of Ethnography and Folklore has a superb room of festival masks, from Oruro’s devils to Gran Poder’s morenos, plus textiles and featherwork from across the country. The best introduction to Bolivia’s festivals.' },
  { id: 'lpz-i-free-tour', emoji: '🚶', name: 'Walking tour of the centre', what: 'temples', zone: 'lpz-centro', category: 'activities', price: [0, 70], note: 'Tip-based walking tours (about Bs 30–70 a person is fair) leave from the centre most mornings and afternoons: markets, the Witches’ Market, colonial streets and stories of the city, with a guide who knows which streets to take.' },
  { id: 'lpz-i-killi', emoji: '🌄', name: 'Sunset at Mirador Killi Killi', what: 'sunsets', zone: 'lpz-killi-killi', category: 'viewpoints', price: [0, 20], note: 'Free. A 360° view of the bowl of the city, the lights of El Alto on the rim and, on clear days, the snowy peak of Illimani. Take a taxi up and back rather than walking around the hill at dusk.' },
  { id: 'lpz-i-monticulo', emoji: '🌇', name: 'El Montículo at golden hour', what: 'sunsets', zone: 'lpz-monticulo', category: 'viewpoints', price: [0, 0], note: 'Free. A pretty little hilltop park in Sopocachi with a view across the city to Illimani, then dinner or a drink around Plaza Abaroa nearby.' },
  { id: 'lpz-i-16-julio', emoji: '🛍️', name: 'El Alto’s Feria 16 de Julio', what: 'markets', zone: 'lpz-16-julio', category: 'activities', price: [0, 50], note: 'Free to wander, on Thursdays and Sundays only. One of the largest street markets in South America, spread over dozens of blocks at about 4,000 m: clothes, car parts, food, antiques and almost anything else. Take the Red Line up, carry only what you need, and keep your phone and bag close in the crowds.' },
  { id: 'lpz-i-cholitas', emoji: '🤼', name: 'Cholitas wrestling in El Alto', what: 'trips', zone: 'lpz-el-alto', category: 'activities', price: [50, 150], note: 'About Bs 50–150, often more with a tour that includes transport. On Sunday afternoons, women in the traditional pollera skirts and bowler hats take on wrestlers in a loud, theatrical show that locals love. Book through your hotel or a reputable agency for the transport.' },
  { id: 'lpz-i-cholets', emoji: '🏢', name: 'The cholets of El Alto', what: 'temples', zone: 'lpz-el-alto', category: 'temples', price: [0, 150], note: 'Free to look from the street; guided tours cost about Bs 100–150. Colourful, multi-storey buildings with ballrooms and shops below and a house on the roof, inspired by Andean patterns, designed above all by the Aymara architect Freddy Mamani. Combine with a cable-car ride.' },
  { id: 'lpz-i-salteñas', emoji: '🥟', name: 'Salteñas for a mid-morning snack', what: 'food', zone: 'lpz-centro', category: 'food', price: [8, 20], note: 'About Bs 8–20 each. Baked pastries filled with a juicy, slightly sweet stew of meat, potato, egg and olive: bite off a corner and sip the juice before it runs down your arm. Salteñerías open in the morning and usually sell out by around midday.' },
  { id: 'lpz-i-market-food', emoji: '🍹', name: 'Juices and set lunches at Mercado Lanza', what: 'food', zone: 'lpz-lanza', category: 'food', price: [5, 30], note: 'About Bs 5–30. Fresh fruit juices made in front of you and cheap almuerzos (set lunches) of soup and a main. Go gently with uncooked food in your first days, and eat where it’s busy.' },
  { id: 'lpz-i-rodriguez', emoji: '🥔', name: 'Mercado Rodríguez on a weekend morning', what: 'markets', zone: 'lpz-rodriguez', category: 'food', price: [0, 30], note: 'Free to wander; snacks a few bolivianos. A huge local market, busiest on Saturday and Sunday mornings, with mountains of potatoes and chuño (freeze-dried potato), fruit from the Yungas, cheese and bread. Keep your bag in front of you.' },
  { id: 'lpz-i-sopocachi', emoji: '🍷', name: 'Bars and cafés in Sopocachi', what: 'party', zone: 'lpz-plaza-abaroa', category: 'nightlife', price: [20, 70], note: 'Drinks about Bs 20–70. Bolivian craft beers, singani cocktails (chuflay, with ginger ale and lime) and live music in the bars around Plaza Abaroa and the side streets, busiest Thursday to Saturday. At altitude, alcohol hits harder. ' + CAB },
  { id: 'lpz-i-pena', emoji: '🎶', name: 'Folk music at a peña', what: 'party', zone: 'lpz-centro', category: 'nightlife', price: [80, 250], note: 'About Bs 80–250 with dinner. Peñas put on shows of Andean music (panpipes, charangos and drums) and dances from across Bolivia, mostly from Thursday to Saturday. Book a table, and ask whether dinner is included.' },
  { id: 'lpz-i-fine-dining', emoji: '🍽️', name: 'Modern Bolivian tasting menu', what: 'food', zone: 'lpz-zona-sur', category: 'food', price: [300, 900], note: 'Roughly Bs 300–900 a person before drinks. A handful of acclaimed restaurants, many in the Zona Sur, cook with Bolivian ingredients from the Amazon to the altiplano: llama, lake fish, Andean grains and dozens of potatoes, with Bolivian wines and singani. Book ahead online.' },
  { id: 'lpz-i-coca', emoji: '🍵', name: 'Coca tea and a slow first day', what: 'chill', zone: 'lpz-centro', category: 'food', price: [0, 10], note: 'Mate de coca is offered free in many hotels and costs a few bolivianos in cafés: drinking it is an old Andean tradition at altitude. La Paz is at about 3,600 m and El Alto, where the airport is, at about 4,000 m. ' + ALTITUDE + ' Coca leaves are legal in Bolivia but illegal in most other countries: don’t take any home.' },
  { id: 'lpz-i-valle-luna', emoji: '🌙', name: 'Walk the Valle de la Luna', what: 'hiking', zone: 'lpz-valle-luna', category: 'viewpoints', price: [15, 30], note: 'Entry about Bs 15–30 for foreigners. Short marked loops (30–60 minutes) through clay spires and gullies on the southern edge of the city. Go by taxi or app car from the Zona Sur, in the morning, with water and a hat. Stay on the paths: the edges crumble.' },
  { id: 'lpz-i-death-road', emoji: '🚵', name: 'Mountain-bike the Death Road', what: 'trips', zone: 'lpz-yungas', category: 'activities', price: [600, 1100], note: 'About Bs 600–1,100 for a full day with transport, a full-suspension bike, protective gear, guides, lunch and the road fee. You ride about 60 km and drop roughly 3,500 m from La Cumbre into the warm Yungas, on a narrow gravel road with sheer drops. ' + OPERATOR + ' Ride at your own pace and keep to the guide’s instructions.' },
  { id: 'lpz-i-coroico', emoji: '🌿', name: 'A few warm days in Coroico', what: 'chill', zone: 'lpz-yungas', category: 'viewpoints', price: [150, 400], per: 'a night', note: 'Rooms about Bs 150–400 a night. A hillside village in the green Yungas, about 1,500 m lower and much warmer than La Paz, with coffee and citrus farms, swimming pools and short walks to waterfalls. Easy to stay on after a Death Road ride; minibuses go back to La Paz on the newer road.' },
  { id: 'lpz-i-chacaltaya', emoji: '🏔️', name: 'Chacaltaya day trip', what: 'hiking', zone: 'lpz-chacaltaya', category: 'viewpoints', price: [100, 300], note: 'About Bs 100–300 for a tour with transport, plus a small entry fee. A minibus climbs to the old ski lodge at about 5,300 m, then a short, slow walk leads to a summit at about 5,400 m with views of Huayna Potosí and Lake Titicaca. Only after several days in La Paz: ' + ALTITUDE },
  { id: 'lpz-i-huayna', emoji: '🧗', name: 'Climb Huayna Potosí', what: 'hiking', zone: 'lpz-huayna-potosi', category: 'activities', price: [1500, 3500], note: 'Roughly Bs 1,500–3,500 for a two- or three-day guided climb with gear, refuges and meals. A non-technical but serious glacier climb to 6,088 m, with crampons and ropes and a summit push from about midnight. Acclimatise well first, and go only with a licensed mountain guide and a well-reviewed agency.' },
  { id: 'lpz-i-tiwanaku', emoji: '🗿', name: 'Day trip to Tiwanaku', what: 'temples', zone: 'lpz-kalasasaya', category: 'temples', price: [100, 300], note: 'Entry about Bs 100 for foreigners, covering the site and its two museums; tours with transport and a guide cost about Bs 150–300 including entry, or take a minibus from the cemetery area of La Paz. Allow 3 hours on site. Bring a hat, sun cream and warm layers: there is little shade, and the wind is cold.' },
  { id: 'lpz-i-copacabana', emoji: '⛵', name: 'Copacabana on Lake Titicaca', what: 'trips', zone: 'lpz-copacabana', category: 'activities', price: [30, 80], per: 'one way', note: 'Tourist buses cost about Bs 30–80 each way and take about 3.5–4 hours, crossing the Strait of Tiquina, where passengers take a small boat and the bus goes over on a barge (keep your valuables with you). Copacabana has lakeside restaurants, the basilica and pedal boats. Stay a night or two to see the Isla del Sol.' },
  { id: 'lpz-i-calvario', emoji: '🌅', name: 'Sunset from Cerro Calvario', what: 'sunsets', zone: 'lpz-calvario', category: 'viewpoints', price: [0, 0], note: 'Free. A steep 30–45 minute climb up the stations of the cross above Copacabana, at about 3,900 m: go slowly. The sun sets over Lake Titicaca; bring a torch and a warm layer for the way down.' },
  { id: 'lpz-i-isla-sol', emoji: '☀️', name: 'Boat to the Isla del Sol', what: 'trips', zone: 'lpz-yumani', category: 'activities', price: [40, 120], note: 'Boats from Copacabana’s beach cost about Bs 40–80 return, and each community charges visitors a small entry fee. The boat takes about 1.5–2 hours. Walk up the Inca steps to Yumani for the views, and stay overnight in a simple guesthouse for the sunset and stars. Access to parts of the island has changed over the years because of local disputes: ask in Copacabana which areas are open and which boats are running.' },
  { id: 'lpz-i-trout', emoji: '🐟', name: 'Lake trout on Copacabana’s waterfront', what: 'food', zone: 'lpz-copacabana', category: 'food', price: [40, 90], note: 'About Bs 40–90. Fresh trucha from Lake Titicaca, grilled, fried or a la diabla (in a spicy sauce), with rice, potatoes and salad, at the stalls and restaurants along the shore.' },
  { id: 'lpz-i-football', emoji: '⚽', name: 'Football at the Hernando Siles', what: 'football', zone: 'lpz-hernando-siles', category: 'activities', price: [30, 200], note: 'Tickets about Bs 30–200, more for national-team games. Watch The Strongest or Bolívar, La Paz’s two big clubs, or Bolivia’s national team, which is famously hard to beat at 3,600 m. Buy from the clubs’ official outlets, and take a taxi app home after the match.' },
];

const UYUNI_IDEAS: Idea[] = [
  { id: 'uyu-i-three-day', emoji: '🚙', name: 'Three-day tour to the salt flat and lagoons', what: 'trips', zone: 'uyu-town', category: 'activities', price: [1000, 2500], note: 'Roughly Bs 1,000–2,500 a person in a shared 4×4 of six with a driver-guide and a cook or packed meals, basic lodges (one night often in a salt hotel) and transport; private tours cost much more, and prices are often quoted in US dollars. On top: the reserve fee, Isla Incahuasi, toilets and hot springs, so carry cash. ' + OPERATOR + ' The route reaches about 4,900 m. ' + COLD },
  { id: 'uyu-i-day-tour', emoji: '🤍', name: 'One-day tour of the salt flat', what: 'trips', zone: 'uyu-salar', category: 'activities', price: [200, 600], note: 'About Bs 200–600 for a full day from Uyuni with lunch: the train cemetery, Colchani, the Ojos del Salar, the Dakar monument and flags, Isla Incahuasi (in the dry season), perspective photos and often the sunset. ' + OPERATOR },
  { id: 'uyu-i-sunset', emoji: '🌅', name: 'Sunset and stars on the salt', what: 'sunsets', zone: 'uyu-salar', category: 'viewpoints', price: [150, 400], note: 'About Bs 150–400 for an afternoon-and-evening or pre-dawn tour from Uyuni. With no lights for miles, the sky is full of stars on moonless nights, and in the wet season the stars reflect in the water. It gets very cold after dark: bring every warm layer you have.' },
  { id: 'uyu-i-mirror', emoji: '🪞', name: 'Walk on the sky: the mirror effect', what: 'sunsets', zone: 'uyu-salar', category: 'viewpoints', price: [200, 600], note: 'Usually part of a day or sunset tour. ' + MIRROR + ' In the wet season tours stay near the eastern edge, and Isla Incahuasi and the lagoons route may not be reachable; agencies lend rubber boots. Salt water damages cars, cameras and shoes, so rinse your kit.' },
  { id: 'uyu-i-photos', emoji: '📸', name: 'Perspective photos on the salt', what: 'sunsets', zone: 'uyu-playa-blanca', category: 'viewpoints', price: [0, 0], note: 'Free on any tour. The flat, endless white makes tricks of scale easy: people standing on a hand, in a cup, fleeing a toy dinosaur. Bring a few props, and let your driver-guide set up the shots: they’ve done thousands. Best in the dry season, when the salt is white and firm.' },
  { id: 'uyu-i-train-cemetery', emoji: '🚂', name: 'The train cemetery', what: 'museums', zone: 'uyu-train-cemetery', category: 'viewpoints', price: [0, 20], note: 'Free or a small fee. Rusting steam engines and wagons from the days when Uyuni was a hub for trains carrying minerals to the Pacific. About 3 km from town: most tours stop here first, or take a taxi. Climbing on the wrecks is common but at your own risk: watch for sharp, rusty edges.' },
  { id: 'uyu-i-incahuasi', emoji: '🌵', name: 'Cactus island of Incahuasi', what: 'hiking', zone: 'uyu-incahuasi', category: 'viewpoints', price: [30, 50], note: 'About Bs 30–50 entry. A 30–45 minute loop trail climbs between giant cacti, some several metres tall and centuries old, to a summit view over the white. At about 3,700 m, take it slowly. Often unreachable in the wet season.' },
  { id: 'uyu-i-colchani', emoji: '🧂', name: 'Salt workers of Colchani', what: 'markets', zone: 'uyu-colchani-market', category: 'activities', price: [0, 50], note: 'Free to visit; souvenirs a few bolivianos to about Bs 50. See how salt is raked into piles on the flat, dried, iodised and bagged by hand in family workshops, then browse the stalls of wool and salt carvings.' },
  { id: 'uyu-i-salt-hotel', emoji: '🏨', name: 'Sleep in a salt hotel', what: 'chill', zone: 'uyu-colchani', category: 'activities', price: [300, 1500], per: 'a room a night', note: 'About Bs 300–1,500 a room a night, from simple salt-block lodges on the tours to comfortable hotels on the shore near Colchani. The walls, tables and beds are made of salt blocks. Licking the walls is discouraged. Nights are cold: check what heating there is.' },
  { id: 'uyu-i-dakar', emoji: '🏁', name: 'The Dakar monument and the flags', what: 'temples', zone: 'uyu-playa-blanca', category: 'viewpoints', price: [0, 20], note: 'Free; a small fee to use the toilets or visit the old Playa Blanca salt hotel, now a museum. A salt sculpture marks the Dakar Rally’s passage through Bolivia, next to a row of flags left by travellers. A stop on almost every tour.' },
  { id: 'uyu-i-ojos', emoji: '👁️', name: 'Ojos del Salar', what: 'sunsets', zone: 'uyu-ojos', category: 'viewpoints', price: [0, 0], note: 'Free on day tours. Small pools where water bubbles up through the salt crust from below; the salt around them is softer, so don’t step too close to the edge.' },
  { id: 'uyu-i-tunupa', emoji: '🌋', name: 'Tunupa volcano and the Coqueza mummies', what: 'hiking', zone: 'uyu-tunupa', category: 'viewpoints', price: [20, 60], note: 'Small entry fees of about Bs 20–60 for the mummy cave and the trail. From Coqueza, a steep path climbs to a viewpoint at about 4,300 m over the salar, with the multicoloured crater of Tunupa above; allow 3–4 hours return. Included on some longer tours; overnight in the village for the sunrise.' },
  { id: 'uyu-i-hedionda', emoji: '🦩', name: 'Flamingos at Laguna Hedionda', what: 'sunsets', zone: 'uyu-hedionda', category: 'viewpoints', price: [0, 0], note: 'On the lagoons tour. Pink Andean, Chilean and James’s flamingos feed in the shallow water: walk slowly and quietly along the shore, and stay back from the birds. The name means “smelly lagoon”, for the sulphur.' },
  { id: 'uyu-i-rocks', emoji: '🪨', name: 'The Valley of Rocks', what: 'hiking', zone: 'uyu-villa-mar', category: 'viewpoints', price: [0, 0], note: 'On most three-day tours. A short wander among huge wind-carved rocks shaped like camels, condors and castles, with llamas grazing nearby. Bring a warm layer: the wind is strong.' },
  { id: 'uyu-i-colorada', emoji: '🟥', name: 'Laguna Colorada and its flamingos', what: 'sunsets', zone: 'uyu-colorada', category: 'viewpoints', price: [150, 150], note: PARK + ' The red colour comes from algae and is strongest in the afternoon when the wind picks up. Thousands of flamingos feed here, especially James’s flamingo. Most tours sleep nearby at about 4,300 m, the coldest night of the trip.' },
  { id: 'uyu-i-arbol', emoji: '🌳', name: 'Árbol de Piedra', what: 'sunsets', zone: 'uyu-arbol-piedra', category: 'viewpoints', price: [0, 0], note: 'On the lagoons tour. A rock pillar about 7 m tall, worn into the shape of a tree by sand-laden winds, in the Siloli desert. Climbing it is not allowed.' },
  { id: 'uyu-i-geysers', emoji: '💨', name: 'Dawn at the Sol de Mañana geysers', what: 'sunsets', zone: 'uyu-geysers', category: 'viewpoints', price: [0, 0], note: 'On the lagoons tour, usually around sunrise on the last morning. Steam jets and boiling mud pools at about 4,900 m, the highest point of the trip. Stay on the firm, marked ground and well back from the pools: the crust is thin and the mud is scalding.' },
  { id: 'uyu-i-polques', emoji: '♨️', name: 'Hot springs at Polques', what: 'chill', zone: 'uyu-polques', category: 'activities', price: [6, 30], note: 'A small fee of about Bs 6–30. A natural pool of about 30 °C on the shore of a lagoon, the perfect warm-up after a freezing dawn. Bring a swimsuit and a towel in your day bag, and keep your feet off the frozen ground afterwards.' },
  { id: 'uyu-i-verde', emoji: '💚', name: 'Laguna Verde under Licancabur', what: 'sunsets', zone: 'uyu-verde', category: 'viewpoints', price: [0, 0], note: 'On the lagoons tour, within the Eduardo Avaroa reserve. The water turns green when the wind stirs its minerals, usually from late morning; on still days it can look grey. Laguna Blanca lies just beside it, with the perfect cone of Licancabur volcano behind both.' },
  { id: 'uyu-i-chile', emoji: '🇨🇱', name: 'Cross to San Pedro de Atacama (Chile)', what: 'trips', zone: 'uyu-verde', category: 'activities', price: [100, 300], note: 'Many three-day tours can end at the Hito Cajón border post near Laguna Verde, with a transfer to San Pedro de Atacama (about 1 hour), included or for about Bs 100–300. Get your Bolivian exit stamp at the border, check Chile’s entry rules for your passport before you go, and finish fresh fruit, meat and coca leaves before the Chilean border: they are not allowed in.' },
  { id: 'uyu-i-pulacayo', emoji: '⛏️', name: 'Old locomotives of Pulacayo', what: 'trips', zone: 'uyu-pulacayo', category: 'temples', price: [10, 150], note: 'A small entry fee; a taxi or tour from Uyuni costs about Bs 100–150 (about 30 minutes each way). A half-abandoned mining town with historic steam engines, including one said to have been held up by Butch Cassidy and the Sundance Kid. Only enter the mines with a local guide.' },
  { id: 'uyu-i-food', emoji: '🍲', name: 'Quinoa and llama in Uyuni', what: 'food', zone: 'uyu-plaza-arce', category: 'food', price: [30, 100], note: 'About Bs 30–100. Quinoa soup, llama steak and the local salty-sweet quinoa dishes in the restaurants around the main square, plus plenty of pizza places for hungry tour groups. Many close early; plan dinner for 19:00–21:00.' },
  { id: 'uyu-i-warm-gear', emoji: '🧤', name: 'Stock up on warm gear and snacks', what: 'markets', zone: 'uyu-plaza-arce', category: 'activities', price: [20, 150], note: 'About Bs 20–150. Stalls around the centre sell alpaca hats, gloves and socks; shops sell water, snacks and toilet paper for the tour. Take out cash before you leave: Uyuni’s ATMs can run dry, and there are none on the lagoons route.' },
  { id: 'uyu-i-train', emoji: '🚆', name: 'Train from Oruro to Uyuni', what: 'trips', zone: 'uyu-town', category: 'activities', price: [60, 250], per: 'one way', note: 'Roughly Bs 60–250, depending on the train and class. Passenger trains on the line from Oruro to Uyuni and on to the Argentine border run only a few days a week, with long night-time stretches; buy tickets from the railway company’s offices or official website, and check the current timetable. Night buses and flights from La Paz are the alternatives.' },
  { id: 'uyu-i-coca', emoji: '🍵', name: 'Coca tea at 3,700 m', what: 'chill', zone: 'uyu-town', category: 'food', price: [0, 10], note: 'Uyuni is at about 3,700 m, and the lagoons route goes much higher. Coca tea is served everywhere as an altitude tradition. ' + ALTITUDE + ' Arriving from La Paz or Sucre first helps you acclimatise.' },
];

const SUCRE_IDEAS: Idea[] = [
  { id: 'scr-i-plaza', emoji: '🌴', name: 'Plaza 25 de Mayo', what: 'temples', zone: 'scr-plaza', category: 'temples', price: [0, 0], note: 'Free. The palm-shaded main square, busy with students, shoeshiners and families, framed by the cathedral, the Casa de la Libertad and arcaded cafés. Have an ice cream or a juice on a bench and watch the city go by.' },
  { id: 'scr-i-casa-libertad', emoji: '📜', name: 'Casa de la Libertad', what: 'museums', zone: 'scr-casa-libertad', category: 'temples', price: [15, 30], note: 'About Bs 15–30, with guided tours in Spanish and often English. The hall where Bolivia’s independence was declared on 6 August 1825, with the original declaration, portraits of Bolívar and Sucre, and the story of the country. Usually closed on Monday and on Sunday afternoon.' },
  { id: 'scr-i-catedral', emoji: '⛪', name: 'The cathedral museum', what: 'temples', zone: 'scr-catedral', category: 'temples', price: [20, 40], note: 'About Bs 20–40 for the museum, with colonial paintings, silver and the jewelled Virgin of Guadalupe. Check the opening hours at the side door, as they change; the church itself is open around Mass times.' },
  { id: 'scr-i-san-felipe', emoji: '🔔', name: 'Rooftops of San Felipe Neri', what: 'sunsets', zone: 'scr-san-felipe', category: 'viewpoints', price: [15, 25], note: 'About Bs 15–25. Climb up to the white rooftop terraces between the bell towers for one of the best views of Sucre’s red roofs. Afternoon light is best; check the opening hours, as it closes for a long lunch.' },
  { id: 'scr-i-recoleta', emoji: '🌇', name: 'Sunset at La Recoleta', what: 'sunsets', zone: 'scr-recoleta', category: 'viewpoints', price: [0, 30], note: 'Free, or the price of a drink at the café terrace. A 15–20 minute uphill walk from the main square to the arcaded viewpoint over the whole city. Arrive before sunset for a table.' },
  { id: 'scr-i-recoleta-museum', emoji: '🌲', name: 'Recoleta monastery and its old cedar', what: 'museums', zone: 'scr-recoleta-museo', category: 'temples', price: [15, 25], note: 'About Bs 15–25 with a guide. Cloisters, a carved cedar choir and a huge old cedar tree in the garden of a Franciscan monastery founded in 1601, right by the viewpoint.' },
  { id: 'scr-i-asur', emoji: '🧶', name: 'Weaving at the ASUR museum', what: 'museums', zone: 'scr-asur', category: 'temples', price: [20, 30], note: 'About Bs 20–30. The Jalq’a weavings, full of strange creatures, and the bright geometric Tarabuco designs, with weavers often working at the looms. The shop sells textiles at fair prices, with the money going to the weavers.' },
  { id: 'scr-i-dinosaurs', emoji: '🦕', name: 'Dinosaur tracks at Cal Orck’o', what: 'trips', zone: 'scr-cal-orcko', category: 'activities', price: [30, 60], note: 'About Bs 30–60 for foreigners. A near-vertical limestone wall with thousands of dinosaur footprints, seen from a viewing platform, plus life-size models of the dinosaurs that made them. A tourist bus (the “Dino Truck”) usually leaves from the main square several times a day; at set times, guided walks go closer to the wall. The tracks show best in morning light.' },
  { id: 'scr-i-mercado', emoji: '🍓', name: 'Fruit salad at the Mercado Central', what: 'food', zone: 'scr-mercado', category: 'food', price: [5, 25], note: 'About Bs 5–25. Upstairs, stalls make huge fruit salads and juices to order; downstairs, bread, cheese and cheap set lunches. Mornings are best.' },
  { id: 'scr-i-chorizo', emoji: '🌭', name: 'Chorizos chuquisaqueños', what: 'food', zone: 'scr-centro', category: 'food', price: [15, 45], note: 'About Bs 15–45. Sucre’s famous pork sausages, spiced and grilled, often served in a bread roll or with potatoes, salad and llajwa, Bolivia’s tomato-and-chilli salsa. Look for them in the market and in local restaurants.' },
  { id: 'scr-i-chocolate', emoji: '🍫', name: 'Sucre’s chocolate shops', what: 'food', zone: 'scr-centro', category: 'food', price: [10, 80], note: 'About Bs 10–80. Sucre is Bolivia’s chocolate capital: try the local brands in their shops near the main square, including bars with Bolivian cacao, quinoa or coca, and chocolate-coated fruit.' },
  { id: 'scr-i-salteñas', emoji: '🥟', name: 'Salteñas in the morning', what: 'food', zone: 'scr-centro', category: 'food', price: [8, 20], note: 'About Bs 8–20 each. Sucre’s salteñerías serve these juicy, baked pastries from mid-morning, often in courtyards packed with families, until they sell out around midday.' },
  { id: 'scr-i-spanish', emoji: '📚', name: 'Spanish classes', what: 'chill', zone: 'scr-centro', category: 'activities', price: [50, 120], per: 'an hour', note: 'About Bs 50–120 an hour for one-to-one lessons, less in groups. Sucre is one of the most popular places in South America to learn Spanish: clear accents, a calm city and plenty of schools and homestays. Ask schools about weekly packages.' },
  { id: 'scr-i-walk', emoji: '🏘️', name: 'Walk the White City', what: 'temples', zone: 'scr-centro', category: 'temples', price: [0, 50], note: 'Free on your own; tip-based walking tours leave from the main square. Whitewashed colonial houses, wooden balconies and church towers, a UNESCO World Heritage site since 1991. The centre is safe and walkable by day; take a taxi late at night.' },
  { id: 'scr-i-cementerio', emoji: '🌳', name: 'Cementerio General', what: 'chill', zone: 'scr-cementerio', category: 'temples', price: [0, 0], note: 'Free. A beautiful, peaceful cemetery of white mausoleums and arches with neatly clipped cypress trees. Local students sometimes offer short tours for a tip. Be respectful of funerals and families.' },
  { id: 'scr-i-parque-bolivar', emoji: '🗼', name: 'An evening in Parque Bolívar', what: 'chill', zone: 'scr-parque-bolivar', category: 'viewpoints', price: [0, 0], note: 'Free. A long park with a little iron tower modelled on the Eiffel Tower, fountains and families out on Sunday afternoons, by the Supreme Court building.' },
  { id: 'scr-i-glorieta', emoji: '🏰', name: 'Castillo de la Glorieta', what: 'temples', zone: 'scr-glorieta', category: 'temples', price: [10, 30], note: 'About Bs 10–30. A whimsical palace of towers in many styles, built in the late 1800s by a rich couple who received the titles of Prince and Princess of La Glorieta from the Pope. About 15 minutes by taxi from the centre; check opening hours before you go.' },
  { id: 'scr-i-cascadas', emoji: '💦', name: 'Hike to the Seven Waterfalls', what: 'hiking', zone: 'scr-siete-cascadas', category: 'viewpoints', price: [0, 200], note: 'Free on your own; guided half-day trips cost about Bs 100–200 with transport. A rocky walk upstream past a series of waterfalls and pools, fullest and best for a dip in the rainy season (about December to March). Go with a guide or in a group, wear good shoes and bring water.' },
  { id: 'scr-i-frailes', emoji: '🥾', name: 'Trek the Cordillera de los Frailes', what: 'hiking', zone: 'scr-chataquila', category: 'activities', price: [400, 1200], note: 'Roughly Bs 400–1,200 for a guided one- to three-day trek with transport, food and community homestays. Start at the chapel of Chataquila, walk down a pre-Hispanic stone path, and continue to rock paintings, weaving villages and the red, crater-like valley of Maragua, with fossils and dinosaur prints nearby. Go with a local guide: it supports the communities and the trails are not well marked.' },
  { id: 'scr-i-tarabuco', emoji: '🧶', name: 'Tarabuco Sunday market', what: 'markets', zone: 'scr-tarabuco', category: 'activities', price: [20, 200], note: 'Minibuses cost about Bs 10–20 each way (about 1.5–2 hours), and tourist buses or tours about Bs 50–200; leave early. On Sundays the town fills with Yampara people in traditional dress, selling weavings, ponchos and food. Good-quality hand-woven pieces cost from a few hundred bolivianos. In March, the Pujllay festival brings music and dance.' },
  { id: 'scr-i-bars', emoji: '🍻', name: 'Bars around the main square', what: 'party', zone: 'scr-plaza', category: 'nightlife', price: [20, 70], note: 'Drinks about Bs 20–70. Cafés, pubs and student bars a few blocks from Plaza 25 de Mayo, with live music and dancing at weekends. Try a singani cocktail or a Bolivian craft beer. ' + CAB },
  { id: 'scr-i-mint', emoji: '🪙', name: 'Casa de la Moneda in Potosí', what: 'museums', zone: 'scr-casa-moneda', category: 'temples', price: [40, 60], note: 'About Bs 40–60 with a compulsory guided tour (about 2 hours, in Spanish and usually English at set times), plus a small fee to take photos. Huge wooden mill wheels once turned by mules, colonial coins and silver, and paintings. Potosí is at about 4,000 m: ' + ALTITUDE },
  { id: 'scr-i-potosi-walk', emoji: '⛪', name: 'Colonial Potosí and San Lorenzo’s portal', what: 'temples', zone: 'scr-san-lorenzo', category: 'temples', price: [0, 30], note: 'Free to walk; some churches charge a small fee to climb the towers. Baroque churches, the carved portal of San Lorenzo with sirens and Andean symbols, and narrow streets with wooden balconies, between Plaza 10 de Noviembre and the mint.' },
  { id: 'scr-i-santa-teresa', emoji: '🕯️', name: 'Santa Teresa convent museum', what: 'museums', zone: 'scr-santa-teresa', category: 'temples', price: [20, 40], note: 'About Bs 20–40 with a guided tour. A Carmelite convent where daughters of wealthy families entered as nuns, with art, cloisters and stories of convent life in colonial Potosí.' },
  { id: 'scr-i-mine-tour', emoji: '⛏️', name: 'Cerro Rico cooperative mine tour', what: 'trips', zone: 'scr-cerro-rico', category: 'activities', price: [100, 250], note: 'About Bs 100–250 with protective clothes, helmet and lamp. Tours visit working cooperative mines, where conditions are hard and dangerous. You crawl through low, dusty tunnels at over 4,000 m. Not for anyone with breathing problems, claustrophobia or a fear of confined spaces. Go only with a licensed guide, ideally one who has worked in the mines, and follow every instruction.' },
  { id: 'scr-i-potosi-bus', emoji: '🚌', name: 'Day trip or overnight to Potosí', what: 'trips', zone: 'scr-potosi', category: 'activities', price: [30, 80], per: 'one way', note: 'About Bs 30–80 each way by bus or shared taxi (about 3 hours) from Sucre’s bus terminal. The road climbs about 1,200 m: stay a night if you can, and see the mint the next morning. Use registered shared-taxi companies.' },
];

export const BOLIVIA_CITIES: City[] = [
  {
    id: 'lapaz',
    name: 'La Paz',
    country: 'bolivia',
    zones: LAPAZ_ZONES,
    ideas: LAPAZ_IDEAS,
    moods: [
      { label: '🚡 Cable cars', town: 'lpz-el-alto', category: 'activities' },
      { label: '🔮 Witches’ Market', town: 'lpz-centro', category: 'activities' },
      { label: '⛪ Colonial La Paz', town: 'lpz-centro', category: 'temples' },
      { label: '🛍️ El Alto market', town: 'lpz-el-alto', category: 'activities' },
      { label: '🍷 Sopocachi bars', town: 'lpz-sopocachi', category: 'nightlife' },
      { label: '🌙 Valle de la Luna', town: 'lpz-valle-luna', category: 'viewpoints' },
      { label: '🚵 Death Road', town: 'lpz-yungas', category: 'activities' },
      { label: '⛵ Lake Titicaca', town: 'lpz-copacabana', category: 'viewpoints' },
    ],
  },
  {
    id: 'uyuni',
    name: 'Uyuni & the salt flat',
    country: 'bolivia',
    zones: UYUNI_ZONES,
    ideas: UYUNI_IDEAS,
    moods: [
      { label: '🤍 Salt flat', town: 'uyu-salar', category: 'viewpoints' },
      { label: '🚂 Train cemetery', town: 'uyu-town', category: 'viewpoints' },
      { label: '🌵 Cactus island', town: 'uyu-incahuasi', category: 'viewpoints' },
      { label: '🧂 Salt village', town: 'uyu-colchani', category: 'activities' },
      { label: '🦩 Flamingos', town: 'uyu-colorada', category: 'viewpoints' },
      { label: '♨️ Geysers & hot springs', town: 'uyu-sol-manana', category: 'activities' },
      { label: '💚 Laguna Verde', town: 'uyu-verde', category: 'viewpoints' },
      { label: '🍲 Food in Uyuni', town: 'uyu-town', category: 'food' },
    ],
  },
  {
    id: 'sucre',
    name: 'Sucre',
    country: 'bolivia',
    zones: SUCRE_ZONES,
    ideas: SUCRE_IDEAS,
    moods: [
      { label: '🏛️ White City', town: 'scr-centro', category: 'temples' },
      { label: '🌇 Recoleta views', town: 'scr-recoleta', category: 'viewpoints' },
      { label: '🦕 Dinosaur tracks', town: 'scr-cal-orcko', category: 'activities' },
      { label: '🍫 Chocolate & food', town: 'scr-centro', category: 'food' },
      { label: '🧶 Tarabuco market', town: 'scr-tarabuco', category: 'activities' },
      { label: '🥾 Frailes treks', town: 'scr-chataquila', category: 'activities' },
      { label: '⛏️ Potosí', town: 'scr-potosi', category: 'temples' },
      { label: '🍻 Bars', town: 'scr-centro', category: 'nightlife' },
    ],
  },
];

export const BOLIVIA_REGIONS: Region[] = [
  {
    id: 'lapaz',
    name: 'La Paz',
    tagline: 'A city in a canyon at 3,600 m: cable cars over the rooftops, the Witches’ Market, El Alto’s giant market and cholitas wrestling, with the Death Road, Tiwanaku and Lake Titicaca close by.',
    status: 'live',
    country: 'bolivia',
    circle: { center: [-68.12, -16.52], radiusKm: 12 },
    pin: [-68.135, -16.497],
    pinAnchor: 'right',
    camera: { center: [-68.12, -16.515], zoom: 11.8, pitch: 55, bearing: -10 },
    // Open on the centre, Sopocachi, El Alto, the Zona Sur and the Valle de la Luna. Chacaltaya, the Death Road,
    // Tiwanaku, Copacabana and the Isla del Sol are day or overnight trips and stay off-screen until you zoom out.
    frameKm: 12,
    photoTitles: ['La Paz', 'Mi Teleférico', 'El Alto', 'Valle de la Luna (Bolivia)', 'Lake Titicaca'],
    fallbackPhotos: [
      'https://upload.wikimedia.org/wikipedia/commons/thumb/e/ef/City_of_La_Paz%2C_Bolivia.jpg/960px-City_of_La_Paz%2C_Bolivia.jpg',
      'https://upload.wikimedia.org/wikipedia/commons/thumb/7/72/Cable_Cars_in_front_of_Mount_Illimani%2C_La_Paz%2C_Bolivia.jpg/960px-Cable_Cars_in_front_of_Mount_Illimani%2C_La_Paz%2C_Bolivia.jpg',
      'https://upload.wikimedia.org/wikipedia/commons/thumb/3/34/03-Valle_de_la_Luna_%28La_Paz%29-3.jpg/960px-03-Valle_de_la_Luna_%28La_Paz%29-3.jpg',
    ],
  },
  {
    id: 'uyuni',
    name: 'Uyuni & the salt flat',
    tagline: 'The world’s largest salt flat, a giant mirror after rain, with a train cemetery, cactus islands and multi-day tours to red and green lagoons, flamingos and geysers.',
    status: 'live',
    country: 'bolivia',
    circle: { center: [-67.15, -20.35], radiusKm: 45 },
    pin: [-66.95, -20.35],
    pinAnchor: 'left',
    camera: { center: [-66.93, -20.38], zoom: 10.2, pitch: 50, bearing: -10 },
    // Open on Uyuni, Colchani and the eastern salar. Incahuasi, Tunupa, Pulacayo and the lagoons route (up to
    // 250 km south) are tour stops and stay off-screen until you zoom out.
    frameKm: 20,
    photoTitles: ['Salar de Uyuni', 'Isla Incahuasi', 'Laguna Colorada', 'Uyuni'],
    fallbackPhotos: [
      'https://upload.wikimedia.org/wikipedia/commons/thumb/3/37/Salar_de_Uyuni%2C_Bolivia%2C_2016-02-04%2C_DD_16-18_HDR.JPG/960px-Salar_de_Uyuni%2C_Bolivia%2C_2016-02-04%2C_DD_16-18_HDR.JPG',
      'https://upload.wikimedia.org/wikipedia/commons/thumb/8/8e/Reflection_on_the_Salar_de_Uyuni%2C_bolivia.jpg/960px-Reflection_on_the_Salar_de_Uyuni%2C_bolivia.jpg',
      'https://upload.wikimedia.org/wikipedia/commons/thumb/7/78/Isla_Incahuasi_Cactus_Gigantes_10.jpg/960px-Isla_Incahuasi_Cactus_Gigantes_10.jpg',
    ],
  },
  {
    id: 'sucre',
    name: 'Sucre',
    tagline: 'Bolivia’s whitewashed colonial capital: independence history, rooftop views, chocolate, dinosaur tracks and weaving villages, with silver-mining Potosí nearby.',
    status: 'live',
    country: 'bolivia',
    circle: { center: [-65.26, -19.04], radiusKm: 10 },
    pin: [-65.26, -19.048],
    pinAnchor: 'right',
    camera: { center: [-65.258, -19.04], zoom: 12.6, pitch: 55, bearing: -10 },
    // Open on the city with La Recoleta, Cal Orck'o, La Glorieta and the Seven Waterfalls. Chataquila,
    // Tarabuco and Potosí (about 3 hours away) are trips.
    frameKm: 9,
    photoTitles: ['Sucre', 'Casa de la Libertad', 'Cal Orcko', 'Potosí'],
    fallbackPhotos: [
      'https://upload.wikimedia.org/wikipedia/commons/thumb/2/26/Bolivia_-Sucre_-_La_Recoleta.jpg/960px-Bolivia_-Sucre_-_La_Recoleta.jpg',
      'https://upload.wikimedia.org/wikipedia/commons/thumb/2/2f/Plaza_25_de_Mayo_%28Sucre%29_1.jpg/960px-Plaza_25_de_Mayo_%28Sucre%29_1.jpg',
      'https://upload.wikimedia.org/wikipedia/commons/thumb/0/08/Parque_Cret%C3%A1cico_Sucre_Bolivia.jpg/960px-Parque_Cret%C3%A1cico_Sucre_Bolivia.jpg',
    ],
  },
];

export const BOLIVIA_EVENTS: SabaiEvent[] = [
  {
    id: 'lpz-alasitas-2027',
    emoji: '🏠',
    name: 'Alasitas fair',
    teaser: 'La Paz’s fair of miniatures: buy a tiny house, car or wad of banknotes and have it blessed for luck in the year ahead.',
    start: '2027-01-24',
    end: '2027-02-21',
    confirmed: false,
    dateText: 'Opens at midday on 24 January every year; the fair then usually runs for several weeks, so check the closing date locally',
    town: 'lpz-sopocachi',
    where: 'The Alasitas fairground in the Parque Urbano Central, between the centre and Sopocachi, and stalls across the city',
    at: [-68.1256, -16.5033],
    about: 'An Aymara tradition in honour of Ekeko, the moustachioed god of abundance. At noon on 24 January people buy miniatures of what they hope for in the coming year (a house, a car, a diploma, a passport, tiny banknotes) and have them blessed by a yatiri (Andean priest) and often a Catholic priest too. UNESCO lists the festival as intangible cultural heritage. The fair is full of food stalls, games and crafts.',
    tips: [
      'Be there around midday on the 24th for the blessings, the busiest and most atmospheric moment.',
      'Buy a little Ekeko figure or a miniature of your own wish; they cost from a few bolivianos.',
      'Keep your phone and bag close in the crowds.',
    ],
    kind: 'culture',
    source: { label: 'Wikipedia: Alasitas', url: 'https://en.wikipedia.org/wiki/Alasitas' },
    planTitle: 'Alasitas in La Paz',
  },
  {
    id: 'bo-oruro-carnival-2027',
    big: true,
    emoji: '👹',
    name: 'Carnival of Oruro',
    teaser: 'Thousands of masked devil dancers and brass bands parade for a whole day and night through Oruro, a UNESCO masterpiece of intangible heritage.',
    start: '2027-02-06',
    end: '2027-02-07',
    confirmed: false,
    dateText: 'Carnival Saturday and Sunday, 6–7 February 2027 (the weekend before Ash Wednesday); check the official programme for the times',
    town: null,
    city: 'lapaz',
    where: 'Oruro, about 3.5–4 hours by bus south of La Paz, along the parade route to the Socavón sanctuary',
    at: [-67.1189, -17.9675],
    about: 'Bolivia’s biggest festival, held in honour of the Virgin of the Socavón, the miners’ patron. On Carnival Saturday, around 50 groups of dancers and musicians (diabladas, morenadas, caporales, tinkus and more) dance a route of about 4 km through the city, ending at the sanctuary; the parade lasts around 20 hours. Sunday brings a second, more festive parade. The costumes and masks are extraordinary.',
    tips: [
      'Buy a seat in the stands along the route in advance from a trusted agency, or arrive very early.',
      'Book rooms months ahead, or come on a day trip from La Paz with an organised tour.',
      'Water balloons and foam spray are everywhere: wear a cheap rain poncho and protect your phone.',
      'It is the rainy season and Oruro is at about 3,700 m: bring warm, waterproof layers.',
    ],
    kind: 'festival',
    source: { label: 'Wikipedia: Carnival of Oruro', url: 'https://en.wikipedia.org/wiki/Carnival_of_Oruro' },
    planTitle: 'Carnival of Oruro',
  },
  {
    id: 'lpz-gran-poder-2027',
    big: true,
    emoji: '💃',
    name: 'Fiesta del Gran Poder',
    teaser: 'La Paz’s biggest street festival: tens of thousands of dancers in glittering costumes parade from morning until late at night.',
    start: '2027-05-22',
    end: '2027-05-22',
    confirmed: false,
    dateText: 'Usually the Saturday before Trinity Sunday, so probably 22 May 2027; check the official date nearer the time',
    town: 'lpz-centro',
    where: 'A long route from the Gran Poder neighbourhood down through the centre of La Paz',
    at: [-68.1411, -16.5001],
    about: 'A great religious and folk festival in honour of the image of Jesus del Gran Poder, held since the 1920s and now on UNESCO’s list of intangible cultural heritage. Dozens of fraternities of dancers (morenadas with heavy embroidered costumes, caporales, kullawadas and more) dance the route with their brass bands, watched by huge crowds.',
    tips: [
      'Buy a seat in the stands along the route, or find a spot early.',
      'Many streets in the centre close all day: walk or use the cable cars.',
      'Drinking is part of the party; keep your wits and valuables about you.',
    ],
    kind: 'festival',
    source: { label: 'Wikipedia: Fiesta del Gran Poder', url: 'https://en.wikipedia.org/wiki/Fiesta_del_Gran_Poder' },
    planTitle: 'Gran Poder in La Paz',
  },
  {
    id: 'bo-independence-2027',
    big: true,
    emoji: '🇧🇴',
    name: 'Independence Day',
    teaser: 'Bolivia celebrates its independence with parades, flags and fireworks, above all in Sucre, where it was declared in 1825.',
    start: '2027-08-06',
    end: '2027-08-06',
    confirmed: true,
    dateText: '6 August every year',
    town: 'scr-plaza',
    where: 'Across Bolivia; in Sucre, the Plaza 25 de Mayo and the Casa de la Libertad',
    at: [-65.2596, -19.0479],
    about: 'Bolivia declared its independence in Sucre on 6 August 1825, and the country was named after Simón Bolívar. The national holiday brings civic and military parades, flags on every building and celebrations in every town, with official ceremonies often held in Sucre. It is a public holiday, and many Bolivians travel around it.',
    tips: [
      'Banks, offices and many museums close on the day.',
      'Book buses and rooms early: it is a busy holiday weekend for Bolivians too.',
      'Arrive early on the main square for a good view of the parade.',
    ],
    kind: 'holiday',
    source: { label: 'Wikipedia: Public holidays in Bolivia', url: 'https://en.wikipedia.org/wiki/Public_holidays_in_Bolivia' },
    planTitle: 'Independence Day in Sucre',
  },
];
