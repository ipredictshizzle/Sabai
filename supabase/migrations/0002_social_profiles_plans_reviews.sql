-- Sabai social layer: profiles, plans ("Who's going"), plan attendees, reviews.
-- Everyone can read; signed-in users can only create/change their own rows.

-- Profiles: one per signed-in user, created automatically at sign-up.
create table public.profiles (
  id uuid primary key references auth.users (id) on delete cascade,
  display_name text not null check (char_length(display_name) between 1 and 40),
  avatar_url text,
  bio text check (char_length(bio) <= 300),
  created_at timestamptz not null default now()
);
alter table public.profiles enable row level security;

create policy "Profiles are public" on public.profiles
  for select to anon, authenticated using (true);
create policy "Users update their own profile" on public.profiles
  for update to authenticated
  using ((select auth.uid()) = id) with check ((select auth.uid()) = id);

create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
begin
  insert into public.profiles (id, display_name, avatar_url)
  values (
    new.id,
    left(coalesce(nullif(new.raw_user_meta_data ->> 'full_name', ''), nullif(new.raw_user_meta_data ->> 'name', ''), split_part(new.email, '@', 1), 'Traveller'), 40),
    new.raw_user_meta_data ->> 'avatar_url'
  );
  return new;
end;
$$;

create trigger on_auth_user_created
  after insert on auth.users
  for each row execute function public.handle_new_user();

-- Plans ("Who's going"): someone posts a plan at a place and time; others join.
create table public.plans (
  id uuid primary key default gen_random_uuid(),
  created_by uuid not null default auth.uid() references public.profiles (id) on delete cascade,
  title text not null check (char_length(title) between 3 and 80),
  details text check (char_length(details) <= 500),
  zone_id text not null,
  category text,
  place_id text,
  place_name text,
  lat double precision,
  lng double precision,
  starts_at timestamptz not null,
  max_people int check (max_people between 2 and 100),
  created_at timestamptz not null default now()
);
create index plans_starts_at_idx on public.plans (starts_at);
create index plans_zone_starts_idx on public.plans (zone_id, starts_at);
create index plans_created_by_idx on public.plans (created_by);
alter table public.plans enable row level security;

create policy "Plans are public" on public.plans
  for select to anon, authenticated using (true);
create policy "Signed-in users create plans" on public.plans
  for insert to authenticated with check ((select auth.uid()) = created_by);
create policy "Owners update their plans" on public.plans
  for update to authenticated
  using ((select auth.uid()) = created_by) with check ((select auth.uid()) = created_by);
create policy "Owners delete their plans" on public.plans
  for delete to authenticated using ((select auth.uid()) = created_by);

create table public.plan_attendees (
  plan_id uuid not null references public.plans (id) on delete cascade,
  user_id uuid not null default auth.uid() references public.profiles (id) on delete cascade,
  joined_at timestamptz not null default now(),
  primary key (plan_id, user_id)
);
create index plan_attendees_user_idx on public.plan_attendees (user_id);
alter table public.plan_attendees enable row level security;

create policy "Attendees are public" on public.plan_attendees
  for select to anon, authenticated using (true);
create policy "Users join plans as themselves" on public.plan_attendees
  for insert to authenticated with check ((select auth.uid()) = user_id);
create policy "Users leave plans" on public.plan_attendees
  for delete to authenticated using ((select auth.uid()) = user_id);

-- Reviews: one per user per place (place_id = Mapbox id or Sabai id).
create table public.reviews (
  id uuid primary key default gen_random_uuid(),
  place_id text not null,
  place_name text not null,
  user_id uuid not null default auth.uid() references public.profiles (id) on delete cascade,
  rating smallint not null check (rating between 1 and 5),
  body text check (char_length(body) <= 1000),
  created_at timestamptz not null default now(),
  unique (place_id, user_id)
);
create index reviews_user_idx on public.reviews (user_id);
alter table public.reviews enable row level security;

create policy "Reviews are public" on public.reviews
  for select to anon, authenticated using (true);
create policy "Users write their own reviews" on public.reviews
  for insert to authenticated with check ((select auth.uid()) = user_id);
create policy "Users edit their own reviews" on public.reviews
  for update to authenticated
  using ((select auth.uid()) = user_id) with check ((select auth.uid()) = user_id);
create policy "Users delete their own reviews" on public.reviews
  for delete to authenticated using ((select auth.uid()) = user_id);
