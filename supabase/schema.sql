-- =====================================================================
--  TravelExplore – Supabase database schema
--  Run this ONCE in: Supabase dashboard -> SQL Editor -> New query -> Run
--  Safe to re-run (uses "if not exists" / "or replace").
-- =====================================================================

-- ---------- Tables ----------
create table if not exists public.profiles (
  id          uuid primary key references auth.users(id) on delete cascade,
  name        text,
  phone       text,
  city        text,
  role        text not null default 'customer' check (role in ('customer','owner')),
  saved       int[]  not null default '{}',
  visited     int[]  not null default '{}',
  settings    jsonb  not null default '{}'::jsonb,
  created_at  timestamptz not null default now()
);

create table if not exists public.departures (
  id             uuid primary key default gen_random_uuid(),
  destination_id int  not null,
  start_date     date not null,
  capacity       int  not null check (capacity > 0),
  status         text not null default 'open' check (status in ('open','closed')),
  note           text,
  created_at     timestamptz not null default now(),
  unique (destination_id, start_date)
);

create table if not exists public.bookings (
  id                  uuid primary key default gen_random_uuid(),
  confirmation_number text not null,
  user_id             uuid references auth.users(id) on delete set null,   -- keep records if a customer deletes their account
  kind                text not null default 'destination' check (kind in ('destination','experience')),
  ref_id              int  not null,
  departure_id        uuid references public.departures(id) on delete restrict,
  title               text not null,
  location            text,
  image               text,
  check_in            date not null,
  check_out           date not null,
  guests              int  not null check (guests > 0),
  traveller           jsonb not null,
  pricing             jsonb not null,
  payment             jsonb not null,   -- method + masked detail + transaction id only. NEVER card numbers.
  status              text not null default 'confirmed' check (status in ('confirmed','cancelled')),
  created_at          timestamptz not null default now(),
  cancelled_at        timestamptz
);
create index if not exists bookings_user_idx      on public.bookings(user_id);
create index if not exists bookings_departure_idx on public.bookings(departure_id);

create table if not exists public.gallery_images (
  id             uuid primary key default gen_random_uuid(),
  destination_id int  not null,
  url            text not null,
  path           text,              -- storage path (when uploaded from the owner panel)
  caption        text,
  sort_order     int  not null default 0,
  created_at     timestamptz not null default now()
);
create index if not exists gallery_dest_idx on public.gallery_images(destination_id);

-- ---------- Helper: is the current user an owner? ----------
create or replace function public.is_owner()
returns boolean language sql stable security definer set search_path = public as $$
  select exists (select 1 from public.profiles where id = auth.uid() and role = 'owner');
$$;

-- ---------- Auto-create a profile on sign-up ----------
create or replace function public.handle_new_user()
returns trigger language plpgsql security definer set search_path = public as $$
begin
  insert into public.profiles (id, name, phone)
  values (new.id, coalesce(new.raw_user_meta_data->>'name',''), coalesce(new.raw_user_meta_data->>'phone',''))
  on conflict (id) do nothing;
  return new;
end $$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created after insert on auth.users
  for each row execute function public.handle_new_user();

-- ---------- Seats left per departure (public, aggregate only) ----------
create or replace function public.departure_availability(p_destination int default null)
returns table (id uuid, destination_id int, start_date date, capacity int, status text, note text, booked bigint)
language sql stable security definer set search_path = public as $$
  select d.id, d.destination_id, d.start_date, d.capacity, d.status, d.note,
         coalesce(sum(b.guests) filter (where b.status = 'confirmed'), 0) as booked
  from public.departures d
  left join public.bookings b on b.departure_id = d.id
  where p_destination is null or d.destination_id = p_destination
  group by d.id
  order by d.start_date;
$$;

-- ---------- Create a booking (atomic seat check = no overbooking) ----------
create or replace function public.create_booking(
  p_kind text, p_ref_id int, p_departure uuid, p_check_in date, p_check_out date, p_guests int,
  p_title text, p_location text, p_image text, p_traveller jsonb, p_pricing jsonb, p_payment jsonb, p_conf text
) returns public.bookings
language plpgsql security definer set search_path = public as $$
declare
  dep    public.departures;
  taken  int;
  result public.bookings;
begin
  if auth.uid() is null then raise exception 'Please sign in to complete your booking.'; end if;
  if p_guests is null or p_guests < 1 then raise exception 'Invalid number of guests.'; end if;

  if p_departure is not null then
    select * into dep from public.departures where id = p_departure for update;   -- lock this slot
    if not found or dep.status <> 'open' then raise exception 'Sorry, this departure is no longer available.'; end if;
    if dep.start_date < current_date then raise exception 'This departure has already started.'; end if;
    select coalesce(sum(guests),0) into taken from public.bookings where departure_id = p_departure and status = 'confirmed';
    if taken + p_guests > dep.capacity then
      raise exception 'Only % seat(s) left on this departure.', greatest(dep.capacity - taken, 0);
    end if;
    p_check_in := dep.start_date;
  end if;

  insert into public.bookings (confirmation_number, user_id, kind, ref_id, departure_id, title, location, image,
                               check_in, check_out, guests, traveller, pricing, payment)
  values (p_conf, auth.uid(), p_kind, p_ref_id, p_departure, p_title, p_location, p_image,
          p_check_in, p_check_out, p_guests, p_traveller, p_pricing, p_payment)
  returning * into result;
  return result;
end $$;

-- ---------- Cancel a booking (customer: own booking, >24h before start; owner: any) ----------
create or replace function public.cancel_booking(p_id uuid)
returns void language plpgsql security definer set search_path = public as $$
declare b public.bookings;
begin
  select * into b from public.bookings where id = p_id;
  if not found then raise exception 'Booking not found.'; end if;
  if not (public.is_owner() or b.user_id = auth.uid()) then raise exception 'Not allowed.'; end if;
  if not public.is_owner() and b.check_in::timestamptz - now() < interval '24 hours' then
    raise exception 'Free cancellation is only available up to 24 hours before departure.';
  end if;
  update public.bookings set status = 'cancelled', cancelled_at = now() where id = p_id;
end $$;

-- ---------- Customers can delete their own account ----------
create or replace function public.delete_my_account()
returns void language plpgsql security definer set search_path = public, auth as $$
begin
  if auth.uid() is null then raise exception 'Not signed in.'; end if;
  delete from auth.users where id = auth.uid();
end $$;

-- ---------- Row Level Security ----------
alter table public.profiles       enable row level security;
alter table public.departures     enable row level security;
alter table public.bookings       enable row level security;
alter table public.gallery_images enable row level security;

drop policy if exists "profiles read own or owner" on public.profiles;
create policy "profiles read own or owner" on public.profiles for select using (id = auth.uid() or public.is_owner());
drop policy if exists "profiles update own" on public.profiles;
create policy "profiles update own" on public.profiles for update using (id = auth.uid()) with check (id = auth.uid());
-- customers may change only these columns (NOT "role" – nobody can make themselves an owner)
revoke update on public.profiles from authenticated, anon;
grant  update (name, phone, city, saved, visited, settings) on public.profiles to authenticated;

drop policy if exists "departures public read" on public.departures;
create policy "departures public read" on public.departures for select using (true);
drop policy if exists "departures owner write" on public.departures;
create policy "departures owner write" on public.departures for all using (public.is_owner()) with check (public.is_owner());

drop policy if exists "bookings read own or owner" on public.bookings;
create policy "bookings read own or owner" on public.bookings for select using (user_id = auth.uid() or public.is_owner());
drop policy if exists "bookings owner update" on public.bookings;
create policy "bookings owner update" on public.bookings for update using (public.is_owner()) with check (public.is_owner());
-- (no insert policy on purpose: customers book only through create_booking())

drop policy if exists "gallery public read" on public.gallery_images;
create policy "gallery public read" on public.gallery_images for select using (true);
drop policy if exists "gallery owner write" on public.gallery_images;
create policy "gallery owner write" on public.gallery_images for all using (public.is_owner()) with check (public.is_owner());

-- ---------- Function permissions ----------
revoke all on function public.create_booking(text,int,uuid,date,date,int,text,text,text,jsonb,jsonb,jsonb,text) from public;
grant execute on function public.create_booking(text,int,uuid,date,date,int,text,text,text,jsonb,jsonb,jsonb,text) to authenticated;
revoke all on function public.cancel_booking(uuid)  from public;   grant execute on function public.cancel_booking(uuid)  to authenticated;
revoke all on function public.delete_my_account()   from public;   grant execute on function public.delete_my_account()   to authenticated;
grant  execute on function public.departure_availability(int) to anon, authenticated;

-- ---------- Storage bucket for owner-uploaded photos ----------
insert into storage.buckets (id, name, public) values ('destination-photos', 'destination-photos', true)
on conflict (id) do nothing;

drop policy if exists "photos public read" on storage.objects;
create policy "photos public read"  on storage.objects for select using (bucket_id = 'destination-photos');
drop policy if exists "photos owner insert" on storage.objects;
create policy "photos owner insert" on storage.objects for insert with check (bucket_id = 'destination-photos' and public.is_owner());
drop policy if exists "photos owner update" on storage.objects;
create policy "photos owner update" on storage.objects for update using (bucket_id = 'destination-photos' and public.is_owner());
drop policy if exists "photos owner delete" on storage.objects;
create policy "photos owner delete" on storage.objects for delete using (bucket_id = 'destination-photos' and public.is_owner());

-- =====================================================================
--  AFTER you sign up on your website with YOUR owner email, run this
--  (replace the email) to make that account the owner:
--
--    update public.profiles set role = 'owner'
--    where id = (select id from auth.users where email = 'you@yourdomain.com');
-- =====================================================================
