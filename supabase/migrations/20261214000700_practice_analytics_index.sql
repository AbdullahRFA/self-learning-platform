create index practice_logs_user_track_practiced_at_idx
  on public.practice_logs (user_id, track_id, practiced_at desc);
