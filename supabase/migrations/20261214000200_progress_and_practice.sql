create table public.chapter_progress (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.profiles (id) on delete cascade,
  track_id text not null,
  chapter_slug text not null,
  is_completed boolean not null default false,
  completed_at timestamptz,
  last_visited_subtopic text,
  last_visited_at timestamptz,
  updated_at timestamptz not null default now(),
  constraint chapter_progress_track_id_check check (track_id in ('it-bank', 'general-bank')),
  constraint chapter_progress_user_track_chapter_key unique (user_id, track_id, chapter_slug)
);

create table public.practice_logs (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.profiles (id) on delete cascade,
  track_id text not null default 'it-bank',
  chapter_slug text not null,
  subtopic_slug text not null,
  questions_attempted integer not null default 0,
  questions_correct integer not null default 0,
  duration_seconds integer not null default 0,
  practiced_at timestamptz not null default now(),
  constraint practice_logs_track_id_check check (track_id in ('it-bank', 'general-bank')),
  constraint practice_logs_counts_nonnegative check (
    questions_attempted >= 0 and questions_correct >= 0 and duration_seconds >= 0
  ),
  constraint practice_logs_correct_lte_attempted check (questions_correct <= questions_attempted)
);

create index chapter_progress_user_id_idx on public.chapter_progress (user_id);
create index chapter_progress_user_track_updated_idx on public.chapter_progress (user_id, track_id, updated_at desc);
create index chapter_progress_last_visited_idx on public.chapter_progress (user_id, last_visited_at desc);
create index practice_logs_user_id_idx on public.practice_logs (user_id);
create index practice_logs_user_practiced_at_idx on public.practice_logs (user_id, practiced_at desc);
create index practice_logs_user_chapter_subtopic_idx on public.practice_logs (user_id, chapter_slug, subtopic_slug);

create trigger chapter_progress_set_updated_at
  before update on public.chapter_progress
  for each row execute function public.set_updated_at();

alter table public.chapter_progress enable row level security;
alter table public.practice_logs enable row level security;

create policy chapter_progress_select_own on public.chapter_progress
  for select to authenticated using ((select auth.uid()) = user_id);
create policy chapter_progress_insert_own on public.chapter_progress
  for insert to authenticated with check ((select auth.uid()) = user_id);
create policy chapter_progress_update_own on public.chapter_progress
  for update to authenticated using ((select auth.uid()) = user_id)
  with check ((select auth.uid()) = user_id);
create policy chapter_progress_delete_own on public.chapter_progress
  for delete to authenticated using ((select auth.uid()) = user_id);

create policy practice_logs_select_own on public.practice_logs
  for select to authenticated using ((select auth.uid()) = user_id);
create policy practice_logs_insert_own on public.practice_logs
  for insert to authenticated with check ((select auth.uid()) = user_id);
create policy practice_logs_update_own on public.practice_logs
  for update to authenticated using ((select auth.uid()) = user_id)
  with check ((select auth.uid()) = user_id);
create policy practice_logs_delete_own on public.practice_logs
  for delete to authenticated using ((select auth.uid()) = user_id);

revoke all on public.chapter_progress, public.practice_logs from public, anon;
grant select, insert, update, delete on public.chapter_progress, public.practice_logs to authenticated;
grant execute on function public.set_updated_at() to authenticated;
