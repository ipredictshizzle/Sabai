-- Plans: the person who posts a plan is automatically going, and a plan can't go over max_people.

create or replace function public.plan_add_creator()
returns trigger
language plpgsql
security invoker
set search_path = ''
as $$
begin
  insert into public.plan_attendees (plan_id, user_id) values (new.id, new.created_by)
  on conflict do nothing;
  return new;
end;
$$;

create trigger plans_add_creator
  after insert on public.plans
  for each row execute function public.plan_add_creator();

create or replace function public.plan_check_capacity()
returns trigger
language plpgsql
security invoker
set search_path = ''
as $$
declare
  cap int;
  going int;
begin
  select max_people into cap from public.plans where id = new.plan_id;
  if cap is null then
    return new;
  end if;
  select count(*) into going from public.plan_attendees where plan_id = new.plan_id;
  if going >= cap then
    raise exception 'This plan is full' using errcode = 'P0001';
  end if;
  return new;
end;
$$;

create trigger plan_attendees_capacity
  before insert on public.plan_attendees
  for each row execute function public.plan_check_capacity();

-- Plans can't be posted for the past (a little slack for clocks).
alter table public.plans
  add constraint plans_not_in_past check (starts_at > created_at - interval '1 hour');

revoke execute on function public.plan_add_creator() from public, anon, authenticated;
revoke execute on function public.plan_check_capacity() from public, anon, authenticated;
