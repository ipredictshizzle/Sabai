-- Sabai: licensed medical cannabis clinics.
-- Every row must be checked by a person against Thailand's official DTAM
-- Medical Cannabis GIS map (or the Mor Prom app) before is_published is set to true.
-- The app only shows rows that are published AND whose licence has not expired.

create table if not exists public.licensed_cannabis_clinics (
  id uuid primary key default gen_random_uuid(),
  zone_id text not null,                        -- e.g. 'boat-avenue', 'patong' (src/data/phuketZones.ts)
  name text not null,
  lat double precision not null,
  lng double precision not null,
  address text,
  phone text,
  website text,
  dtam_establishment_code text not null,        -- 8-digit code shown on the DTAM map / licence sticker
  licence_expires date not null,
  verified_at timestamptz not null default now(),
  verified_by text not null,                    -- who checked it
  verification_source text not null default 'DTAM Medical Cannabis GIS map',
  is_published boolean not null default false,
  created_at timestamptz not null default now()
);

create index if not exists licensed_cannabis_clinics_zone_idx on public.licensed_cannabis_clinics (zone_id);

alter table public.licensed_cannabis_clinics enable row level security;

-- Anyone can read published, unexpired clinics. Nobody can write through the public key;
-- add rows in the Supabase dashboard (Table Editor) after checking the official map.
drop policy if exists "Published licensed clinics are public" on public.licensed_cannabis_clinics;
create policy "Published licensed clinics are public"
  on public.licensed_cannabis_clinics for select
  to anon, authenticated
  using (is_published and licence_expires >= current_date);
