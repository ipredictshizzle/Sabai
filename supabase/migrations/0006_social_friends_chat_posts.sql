-- Sabai social: usernames + friend codes, friends (requests, accept/decline/reply), blocks,
-- chats (friends' DMs, group chats, a public chat per country) and photo posts with likes.
-- Helper functions live in the "private" schema, which the Data API doesn't expose.

create schema if not exists private;
grant usage on schema private to authenticated;

-------------------------------------------------------------------------------
-- Usernames and friend codes (the app no longer shows Instagram; the column is dropped in a later migration)
-------------------------------------------------------------------------------
create or replace function private.new_friend_code()
returns text
language sql
volatile
set search_path = ''
as $$
  select string_agg(substr('ABCDEFGHJKLMNPQRSTUVWXYZ23456789', (floor(random() * 32) + 1)::int, 1), '')
  from generate_series(1, 8);
$$;

alter table public.profiles
  add column username text unique check (username ~ '^[a-z0-9_]{3,20}$'),
  add column friend_code text unique;
update public.profiles set friend_code = private.new_friend_code() where friend_code is null;
alter table public.profiles alter column friend_code set default private.new_friend_code();
alter table public.profiles alter column friend_code set not null;

-- Everyone can see public profile fields, but friend codes stay private to their owner.
revoke select on public.profiles from anon, authenticated;
grant select (id, display_name, avatar_url, bio, created_at, home_country, here_until, instagram, username) on public.profiles to anon, authenticated;
grant update (username) on public.profiles to authenticated;

create or replace function public.my_friend_code()
returns text
language sql
stable
security definer
set search_path = ''
as $$
  select friend_code from public.profiles where id = (select auth.uid());
$$;

create or replace function public.find_by_friend_code(code text)
returns uuid
language sql
stable
security definer
set search_path = ''
as $$
  select id from public.profiles
  where (select auth.uid()) is not null and friend_code = upper(replace(btrim(code), ' ', ''));
$$;

revoke execute on function public.my_friend_code() from public, anon;
revoke execute on function public.find_by_friend_code(text) from public, anon;
grant execute on function public.my_friend_code() to authenticated;
grant execute on function public.find_by_friend_code(text) to authenticated;

-------------------------------------------------------------------------------
-- Blocks
-------------------------------------------------------------------------------
create table public.blocks (
  blocker_id uuid not null default auth.uid() references public.profiles (id) on delete cascade,
  blocked_id uuid not null references public.profiles (id) on delete cascade,
  created_at timestamptz not null default now(),
  primary key (blocker_id, blocked_id),
  check (blocker_id <> blocked_id)
);
create index blocks_blocked_idx on public.blocks (blocked_id);
alter table public.blocks enable row level security;
create policy "See your own blocks" on public.blocks for select to authenticated using ((select auth.uid()) = blocker_id);
create policy "Block people" on public.blocks for insert to authenticated with check ((select auth.uid()) = blocker_id);
create policy "Unblock people" on public.blocks for delete to authenticated using ((select auth.uid()) = blocker_id);
grant select, insert, delete on public.blocks to authenticated;

create or replace function private.blocked_between(a uuid, b uuid)
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select exists (
    select 1 from public.blocks
    where (blocker_id = a and blocked_id = b) or (blocker_id = b and blocked_id = a)
  );
$$;

-------------------------------------------------------------------------------
-- Friends: one row per pair. pending → accepted / declined. Either side can delete (unfriend / cancel).
-------------------------------------------------------------------------------
create table public.friend_requests (
  id uuid primary key default gen_random_uuid(),
  from_id uuid not null default auth.uid() references public.profiles (id) on delete cascade,
  to_id uuid not null references public.profiles (id) on delete cascade,
  status text not null default 'pending' check (status in ('pending', 'accepted', 'declined')),
  message text check (char_length(message) <= 200),
  reply text check (char_length(reply) <= 200),
  created_at timestamptz not null default now(),
  responded_at timestamptz,
  check (from_id <> to_id)
);
create unique index friend_requests_pair_idx on public.friend_requests (least(from_id, to_id), greatest(from_id, to_id));
create index friend_requests_from_idx on public.friend_requests (from_id);
create index friend_requests_to_idx on public.friend_requests (to_id);
alter table public.friend_requests enable row level security;

create policy "See your friend requests" on public.friend_requests for select to authenticated
  using ((select auth.uid()) in (from_id, to_id));
create policy "Send friend requests" on public.friend_requests for insert to authenticated
  with check (
    (select auth.uid()) = from_id and status = 'pending' and reply is null and responded_at is null
    and not private.blocked_between(from_id, to_id)
  );
create policy "Answer requests sent to you" on public.friend_requests for update to authenticated
  using ((select auth.uid()) = to_id) with check ((select auth.uid()) = to_id);
create policy "Cancel requests or unfriend" on public.friend_requests for delete to authenticated
  using ((select auth.uid()) in (from_id, to_id));

grant select, insert, delete on public.friend_requests to authenticated;
grant update (status, reply, responded_at) on public.friend_requests to authenticated;

create or replace function private.are_friends(a uuid, b uuid)
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select exists (
    select 1 from public.friend_requests
    where status = 'accepted' and least(from_id, to_id) = least(a, b) and greatest(from_id, to_id) = greatest(a, b)
  );
$$;

-------------------------------------------------------------------------------
-- Chats
-------------------------------------------------------------------------------
create table public.conversations (
  id uuid primary key default gen_random_uuid(),
  kind text not null check (kind in ('dm', 'group', 'country')),
  country_id text unique check (country_id ~ '^[a-z]{2,20}$'),
  title text check (char_length(title) between 1 and 60),
  created_by uuid references public.profiles (id) on delete set null,
  created_at timestamptz not null default now(),
  last_message_at timestamptz not null default now(),
  check ((kind = 'country') = (country_id is not null))
);
create index conversations_created_by_idx on public.conversations (created_by);

create table public.conversation_members (
  conversation_id uuid not null references public.conversations (id) on delete cascade,
  user_id uuid not null references public.profiles (id) on delete cascade,
  joined_at timestamptz not null default now(),
  last_read_at timestamptz not null default now(),
  primary key (conversation_id, user_id)
);
create index conversation_members_user_idx on public.conversation_members (user_id);

create table public.messages (
  id bigint generated always as identity primary key,
  conversation_id uuid not null references public.conversations (id) on delete cascade,
  sender_id uuid not null default auth.uid() references public.profiles (id) on delete cascade,
  body text not null check (char_length(btrim(body)) between 1 and 1000),
  created_at timestamptz not null default now()
);
create index messages_conversation_idx on public.messages (conversation_id, id desc);
create index messages_sender_idx on public.messages (sender_id);

alter table public.conversations enable row level security;
alter table public.conversation_members enable row level security;
alter table public.messages enable row level security;

create or replace function private.is_member(conv uuid)
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select exists (select 1 from public.conversation_members where conversation_id = conv and user_id = (select auth.uid()));
$$;

create or replace function private.can_read(conv uuid)
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select exists (select 1 from public.conversations where id = conv and kind = 'country')
    or exists (select 1 from public.conversation_members where conversation_id = conv and user_id = (select auth.uid()));
$$;

-- Country chats: anyone signed in. Groups: members. DMs: members who are still friends and haven't blocked each other.
create or replace function private.can_post(conv uuid)
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select case c.kind
    when 'country' then true
    when 'group' then exists (select 1 from public.conversation_members m where m.conversation_id = conv and m.user_id = (select auth.uid()))
    when 'dm' then exists (
      select 1 from public.conversation_members me
      join public.conversation_members other on other.conversation_id = me.conversation_id and other.user_id <> me.user_id
      where me.conversation_id = conv and me.user_id = (select auth.uid())
        and private.are_friends(me.user_id, other.user_id)
        and not private.blocked_between(me.user_id, other.user_id)
    )
    else false
  end
  from public.conversations c where c.id = conv;
$$;

grant execute on function private.blocked_between(uuid, uuid), private.are_friends(uuid, uuid), private.is_member(uuid), private.can_read(uuid), private.can_post(uuid) to authenticated;

create policy "See country chats and your chats" on public.conversations for select to authenticated
  using (kind = 'country' or private.is_member(id));
create policy "See who is in your chats" on public.conversation_members for select to authenticated
  using (private.is_member(conversation_id));
create policy "Mark your chats as read" on public.conversation_members for update to authenticated
  using ((select auth.uid()) = user_id) with check ((select auth.uid()) = user_id);
create policy "Leave a chat" on public.conversation_members for delete to authenticated
  using ((select auth.uid()) = user_id);
create policy "Read messages in chats you can see" on public.messages for select to authenticated
  using (private.can_read(conversation_id));
create policy "Send messages" on public.messages for insert to authenticated
  with check ((select auth.uid()) = sender_id and private.can_post(conversation_id));
create policy "Delete your own messages" on public.messages for delete to authenticated
  using ((select auth.uid()) = sender_id);

grant select on public.conversations, public.conversation_members, public.messages to authenticated;
grant update (last_read_at) on public.conversation_members to authenticated;
grant delete on public.conversation_members to authenticated;
grant insert (conversation_id, body) on public.messages to authenticated;
grant delete on public.messages to authenticated;

-- Keep "last message" time up to date for the chat list.
create or replace function private.touch_conversation()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
begin
  update public.conversations set last_message_at = new.created_at where id = new.conversation_id;
  update public.conversation_members set last_read_at = new.created_at
    where conversation_id = new.conversation_id and user_id = new.sender_id;
  return new;
end;
$$;
create trigger messages_touch_conversation after insert on public.messages
  for each row execute function private.touch_conversation();

-- Start (or reopen) a private chat with a friend.
create or replace function public.start_dm(other uuid)
returns uuid
language plpgsql
security definer
set search_path = ''
as $$
declare
  me uuid := (select auth.uid());
  conv uuid;
begin
  if me is null then raise exception 'Sign in first'; end if;
  if not private.are_friends(me, other) then raise exception 'You can only message friends'; end if;
  if private.blocked_between(me, other) then raise exception 'You can only message friends'; end if;
  select c.id into conv
  from public.conversations c
  join public.conversation_members a on a.conversation_id = c.id and a.user_id = me
  join public.conversation_members b on b.conversation_id = c.id and b.user_id = other
  where c.kind = 'dm'
  limit 1;
  if conv is null then
    insert into public.conversations (kind, created_by) values ('dm', me) returning id into conv;
    insert into public.conversation_members (conversation_id, user_id) values (conv, me), (conv, other);
  end if;
  return conv;
end;
$$;

-- Make a group chat with some of your friends.
create or replace function public.create_group(group_title text, member_ids uuid[])
returns uuid
language plpgsql
security definer
set search_path = ''
as $$
declare
  me uuid := (select auth.uid());
  conv uuid;
  m uuid;
begin
  if me is null then raise exception 'Sign in first'; end if;
  if coalesce(array_length(member_ids, 1), 0) < 1 or array_length(member_ids, 1) > 49 then
    raise exception 'Pick between 1 and 49 friends';
  end if;
  foreach m in array member_ids loop
    if m = me or not private.are_friends(me, m) then raise exception 'You can only add friends to a group'; end if;
  end loop;
  insert into public.conversations (kind, title, created_by) values ('group', left(btrim(group_title), 60), me) returning id into conv;
  insert into public.conversation_members (conversation_id, user_id)
    select conv, u from (select me as u union select unnest(member_ids)) s;
  return conv;
end;
$$;

-- Add more friends to a group you're in.
create or replace function public.add_to_group(conv uuid, member_ids uuid[])
returns void
language plpgsql
security definer
set search_path = ''
as $$
declare
  me uuid := (select auth.uid());
  m uuid;
begin
  if not exists (select 1 from public.conversations c join public.conversation_members cm on cm.conversation_id = c.id
                 where c.id = conv and c.kind = 'group' and cm.user_id = me) then
    raise exception 'You are not in this group';
  end if;
  foreach m in array member_ids loop
    if not private.are_friends(me, m) then raise exception 'You can only add friends to a group'; end if;
  end loop;
  insert into public.conversation_members (conversation_id, user_id)
    select conv, unnest(member_ids) on conflict do nothing;
end;
$$;

-- The public chat for a country (made the first time someone opens it).
create or replace function public.country_chat(country text)
returns uuid
language plpgsql
security definer
set search_path = ''
as $$
declare
  conv uuid;
begin
  if (select auth.uid()) is null then raise exception 'Sign in first'; end if;
  if country !~ '^[a-z]{2,20}$' then raise exception 'Unknown country'; end if;
  select id into conv from public.conversations where country_id = country;
  if conv is null then
    insert into public.conversations (kind, country_id) values ('country', country)
      on conflict (country_id) do nothing returning id into conv;
    if conv is null then select id into conv from public.conversations where country_id = country; end if;
  end if;
  return conv;
end;
$$;

-- Your chat list with the latest message and whether there's anything unread.
create or replace function public.my_chats()
returns table (
  id uuid, kind text, title text, last_message_at timestamptz, last_read_at timestamptz,
  last_body text, last_sender uuid, members jsonb
)
language sql
stable
security invoker
set search_path = ''
as $$
  select c.id, c.kind, c.title, c.last_message_at, me.last_read_at,
         lm.body, lm.sender_id,
         (select jsonb_agg(jsonb_build_object('id', p.id, 'display_name', p.display_name, 'avatar_url', p.avatar_url, 'username', p.username))
            from public.conversation_members cm join public.profiles p on p.id = cm.user_id
            where cm.conversation_id = c.id)
  from public.conversation_members me
  join public.conversations c on c.id = me.conversation_id
  left join lateral (
    select m.body, m.sender_id from public.messages m where m.conversation_id = c.id order by m.id desc limit 1
  ) lm on true
  where me.user_id = (select auth.uid())
  order by c.last_message_at desc;
$$;

revoke execute on function public.start_dm(uuid), public.create_group(text, uuid[]), public.add_to_group(uuid, uuid[]), public.country_chat(text), public.my_chats() from public, anon;
grant execute on function public.start_dm(uuid), public.create_group(text, uuid[]), public.add_to_group(uuid, uuid[]), public.country_chat(text), public.my_chats() to authenticated;
revoke execute on function private.new_friend_code(), private.touch_conversation() from public, anon, authenticated;

alter publication supabase_realtime add table public.messages;

-------------------------------------------------------------------------------
-- Photo posts and likes
-------------------------------------------------------------------------------
create table public.posts (
  id uuid primary key default gen_random_uuid(),
  author_id uuid not null default auth.uid() references public.profiles (id) on delete cascade,
  image_url text not null check (image_url like 'https://vwjzemzvepteykmdaxeu.supabase.co/storage/v1/object/public/posts/%'),
  caption text check (char_length(caption) <= 500),
  country_id text not null default 'thailand' check (country_id ~ '^[a-z]{2,20}$'),
  zone_id text,
  created_at timestamptz not null default now()
);
create index posts_created_idx on public.posts (created_at desc);
create index posts_author_idx on public.posts (author_id);
alter table public.posts enable row level security;
create policy "Photos are public" on public.posts for select to anon, authenticated using (true);
create policy "Post your own photos" on public.posts for insert to authenticated with check ((select auth.uid()) = author_id);
create policy "Delete your own photos" on public.posts for delete to authenticated using ((select auth.uid()) = author_id);
grant select on public.posts to anon, authenticated;
grant insert (image_url, caption, country_id, zone_id) on public.posts to authenticated;
grant delete on public.posts to authenticated;

create table public.post_likes (
  post_id uuid not null references public.posts (id) on delete cascade,
  user_id uuid not null default auth.uid() references public.profiles (id) on delete cascade,
  created_at timestamptz not null default now(),
  primary key (post_id, user_id)
);
create index post_likes_user_idx on public.post_likes (user_id);
alter table public.post_likes enable row level security;
create policy "Likes are public" on public.post_likes for select to anon, authenticated using (true);
create policy "Like photos" on public.post_likes for insert to authenticated with check ((select auth.uid()) = user_id);
create policy "Unlike photos" on public.post_likes for delete to authenticated using ((select auth.uid()) = user_id);
grant select on public.post_likes to anon, authenticated;
grant insert (post_id) on public.post_likes to authenticated;
grant delete on public.post_likes to authenticated;

-- Photo files: public to view; each person writes only inside their own folder (<user id>/...).
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('posts', 'posts', true, 6291456, array['image/jpeg', 'image/png', 'image/webp'])
on conflict (id) do nothing;

create policy "Users upload their own post photos" on storage.objects for insert to authenticated
  with check (bucket_id = 'posts' and (storage.foldername(name))[1] = (select auth.uid())::text);
create policy "Users see their own post photo files" on storage.objects for select to authenticated
  using (bucket_id = 'posts' and (storage.foldername(name))[1] = (select auth.uid())::text);
create policy "Users delete their own post photos" on storage.objects for delete to authenticated
  using (bucket_id = 'posts' and (storage.foldername(name))[1] = (select auth.uid())::text);
