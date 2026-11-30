-- Letzte Glut: Tabelle für die gemeinsame Bestenliste (Supabase → SQL Editor → einfügen → Run)
create table if not exists public.scores (
  id bigint generated always as identity primary key,
  created_at timestamptz not null default now(),
  run_id text not null check (char_length(run_id) between 1 and 40),
  name text not null check (char_length(name) between 1 and 16),
  score integer not null check (score between 0 and 10000000),
  nights integer not null check (nights between 0 and 100000),
  furnace integer not null check (furnace between 0 and 1000),
  fed integer not null check (fed between 0 and 100000000),
  minutes integer not null check (minutes between 0 and 10000000),
  mode text not null check (mode in ('story', 'free')),
  players integer not null check (players in (1, 2))
);
-- Jeder darf lesen und neue Einträge anlegen, aber nichts ändern oder löschen
alter table public.scores enable row level security;
drop policy if exists "lesen" on public.scores;
drop policy if exists "eintragen" on public.scores;
create policy "lesen" on public.scores for select to anon using (true);
create policy "eintragen" on public.scores for insert to anon with check (true);
create index if not exists scores_score_idx on public.scores (score desc);
