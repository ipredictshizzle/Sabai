import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import Flag from './components/Flag';
import SabaiMap, { thaiLight, type LightPreset, type MapPoi, type SabaiMapHandle, type UserCamera, type View } from './components/SabaiMap';
import PlansSheet from './components/PlansSheet';
import PlanForm from './components/PlanForm';
import MoodBar from './components/MoodBar';
import FilterPanel, { filterCount, loadFilters, saveFilters, type Filters } from './components/FilterPanel';
import type { Idea } from './data/ideas';
import { CountryDeck, CityDeck } from './components/ExploreDeck';
import { fetchPlan, inWindow, thaiInputToIso, usePlans, type Plan } from './lib/plans';
import { EventToast, EventsSheet } from './components/Events';
import { EVENTS, announceable, eventTiming, upcomingEvents, type SabaiEvent } from './data/events';
import { REGIONS } from './data/regions';
import CountryCard, { WorldDeck } from './components/CountryCard';
import { countryById, type Country } from './data/countries';
import RegionCard from './components/RegionCard';
import ZonePanel, { type ListState } from './components/ZonePanel';
import PlaceCard from './components/PlaceCard';
import Welcome from './components/Welcome';
import AccountSheet, { Avatar } from './components/AccountSheet';
import ProfileSheet from './components/ProfileSheet';
import SocialHub, { PostCard, type HubTab } from './components/SocialHub';
import { useSocial } from './lib/useSocial';
import type { Post } from './lib/posts';
import TelegramIcon from './components/TelegramIcon';
import BottomNav, { ContactSheet } from './components/BottomNav';
import { TELEGRAM_URL } from './config/contact';
import { useProfile, useSession } from './lib/auth';
import type { Region } from './data/regions';
import type { Category, Zone } from './data/phuketZones';
import { cityById, cityOfZone, eventCityId, zoneById, CITIES, type Mood } from './data/cities';
import { getZonePlaces, lookupMapPoi, type Place } from './lib/places';
import { getLicensedClinics } from './lib/cannabis';
import type { Route } from './lib/directions';
import { LANDS, landById, landOf } from './data/lands';
import { localToday, setActiveCityTz, setActiveLand } from './lib/land';
import SurpriseSheet from './components/SurpriseSheet';
import { pollMessage, tripMessage } from './lib/tripShare';
import type { Trip } from './lib/surprise';
import LangPicker from './components/LangPicker';
import { t, useLang } from './i18n';

const WELCOME_KEY = 'sabai:welcomed';
const SEEN_EVENTS_KEY = 'sabai:seen-events';
const TOAST_DAY_KEY = 'sabai:toast-day';

function seenEvents(): string[] {
  try {
    return JSON.parse(localStorage.getItem(SEEN_EVENTS_KEY) ?? '[]') as string[];
  } catch {
    return [];
  }
}
function markEventSeen(id: string) {
  try {
    localStorage.setItem(TOAST_DAY_KEY, localToday());
    localStorage.setItem(SEEN_EVENTS_KEY, JSON.stringify([...new Set([...seenEvents(), id])]));
  } catch {
    /* private mode */
  }
}

function seenWelcome() {
  try {
    return localStorage.getItem(WELCOME_KEY) === '1';
  } catch {
    return false;
  }
}

export default function App() {
  useLang(); // re-render everything when the language changes
  const [showWelcome, setShowWelcome] = useState(() => !seenWelcome());
  const [showAccount, setShowAccount] = useState(false);
  const [profileId, setProfileId] = useState<string | null>(null);
  const { session } = useSession();
  const [profile, setProfile] = useProfile(session?.user.id);
  const [signInReason, setSignInReason] = useState<string | null>(null);
  const userId = session?.user.id ?? null;

  // Plans ("Who's going")
  const { plans, status: plansStatus, refresh: refreshPlans } = usePlans();

  // Social: friends, chats, photos
  const social = useSocial(userId);
  const [hubOpen, setHubOpen] = useState(false);
  /** Surprise Travels: open (anywhere, or inside one country) or closed. */
  const [surprise, setSurprise] = useState<{ country?: string } | null>(null);
  const [share, setShare] = useState<{ body: string; label: string } | null>(null);
  const [hubTab, setHubTab] = useState<HubTab>('feed');
  const [chatId, setChatId] = useState<string | null>(null);
  const [contactOpen, setContactOpen] = useState(false);
  const [openPost, setOpenPost] = useState<Post | null>(null);
  const openChat = useCallback((id: string) => {
    setProfileId(null);
    setChatId(id);
    setHubOpen(true);
  }, []);
  const [plansOpen, setPlansOpen] = useState(false);
  const [openPlan, setOpenPlan] = useState<Plan | null>(null);
  const [planForm, setPlanForm] = useState(false);
  const [planPreset, setPlanPreset] = useState<{ title: string; townId: string | null; startIso?: string } | null>(null);

  // Big events: pop-up, list and pins
  const [eventsOpen, setEventsOpen] = useState(false);
  const [openEvent, setOpenEvent] = useState<SabaiEvent | null>(null);
  const [toast, setToast] = useState<SabaiEvent | null>(null);

  // Map light follows the time of day in Thailand; the moon/sun button changes it.
  const [light, setLight] = useState<LightPreset>(() => thaiLight());
  const closeWelcome = useCallback(() => {
    setShowWelcome(false);
    try {
      localStorage.setItem(WELCOME_KEY, '1');
    } catch {
      /* private mode: show it again next time */
    }
  }, []);

  const mapApi = useRef<SabaiMapHandle>(null);
  const [view, setView] = useState<View>('world');
  // The city being explored (Phuket, Koh Samui, Bangkok…), same id as its region.
  const [cityId, setCityId] = useState('phuket');
  const city = cityById(cityId) ?? CITIES[0];
  // The country being explored (Thailand, UK, Poland): currency, labels and local time follow it.
  const [landId, setLandId] = useState('thailand');
  setActiveLand(landId);
  // A city with its own time zone (New York vs LA) sets local time while you're in it.
  const cityTz = view === 'city' && city.country === landId ? city.tz : undefined;
  setActiveCityTz(cityTz);
  const land = landById(landId);
  const soonCount = useMemo(() => announceable().filter((e) => eventCityId(e) === cityId).length, [cityId]);
  const [country, setCountry] = useState<Country | null>(null);
  const [region, setRegion] = useState<Region | null>(null);
  const [zone, setZone] = useState<Zone | null>(null);
  const [category, setCategory] = useState<Category | null>(null);
  const [list, setList] = useState<ListState>({ status: 'loading' });
  const [place, setPlace] = useState<Place | null>(null);

  const needSignIn = useCallback((reason: string) => {
    setSignInReason(reason);
    setShowAccount(true);
  }, []);

  useEffect(() => {
    mapApi.current?.setLight(light);
  }, [light]);
  // Arriving in another country: the light follows its time of day.
  useEffect(() => {
    setLight(thaiLight(new Date(), cityTz ?? landById(landId).tz));
  }, [landId, cityTz]);

  const places = useMemo(() => (zone && list.status === 'ready' ? list.places : []), [zone, list]);
  const zoneRef = useRef<Zone | null>(null);

  // Picking a different zone resets the category to its first one and closes any open place.
  const focusZone = useCallback((z: Zone | null, tapped = false) => {
    if (z && tapped) mapApi.current?.focusZone(z);
    if (zoneRef.current?.id === z?.id) return;
    zoneRef.current = z;
    setZone(z);
    setCategory(z?.categories[0] ?? null);
    setPlace(null);
    mapApi.current?.showRoute(null);
  }, []);

  // Load places whenever the zone or category changes.
  useEffect(() => {
    if (!zone || !category) return;
    let cancelled = false;
    setList({ status: 'loading' });
    const load =
      category === 'medical-cannabis'
        ? getLicensedClinics(zone).then<ListState>((r) =>
            r.status === 'not-set-up'
              ? { status: 'clinics-not-set-up' }
              : r.status === 'error'
                ? { status: 'error', message: t('Could not load licensed clinics right now.') }
                : { status: 'ready', places: r.places },
          )
        : getZonePlaces(zone, category).then(
            (p): ListState => ({ status: 'ready', places: p }),
            (): ListState => ({ status: 'error', message: t('Could not load places right now. Check your connection and try again.') }),
          );
    load.then((s) => !cancelled && setList(s));
    return () => {
      cancelled = true;
    };
  }, [zone, category]);

  // Keep the map's dots in sync with the list and the selected place.
  useEffect(() => {
    mapApi.current?.showPlaces(places, place?.id);
  }, [places, place]);

  const visit = useCallback(
    (r: Region) => {
      focusZone(null);
      setRegion(null);
      setCityId(r.id);
      setLandId(landOf(r));
      setView('city');
      mapApi.current?.visitRegion(r);
    },
    [focusZone],
  );

  const backToCountry = useCallback(() => {
    focusZone(null);
    setView('country');
    mapApi.current?.showPlaces([]);
    mapApi.current?.showCountry(landId);
  }, [focusZone, landId]);

  const openCountry = useCallback((c: Country) => {
    setCountry(c);
    mapApi.current?.focusCountry(c.at);
  }, []);

  const enterCountry = useCallback((id: string) => {
    setCountry(null);
    setLandId(id);
    setView('country');
    mapApi.current?.showCountry(id);
  }, []);

  const backToWorld = useCallback(() => {
    focusZone(null);
    setRegion(null);
    setView('world');
    mapApi.current?.showPlaces([]);
    mapApi.current?.showWorld();
  }, [focusZone]);

  // Bottom bar 🌍: close whatever is open and fly back out to the globe.
  const goGlobe = useCallback(() => {
    setHubOpen(false);
    setContactOpen(false);
    setShowAccount(false);
    setProfileId(null);
    setSurprise(null);
    setPlansOpen(false);
    setEventsOpen(false);
    setPlace(null);
    setCountry(null);
    backToWorld();
  }, [backToWorld]);

  const selectPlace = useCallback((p: Place) => {
    setPlace(p);
    mapApi.current?.showRoute(null);
    mapApi.current?.focusPlace(p);
  }, []);

  const onPlaceClick = useCallback(
    (id: string) => {
      const p = places.find((x) => x.id === id);
      if (p) selectPlace(p);
    },
    [places, selectPlace],
  );

  // A shop / restaurant / gym tapped directly on the map.
  const onPoiClick = useCallback(
    (poi: MapPoi) => {
      lookupMapPoi(poi.name, poi.lng, poi.lat, poi.hints).then(
        (p) => p && selectPlace(p),
        () => undefined,
      );
    },
    [selectPlace],
  );

  // Keep an open plan up to date after joining / leaving.
  useEffect(() => {
    setOpenPlan((cur) => (cur ? (plans.find((p) => p.id === cur.id) ?? cur) : cur));
  }, [plans]);

  const upcoming = useMemo(() => plans.filter((p) => inWindow(p, 'upcoming')), [plans]);
  const cityPlans = useMemo(() => plans.filter((p) => (cityOfZone(p.zone_id)?.id ?? 'phuket') === cityId), [plans, cityId]);
  useEffect(() => {
    mapApi.current?.showPlans(upcoming);
  }, [upcoming]);

  const showPlan = useCallback(
    (p: Plan) => {
      const pc = cityOfZone(p.zone_id)?.id ?? 'phuket';
      if (view !== 'city' || pc !== cityId) {
        setView('city');
        setCityId(pc);
        setLandId(landOf(cityById(pc)));
        setRegion(null);
        setCountry(null);
      }
      setOpenPlan(p);
      setEventsOpen(false);
      setPlansOpen(true);
      const z = zoneById(p.zone_id);
      if (p.lng != null && p.lat != null) mapApi.current?.focusPlace({ lng: p.lng, lat: p.lat } as Place);
      else if (z) mapApi.current?.focusZone(z);
    },
    [view, cityId],
  );

  const onPlanClick = useCallback(
    (id: string) => {
      const p = plans.find((x) => x.id === id);
      if (p) showPlan(p);
    },
    [plans, showPlan],
  );

  const openPlanById = useCallback(
    (id: string) => {
      setProfileId(null);
      fetchPlan(id).then((p) => p && showPlan(p));
    },
    [showPlan],
  );

  // Shared links: ?profile=<id> opens someone's profile.
  useEffect(() => {
    const id = new URLSearchParams(window.location.search).get('profile');
    if (!id || !/^[0-9a-f-]{36}$/i.test(id)) return;
    setShowWelcome(false);
    setProfileId(id);
  }, []);

  // Shared links: ?plan=<id> opens that plan.
  useEffect(() => {
    const id = new URLSearchParams(window.location.search).get('plan');
    if (!id) return;
    fetchPlan(id).then((p) => {
      if (!p) return;
      setShowWelcome(false);
      window.setTimeout(() => showPlan(p), 600);
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps -- once, on start
  }, []);

  const makePlan = useCallback(() => {
    if (!userId) return needSignIn(t('Sign in to post a plan, so people know who they’re meeting.'));
    setPlanPreset(null);
    setPlanForm(true);
  }, [userId, needSignIn]);

  // Pop-up for the next big event (once per event), a few seconds after you enter Thailand.
  const inThailand = view !== 'world';
  useEffect(() => {
    if (showWelcome || !inThailand) return;
    // At most one pop-up a day, and never the same event twice.
    const today = localToday();
    try {
      if (localStorage.getItem(TOAST_DAY_KEY) === today) return;
    } catch {
      /* private mode */
    }
    // Only events in the country you're looking at.
    const next = announceable().find((e) => cityById(eventCityId(e))?.country === landId && !seenEvents().includes(e.id));
    if (!next) return;
    const timer = window.setTimeout(() => setToast(next), 2500);
    return () => {
      window.clearTimeout(timer);
      setToast(null);
    };
  }, [showWelcome, inThailand, landId]);

  const dismissToast = useCallback(() => {
    setToast((cur) => {
      if (cur) markEventSeen(cur.id);
      return null;
    });
  }, []);

  // Event pins on the city maps: what's on in the next 6 weeks.
  useEffect(() => {
    const timer = window.setTimeout(() => mapApi.current?.showEvents(upcomingEvents().filter((e) => !e.dateText && eventTiming(e).daysToStart <= 90)), 1500);
    return () => window.clearTimeout(timer);
  }, []);

  const goCity = useCallback(
    (id: string) => {
      if (view === 'city' && cityId === id) return;
      setCountry(null);
      const r = REGIONS.find((x) => x.id === id);
      setRegion(null);
      focusZone(null);
      setCityId(id);
      setLandId(landOf(cityById(id)));
      setView('city');
      if (r) mapApi.current?.visitRegion(r);
    },
    [view, cityId, focusZone],
  );

  const showEvent = useCallback(
    (e: SabaiEvent | null) => {
      goCity(e ? eventCityId(e) : cityId);
      setPlansOpen(false);
      setOpenPlan(null);
      setOpenEvent(e);
      setEventsOpen(true);
    },
    [goCity, cityId],
  );

  const eventOnMap = useCallback((e: SabaiEvent) => {
    const z = zoneById(e.town ?? '');
    const at = e.at ?? z?.center;
    if (at) mapApi.current?.flyTo(at, 13.4);
  }, []);

  const planForEvent = useCallback(
    (e: SabaiEvent) => {
      if (!userId) return needSignIn(t('Sign in to find people to go with.'));
      const start = eventTiming(e).live ? undefined : thaiInputToIso(`${e.start}T20:00`);
      setPlanPreset({ title: e.planTitle, townId: e.town, startIso: start });
      setPlanForm(true);
    },
    [userId, needSignIn],
  );

  const onPlanCreated = useCallback(
    async (id: string) => {
      setPlanForm(false);
      await refreshPlans();
      const p = await fetchPlan(id);
      if (p) showPlan(p);
    },
    [refreshPlans, showPlan],
  );

  const pickMood = useCallback(
    (m: Mood) => {
      const town = zoneById(m.town);
      if (!town) return;
      focusZone(town, true);
      setCategory(m.category);
    },
    [focusZone],
  );

  const [filters, setFiltersState] = useState<Filters>(loadFilters);
  const [filtersOpen, setFiltersOpen] = useState(false);
  const setFilters = useCallback((f: Filters) => {
    setFiltersState(f);
    saveFilters(f);
  }, []);
  const pickIdea = useCallback(
    (i: Idea) => {
      const z = zoneById(i.zone);
      if (!z) return;
      setFiltersOpen(false);
      focusZone(z, true);
      setCategory(i.category);
    },
    [focusZone],
  );

  const surpriseIdea = useCallback(
    (id: string, i: Idea) => {
      setSurprise(null);
      if (view === 'city' && cityId === id) return pickIdea(i);
      goCity(id);
      window.setTimeout(() => pickIdea(i), 2800);
    },
    [view, cityId, goCity, pickIdea],
  );

  const surprisePlace = useCallback(
    (id: string, p: Place) => {
      setSurprise(null);
      if (!(view === 'city' && cityId === id)) goCity(id);
      window.setTimeout(
        () => {
          setPlace(p);
          mapApi.current?.flyTo([p.lng, p.lat], 16);
        },
        view === 'city' && cityId === id ? 0 : 2800,
      );
    },
    [view, cityId, goCity],
  );

  const shareTrips = useCallback(
    (trips: Trip[]) => {
      if (!trips.length) return;
      if (!userId) return needSignIn(t('Sign in to send trips to your friends and groups.'));
      setShare(trips.length > 1 ? { body: pollMessage(trips), label: t('group vote') } : { body: tripMessage(trips[0]), label: t('surprise trip') });
      setSurprise(null);
      setHubTab('chats');
      setChatId(null);
      setHubOpen(true);
    },
    [userId, needSignIn],
  );

  const onRoute = useCallback((r: Route | null) => mapApi.current?.showRoute(r?.geometry ?? null), []);

  // Pinch / scroll navigation: zoom into a country or a city to open it, zoom back out to leave it.
  const onUserCamera = useCallback(
    (cam: UserCamera) => {
      const small = window.matchMedia('(max-width: 640px)').matches;
      const [lng, lat] = cam.center;
      const km = (a: [number, number]) => Math.hypot((a[0] - lng) * 111 * Math.cos((lat * Math.PI) / 180), (a[1] - lat) * 111);
      const liveRegions = (countryId?: string) => REGIONS.filter((r) => r.status === 'live' && r.camera && (!countryId || landOf(r) === countryId));
      /** The live city nearest the middle of the screen, if it's close enough to be "in" it. */
      const nearCity = (countryId?: string) => {
        let best: { r: Region; d: number } | null = null;
        for (const r of liveRegions(countryId)) {
          const d = km(r.camera!.center);
          if (!best || d < best.d) best = { r, d };
        }
        return best && best.d < 45 ? best.r : undefined;
      };
      if (view === 'world') {
        // Smallest live country whose box holds the middle of the screen.
        const live = LANDS.filter((l) => countryById(l.id)?.live && lng >= l.bounds[0][0] && lng <= l.bounds[1][0] && lat >= l.bounds[0][1] && lat <= l.bounds[1][1]);
        const area = (l: (typeof LANDS)[number]) => (l.bounds[1][0] - l.bounds[0][0]) * (l.bounds[1][1] - l.bounds[0][1]);
        const l = cam.countryId ? landById(cam.countryId) : live.sort((a, b) => area(a) - area(b))[0];
        if (!l) return;
        // Zoomed straight down onto a city from the globe: go right in.
        const c = cam.zoom >= 7.5 ? nearCity(l.id) : undefined;
        if (c) return goCity(c.id);
        if (cam.zoom >= (small ? 3.0 : 3.5)) enterCountry(l.id);
        return;
      }
      const l = landById(landId);
      const countryZoom = small ? l.phoneCamera.zoom : l.camera.zoom;
      if (view === 'country') {
        if (cam.zoom < countryZoom - 0.9) return backToWorld();
        const r = (cam.regionId ? REGIONS.find((x) => x.id === cam.regionId && x.status === 'live') : undefined) ?? nearCity(landId);
        if (r && landOf(r) === landId) {
          const need = Math.max(countryZoom + 1.4, (r.camera?.zoom ?? countryZoom + 4) - 3);
          if (cam.zoom >= need) goCity(r.id);
        }
        return;
      }
      if (view === 'city' && !zone && !place) {
        const arrived = cam.cityZoom ?? countryZoom + 4;
        if (cam.zoom < Math.max(countryZoom + 0.8, arrived - 2.4)) backToCountry();
      }
    },
    [view, landId, zone, place, enterCountry, backToWorld, goCity, backToCountry],
  );

  return (
    <>
    <div className="app app--nav">
      <SabaiMap
        ref={mapApi}
        view={view}
        onUserCamera={onUserCamera}
        cityId={cityId}
        countryId={landId}
        light={light}
        onRegionFocus={setRegion}
        onZoneFocus={focusZone}
        onPlaceClick={onPlaceClick}
        onPoiClick={onPoiClick}
        onPlanClick={onPlanClick}
        onCountryClick={(id) => {
          const c = countryById(id);
          if (!c) return;
          // From inside a country, a neighbour's flag takes you straight there.
          if (view !== 'world' && c.live) enterCountry(c.id);
          else openCountry(c);
        }}
        onEventClick={(id) => {
          // '' = several events at one spot: open the list.
          showEvent(EVENTS.find((x) => x.id === id) ?? null);
        }}
      />

      <header className="topbar">
        <div className="logo">
          Sabai<span>.</span>
        </div>
        <nav className="crumbs">
          {view === 'city' ? (
            <>
              <button className="crumb-btn" onClick={backToCountry}>
                ← <Flag emoji={land.flag} size={13} /> {land.id === 'uk' ? t('UK') : t(land.name)}
              </button>
              <span className="crumb-current">{city.name}</span>
            </>
          ) : view === 'country' ? (
            <>
              <button className="crumb-btn" onClick={backToWorld}>
                ← 🌍 {t('World')}
              </button>
              <span className="crumb-current"><Flag emoji={land.flag} size={13} /> {t(land.name)}</span>
            </>
          ) : (
            <span className="crumb-current">🌍 {t('World')}</span>
          )}
        </nav>
        <div className="topbar__actions">
          <a className="icon-btn icon-btn--tg" href={view !== 'world' && land.telegram ? land.telegram.url : TELEGRAM_URL} target="_blank" rel="noreferrer" aria-label={t('Sabai on Telegram')}>
            <TelegramIcon size={19} />
          </a>
          <button className="icon-btn icon-btn--help" onClick={() => setShowWelcome(true)} aria-label={t('How Sabai works')}>
            ?
          </button>
          {session ? (
            <button className="icon-btn icon-btn--me" onClick={() => setShowAccount(true)} aria-label={social.requestCount ? t('Your account ({n} requests)', { n: social.requestCount }) : t('Your account')}>
              <Avatar profile={profile} size={38} />
              {social.requestCount > 0 && <b className="icon-btn__badge">{social.requestCount > 9 ? '9+' : social.requestCount}</b>}
            </button>
          ) : (
            <button className="signin-btn" onClick={() => setShowAccount(true)} aria-label={t('Sign in')}>
              <span className="signin-btn__icon" aria-hidden>
                👤
              </span>
              <span className="signin-btn__text">{t('Sign in')}</span>
            </button>
          )}
        </div>
      </header>

      {view === 'city' && !zone && !place && !plansOpen && !eventsOpen && <MoodBar moods={city.moods} onPick={pickMood} onEvents={() => showEvent(null)} eventsLabel={`🎟️ ${soonCount ? t('Big events · {n} soon', { n: soonCount }) : t('Big events')}`} onFilters={() => setFiltersOpen((o) => !o)} filtersOn={filtersOpen} filterCount={filterCount(filters)} />}
      {view === 'city' && filtersOpen && !zone && !place && !plansOpen && !eventsOpen && (
        <FilterPanel
          city={city}
          filters={filters}
          onChange={setFilters}
          onPickIdea={pickIdea}
          onPickEvent={(e) => {
            setFiltersOpen(false);
            showEvent(e);
          }}
          onClose={() => setFiltersOpen(false)}
        />
      )}
      <button
        className={`light-btn ${view === 'city' && !zone && !place && !plansOpen && !eventsOpen ? 'light-btn--low' : ''}`}
        onClick={() => setLight((l) => ({ day: 'dusk', dusk: 'night', night: 'dawn', dawn: 'day' })[l] as LightPreset)}
        aria-label={t('Map lighting: {light}. Tap to change', { light: t({ day: 'Day', dusk: 'Dusk', night: 'Night', dawn: 'Dawn' }[light]) })}
        title={t('Change the light')}
      >
        {{ day: '☀️', dusk: '🌇', night: '🌙', dawn: '🌅' }[light]}
      </button>
      <LangPicker low={view === 'city' && !zone && !place && !plansOpen && !eventsOpen} />
      {!showWelcome && view === 'world' && !country && <WorldDeck onOpen={openCountry} />}
      {view === 'world' && country && <CountryCard key={country.id} country={country} onEnter={() => enterCountry(country.id)} onClose={() => setCountry(null)} />}
      {!showWelcome && view === 'country' && !region && <CountryDeck countryId={landId} onOpenRegion={setRegion} />}
      {!showWelcome && !surprise && ((view === 'world' && !country) || (view === 'country' && !region)) && (
        <button className={`surprise-fab ${view === 'country' ? 'surprise-fab--country' : ''}`} onClick={() => setSurprise(view === 'country' ? { country: landId } : {})}>
          <span className="surprise-fab__dice" aria-hidden>
            🎲
          </span>
          <span>
            <strong>{view === 'country' ? t('Surprise me in {country}', { country: t(land.name) }) : t('Surprise Travels')}</strong>
            <small>{view === 'country' ? t('A random city and a trip, planned for you') : t('A random trip anywhere, planned for you')}</small>
          </span>
        </button>
      )}
      {surprise && (
        <SurpriseSheet
          key={surprise.country ?? 'world'}
          country={surprise.country}
          onClose={() => setSurprise(null)}
          onGo={(id) => {
            setSurprise(null);
            goCity(id);
          }}
          onOpenIdea={surpriseIdea}
          onOpenPlace={surprisePlace}
          onShare={shareTrips}
        />
      )}
      {toast && !showWelcome && (
        <EventToast
          key={toast.id}
          event={toast}
          onOpen={() => {
            const e = toast;
            dismissToast();
            showEvent(e);
          }}
          onDismiss={dismissToast}
        />
      )}
      {view === 'city' && !zone && !place && !plansOpen && !eventsOpen && (
        <CityDeck city={city} plans={cityPlans} onOpenTown={(z) => focusZone(z, true)} onOpenPlans={() => setPlansOpen(true)} onMakePlan={makePlan} />
      )}
      {showWelcome && <Welcome onStart={closeWelcome} />}
      {showAccount && (
        <AccountSheet
          session={session}
          profile={profile}
          reason={signInReason}
          onProfile={setProfile}
          social={social}
          onOpenHub={(tab) => {
            setShowAccount(false);
            setHubTab(tab);
            setHubOpen(true);
          }}
          onOpenProfile={(id) => {
            setShowAccount(false);
            setProfileId(id);
          }}
          onClose={() => {
            setShowAccount(false);
            setSignInReason(null);
          }}
        />
      )}
      {profileId && (
        <ProfileSheet
          profileId={profileId}
          userId={userId}
          social={social}
          onClose={() => setProfileId(null)}
          onOpenPlan={openPlanById}
          onOpenChat={openChat}
          onOpenPost={setOpenPost}
          onNeedSignIn={needSignIn}
          onSaved={setProfile}
        />
      )}
      {hubOpen && (
        <SocialHub
          userId={userId}
          me={profile}
          social={social}
          tab={hubTab}
          onTab={setHubTab}
          chatId={chatId}
          onChat={setChatId}
          onOpenProfile={setProfileId}
          onNeedSignIn={needSignIn}
          share={share}
          onShared={() => setShare(null)}
          onOpenCity={(id) => {
            setHubOpen(false);
            setChatId(null);
            goCity(id);
          }}
          onClose={() => {
            setHubOpen(false);
            setChatId(null);
            setShare(null);
          }}
        />
      )}
      {openPost && (
        <div className="modal" role="dialog" aria-label={t('Photo')} onClick={() => setOpenPost(null)}>
          <div className="modal__card post-modal" onClick={(e) => e.stopPropagation()}>
            <button className="card__close" onClick={() => setOpenPost(null)} aria-label={t('Close')}>
              ×
            </button>
            <ul className="feed">
              <PostCard
                post={openPost}
                userId={userId}
                onOpenProfile={(id) => {
                  setOpenPost(null);
                  setProfileId(id);
                }}
                onNeedSignIn={needSignIn}
                onChange={(p) => setOpenPost(p)}
              />
            </ul>
          </div>
        </div>
      )}
      {planForm && userId && (
        <PlanForm
          city={city}
          zone={zone}
          place={place}
          preset={planPreset}
          onCreated={(id) => {
            setEventsOpen(false);
            setOpenEvent(null);
            onPlanCreated(id);
          }}
          onClose={() => setPlanForm(false)}
        />
      )}
      {view === 'city' && eventsOpen && (
        <EventsSheet
          city={city}
          selected={openEvent}
          onSelect={setOpenEvent}
          onShowOnMap={eventOnMap}
          onMakePlan={planForEvent}
          onClose={() => {
            setEventsOpen(false);
            setOpenEvent(null);
          }}
        />
      )}
      {view === 'city' && plansOpen && !eventsOpen && (
        <PlansSheet
          cityName={city.name}
          plans={cityPlans}
          status={plansStatus}
          userId={userId}
          selected={openPlan}
          onSelect={setOpenPlan}
          onMakePlan={makePlan}
          onChanged={refreshPlans}
          onNeedSignIn={() => needSignIn(t('Sign in to join plans and meet people.'))}
          onOpenProfile={setProfileId}
          onClose={() => {
            setPlansOpen(false);
            setOpenPlan(null);
          }}
        />
      )}

      {view === 'country' && region && <RegionCard region={region} onVisit={() => visit(region)} onClose={() => setRegion(null)} />}

      {view === 'city' && zone && category && !place && !plansOpen && !eventsOpen && (
        <ZonePanel
          zone={zone}
          category={category}
          list={list}
          onCategory={(c) => setCategory(c)}
          onSelectPlace={selectPlace}
          onFlyTo={() => mapApi.current?.focusZone(zone)}
          onOpenZone={(z) => focusZone(z, true)}
          onClose={() => focusZone(null)}
          plans={upcoming.filter((p) => p.zone_id === (zone.townId ?? zone.id))}
          onOpenPlan={showPlan}
          onMakePlan={makePlan}
        />
      )}
      {view === 'city' && place && !plansOpen && !eventsOpen && (
        <PlaceCard
          key={place.id}
          place={place}
          onBack={() => {
            setPlace(null);
            mapApi.current?.showRoute(null);
          }}
          onRoute={onRoute}
          plans={upcoming.filter((p) => p.place_id === place.id)}
          onOpenPlan={showPlan}
          onMakePlan={makePlan}
          userId={userId}
          onNeedSignIn={needSignIn}
          onOpenProfile={setProfileId}
        />
      )}
      {contactOpen && <ContactSheet current={view === 'world' ? undefined : landId} onClose={() => setContactOpen(false)} />}
    </div>
    {!showWelcome && (
      <BottomNav
        active={contactOpen ? 'contact' : hubOpen ? 'chats' : view === 'world' && !showAccount && !profileId ? 'globe' : null}
        chatBadge={social.badge}
        onGlobe={goGlobe}
        onChats={() => {
          setContactOpen(false);
          setShowAccount(false);
          setProfileId(null);
          setHubTab('chats');
          setChatId(null);
          setHubOpen(true);
        }}
        onContact={() => {
          setHubOpen(false);
          setShowAccount(false);
          setContactOpen((o) => !o);
        }}
      />
    )}
    </>
  );
}
