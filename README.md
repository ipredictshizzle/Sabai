# Sabai

Explore Thailand in 3D and find things to do, and people to do them with.
Live countries: Thailand (Phuket, Koh Samui, Bangkok, Pattaya, Chiang Mai, Krabi), the UK and Poland, with the Netherlands, Spain, the UAE and the USA being added. Each country's camera, time zone, currency, budget bands and category labels live in `src/data/lands.ts`; cities outside Thailand live in `src/data/countries/<country>.ts` and are listed in `src/data/countries/live.ts`. Thai cities: Each city is defined in `src/data/cities.ts` (towns and spots in `src/data/cities/`, filter ideas in `src/data/cityIdeas.ts`), so adding a city means adding a data file.

## Run it

```bash
npm install
cp .env.example .env.local   # then fill in your Mapbox + Supabase keys
npm run dev                   # http://localhost:5173
```

## What's built

### Phase 3 (started): accounts and Telegram
- Sign in with an email link (no password) or Google (shown once Google is enabled in Supabase → Authentication → Providers)
- Profiles (`profiles` table, created automatically on sign-up) with an editable display name
- Telegram community / contact (https://t.me/sabaiparadise) in the top bar, welcome screen, every area panel, every place card and the account sheet. The link lives in `src/config/contact.ts`.
- New "Bike & car rental" category
- "Who's going" plans: post a plan at a place or town and time, others join (max people optional), share to Telegram/WhatsApp, `?plan=<id>` links open a plan
- Profiles: tap anyone going to a plan to see their photo, where they're from, how long they're in Phuket, bio, @username and plans. Edit yours from the 👤 menu (photo upload to the Supabase `avatars` bucket). `?profile=<id>` links open a profile.
- Sabai social (💬 at the top): friends (add by @username or friend code, requests with accept / decline / reply, block), private DMs between friends, group chats, a public chat per country, and a photo feed with likes. Tables and policies are in `supabase/migrations/0006_social_friends_chat_posts.sql`; chat uses Supabase Realtime.
- Telegram QR card (`TelegramJoin`) in the social hub, profile editor and account menu, linking to @sabaiparadise.
- ☰ Filters on each city map: what you want to do + a budget, showing things to do with typical prices (`src/data/ideas.ts`) that open the right town and category.
- Globe country cards show photos of each country's top places (Wikipedia images).
- Tonight / This weekend / All upcoming feed, 🔥 plan pins on the map, plans shown on towns and places
- Big events & Thai festivals: emoji pop-up (max one a day), events list and pages, emoji pins on the map. Edit `src/data/events.ts` to add or update events.
- Map page: mood buttons, town photo cards, map light follows Phuket's time of day

### Phase 2: real Phuket places
- Tap an area → tabs per category (food, nightlife, fitness, temples, viewpoints, beaches, activities)
- Live places from Mapbox place search: open/closed now (Thai time), weekly hours, address, phone, website
- Place card → "Route from me" draws the road route on the map with time and distance, plus "Open in Google Maps"
- Licensed medical cannabis: only clinics a person has checked on Thailand's official DTAM map
  (table `licensed_cannabis_clinics`, see `supabase/migrations/`). Nothing from general search is shown in this category.

### Phase 0–1

- Globe start page: a slowly spinning 3D globe with flag pins and quick facts per country (most visited, must-see, best time, money, language). Thailand is live and highlighted; the rest of the world is greyed out as "Coming soon". Edit `src/data/countries.ts` to change countries or facts.
- "Explore Thailand" flies smoothly into the 3D map of Thailand (Mapbox Standard style, 3D terrain and buildings): zoom, rotate, tilt
- Featured regions highlighted; hover or tap shows a card with rotating landmark photos
- Phuket: "Do you want to visit Phuket?" → camera flies in
- Other regions show "Coming soon"
- Phuket areas (Bang Tao, Boat Avenue, Patong, Old Town, Fitness Street, Kata & Karon, Big Buddha, Wat Chalong, Rawai, Promthep);
  smaller spots appear when you zoom in
- Supabase client configured (`src/lib/supabase.ts`)
- Works on phones (cards become bottom sheets)

## Project layout

- `src/components/SabaiMap.tsx`: the map, layers, pins and camera moves
- `src/components/CountryCard.tsx`: country quick-facts card and the country tiles on the globe
- `src/components/RegionCard.tsx`: region card ("Visit Phuket?" / "Coming soon")
- `src/components/ZonePanel.tsx`: Phuket zone preview
- `src/data/regions.ts`: regions, cameras, photo sources
- `src/data/phuketZones.ts`: Phuket areas and their categories
- `src/lib/places.ts`, `hours.ts`, `directions.ts`, `cannabis.ts`: live places, opening hours, routes, licensed clinics
- `public/data/thailand-provinces.geojson`: province outlines (from github.com/apisit/thailand.json)

## Deploy (GitHub Pages)

The live site is the `gh-pages` branch. To publish a new version:

```bash
BASE_PATH=/Sabai/ npx vite build --outDir /tmp/sabai-site
# then commit the contents of /tmp/sabai-site to the gh-pages branch
```

## Notes

- Mapbox and Supabase keys in `.env.local` are browser-safe public keys; restrict the Mapbox token to the site URL in the Mapbox account.
- Region photos are loaded live from Wikipedia/Wikimedia Commons.
- Supabase Auth → URL Configuration: Site URL must be `https://ipredictshizzle.github.io/Sabai/` so sign-in links come back to the app.
- Reviews, ratings, "Who's going" plans and the "Tonight / This weekend" feed need sign-in (next phase).
