-- Voorstellen: welke trainer hoort bij welke aanvraag (31 dec 2026).
-- Dirk koppelt hooguit 3 trainers aan een aanvraag. De klant kiest er één.
-- De trainer ziet de gegevens van de klant pas nadat hij de kennismaking heeft
-- aangenomen én betaald. Dat wordt hier in de database afgedwongen, niet in de pagina.
-- STAND: uitgevoerd in Supabase op 31 dec 2026 (migratie "voorstellen").

-- 1. Profielvelden die de trainer zelf invult.
alter table public.trainers
  add column intro text check (intro is null or char_length(intro) <= 800),
  add column kennismaking_prijs text check (kennismaking_prijs is null or char_length(kennismaking_prijs) <= 200),
  add column website text check (website is null or char_length(website) <= 200);

-- 2. De voorstellen.
create table public.aanvraag_voorstellen (
  id uuid primary key default gen_random_uuid(),
  aangemaakt_op timestamptz not null default now(),
  aanvraag_id uuid not null references public.trainer_aanvragen(id) on delete cascade,
  trainer_id uuid not null references public.trainers(id) on delete cascade,
  -- voorgesteld: aan de klant getoond. gekozen: de klant wil kennismaken.
  -- aangenomen: de trainer zegt ja. afgewezen: de trainer zegt nee.
  -- niet_gekozen: de klant koos een ander. afgerond: klaar.
  status text not null default 'voorgesteld'
    check (status in ('voorgesteld', 'gekozen', 'aangenomen', 'afgewezen', 'niet_gekozen', 'afgerond')),
  kennismaking_cent integer not null check (kennismaking_cent >= 0),
  vervolg_cent integer not null check (vervolg_cent >= 0),
  kennismaking_betaling_id uuid references public.betalingen(id),
  vervolg_betaling_id uuid references public.betalingen(id),
  aangenomen_op timestamptz,
  trainer_verder boolean,
  trainer_verder_op timestamptz,
  klant_verder boolean,
  klant_verder_op timestamptz,
  unique (aanvraag_id, trainer_id)
);

alter table public.aanvraag_voorstellen enable row level security;
revoke all on public.aanvraag_voorstellen from anon, authenticated;
grant select, insert, update, delete on public.aanvraag_voorstellen to authenticated;
grant all on public.aanvraag_voorstellen to service_role;

-- Alleen de beheerder komt rechtstreeks bij de tabel. Een trainer gaat via de functies hieronder.
create policy "Beheerder beheert voorstellen"
  on public.aanvraag_voorstellen for all
  to authenticated
  using ((auth.jwt() ->> 'email') = 'dick.bertels@interim-share.nl')
  with check ((auth.jwt() ->> 'email') = 'dick.bertels@interim-share.nl');

-- Hooguit 3 trainers per aanvraag.
create or replace function public.voorstel_max_drie()
returns trigger
language plpgsql
set search_path = public
as $$
begin
  if (select count(*) from public.aanvraag_voorstellen where aanvraag_id = new.aanvraag_id) >= 3 then
    raise exception 'Een aanvraag krijgt hooguit 3 trainers';
  end if;
  return new;
end;
$$;

create trigger voorstel_max_drie
  before insert on public.aanvraag_voorstellen
  for each row execute function public.voorstel_max_drie();

-- 3. Wat de ingelogde trainer van zijn voorstellen mag zien.
-- Naam, e-mail en telefoon van de klant komen pas mee als de kennismaking is
-- aangenomen en betaald (of kwijtgescholden). De wens pas als de klant hem koos.
create or replace function public.mijn_voorstellen()
returns table (
  id uuid,
  trainer_id uuid,
  status text,
  aangemaakt_op timestamptz,
  plaats text,
  vorm text,
  wens text,
  kennismaking_cent integer,
  vervolg_cent integer,
  betaling_status text,
  contact_vrij boolean,
  klant_naam text,
  klant_email text,
  klant_telefoon text,
  trainer_verder boolean,
  vraag_vervolg boolean
)
language sql
stable
security definer
set search_path = public
as $$
  select
    v.id,
    v.trainer_id,
    v.status,
    v.aangemaakt_op,
    a.plaats,
    a.vorm,
    case when v.status in ('gekozen', 'aangenomen', 'afgerond') then a.wens end,
    v.kennismaking_cent,
    v.vervolg_cent,
    b.status,
    vrij.ok,
    case when vrij.ok then a.naam end,
    case when vrij.ok then a.email end,
    case when vrij.ok then a.telefoon end,
    v.trainer_verder,
    vrij.ok and v.trainer_verder is null
      and coalesce(b.betaald_op, v.aangenomen_op) <= now() - interval '14 days'
  from public.aanvraag_voorstellen v
  join public.trainers t on t.id = v.trainer_id and t.user_id = auth.uid()
  join public.trainer_aanvragen a on a.id = v.aanvraag_id
  left join public.betalingen b on b.id = v.kennismaking_betaling_id
  cross join lateral (
    select (v.status in ('aangenomen', 'afgerond') and coalesce(b.status, '') in ('betaald', 'gratis')) as ok
  ) vrij
  order by v.aangemaakt_op desc;
$$;

-- 4. De trainer neemt een kennismaking aan. Er komt een afrekening klaar te staan.
create or replace function public.neem_kennismaking_aan(p_voorstel uuid)
returns uuid
language plpgsql
security definer
set search_path = public
as $$
declare
  v public.aanvraag_voorstellen%rowtype;
  v_partnernummer text;
  v_plaats text;
  v_betaling uuid;
begin
  select vv.* into v
    from public.aanvraag_voorstellen vv
    join public.trainers t on t.id = vv.trainer_id and t.user_id = auth.uid()
   where vv.id = p_voorstel
     for update of vv;
  if not found then
    raise exception 'Voorstel niet gevonden';
  end if;
  if v.status <> 'gekozen' then
    raise exception 'Deze kennismaking kan nu niet worden aangenomen';
  end if;

  select partnernummer into v_partnernummer from public.trainers where id = v.trainer_id;
  if v_partnernummer is null then
    raise exception 'Geen partnernummer bekend';
  end if;
  select plaats into v_plaats from public.trainer_aanvragen where id = v.aanvraag_id;

  insert into public.betalingen (partnernummer, trainer_id, soort, omschrijving, bedrag_cent, status, betaald_op)
  values (
    v_partnernummer,
    v.trainer_id,
    'kennismaking',
    'Kennismaking met een nieuwe klant in ' || v_plaats,
    v.kennismaking_cent,
    case when v.kennismaking_cent = 0 then 'gratis' else 'open' end,
    case when v.kennismaking_cent = 0 then now() end
  )
  returning id into v_betaling;

  update public.aanvraag_voorstellen
     set status = 'aangenomen', aangenomen_op = now(), kennismaking_betaling_id = v_betaling
   where id = p_voorstel;
  return v_betaling;
end;
$$;

-- 5. De trainer neemt een kennismaking niet aan.
create or replace function public.wijs_kennismaking_af(p_voorstel uuid)
returns void
language plpgsql
security definer
set search_path = public
as $$
begin
  update public.aanvraag_voorstellen vv
     set status = 'afgewezen'
    from public.trainers t
   where vv.id = p_voorstel and vv.status = 'gekozen'
     and t.id = vv.trainer_id and t.user_id = auth.uid();
  if not found then
    raise exception 'Deze kennismaking kan nu niet worden afgewezen';
  end if;
end;
$$;

-- 6. Na twee weken: gaat de trainer verder met deze klant?
create or replace function public.meld_vervolg(p_voorstel uuid, p_verder boolean)
returns void
language plpgsql
security definer
set search_path = public
as $$
begin
  update public.aanvraag_voorstellen vv
     set trainer_verder = p_verder, trainer_verder_op = now()
    from public.trainers t, public.betalingen b
   where vv.id = p_voorstel
     and vv.status = 'aangenomen'
     and t.id = vv.trainer_id and t.user_id = auth.uid()
     and b.id = vv.kennismaking_betaling_id and b.status in ('betaald', 'gratis');
  if not found then
    raise exception 'Dit kan nu niet worden doorgegeven';
  end if;
end;
$$;

-- 7. De trainer werkt zijn eigen profiel bij (alleen deze drie velden).
create or replace function public.werk_mijn_profiel(p_trainer uuid, p_intro text, p_kennismaking_prijs text, p_website text)
returns void
language plpgsql
security definer
set search_path = public
as $$
begin
  update public.trainers
     set intro = nullif(btrim(p_intro), ''),
         kennismaking_prijs = nullif(btrim(p_kennismaking_prijs), ''),
         website = nullif(btrim(p_website), '')
   where id = p_trainer and user_id = auth.uid();
  if not found then
    raise exception 'Profiel niet gevonden';
  end if;
end;
$$;

revoke all on function public.mijn_voorstellen() from public, anon;
revoke all on function public.neem_kennismaking_aan(uuid) from public, anon;
revoke all on function public.wijs_kennismaking_af(uuid) from public, anon;
revoke all on function public.meld_vervolg(uuid, boolean) from public, anon;
revoke all on function public.werk_mijn_profiel(uuid, text, text, text) from public, anon;
revoke all on function public.voorstel_max_drie() from public, anon, authenticated;
grant execute on function public.mijn_voorstellen() to authenticated, service_role;
grant execute on function public.neem_kennismaking_aan(uuid) to authenticated, service_role;
grant execute on function public.wijs_kennismaking_af(uuid) to authenticated, service_role;
grant execute on function public.meld_vervolg(uuid, boolean) to authenticated, service_role;
grant execute on function public.werk_mijn_profiel(uuid, text, text, text) to authenticated, service_role;
