-- The sign-up trigger function is not part of the API.
revoke execute on function public.handle_new_user() from public, anon, authenticated;

-- Data API access (row-level security still decides which rows).
grant select on public.licensed_cannabis_clinics to anon, authenticated;
grant select on public.profiles, public.plans, public.plan_attendees, public.reviews to anon, authenticated;
grant update (display_name, avatar_url, bio) on public.profiles to authenticated;
grant insert, update, delete on public.plans to authenticated;
grant insert, delete on public.plan_attendees to authenticated;
grant insert, update, delete on public.reviews to authenticated;
