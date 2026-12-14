# Sabai

Explore Thailand in 3D and find things to do, and people to do them with.
Phuket is live first; Bangkok, Pattaya, Koh Samui, Krabi and Chiang Mai are marked "Coming soon".

## Run it

```bash
npm install
cp .env.example .env.local   # then fill in your Mapbox + Supabase keys
npm run dev                   # http://localhost:5173
```

## What's built (Phase 0–1)

- 3D globe map of Thailand (Mapbox Standard style, 3D terrain and buildings): zoom, rotate, tilt
- Featured regions highlighted; hover or tap shows a card with rotating landmark photos
- Phuket: "Do you want to visit Phuket?" → camera flies in
- Other regions show "Coming soon"
- Phuket zones (Bang Tao, Boat Avenue, Patong, Old Town, Fitness Street, Kata & Karon, Big Buddha, Wat Chalong, Rawai, Promthep)
  with preview panels; smaller spots appear when you zoom in
- Supabase client configured (`src/lib/supabase.ts`)
- Works on phones (cards become bottom sheets)

## Project layout

- `src/components/SabaiMap.tsx`: the map, layers, pins and camera moves
- `src/components/RegionCard.tsx`: region card ("Visit Phuket?" / "Coming soon")
- `src/components/ZonePanel.tsx`: Phuket zone preview
- `src/data/regions.ts`: regions, cameras, photo sources
- `src/data/phuketZones.ts`: Phuket zones and sample places
- `public/data/thailand-provinces.geojson`: province outlines (from github.com/apisit/thailand.json)

## Notes

- Zone sample places are placeholders until real listings arrive (Phase 2).
- Cannabis: only government-licensed medical clinics will be listed, verified against the official licence checker.
- Photos are loaded live from Wikipedia/Wikimedia Commons.
