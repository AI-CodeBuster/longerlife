-- Run this once in the Supabase SQL editor (Project > SQL Editor > New query)
-- for the "Longer Life" project. It creates the two tables the website's
-- forms write to, and enables Row Level Security with an insert-only policy
-- for the public "anon" role, so the public API key used in the browser can
-- add rows but can never read, update or delete anyone else's data.

create table if not exists longer_life (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  phone text not null,
  email text not null,
  message text,
  created_at timestamptz not null default now()
);

create table if not exists program_questions (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  email text not null,
  question text not null,
  created_at timestamptz not null default now()
);

alter table longer_life enable row level security;
alter table program_questions enable row level security;

create policy "Public can insert contact messages"
  on longer_life for insert
  to anon
  with check (true);

create policy "Public can insert program questions"
  on program_questions for insert
  to anon
  with check (true);

-- No select/update/delete policies are created for the anon role, so
-- submitted data cannot be read back or altered through the public API —
-- only from the Supabase dashboard or with the service role key.
