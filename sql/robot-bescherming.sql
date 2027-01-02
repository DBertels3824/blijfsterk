-- Bescherming tegen robots op de open formulieren (akkoord Dirk, 2 jan 2027).
-- Twee delen. Deel 2 mag pas als de nieuwe code live staat: de oude code op de
-- site schrijft nog rechtstreeks in de tabellen en zou anders stoppen met werken.

-- DEEL 1: kolom voor de rem per bezoeker.
-- STAND: uitgevoerd in Supabase op 2 jan 2027 (migratie robot_bescherming_kolom).
-- We bewaren niet het internetadres zelf, alleen een onomkeerbare afkorting.
alter table public.trainer_aanvragen add column if not exists ip_hash text;
create index if not exists trainer_aanvragen_ip_hash_idx
  on public.trainer_aanvragen (ip_hash, created_at);

-- DEEL 2: de directe weg dicht. Bezoekers kunnen niet meer zelf in de tabellen
-- schrijven; alles loopt via /api/trainer-aanvraag en /api/winkel-interesse
-- (serversleutel). De beheerder houdt lezen en bijwerken.
-- STAND: uitgevoerd in Supabase op 2 jan 2027, na de push (migratie robot_bescherming_directe_weg_dicht).
revoke all on public.trainer_aanvragen from anon, authenticated;
grant select, update on public.trainer_aanvragen to authenticated;
grant all on public.trainer_aanvragen to service_role;
drop policy if exists "Iedereen kan een trainer aanvragen" on public.trainer_aanvragen;

revoke all on public.product_interesse from anon, authenticated;
grant select on public.product_interesse to authenticated;
grant all on public.product_interesse to service_role;
drop policy if exists "Iedereen kan interesse achterlaten" on public.product_interesse;
