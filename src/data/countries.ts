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
    id: 'turkey', name: 'Türkiye', flag: '🇹🇷', at: [35.0, 39.0], tier: 2,
    topPlaces: ['Istanbul', 'Antalya', 'Cappadocia', 'Bodrum'],
    mustSee: ['Hagia Sophia', 'Cappadocia balloon rides', 'Pamukkale', 'Grand Bazaar'],
    bestTime: 'April – May, September – November', money: 'Turkish lira (₺)', language: 'Turkish',
    knownFor: 'Bazaars, kebabs, beaches and ancient ruins',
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
    id: 'indonesia', name: 'Indonesia', flag: '🇮🇩', at: [115.2, -8.4], tier: 2,
    topPlaces: ['Bali', 'Jakarta', 'Lombok', 'Yogyakarta'],
    mustSee: ['Bali rice terraces & temples', 'Borobudur', 'Komodo National Park', 'Gili Islands'],
    bestTime: 'April – October', money: 'Indonesian rupiah (Rp)', language: 'Indonesian',
    knownFor: 'Bali, surfing, volcanoes and diving',
  },
  {
    id: 'vietnam', name: 'Vietnam', flag: '🇻🇳', at: [107.8, 14.0], tier: 2,
    topPlaces: ['Hanoi', 'Ho Chi Minh City', 'Hoi An', 'Da Nang', 'Ha Long'],
    mustSee: ['Ha Long Bay', 'Hoi An Old Town', 'Cu Chi Tunnels', 'Sapa rice terraces'],
    bestTime: 'February – April (varies north to south)', money: 'Vietnamese dong (₫)', language: 'Vietnamese',
    knownFor: 'Pho, motorbike trips, bays and lantern towns',
  },
  {
    id: 'greece', name: 'Greece', flag: '🇬🇷', at: [22.0, 39.3], tier: 2, live: true,
    topPlaces: ['Athens', 'Santorini', 'Mykonos', 'Crete', 'Rhodes'],
    mustSee: ['Acropolis', 'Santorini sunsets', 'Meteora monasteries', 'Navagio Beach'],
    bestTime: 'May – June, September – October', money: 'Euro (€)', language: 'Greek',
    knownFor: 'Islands, ancient ruins and Mediterranean food',
  },
  {
    id: 'portugal', name: 'Portugal', flag: '🇵🇹', at: [-8.2, 39.6], tier: 3,
    topPlaces: ['Lisbon', 'Porto', 'Algarve', 'Madeira'],
    mustSee: ['Belém Tower', 'Sintra palaces', 'Algarve beaches & caves', 'Porto’s riverside'],
    bestTime: 'March – May, September – October', money: 'Euro (€)', language: 'Portuguese',
    knownFor: 'Pastéis de nata, surf, port wine and sunny coasts',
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
    id: 'south-korea', name: 'South Korea', flag: '🇰🇷', at: [127.8, 36.4], tier: 3,
    topPlaces: ['Seoul', 'Busan', 'Jeju Island'],
    mustSee: ['Gyeongbokgung Palace', 'Bukchon Hanok Village', 'Jeju Island', 'Myeongdong street food'],
    bestTime: 'April – June, September – November', money: 'South Korean won (₩)', language: 'Korean',
    knownFor: 'K-pop, Korean BBQ, skincare and night markets',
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
