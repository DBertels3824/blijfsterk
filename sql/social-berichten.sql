-- Berichten voor de socials (weekplanner). Eén rij per bericht.
-- Alleen de beheerder leest en schrijft. Bezoekers en trainers kunnen er niet bij.
-- Er staan geen persoonsgegevens in.
-- STAND: uitgevoerd in Supabase op 2 jan 2027 (migratie social_berichten).
create table public.social_berichten (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  -- Alle berichten van één weekplan delen dit nummer.
  plan_id uuid not null,
  dag text not null check (char_length(dag) between 1 and 20),
  soort text not null check (soort in ('uitspraak', 'tip', 'vraag', 'feit', 'trainer', 'filmpje')),
  tekst text not null check (char_length(tekst) between 1 and 200),
  feit_id text check (feit_id is null or char_length(feit_id) <= 60),
  bron text check (bron is null or char_length(bron) <= 200),
  -- { "facebook": "...", "instagram": "...", "linkedin": "..." }
  bijschrift jsonb not null default '{}'::jsonb,
  wat_dirk_doet text check (wat_dirk_doet is null or char_length(wat_dirk_doet) <= 400),
  let_op text check (let_op is null or char_length(let_op) <= 400),
  -- De dag waarop het bericht geplaatst moet worden.
  plaatsen_op date,
  status text not null default 'concept'
    check (status in ('concept', 'goedgekeurd', 'geplaatst', 'deels_geplaatst', 'mislukt')),
  -- Per plek wat er gebeurd is: { "facebook": { "stand": "geplaatst", "op": "...", "melding": null } }
  plaatsing jsonb not null default '{}'::jsonb
);

create index social_berichten_plan_idx on public.social_berichten (plan_id);
create index social_berichten_plaatsen_idx on public.social_berichten (status, plaatsen_op);

alter table public.social_berichten enable row level security;

revoke all on public.social_berichten from anon, authenticated;
grant select, insert, update, delete on public.social_berichten to authenticated;
grant all on public.social_berichten to service_role;

create policy "Beheerder beheert de socials"
  on public.social_berichten for all
  to authenticated
  using ((auth.jwt() ->> 'email') = 'dick.bertels@interim-share.nl')
  with check ((auth.jwt() ->> 'email') = 'dick.bertels@interim-share.nl');
