// Countries on the world globe. Thailand, the UK and Poland are live; the rest show quick facts and "Coming soon".
// tier: 1 = always shown on the globe, 2 = from zoom 2.2, 3 = from zoom 3 (keeps the globe tidy).

export interface Country {
  id: string;
  name: string;
  flag: string;
  /** Where the label sits [lng, lat]. */
  at: [number, number];
  /** Which side of the point the globe pin sits on (default: centred), to stop neighbours overlapping. */
  pinAnchor?: 'left' | 'right' | 'top' | 'bottom';
  tier: 1 | 2 | 3;
  live?: boolean;
  topPlaces: string[];
  mustSee: string[];
  bestTime: string;
  money: string;
  language: string;
  knownFor: string;
  /** Practical things to sort out before you go (apps, payments, entry rules), shown on the country card. */
  goodToKnow?: string[];
}

export const COUNTRIES: Country[] = [
  {
    id: 'thailand', name: 'Thailand', flag: '🇹🇭', at: [100.9, 15.2], tier: 1, live: true,
    topPlaces: ['Bangkok', 'Phuket', 'Chiang Mai', 'Pattaya', 'Krabi'],
    mustSee: ['Grand Palace & Wat Pho', 'Phi Phi Islands', 'Big Buddha, Phuket', 'Chiang Mai’s old-city temples'],
    bestTime: 'November – February (cool and dry)',
    money: 'Thai baht (฿)', language: 'Thai',
    knownFor: 'Street food, islands, Muay Thai, temples and nightlife',
  },
  {
    id: 'uk', name: 'United Kingdom', flag: '🇬🇧', at: [-2.0, 53.5], tier: 1, pinAnchor: 'right', live: true,
    topPlaces: ['London', 'Edinburgh', 'Manchester', 'Liverpool', 'Bath'],
    mustSee: ['Big Ben & Westminster', 'Tower of London', 'Stonehenge', 'Edinburgh Castle'],
    bestTime: 'May – September', money: 'Pound sterling (£)', language: 'English',
    knownFor: 'Pubs, Premier League football, history and royal palaces',
  },
  {
    id: 'usa', name: 'United States', flag: '🇺🇸', at: [-98.5, 39.5], tier: 1, live: true,
    topPlaces: ['New York', 'Las Vegas', 'Los Angeles', 'Miami', 'Orlando'],
    mustSee: ['Statue of Liberty', 'Grand Canyon', 'Times Square', 'Golden Gate Bridge'],
    bestTime: 'April – June, September – October', money: 'US dollar ($)', language: 'English',
    knownFor: 'Big cities, national parks, theme parks and road trips',
  },
  {
    id: 'japan', name: 'Japan', flag: '🇯🇵', at: [138.5, 36.5], tier: 1, live: true,
    topPlaces: ['Tokyo', 'Kyoto', 'Osaka', 'Nara', 'Hiroshima'],
    mustSee: ['Mount Fuji', 'Fushimi Inari shrine', 'Shibuya Crossing', 'Nara’s deer park'],
    bestTime: 'Late March – May (cherry blossom), October – November',
    money: 'Japanese yen (¥). Cards are widely taken, but carry cash for small places; 7-Eleven ATMs take foreign cards. No tipping.',
    language: 'Japanese. Train signs are in English too; Google Maps is great for routes, and an IC card (Suica or ICOCA, also on your phone) pays fares.',
    knownFor: 'Sushi and ramen, bullet trains, temples and anime',
  },
  {
    id: 'australia', name: 'Australia', flag: '🇦🇺', at: [134.0, -25.5], tier: 1,
    topPlaces: ['Sydney', 'Melbourne', 'Gold Coast', 'Cairns', 'Perth'],
    mustSee: ['Sydney Opera House', 'Great Barrier Reef', 'Uluru', 'Great Ocean Road'],
    bestTime: 'September – November, March – May', money: 'Australian dollar (A$)', language: 'English',
    knownFor: 'Beaches, surfing, wildlife and the outback',
  },
  {
    id: 'brazil', name: 'Brazil', flag: '🇧🇷', at: [-51.9, -10.5], tier: 1,
    topPlaces: ['Rio de Janeiro', 'São Paulo', 'Salvador', 'Florianópolis'],
    mustSee: ['Christ the Redeemer', 'Iguaçu Falls', 'Copacabana Beach', 'The Amazon'],
    bestTime: 'September – March', money: 'Brazilian real (R$)', language: 'Portuguese',
    knownFor: 'Carnival, football, beaches and the Amazon',
  },
  {
    id: 'india', name: 'India', flag: '🇮🇳', at: [78.9, 22.5], tier: 2,
    topPlaces: ['Delhi', 'Mumbai', 'Goa', 'Jaipur', 'Agra'],
    mustSee: ['Taj Mahal', 'Amber Fort, Jaipur', 'Goa’s beaches', 'Kerala backwaters'],
    bestTime: 'October – March', money: 'Indian rupee (₹)', language: 'Hindi, English',
    knownFor: 'Curry, colourful festivals, palaces and yoga',
  },
  {
    id: 'egypt', name: 'Egypt', flag: '🇪🇬', at: [30.8, 26.8], tier: 1,
    topPlaces: ['Cairo', 'Luxor', 'Hurghada', 'Sharm El Sheikh'],
    mustSee: ['Pyramids of Giza', 'Valley of the Kings', 'Nile cruise', 'Red Sea diving'],
    bestTime: 'October – April', money: 'Egyptian pound (E£)', language: 'Arabic',
    knownFor: 'Pharaohs, pyramids, the Nile and Red Sea resorts',
  },
  {
    id: 'south-africa', name: 'South Africa', flag: '🇿🇦', at: [24.5, -29.0], tier: 1,
    topPlaces: ['Cape Town', 'Johannesburg', 'Durban', 'Kruger'],
    mustSee: ['Table Mountain', 'Kruger safari', 'Cape of Good Hope', 'Garden Route'],
    bestTime: 'May – September for safari, November – March for Cape Town', money: 'South African rand (R)', language: 'English and 11 others',
    knownFor: 'Safaris, wine country and dramatic coastlines',
  },
  {
    id: 'france', name: 'France', flag: '🇫🇷', at: [2.4, 46.6], tier: 2, live: true,
    topPlaces: ['Paris', 'Nice & the Riviera', 'Lyon', 'Marseille', 'Bordeaux'],
    mustSee: ['Eiffel Tower', 'The Louvre', 'Mont-Saint-Michel', 'French Riviera'],
    bestTime: 'April – June, September – October', money: 'Euro (€)', language: 'French',
    knownFor: 'Food and wine, art, fashion and the Riviera',
  },
  {
    id: 'spain', name: 'Spain', flag: '🇪🇸', at: [-3.7, 40.2], tier: 2, live: true,
    topPlaces: ['Barcelona', 'Madrid', 'Seville', 'Ibiza', 'Mallorca'],
    mustSee: ['Sagrada Família', 'Alhambra, Granada', 'Park Güell', 'Ibiza’s beach clubs'],
    bestTime: 'May – June, September – October', money: 'Euro (€)', language: 'Spanish',
    knownFor: 'Tapas, beaches, fiestas and nightlife',
  },
  {
    id: 'italy', name: 'Italy', flag: '🇮🇹', at: [12.6, 42.8], tier: 2, live: true,
    topPlaces: ['Rome', 'Venice', 'Florence', 'Milan', 'Amalfi Coast'],
    mustSee: ['Colosseum', 'Vatican City', 'Venice canals', 'Leaning Tower of Pisa'],
    bestTime: 'April – June, September – October', money: 'Euro (€)', language: 'Italian',
    knownFor: 'Pizza and pasta, ancient Rome, art and coastlines',
  },
  {
    id: 'turkey', name: 'Türkiye', flag: '🇹🇷', at: [35.0, 39.0], tier: 2, live: true,
    topPlaces: ['Istanbul', 'Antalya', 'Cappadocia', 'Bodrum', 'Kaş'],
    mustSee: ['Hagia Sophia', 'Cappadocia balloon rides', 'Pamukkale', 'Grand Bazaar'],
    bestTime: 'April – June, September – October (beaches: June – September)',
    money: 'Turkish lira (₺). Inflation is high, so prices change fast: treat the prices in Sabai as rough guides. Cards are taken almost everywhere.',
    language: 'Turkish (English is common in tourist areas, less so elsewhere)',
    knownFor: 'Bazaars, kebabs and meze, hamams, beaches and ancient ruins',
    goodToKnow: [
      'Entry rules depend on your passport: some nationalities need no visa, some apply online for an e-Visa, and others need a visa from an embassy. Check the official rules for your nationality before you book, and only use the government e-Visa site.',
      'Cards (Visa and Mastercard, contactless too) are accepted almost everywhere, even for small amounts. Carry some lira in cash for markets, small cafés, tips and dolmuş minibuses. Inflation is high, so prices rise often.',
      'In Istanbul, buy an Istanbulkart at a machine in any metro or ferry station: it pays for ferries, metro, trams, buses and funiculars, and one card can be shared by a group.',
      'Use BiTaksi (or Uber, which calls ordinary taxis in Istanbul) to book a taxi. Yellow street taxis must use the meter: insist on it, or agree the fare before you get in.',
      'Mosques welcome visitors outside prayer times: take your shoes off, cover your shoulders and knees, and women cover their hair (scarves are usually lent free). Avoid Friday midday and keep your voice down.',
      'Haggling is normal in bazaars and souvenir shops, not in restaurants or supermarkets. Start at about half the asking price, stay friendly, and feel free to walk away.',
    ],
  },
  {
    id: 'uae', name: 'UAE', flag: '🇦🇪', at: [54.3, 24.0], tier: 2, live: true,
    topPlaces: ['Dubai', 'Abu Dhabi', 'Ras Al Khaimah'],
    mustSee: ['Burj Khalifa', 'Sheikh Zayed Grand Mosque', 'Desert safari', 'Palm Jumeirah'],
    bestTime: 'November – March', money: 'UAE dirham (AED)', language: 'Arabic (English widely spoken)',
    knownFor: 'Skyscrapers, luxury shopping and desert adventures',
  },
  {
    id: 'mexico', name: 'Mexico', flag: '🇲🇽', at: [-102.5, 23.6], tier: 2,
    topPlaces: ['Cancún', 'Mexico City', 'Tulum', 'Playa del Carmen'],
    mustSee: ['Chichén Itzá', 'Tulum ruins', 'Cenotes', 'Teotihuacan'],
    bestTime: 'December – April', money: 'Mexican peso ($)', language: 'Spanish',
    knownFor: 'Tacos, Mayan ruins, Caribbean beaches and tequila',
  },
  {
    id: 'canada', name: 'Canada', flag: '🇨🇦', at: [-106.0, 56.0], tier: 2,
    topPlaces: ['Toronto', 'Vancouver', 'Montreal', 'Banff'],
    mustSee: ['Niagara Falls', 'Banff & Lake Louise', 'CN Tower', 'Old Quebec'],
    bestTime: 'June – September', money: 'Canadian dollar (C$)', language: 'English, French',
    knownFor: 'Mountains, lakes, wildlife and friendly cities',
  },
  {
    id: 'china', name: 'China', flag: '🇨🇳', at: [104.0, 35.0], tier: 2, live: true,
    topPlaces: ['Beijing', 'Shanghai', 'Xi’an', 'Chengdu', 'Guilin'],
    mustSee: ['Great Wall', 'Forbidden City', 'Terracotta Army', 'Giant pandas in Chengdu'],
    bestTime: 'April – May, September – October', money: 'Renminbi yuan (¥, CNY)', language: 'Mandarin',
    knownFor: 'Ancient history, huge cities, high-speed trains and regional food',
    goodToKnow: [
      'Google, WhatsApp, Instagram, Telegram and most Western apps don’t work in China without a roaming eSIM or a VPN. That includes Sabai’s Telegram groups, so set one up before you fly.',
      'Pay by phone: Alipay and WeChat Pay now accept foreign cards. Install them and add your card before you arrive; cash is accepted but many stalls prefer phone payment.',
      'Visa-free entry and transit rules have changed often and depend on your nationality. Check the current rules for your passport before you book.',
      'Use Amap or Baidu Maps to get around (Google Maps is unreliable there), and DiDi instead of Uber; both work in English.',
      'Carry your passport: you need it for trains, hotels and most sights. Many big sights, such as the Forbidden City, need real-name tickets booked days in advance.',
    ],
  },
  {
    id: 'indonesia', name: 'Indonesia', flag: '🇮🇩', at: [115.2, -8.4], tier: 2, live: true,
    topPlaces: ['Canggu & Seminyak', 'Ubud', 'Uluwatu', 'Nusa Penida', 'Gili Islands'],
    mustSee: ['Bali’s rice terraces & water temples', 'Kecak at Uluwatu Temple', 'Kelingking Beach, Nusa Penida', 'Turtles off the Gili Islands'],
    bestTime: 'April – October (dry season); November – March is hot with tropical downpours',
    money: 'Indonesian rupiah (Rp); prices have lots of zeros, e.g. Rp 50,000. Cards work in hotels, cafés and bigger shops, often with a 2–3% surcharge; carry cash for warungs, markets and temples, and use bank ATMs. No tipping needed, but many restaurants add tax and service (“++”).',
    language: 'Indonesian (Bahasa Indonesia) and Balinese; English is widely spoken in tourist areas. “Terima kasih” means thank you.',
    knownFor: 'Bali’s temples and rice terraces, surfing, beach clubs, yoga, volcanoes and diving',
    goodToKnow: [
      'Many nationalities can get a visa on arrival or an e-VoA online before they fly, but the rules, prices and the list of countries change. Check the current rules for your passport on the official Indonesian immigration website, and make sure your passport is valid for at least six months.',
      'Bali charges every foreign visitor a one-off tourist levy of Rp 150,000. Pay it on the official Love Bali website or app before you travel and keep the QR code.',
      'Grab and Gojek work across Bali and Lombok for cars, scooter taxis and food delivery. In some areas local drivers don’t allow app pickups and put up signs; respect them, walk to the main road or take a Bluebird metered taxi.',
      'Riding a scooter needs your home licence plus an International Driving Permit that covers motorbikes, and a helmet. Police checks are common, and insurers often refuse claims from unlicensed riders.',
      'Avoid “Bali belly”: drink bottled or refilled filtered water, not tap water, and wash your hands before eating. Rabies is present: get any monkey or dog bite or scratch seen by a doctor the same day.',
      'At temples, wear a sarong and sash and cover your shoulders, don’t climb on shrines and don’t step on the little offerings on the ground. On Nyepi (8 March 2027) the whole island, airport included, shuts down for 24 hours.',
      'Strong rip currents run off many beaches, especially on the west coast and Nusa Penida. Swim only between the red-and-yellow flags.',
      'Indonesia has extremely severe drug laws: possessing even a small amount of cannabis or any drug can mean years in prison, and trafficking can carry the death penalty. They apply fully to foreigners. Never buy or carry anything, and avoid cheap spirits from unknown bars: there have been deadly cases of methanol poisoning.',
    ],
  },
  {
    id: 'vietnam', name: 'Vietnam', flag: '🇻🇳', at: [107.8, 14.0], tier: 2, live: true,
    topPlaces: ['Hanoi', 'Ho Chi Minh City', 'Hoi An', 'Da Nang', 'Ha Long Bay'],
    mustSee: ['Ha Long Bay', 'Hoi An’s lantern-lit old town', 'Trang An & Tam Coc, Ninh Binh', 'Cu Chi Tunnels'],
    bestTime: 'February – April for the whole country. The north is cool and grey in winter; the south is dry from December to April; the centre (Hoi An, Da Nang) is best from February to August, with typhoon rains from September to December.',
    money: 'Vietnamese dong (₫); prices have lots of zeros, e.g. 50,000 ₫ for a bowl of phở. Cash is king at street stalls, markets and small cafés; cards work in hotels, malls and smarter restaurants. Use bank ATMs (some charge a fee per withdrawal). Tipping isn’t expected except at spas and on tours.',
    language: 'Vietnamese. English is common in tourist areas and with younger people; “xin chào” is hello and “cảm ơn” is thank you. Google Translate’s camera mode helps with menus.',
    knownFor: 'Phở and street food, egg coffee, Ha Long Bay, lantern towns and scooter-filled streets',
    goodToKnow: [
      'Most visitors need a visa, and many get an e-visa online before they fly; some nationalities can visit visa-free for a limited stay. The rules and allowed stays change, so check the current requirements for your passport on the official Vietnamese e-visa website, and only use the official site, not look-alike agents.',
      'Grab is essential: download it before you arrive for cars, scooter taxis (Grab Bike) and food delivery at fixed prices. Xanh SM is another app with electric taxis and bikes. If you take a street taxi, use the big companies with meters.',
      'Crossing the street: walk at a slow, steady pace and don’t stop or run. Scooters will flow around you; watch out for cars and buses, which don’t swerve.',
      'Riding a scooter legally needs a licence valid in Vietnam (for most visitors, an International Driving Permit under the 1968 convention that covers motorbikes). Riding without one means fines, and travel insurers usually refuse claims after accidents. Wear a helmet, or take Grab Bike instead.',
      'Street food is a highlight: eat at busy stalls with a fast turnover, where food is cooked hot in front of you. Drink bottled or filtered water, and go easy on ice and raw herbs for the first few days if your stomach is sensitive.',
      'Coffee culture runs deep: try egg coffee in Hanoi, cà phê sữa đá (iced coffee with condensed milk) everywhere, and salt coffee in the centre.',
      'Vietnam has some of the world’s harshest drug laws: possessing or trafficking even small amounts of any illegal drug, cannabis included, can mean prison, and trafficking can carry the death penalty.',
    ],
  },
  {
    id: 'greece', name: 'Greece', flag: '🇬🇷', at: [22.0, 39.3], tier: 2, live: true,
    topPlaces: ['Athens', 'Santorini', 'Mykonos', 'Crete', 'Rhodes'],
    mustSee: ['Acropolis', 'Santorini sunsets', 'Meteora monasteries', 'Navagio Beach'],
    bestTime: 'May – June, September – October', money: 'Euro (€)', language: 'Greek',
    knownFor: 'Islands, ancient ruins and Mediterranean food',
  },
  {
    id: 'portugal', name: 'Portugal', flag: '🇵🇹', at: [-8.2, 39.6], tier: 2, pinAnchor: 'left', live: true,
    topPlaces: ['Lisbon', 'Porto', 'Algarve', 'Sintra', 'Madeira'],
    mustSee: ['Belém Tower & Jerónimos', 'Sintra palaces', 'Benagil cave & the Algarve cliffs', 'Porto’s Ribeira & port cellars'],
    bestTime: 'March – June, September – October (July and August are hot and busy)',
    money: 'Euro (€). Cards and contactless work almost everywhere; carry a little cash for small cafés and markets. Tipping is optional: round up or leave 5–10% for good service.',
    language: 'Portuguese. English is widely spoken in Lisbon, Porto and the Algarve; a “bom dia” and “obrigado/obrigada” go a long way.',
    knownFor: 'Pastéis de nata, surf, port wine, fado and sunny coasts',
    goodToKnow: [
      'Portugal is in the Schengen area. Many nationalities can visit visa-free for up to 90 days, but rules depend on your passport and the EU is bringing in new entry checks (EES fingerprints at the border and the ETIAS online authorisation), so check the current requirements before you book.',
      'In Lisbon, buy a Viva Viagem card (about €0.50) at any metro station and load it with credit or a 24-hour pass for the metro, trams, buses, lifts and trains to Sintra and Cascais. In Porto, the Andante card does the same for the metro, buses and trains.',
      'Bolt and Uber both work and are cheap; there are also plenty of metered taxis. Fast trains link Lisbon, Porto and the Algarve.',
      'Both Lisbon and Porto are very hilly, and the polished calçada stone pavements are slippery, especially in the rain. Bring comfortable shoes with good grip.',
      'Tram 28 in Lisbon is packed with visitors and known for pickpockets. Keep your phone and wallet in front of you, or ride early in the morning.',
      'Try a pastel de nata (custard tart) with a bica (espresso) standing at the counter: about €2–3 in almost any café.',
    ],
  },
  {
    id: 'germany', name: 'Germany', flag: '🇩🇪', at: [10.4, 51.0], tier: 2, live: true,
    topPlaces: ['Berlin', 'Munich', 'Hamburg', 'Cologne', 'Frankfurt'],
    mustSee: ['Brandenburg Gate', 'Neuschwanstein Castle', 'Oktoberfest', 'Cologne Cathedral'],
    bestTime: 'May – September', money: 'Euro (€)', language: 'German',
    knownFor: 'Beer halls, Christmas markets, castles and techno',
  },
  {
    id: 'poland', name: 'Poland', flag: '🇵🇱', at: [19.4, 52.1], tier: 1, pinAnchor: 'left', live: true,
    topPlaces: ['Warszawa', 'Gdańsk', 'Kraków', 'Wrocław', 'Zakopane'],
    mustSee: ['Warszawa Old Town & Royal Castle', 'Gdańsk’s Long Market & the Baltic coast', 'Kraków’s Wawel Castle', 'Wieliczka Salt Mine'],
    bestTime: 'May – September (Christmas markets in December)',
    money: 'Polish złoty (zł)', language: 'Polish',
    knownFor: 'Pierogi, vodka, old towns, Baltic beaches and great-value nightlife',
  },
  {
    id: 'netherlands', name: 'Netherlands', flag: '🇳🇱', at: [5.3, 52.2], tier: 2, live: true,
    topPlaces: ['Amsterdam', 'Rotterdam', 'Utrecht', 'The Hague'],
    mustSee: ['Amsterdam canals', 'Rijksmuseum', 'Keukenhof tulips', 'Windmills of Kinderdijk'],
    bestTime: 'April – May (tulips), June – August', money: 'Euro (€)', language: 'Dutch',
    knownFor: 'Canals, bikes, tulips and museums',
  },
  {
    id: 'morocco', name: 'Morocco', flag: '🇲🇦', at: [-6.5, 31.8], tier: 3,
    topPlaces: ['Marrakech', 'Fes', 'Casablanca', 'Chefchaouen'],
    mustSee: ['Jemaa el-Fnaa square', 'Sahara desert camps', 'Chefchaouen blue town', 'Atlas Mountains'],
    bestTime: 'March – May, September – November', money: 'Moroccan dirham (MAD)', language: 'Arabic, Berber (French widely spoken)',
    knownFor: 'Souks, riads, tagines and the Sahara',
  },
  {
    id: 'south-korea', name: 'South Korea', flag: '🇰🇷', at: [127.8, 36.4], tier: 3, live: true,
    topPlaces: ['Seoul', 'Busan', 'Jeju Island', 'Gyeongju'],
    mustSee: ['Gyeongbokgung Palace', 'Bukchon Hanok Village', 'Haeundae & Gamcheon in Busan', 'Hallasan & Sunrise Peak on Jeju'],
    bestTime: 'April – June (cherry blossom in early April), September – November',
    money: 'South Korean won (₩). Foreign cards work almost everywhere; carry some cash for markets and to top up a T-money card. No tipping.',
    language: 'Korean. Subway signs and announcements are in English too; use Naver Map or KakaoMap for directions.',
    knownFor: 'K-pop, Korean BBQ and fried chicken, palaces, skincare and night markets',
    goodToKnow: [
      'Many nationalities can visit without a visa, but some need a K-ETA travel authorisation (others are temporarily exempt) and an arrival card. The rules change often, so check the official K-ETA site for your passport before you fly.',
      'Google Maps gives no walking or driving directions in Korea. Install Naver Map or KakaoMap (both in English), and Kakao T for taxis.',
      'Get a T-money card at any convenience store: it pays for the subway, buses and taxis nationwide. Top it up with cash.',
      'Visa and Mastercard work almost everywhere, even at market stalls and in taxis. Bring your passport when shopping: visitors can get tax back on bigger purchases.',
      'Around Seollal (Lunar New Year) and Chuseok (autumn harvest festival) many shops and restaurants close for a few days, and trains and flights sell out weeks ahead.',
      'Cannabis is illegal, with prison sentences, and Korea can prosecute its own citizens for using it abroad.',
    ],
  },
  {
    id: 'malaysia', name: 'Malaysia', flag: '🇲🇾', at: [101.9, 4.3], tier: 3,
    topPlaces: ['Kuala Lumpur', 'Penang', 'Langkawi', 'Malacca'],
    mustSee: ['Petronas Towers', 'Batu Caves', 'George Town street art', 'Langkawi Sky Bridge'],
    bestTime: 'All year (each coast has its own rainy season)', money: 'Malaysian ringgit (RM)', language: 'Malay (English widely spoken)',
    knownFor: 'Street food, rainforest and islands',
  },
  {
    id: 'singapore', name: 'Singapore', flag: '🇸🇬', at: [103.82, 1.35], tier: 3,
    topPlaces: ['Marina Bay', 'Sentosa', 'Chinatown', 'Little India'],
    mustSee: ['Gardens by the Bay', 'Marina Bay Sands', 'Hawker centres', 'Universal Studios'],
    bestTime: 'All year (February – April is driest)', money: 'Singapore dollar (S$)', language: 'English, Malay, Mandarin, Tamil',
    knownFor: 'Hawker food, skyline and super-clean streets',
  },
  {
    id: 'philippines', name: 'Philippines', flag: '🇵🇭', at: [122.0, 12.5], tier: 3,
    topPlaces: ['Manila', 'Cebu', 'Boracay', 'Palawan'],
    mustSee: ['El Nido lagoons', 'Boracay White Beach', 'Chocolate Hills', 'Swimming with whale sharks'],
    bestTime: 'December – May', money: 'Philippine peso (₱)', language: 'Filipino, English',
    knownFor: 'Island hopping, diving and friendly people',
  },
  {
    id: 'cambodia', name: 'Cambodia', flag: '🇰🇭', at: [104.9, 12.6], tier: 3,
    topPlaces: ['Siem Reap', 'Phnom Penh', 'Kampot', 'Koh Rong'],
    mustSee: ['Angkor Wat', 'Royal Palace, Phnom Penh', 'Koh Rong beaches', 'Tonlé Sap floating villages'],
    bestTime: 'November – March', money: 'Cambodian riel (US dollars widely used)', language: 'Khmer',
    knownFor: 'Angkor temples, history and islands',
  },
  {
    id: 'russia', name: 'Russia', flag: '🇷🇺', at: [45.0, 57.0], tier: 1, pinAnchor: 'left', live: true,
    topPlaces: ['Moscow', 'St Petersburg', 'Sochi', 'Kazan', 'Lake Baikal'],
    mustSee: ['Red Square & the Kremlin', 'The Hermitage', 'Moscow’s metro stations', 'Peterhof fountains'],
    bestTime: 'May – September (White Nights in June); December – March for snow and skiing',
    money: 'Russian rouble (₽). Foreign Visa and Mastercard cards don’t work: bring cash (euros or dollars) to exchange.',
    language: 'Russian (signs in Moscow’s metro are also in English; little English elsewhere)',
    knownFor: 'Palaces and onion domes, ballet, grand metro stations and the White Nights',
    goodToKnow: [
      'Most nationalities need a visa. Many can apply online for Russia’s unified e-visa (stays of up to 16 days); check the rules for your passport well before you book.',
      'Visa and Mastercard cards issued abroad don’t work in Russia, in shops or at ATMs. Bring enough cash in euros or US dollars and change it at banks or exchange offices.',
      'Locals pay with Russian bank cards on the Mir payment system or by QR code from a Russian bank app; both need a Russian bank account, so plan to pay cash.',
      'Yandex Go is the taxi app to use instead of Uber, and Yandex Maps works best for directions and public transport.',
      'The Moscow and St Petersburg metros are fast, cheap and beautiful. Buy a Troika card (Moscow) or Podorozhnik card (St Petersburg) with cash at the ticket windows.',
    ],
  },
];

export const countryById = (id: string) => COUNTRIES.find((c) => c.id === id);
