-- Run this SQL once in your Supabase project's SQL Editor to enable shared visitor greetings.
create table if not exists public.wishes (
  id uuid primary key default gen_random_uuid(),
  name text not null check (char_length(trim(name)) between 1 and 80),
  relation text check (relation is null or char_length(relation) <= 60),
  message text not null check (char_length(trim(message)) between 2 and 500),
  created_at timestamptz not null default now()
);

alter table public.wishes enable row level security;

create policy "Anyone can read wishes"
  on public.wishes for select
  using (true);

create policy "Anyone can post a wish"
  on public.wishes for insert
  with check (
    char_length(trim(name)) between 1 and 80
    and char_length(trim(message)) between 2 and 500
    and (relation is null or char_length(relation) <= 60)
  );
