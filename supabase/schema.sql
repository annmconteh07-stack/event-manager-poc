-- Run this in the Supabase SQL Editor after creating a project.

create table if not exists public.events (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  notes text default '' not null,
  event_date date,
  created_at timestamptz not null default now()
);

alter table public.events enable row level security;

create policy "events_select_anon"
  on public.events for select
  to anon
  using (true);

create policy "events_insert_anon"
  on public.events for insert
  to anon
  with check (true);

create policy "events_delete_anon"
  on public.events for delete
  to anon
  using (true);
