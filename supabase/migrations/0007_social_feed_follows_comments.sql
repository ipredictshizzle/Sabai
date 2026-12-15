-- Sabai social feed: public/private profiles, follows (with requests for private accounts),
-- text + photo posts with public / followers-only visibility, comments, and DMs/groups
-- between friends OR people who follow each other. Friend requests and follows go out over
-- realtime so requests show up straight away.

-------------------------------------------------------------------------------
-- Private profiles
-------------------------------------------------------------------------------
alter table public.profiles add column if not exists is_private boolean not null default false;
grant update (is_private) on public.profiles to authenticated;
-- Post visibility rules run inside row-level policies for signed-out visitors too.
grant usage on schema private to anon;

-------------------------------------------------------------------------------
-- Follows: public account → accepted straight away; private account → pending until they accept.
-------------------------------------------------------------------------------
create table public.follows (
  follower_id uuid not null default auth.uid() references public.profiles (id) on delete cascade,
  followee_id uuid not null references public.profiles (id) on delete cascade,
  status text not null default 'pending' check (status in ('pending', 'accepted')),
  created_at timestamptz not null default now(),
  primary key (follower_id, followee_id),
  check (follower_id <> followee_id)
);
create index follows_followee_idx on public.follows (followee_id, status);
alter table public.follows enable row level security;

create or replace function private.follow_status()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
begin
  if private.blocked_between(new.follower_id, new.followee_id) then
    raise exception 'You can’t follow this person';
  end if;
  new.status := case when (select p.is_private from public.profiles p where p.id = new.followee_id) then 'pending' else 'accepted' end;
  new.created_at := now();
  return new;
end;
$$;
revoke execute on function private.follow_status() from public, anon, authenticated;
create trigger follows_set_status before insert on public.follows for each row execute function private.follow_status();

create policy "See your follows and followers" on public.follows for select to authenticated
  using ((select auth.uid()) = follower_id or (select auth.uid()) = followee_id);
create policy "Follow people" on public.follows for insert to authenticated
  with check ((select auth.uid()) = follower_id);
create policy "Accept follow requests" on public.follows for update to authenticated
  using ((select auth.uid()) = followee_id) with check ((select auth.uid()) = followee_id and status = 'accepted');
create policy "Unfollow or remove followers" on public.follows for delete to authenticated
  using ((select auth.uid()) = follower_id or (select auth.uid()) = followee_id);
grant select, delete on public.follows to authenticated;
grant insert (followee_id) on public.follows to authenticated;
grant update (status) on public.follows to authenticated;

create or replace function private.follows_accepted(a uuid, b uuid)
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select exists (select 1 from public.follows where follower_id = a and followee_id = b and status = 'accepted');
$$;

-- Friends, or people who follow each other, can message and add each other to groups.
create or replace function private.can_message(a uuid, b uuid)
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select not private.blocked_between(a, b)
    and (private.are_friends(a, b) or (private.follows_accepted(a, b) and private.follows_accepted(b, a)));
$$;

-- Can the signed-in viewer see this author's posts at all?
create or replace function private.can_see_author(author uuid)
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select author = (select auth.uid())
    or (
      not private.blocked_between(author, (select auth.uid()))
      and (
        not coalesce((select p.is_private from public.profiles p where p.id = author), false)
        or private.follows_accepted((select auth.uid()), author)
        or private.are_friends((select auth.uid()), author)
      )
    );
$$;

grant execute on function private.follows_accepted(uuid, uuid), private.can_message(uuid, uuid), private.can_see_author(uuid) to authenticated, anon;

-------------------------------------------------------------------------------
-- Posts: text and/or photo, public or followers-only
-------------------------------------------------------------------------------
alter table public.posts alter column image_url drop not null;
alter table public.posts add column if not exists visibility text not null default 'public' check (visibility in ('public', 'followers'));
alter table public.posts alter column country_id drop not null;
alter table public.posts alter column country_id drop default;
alter table public.posts add constraint posts_has_content check (image_url is not null or char_length(btrim(coalesce(caption, ''))) > 0);
grant insert (visibility) on public.posts to authenticated;

create or replace function private.can_see_post(post uuid)
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select exists (
    select 1 from public.posts p
    where p.id = post
      and (
        p.author_id = (select auth.uid())
        or (private.can_see_author(p.author_id)
            and (p.visibility = 'public'
                 or private.follows_accepted((select auth.uid()), p.author_id)
                 or private.are_friends((select auth.uid()), p.author_id)))
      )
  );
$$;
grant execute on function private.can_see_post(uuid) to authenticated, anon;

drop policy "Photos are public" on public.posts;
create policy "See posts you’re allowed to see" on public.posts for select to anon, authenticated
  using (
    author_id = (select auth.uid())
    or (private.can_see_author(author_id)
        and (visibility = 'public'
             or private.follows_accepted((select auth.uid()), author_id)
             or private.are_friends((select auth.uid()), author_id)))
  );

drop policy "Likes are public" on public.post_likes;
create policy "See likes on posts you can see" on public.post_likes for select to anon, authenticated
  using (private.can_see_post(post_id));
drop policy "Like photos" on public.post_likes;
create policy "Like posts you can see" on public.post_likes for insert to authenticated
  with check ((select auth.uid()) = user_id and private.can_see_post(post_id));

-------------------------------------------------------------------------------
-- Comments
-------------------------------------------------------------------------------
create table public.post_comments (
  id bigint generated always as identity primary key,
  post_id uuid not null references public.posts (id) on delete cascade,
  author_id uuid not null default auth.uid() references public.profiles (id) on delete cascade,
  body text not null check (char_length(btrim(body)) between 1 and 500),
  created_at timestamptz not null default now()
);
create index post_comments_post_idx on public.post_comments (post_id, id);
create index post_comments_author_idx on public.post_comments (author_id);
alter table public.post_comments enable row level security;
create policy "See comments on posts you can see" on public.post_comments for select to anon, authenticated
  using (private.can_see_post(post_id));
create policy "Comment on posts you can see" on public.post_comments for insert to authenticated
  with check ((select auth.uid()) = author_id and private.can_see_post(post_id));
create policy "Delete your comments, or comments on your posts" on public.post_comments for delete to authenticated
  using (
    (select auth.uid()) = author_id
    or exists (select 1 from public.posts p where p.id = post_id and p.author_id = (select auth.uid()))
  );
grant select on public.post_comments to anon, authenticated;
grant insert (post_id, body) on public.post_comments to authenticated;
grant delete on public.post_comments to authenticated;

-------------------------------------------------------------------------------
-- Profile numbers (followers etc.) without exposing who follows whom
-------------------------------------------------------------------------------
create or replace function public.profile_stats(uid uuid)
returns table (posts bigint, followers bigint, following bigint, friends bigint)
language sql
stable
security definer
set search_path = ''
as $$
  select
    (select count(*) from public.posts p where p.author_id = uid and private.can_see_post(p.id)),
    (select count(*) from public.follows f where f.followee_id = uid and f.status = 'accepted'),
    (select count(*) from public.follows f where f.follower_id = uid and f.status = 'accepted'),
    (select count(*) from public.friend_requests r where r.status = 'accepted' and (r.from_id = uid or r.to_id = uid));
$$;
revoke execute on function public.profile_stats(uuid) from public;
grant execute on function public.profile_stats(uuid) to anon, authenticated;

-------------------------------------------------------------------------------
-- DMs and groups: friends or mutual followers
-------------------------------------------------------------------------------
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
        and private.can_message(me.user_id, other.user_id)
    )
    else false
  end
  from public.conversations c where c.id = conv;
$$;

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
  if not private.can_message(me, other) then raise exception 'You can message friends, or people who follow you back'; end if;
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
    raise exception 'Pick between 1 and 49 people';
  end if;
  foreach m in array member_ids loop
    if m = me or not private.can_message(me, m) then raise exception 'You can add friends, or people who follow you back'; end if;
  end loop;
  insert into public.conversations (kind, title, created_by) values ('group', left(btrim(group_title), 60), me) returning id into conv;
  insert into public.conversation_members (conversation_id, user_id)
    select conv, u from (select me as u union select unnest(member_ids)) s;
  return conv;
end;
$$;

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
    if not private.can_message(me, m) then raise exception 'You can add friends, or people who follow you back'; end if;
  end loop;
  insert into public.conversation_members (conversation_id, user_id)
    select conv, unnest(member_ids) on conflict do nothing;
end;
$$;

-- People you can message: friends + mutual followers (for "new chat" / "new group").
create or replace function public.my_contacts()
returns table (id uuid, display_name text, avatar_url text, username text)
language sql
stable
security definer
set search_path = ''
as $$
  select p.id, p.display_name, p.avatar_url, p.username
  from public.profiles p
  where p.id <> (select auth.uid()) and private.can_message((select auth.uid()), p.id)
    and (
      exists (select 1 from public.friend_requests r where r.status = 'accepted'
              and ((r.from_id = (select auth.uid()) and r.to_id = p.id) or (r.to_id = (select auth.uid()) and r.from_id = p.id)))
      or exists (select 1 from public.follows f where f.follower_id = (select auth.uid()) and f.followee_id = p.id and f.status = 'accepted')
    )
  order by p.display_name;
$$;
revoke execute on function public.my_contacts() from public, anon;
grant execute on function public.my_contacts() to authenticated;

-- Going public accepts everyone who asked to follow.
create or replace function private.accept_pending_follows()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
begin
  update public.follows set status = 'accepted' where followee_id = new.id and status = 'pending';
  return new;
end;
$$;
revoke execute on function private.accept_pending_follows() from public, anon, authenticated;
create trigger profiles_went_public after update of is_private on public.profiles
  for each row when (old.is_private and not new.is_private) execute function private.accept_pending_follows();

-------------------------------------------------------------------------------
-- Realtime: requests show up straight away
-------------------------------------------------------------------------------
alter publication supabase_realtime add table public.friend_requests;
alter publication supabase_realtime add table public.follows;

-- Profiles use column-level SELECT grants (friend codes stay private), so the new column needs its own grant.
grant select (is_private) on public.profiles to anon, authenticated;
