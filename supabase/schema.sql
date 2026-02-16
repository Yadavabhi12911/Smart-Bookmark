-- Core schema for Smart Bookmark

create table if not exists public.bookmarks (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users (id) on delete cascade,
  url text not null,
  title text not null,
  created_at timestamptz not null default now()
);

alter table public.bookmarks enable row level security;

-- RLS: users can only see their own bookmarks
create policy if not exists "Select own bookmarks"
  on public.bookmarks
  for select
  using (auth.uid() = user_id);

create policy if not exists "Insert own bookmarks"
  on public.bookmarks
  for insert
  with check (auth.uid() = user_id);

create policy if not exists "Update own bookmarks"
  on public.bookmarks
  for update
  using (auth.uid() = user_id)
  with check (auth.uid() = user_id);

create policy if not exists "Delete own bookmarks"
  on public.bookmarks
  for delete
  using (auth.uid() = user_id);

