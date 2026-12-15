// Big events and Thai festivals in the live Thai cities. Only major or culturally important ones.
// Dates are Thailand dates (YYYY-MM-DD, inclusive). `confirmed: false` = expected dates,
// shown with "dates to be confirmed". Check and update this list every month or two.

import { tzOffsetMs } from '../lib/land';
import { dateLocale, t } from '../i18n';
import { ABROAD_EVENTS } from './countries/live';
import { landById } from './lands';
import { cityOfZone, cityById } from './cities';

export interface SabaiEvent {
  id: string;
  emoji: string;
  name: string;
  /** One line for the pop-up. */
  teaser: string;
  start: string;
  end: string;
  confirmed: boolean;
  /** Shown instead of exact dates when the organisers haven't announced them. */
  dateText?: string;
  /** Town id (any city), or null for the whole city. */
  town: string | null;
  /** City id (see cities.ts) when `town` is null and it isn't Phuket. */
  city?: string;
  where: string;
  /** Exact spot when known [lng, lat]. */
  at?: [number, number];
  about: string;
  tips: string[];
  kind: 'party' | 'culture' | 'festival' | 'show' | 'holiday';
  /** Huge event: its map pin is always visible. Smaller ones appear when you zoom in, hover or move past them. */
  big?: boolean;
  /** Where the dates come from. */
  source: { label: string; url: string };
  /** Suggested plan title. */
  planTitle: string;
}

export const EVENTS: SabaiEvent[] = [
  {
    id: 'edc-thailand-2026',
    big: true,
    emoji: '🎆',
    name: 'EDC Thailand 2026',
    teaser: 'Electric Daisy Carnival is in Phuket: 3 nights of big-stage EDM.',
    start: '2026-12-18',
    end: '2026-12-20',
    confirmed: true,
    town: 'bang-tao',
    where: 'Rhythm Park, Laguna area, Bang Tao',
    about: 'Electric Daisy Carnival, one of the world’s biggest dance music festivals, back in Phuket for its third edition. Huge stages, fireworks and international DJs. Pre-party on 17 December.',
    tips: ['Buy tickets only from the official EDC Thailand site.', 'Book taxis or a driver home in advance: traffic around Laguna is heavy at closing time.', 'Drink water, it’s hot and humid even at night.'],
    kind: 'party',
    source: { label: 'Phuket101 · EDC Thailand 2026', url: 'https://www.phuket101.net/edc-thailand-phuket/' },
    planTitle: 'Going to EDC Thailand',
  },
  {
    id: 'nye-2026',
    big: true,
    emoji: '🎇',
    name: 'New Year’s Eve countdown',
    teaser: 'Fireworks at midnight on Patong Beach, the island’s biggest free party.',
    start: '2026-12-31',
    end: '2026-12-31',
    confirmed: true,
    town: 'patong',
    where: 'Patong Beach (main countdown), plus beach clubs in Kamala and Bang Tao',
    about: 'Phuket’s biggest night of the year. Patong Beach hosts the main free countdown with fireworks at midnight; beach clubs and resorts across the island throw ticketed parties. 1 January is a public holiday.',
    tips: ['Patong is packed: arrive early or watch from Kamala, Bang Tao or Surin for a calmer night.', 'Releasing your own fireworks or sky lanterns needs permission and can mean big fines; lanterns are banned near the airport.', 'Fireworks times are confirmed close to the day, so check before you go.'],
    kind: 'party',
    source: { label: 'Phuket101 · New Year’s Eve', url: 'https://www.phuket101.net/new-years-eve-phuket/' },
    planTitle: 'New Year’s countdown',
  },
  {
    id: 'boat-show-2027',
    big: true,
    emoji: '🛥️',
    name: 'Thailand International Boat Show',
    teaser: 'Superyachts, boat parties and luxury lifestyle at Yacht Haven Marina.',
    start: '2027-01-14',
    end: '2027-01-17',
    confirmed: true,
    town: 'mai-khao',
    where: 'Phuket Yacht Haven Marina, north-east Phuket',
    about: 'Asia’s big luxury boat show: superyachts and sailing boats on the water, lifestyle stands, food and evening parties.',
    tips: ['Register on the official show site before you go.', 'The marina is far north: about 30 min from the airport side, 1 hour+ from Patong.'],
    kind: 'show',
    source: { label: 'Official: thailandinternationalboatshow.com', url: 'https://www.thailandinternationalboatshow.com/' },
    planTitle: 'Going to the Boat Show',
  },
  {
    id: 'chinese-new-year-2027',
    emoji: '🧧',
    name: 'Chinese New Year',
    teaser: 'Lion dances, red lanterns and fireworks in Phuket Old Town.',
    start: '2027-02-06',
    end: '2027-02-07',
    confirmed: true,
    town: 'phuket-town',
    where: 'Phuket Old Town and the Chinese shrines',
    about: 'Phuket has deep Hokkien Chinese roots, and the Old Town goes all-out: lion and dragon dances, firecrackers, red lanterns and food stalls along Thalang and Dibuk Roads.',
    tips: ['Wear something red for luck.', 'Firecrackers are loud: keep a distance with kids and dogs.'],
    kind: 'culture',
    source: { label: 'Visit Thailand Today · festival calendar', url: 'https://www.visitthailandtoday.com/guides/thailand-festivals' },
    planTitle: 'Chinese New Year in Old Town',
  },
  {
    id: 'old-phuket-town-festival-2027',
    emoji: '🏮',
    name: 'Old Phuket Town Festival',
    teaser: 'Old Town streets turn into a heritage street party.',
    start: '2027-02-06',
    end: '2027-02-28',
    confirmed: false,
    dateText: 'February 2027 · dates to be announced',
    town: 'phuket-town',
    where: 'Thalang Road, Phuket Old Town',
    about: 'A celebration of Phuket’s Peranakan (Baba) heritage: costumes, street food, music and lit-up shophouses. Usually held around Chinese New Year; 2027 dates aren’t announced yet.',
    tips: ['Try local Peranakan dishes like mee hokkien and moo hong.'],
    kind: 'festival',
    source: { label: 'Phuket Travels · events calendar', url: 'https://phukettravels.com/calendar' },
    planTitle: 'Old Phuket Town Festival',
  },
  {
    id: 'makha-bucha-2027',
    emoji: '🕯️',
    name: 'Makha Bucha Day',
    teaser: 'Buddhist holy day: candle-lit walks at temples. No alcohol sold today.',
    start: '2027-02-21',
    end: '2027-02-21',
    confirmed: true,
    town: 'chalong',
    where: 'Temples across Phuket, e.g. Wat Chalong',
    about: 'One of the most important Buddhist days. In the evening people walk three times around the temple with candles, incense and flowers (wian tian). Visitors are welcome to join respectfully.',
    tips: ['By law, shops and most bars don’t sell alcohol on Buddhist holy days.', 'Dress modestly at temples: shoulders and knees covered.'],
    kind: 'holiday',
    source: { label: 'Visit Thailand Today · festival calendar', url: 'https://www.visitthailandtoday.com/guides/thailand-festivals' },
    planTitle: 'Candle walk at Wat Chalong',
  },
  {
    id: 'heroines-festival-2027',
    emoji: '⚔️',
    name: 'Heroines Festival',
    teaser: 'Phuket honours the two heroines who defended the island in 1785.',
    start: '2027-03-13',
    end: '2027-03-15',
    confirmed: false,
    town: 'thalang',
    where: 'Heroines Monument and Thalang',
    about: 'Phuket’s own festival for Thao Thep Kasattri and Thao Si Sunthon, who led the defence against a Burmese army in 1785. Historical light-and-sound show, local food and a fair. Dates are usually announced in January.',
    tips: ['The big outdoor show is in the evening; bring mosquito spray.'],
    kind: 'culture',
    source: { label: 'Phuket101 · Heroines Festival', url: 'https://www.phuket101.net/events/phuket-heroines-monument-festival' },
    planTitle: 'Heroines Festival show',
  },
  {
    id: 'songkran-2027',
    big: true,
    emoji: '💦',
    name: 'Songkran water festival',
    teaser: 'Thai New Year: the whole island turns into a giant water fight.',
    start: '2027-04-13',
    end: '2027-04-15',
    confirmed: true,
    town: 'patong',
    where: 'Patong Beach and Bangla Road (biggest), plus everywhere',
    about: 'Thai New Year. Mornings are for temples and pouring scented water on elders’ hands; afternoons are a huge, friendly water fight. Patong’s water festival is the wildest. Patong’s own festival dates are usually announced in March.',
    tips: ['Put your phone in a waterproof pouch.', 'Don’t throw water at monks, babies or people clearly not playing.', 'Roads are dangerous: don’t ride a bike after drinking.'],
    kind: 'festival',
    source: { label: 'Phuket101 · Songkran in Phuket', url: 'https://www.phuket101.net/songkran-phuket/' },
    planTitle: 'Songkran water fight',
  },
  {
    id: 'vegetarian-festival-2027',
    big: true,
    emoji: '🔥',
    name: 'Phuket Vegetarian Festival',
    teaser: '9 days of street processions, firecrackers and vegan food in Phuket Town.',
    start: '2027-09-30',
    end: '2027-10-08',
    confirmed: false,
    town: 'phuket-town',
    where: 'Jui Tui Shrine and Phuket Town',
    about: 'Phuket’s most famous festival: devotees (ma song) in trance walk the streets with face piercings, firecrackers explode everywhere, and stalls with yellow flags sell vegetarian food. Unforgettable, but intense.',
    tips: ['Wear white, earplugs and closed shoes for the processions.', 'Look for yellow flags for vegetarian food stalls.', 'Shrines confirm exact dates a few weeks before.'],
    kind: 'culture',
    source: { label: 'Visit Thailand Today · Vegetarian Festival', url: 'https://www.visitthailandtoday.com/guides/phuket-vegetarian-festival' },
    planTitle: 'Vegetarian Festival procession',
  },
  {
    id: 'loy-krathong-2027',
    big: true,
    emoji: '🪷',
    name: 'Loy Krathong',
    teaser: 'Float a candle-lit krathong under the full moon.',
    start: '2027-11-14',
    end: '2027-11-14',
    confirmed: false,
    town: 'nai-harn',
    where: 'Nai Harn Lake, Saphan Hin, beaches and lakes',
    about: 'On the full moon of the 12th lunar month, people float little flower boats with candles to let go of bad luck. Nai Harn Lake and Saphan Hin in Phuket Town are lovely spots. Date follows the moon and is confirmed by the government.',
    tips: ['Choose krathongs made of bread or banana leaf, not foam.', 'Sky lanterns are banned near the airport.'],
    kind: 'festival',
    source: { label: 'Phuket101 · Loy Krathong', url: 'https://www.phuket101.net/loy-krathong/' },
    planTitle: 'Loy Krathong at Nai Harn Lake',
  },
  {
    id: 'nye-2026-bangkok',
    big: true,
    emoji: '🎇',
    name: 'New Year’s Eve in Bangkok',
    teaser: 'Fireworks over the river and a huge countdown at CentralWorld.',
    start: '2026-12-31',
    end: '2026-12-31',
    confirmed: true,
    town: 'siam',
    where: 'CentralWorld square, plus the riverside by ICONSIAM',
    about: 'Bangkok’s biggest night: a free countdown concert at CentralWorld and fireworks over the Chao Phraya by ICONSIAM. Rooftop bars sell out early. 1 January is a public holiday.',
    tips: [
      'Take the BTS or MRT: roads around Siam close in the evening.',
      'Rooftop bars need booking weeks ahead for NYE.',
      'Fireworks times are confirmed close to the day, so check before you go.',
    ],
    kind: 'party',
    source: { label: 'Thailand festivals guide', url: 'https://www.visitthailandtoday.com/guides/thailand-festivals' },
    planTitle: 'New Year’s countdown in Bangkok',
  },
  {
    id: 'nye-2026-pattaya',
    big: true,
    emoji: '🎇',
    name: 'New Year’s Eve in Pattaya',
    teaser: 'Countdown concert and fireworks on Pattaya Beach.',
    start: '2026-12-31',
    end: '2026-12-31',
    confirmed: true,
    town: 'central-pattaya',
    where: 'Pattaya Beach Road and Central Pattaya',
    about: 'Pattaya throws a free countdown on the beachfront with live music and fireworks at midnight, then Walking Street carries on till morning.',
    tips: [
      'Beach Road closes to traffic, so walk or take a baht bus to the edge.',
      'Fireworks times are confirmed close to the day, so check before you go.',
    ],
    kind: 'party',
    source: { label: 'Thailand festivals guide', url: 'https://www.visitthailandtoday.com/guides/thailand-festivals' },
    planTitle: 'New Year’s countdown in Pattaya',
  },
  {
    id: 'nye-2026-samui',
    big: true,
    emoji: '🎇',
    name: 'New Year’s Eve on Koh Samui',
    teaser: 'Fireworks along Chaweng Beach and beach-club parties.',
    start: '2026-12-31',
    end: '2026-12-31',
    confirmed: true,
    town: 'chaweng',
    where: 'Chaweng Beach, plus Fisherman’s Village in Bophut',
    about: 'Beach clubs and bars along Chaweng light up the sand with fireworks at midnight. Bophut’s Fisherman’s Village is the calmer option.',
    tips: [
      'Taxis are scarce after midnight: agree a ride home in advance.',
      'Fireworks times are confirmed close to the day, so check before you go.',
    ],
    kind: 'party',
    source: { label: 'Thailand festivals guide', url: 'https://www.visitthailandtoday.com/guides/thailand-festivals' },
    planTitle: 'New Year’s on Samui',
  },
  {
    id: 'nye-2026-krabi',
    big: true,
    emoji: '🎇',
    name: 'New Year’s Eve in Ao Nang',
    teaser: 'Beachfront fireworks and parties in Ao Nang.',
    start: '2026-12-31',
    end: '2026-12-31',
    confirmed: true,
    town: 'ao-nang',
    where: 'Ao Nang beachfront',
    about: 'Bars and resorts along Ao Nang beach count down together with fireworks over the bay.',
    tips: [
      'Railay has its own smaller party, but the last boats leave early: plan to stay over.',
      'Fireworks times are confirmed close to the day, so check before you go.',
    ],
    kind: 'party',
    source: { label: 'Thailand festivals guide', url: 'https://www.visitthailandtoday.com/guides/thailand-festivals' },
    planTitle: 'New Year’s in Ao Nang',
  },
  {
    id: 'nye-2026-chiangmai',
    big: true,
    emoji: '🎇',
    name: 'New Year’s Eve in Chiang Mai',
    teaser: 'Countdown at Tha Phae Gate with lanterns and fireworks.',
    start: '2026-12-31',
    end: '2026-12-31',
    confirmed: true,
    town: 'cm-old-city',
    where: 'Tha Phae Gate, Old City',
    about: 'Chiang Mai counts down at Tha Phae Gate with live music, food stalls and fireworks. Nights are cool in December, so bring a jacket.',
    tips: [
      'Sky lanterns need permission and are restricted near the airport.',
      'Fireworks times are confirmed close to the day, so check before you go.',
    ],
    kind: 'party',
    source: { label: 'Thailand festivals guide', url: 'https://www.visitthailandtoday.com/guides/thailand-festivals' },
    planTitle: 'New Year’s in Chiang Mai',
  },
  {
    id: 'flower-festival-2027',
    big: true,
    emoji: '🌸',
    name: 'Chiang Mai Flower Festival',
    teaser: 'Flower-covered floats parade through the Old City.',
    start: '2027-02-05',
    end: '2027-02-07',
    confirmed: false,
    dateText: 'Usually the first weekend of February',
    town: 'cm-old-city',
    where: 'Nong Buak Haad Park and the Old City',
    about: 'Chiang Mai’s flower festival fills Nong Buak Haad Park with displays, and on the Saturday a parade of floats covered in flowers goes from Nawarat Bridge to the park.',
    tips: [
      'Get a spot on the parade route early on Saturday morning.',
    ],
    kind: 'festival',
    source: { label: 'Thailand festivals guide', url: 'https://www.visitthailandtoday.com/guides/thailand-festivals' },
    planTitle: 'Flower Festival parade',
  },
  {
    id: 'songkran-2027-bangkok',
    big: true,
    emoji: '💦',
    name: 'Songkran in Bangkok',
    teaser: 'Thai New Year water fight on Silom Road and Khao San.',
    start: '2027-04-13',
    end: '2027-04-15',
    confirmed: true,
    town: 'silom',
    where: 'Silom Road and Khao San Road',
    about: 'Bangkok’s Silom Road closes for a giant water fight, and Khao San is soaked day and night. Temples hold quieter merit-making in the mornings.',
    tips: [
      'Put your phone in a waterproof pouch.',
      'Be gentle with monks, older people and babies.',
    ],
    kind: 'festival',
    source: { label: 'Thailand festivals guide', url: 'https://www.visitthailandtoday.com/guides/thailand-festivals' },
    planTitle: 'Songkran on Silom',
  },
  {
    id: 'songkran-2027-chiangmai',
    big: true,
    emoji: '💦',
    name: 'Songkran in Chiang Mai',
    teaser: 'Thailand’s most famous Songkran, around the Old City moat.',
    start: '2027-04-13',
    end: '2027-04-15',
    confirmed: true,
    town: 'cm-old-city',
    where: 'Around the Old City moat and Tha Phae Gate',
    about: 'Chiang Mai has the biggest and longest Songkran in Thailand: the whole moat becomes a water fight, with parades of Buddha images from the temples.',
    tips: [
      'Moat water is not clean: keep your mouth shut and take a shower after.',
      'Book rooms early, the city fills up.',
    ],
    kind: 'festival',
    source: { label: 'Thailand festivals guide', url: 'https://www.visitthailandtoday.com/guides/thailand-festivals' },
    planTitle: 'Songkran in Chiang Mai',
  },
  {
    id: 'songkran-2027-samui',
    big: true,
    emoji: '💦',
    name: 'Songkran on Koh Samui',
    teaser: 'Water fights along Chaweng and Lamai.',
    start: '2027-04-13',
    end: '2027-04-15',
    confirmed: true,
    town: 'chaweng',
    where: 'Chaweng Beach Road and Lamai',
    about: 'Samui’s main streets turn into water fights for three days, with pick-up trucks carrying barrels of water.',
    tips: [
      'Ride a scooter carefully, roads are wet and slippery.',
    ],
    kind: 'festival',
    source: { label: 'Thailand festivals guide', url: 'https://www.visitthailandtoday.com/guides/thailand-festivals' },
    planTitle: 'Songkran on Samui',
  },
  {
    id: 'songkran-2027-krabi',
    emoji: '💦',
    name: 'Songkran in Krabi',
    teaser: 'Water fights in Ao Nang and Krabi Town.',
    start: '2027-04-13',
    end: '2027-04-15',
    confirmed: true,
    town: 'ao-nang',
    where: 'Ao Nang beachfront and Krabi Town',
    about: 'Ao Nang and Krabi Town celebrate Thai New Year with water fights, music and temple blessings.',
    tips: [
      'Keep your phone in a waterproof pouch.',
    ],
    kind: 'festival',
    source: { label: 'Thailand festivals guide', url: 'https://www.visitthailandtoday.com/guides/thailand-festivals' },
    planTitle: 'Songkran in Krabi',
  },
  {
    id: 'wan-lai-2027',
    big: true,
    emoji: '💦',
    name: 'Wan Lai, Pattaya Songkran',
    teaser: 'Pattaya’s Songkran peaks with the Wan Lai water festival.',
    start: '2027-04-18',
    end: '2027-04-19',
    confirmed: false,
    dateText: 'Usually around 18–19 April',
    town: 'central-pattaya',
    where: 'Pattaya Beach Road, Naklua and Jomtien',
    about: 'Pattaya celebrates Songkran later than the rest of Thailand. Wan Lai is the big finale on Beach Road, with a huge water fight, concerts and a sand-pagoda tradition in Naklua.',
    tips: [
      'Beach Road closes to traffic for the day.',
      'Dates can shift a little each year.',
    ],
    kind: 'festival',
    source: { label: 'Thailand festivals guide', url: 'https://www.visitthailandtoday.com/guides/thailand-festivals' },
    planTitle: 'Wan Lai in Pattaya',
  },
  {
    id: 'yi-peng-2027',
    big: true,
    emoji: '🏮',
    name: 'Yi Peng lantern festival',
    teaser: 'Lanterns and candles fill Chiang Mai for Loy Krathong.',
    start: '2027-11-13',
    end: '2027-11-15',
    confirmed: false,
    dateText: 'Follows the full moon of November',
    town: 'night-bazaar',
    where: 'Ping River, Nawarat Bridge and Tha Phae Gate',
    about: 'Chiang Mai’s version of Loy Krathong: lanterns hang over the streets, krathongs float on the Ping River and the city glows. Mass sky-lantern releases are ticketed events outside the city.',
    tips: [
      'Only buy sky-lantern event tickets from well-known organisers.',
      'Releasing lanterns in the city is restricted, especially near the airport.',
    ],
    kind: 'festival',
    source: { label: 'Thailand festivals guide', url: 'https://www.visitthailandtoday.com/guides/thailand-festivals' },
    planTitle: 'Yi Peng in Chiang Mai',
  },
  ...ABROAD_EVENTS,
];

/** Time zone of the country an event is in. */
function eventTz(e: SabaiEvent) {
  const city = e.city ? cityById(e.city) : cityOfZone(e.town);
  return city?.tz ?? landById(city?.country ?? 'thailand').tz;
}

/** One symbol for every limited-time event (pins, pop-ups, buttons), so people recognise them. */
export const EVENT_ICON = '🎟️';

const DAY = 86_400_000;

/** Today's date in the event's country as a day number. */
function thaiDay(now = new Date(), tz = 'Asia/Bangkok') {
  return Math.floor((now.getTime() + tzOffsetMs(tz, now)) / DAY);
}
const dayOf = (ymd: string) => Math.floor(Date.UTC(+ymd.slice(0, 4), +ymd.slice(5, 7) - 1, +ymd.slice(8, 10)) / DAY);

export interface EventTiming {
  /** Days until it starts (0 = today, negative = already started). */
  daysToStart: number;
  live: boolean;
  over: boolean;
  label: string;
}

export function eventTiming(e: SabaiEvent, now = new Date()): EventTiming {
  const today = thaiDay(now, eventTz(e));
  const s = dayOf(e.start);
  const end = dayOf(e.end);
  const d = s - today;
  const over = today > end;
  const live = today >= s && today <= end;
  let label: string;
  if (e.dateText && !over) label = t('Coming up');
  else if (over) label = t('Finished');
  else if (live) label = s === end ? t('Today!') : today === end ? t('Last day today!') : t('Happening now');
  else label = inTime(d);
  return { daysToStart: d, live, over, label };
}

/** "Tomorrow", "In 3 days", "In 2 weeks", "In 4 months" in the active language (d ≥ 1). */
function inTime(d: number): string {
  const [n, unit]: [number, Intl.RelativeTimeFormatUnit] = d < 14 ? [d, 'day'] : d < 60 ? [Math.round(d / 7), 'week'] : [Math.round(d / 30), 'month'];
  const loc = dateLocale();
  const text = new Intl.RelativeTimeFormat(loc, { numeric: 'auto' }).format(n, unit);
  return text.charAt(0).toLocaleUpperCase(loc) + text.slice(1);
}

/** "18–20 Dec 2026", "31 Dec 2026", "30 Sep – 8 Oct 2027" (month names in the active language). */
export function eventDates(e: SabaiEvent) {
  if (e.dateText) return e.dateText;
  const utc = (ymd: string) => new Date(Date.UTC(+ymd.slice(0, 4), +ymd.slice(5, 7) - 1, +ymd.slice(8, 10)));
  const fmt = new Intl.DateTimeFormat(dateLocale(), { day: 'numeric', month: 'short', year: 'numeric', timeZone: 'UTC' });
  if (e.start === e.end) return fmt.format(utc(e.start));
  const range = (fmt as Intl.DateTimeFormat & { formatRange?: (a: Date, b: Date) => string }).formatRange;
  return range ? range.call(fmt, utc(e.start), utc(e.end)) : `${fmt.format(utc(e.start))} – ${fmt.format(utc(e.end))}`;
}

/** Events that haven't finished, soonest first. */
export function upcomingEvents(now = new Date()) {
  return EVENTS.filter((e) => !eventTiming(e, now).over).sort((a, b) => a.start.localeCompare(b.start));
}

/** Events worth a pop-up right now: happening, or starting within 3 weeks. */
export function announceable(now = new Date()) {
  return upcomingEvents(now).filter((e) => !e.dateText && eventTiming(e, now).daysToStart <= 21);
}
