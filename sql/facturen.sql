-- Facturen aan partners (31 dec 2026).
-- Elke betaalde betaling krijgt één factuurnummer: doorlopend per jaar, zonder gaten.
-- De teller staat in een eigen tabel die alleen de server (service_role) mag gebruiken.
-- STAND: uitgevoerd in Supabase op 31 dec 2026 (migratie facturen).

alter table public.betalingen
  add column factuurnummer text unique,
  add column factuur_verstuurd_op timestamptz;

create table public.factuur_teller (
  jaar integer primary key,
  laatste integer not null default 0
);

alter table public.factuur_teller enable row level security;
revoke all on public.factuur_teller from anon, authenticated;
grant all on public.factuur_teller to service_role;
-- Bewust geen policies: alleen de server komt erbij.

-- Geeft het factuurnummer van een betaalde betaling. Bestaat het al, dan krijg je
-- hetzelfde nummer terug. Anders wordt het volgende nummer van dat jaar uitgegeven.
-- Vorm: 2027-0001. Het jaar is dat van de betaling, in Nederlandse tijd.
create or replace function public.geef_factuurnummer(p_betaling uuid)
returns text
language plpgsql
security definer
set search_path = public
as $$
declare
  v_nummer text;
  v_status text;
  v_betaald timestamptz;
  v_jaar integer;
  v_volg integer;
begin
  select factuurnummer, status, betaald_op
    into v_nummer, v_status, v_betaald
    from public.betalingen
   where id = p_betaling
     for update;

  if not found then
    raise exception 'Betaling niet gevonden';
  end if;
  if v_nummer is not null then
    return v_nummer;
  end if;
  if v_status <> 'betaald' then
    raise exception 'Alleen een betaalde betaling krijgt een factuurnummer';
  end if;

  v_jaar := extract(year from (coalesce(v_betaald, now()) at time zone 'Europe/Amsterdam'))::integer;

  insert into public.factuur_teller (jaar, laatste) values (v_jaar, 1)
  on conflict (jaar) do update set laatste = public.factuur_teller.laatste + 1
  returning laatste into v_volg;

  v_nummer := v_jaar::text || '-' || lpad(v_volg::text, 4, '0');
  update public.betalingen set factuurnummer = v_nummer where id = p_betaling;
  return v_nummer;
end;
$$;

revoke all on function public.geef_factuurnummer(uuid) from public, anon, authenticated;
grant execute on function public.geef_factuurnummer(uuid) to service_role;
