-- ───────────────────────────────────────────────────────────────────────────
-- 0001_init — the `notes` demo table with Row Level Security.
--
-- This is the canonical "do it right" example for trainees: every row carries a
-- user_id, RLS is ON, and the policies make a user able to touch ONLY their own
-- rows. The app code never filters by user_id — the database enforces it.
-- ───────────────────────────────────────────────────────────────────────────

create table if not exists public.notes (
  id          uuid primary key default gen_random_uuid(),
  user_id     uuid not null references auth.users (id) on delete cascade,
  body        text not null check (char_length(body) <= 2000),
  created_at  timestamptz not null default now()
);

create index if not exists notes_user_id_idx on public.notes (user_id);

alter table public.notes enable row level security;

-- A user can read their own notes.
create policy "notes_select_own"
  on public.notes for select
  using (auth.uid() = user_id);

-- A user can insert notes as themselves.
create policy "notes_insert_own"
  on public.notes for insert
  with check (auth.uid() = user_id);

-- A user can delete their own notes.
create policy "notes_delete_own"
  on public.notes for delete
  using (auth.uid() = user_id);
