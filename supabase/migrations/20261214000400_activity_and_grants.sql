create or replace function public.record_activity()
returns void
language plpgsql
security definer
set search_path = ''
as $$
declare
  current_streak integer;
  previous_activity_date date;
  activity_date date;
begin
  select study_streak, last_active_date
  into current_streak, previous_activity_date
  from public.profiles
  where id = (select auth.uid())
  for update;

  if not found then
    return;
  end if;

  activity_date := (clock_timestamp() at time zone 'Asia/Dhaka')::date;

  if previous_activity_date = activity_date then
    return;
  end if;

  update public.profiles
  set study_streak = case
        when previous_activity_date = activity_date - 1 then current_streak + 1
        else 1
      end,
      last_active_date = activity_date,
      updated_at = now()
  where id = (select auth.uid());
end;
$$;

revoke all on function public.record_activity() from public, anon;
grant execute on function public.record_activity() to authenticated;

grant usage on schema public to authenticated;
