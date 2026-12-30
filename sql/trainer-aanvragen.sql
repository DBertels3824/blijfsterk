-- Aanvragen van bezoekers die een trainer zoeken (stap 3 van "klein beginnen").
-- Een bezoeker zonder account mag alleen een aanvraag achterlaten.
-- Alleen de beheerder mag ze lezen en de status bijwerken.
-- STAND: uitgevoerd in Supabase op 30 dec 2026 (migratie trainer_aanvragen).
create table public.trainer_aanvragen (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  naam text not null check (char_length(naam) between 1 and 120),
  email text not null check (char_length(email) between 3 and 200),
  telefoon text check (telefoon is null or char_length(telefoon) <= 40),
  plaats text not null check (char_length(plaats) between 1 and 120),
  vorm text not null check (vorm in ('alleen', 'groep', 'weet_niet')),
  wens text check (wens is null or char_length(wens) <= 1500),
  toestemming boolean not null check (toestemming = true),
  status text not null default 'nieuw'
    check (status in ('nieuw', 'bezig', 'voorgesteld', 'afgerond', 'geen_trainer')),
  notitie text check (notitie is null or char_length(notitie) <= 3000)
);

alter table public.trainer_aanvragen enable row level security;

revoke all on public.trainer_aanvragen from anon, authenticated;
grant insert on public.trainer_aanvragen to anon;
grant select, insert, update on public.trainer_aanvragen to authenticated;
grant all on public.trainer_aanvragen to service_role;

create policy "Iedereen kan een trainer aanvragen"
  on public.trainer_aanvragen for insert
  to anon, authenticated
  with check (toestemming = true and status = 'nieuw' and notitie is null);

create policy "Beheerder ziet aanvragen"
  on public.trainer_aanvragen for select
  to authenticated
  using ((auth.jwt() ->> 'email') = 'dick.bertels@interim-share.nl');

create policy "Beheerder werkt aanvragen bij"
  on public.trainer_aanvragen for update
  to authenticated
  using ((auth.jwt() ->> 'email') = 'dick.bertels@interim-share.nl')
  with check ((auth.jwt() ->> 'email') = 'dick.bertels@interim-share.nl');
