insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values
  ('avatars', 'avatars', false, 2097152, array['image/jpeg', 'image/png', 'image/webp']),
  ('written-answers', 'written-answers', false, 5242880, array['image/jpeg', 'image/png', 'image/webp', 'application/pdf'])
on conflict (id) do update set
  name = excluded.name,
  public = excluded.public,
  file_size_limit = excluded.file_size_limit,
  allowed_mime_types = excluded.allowed_mime_types;

create policy avatars_select_own_folder on storage.objects
  for select to authenticated
  using (bucket_id = 'avatars' and (storage.foldername(name))[1] = (select auth.uid())::text);
create policy avatars_insert_own_folder on storage.objects
  for insert to authenticated
  with check (bucket_id = 'avatars' and (storage.foldername(name))[1] = (select auth.uid())::text);
create policy avatars_update_own_folder on storage.objects
  for update to authenticated
  using (bucket_id = 'avatars' and (storage.foldername(name))[1] = (select auth.uid())::text)
  with check (bucket_id = 'avatars' and (storage.foldername(name))[1] = (select auth.uid())::text);
create policy avatars_delete_own_folder on storage.objects
  for delete to authenticated
  using (bucket_id = 'avatars' and (storage.foldername(name))[1] = (select auth.uid())::text);

create policy written_answers_select_own_folder on storage.objects
  for select to authenticated
  using (bucket_id = 'written-answers' and (storage.foldername(name))[1] = (select auth.uid())::text);
create policy written_answers_insert_own_folder on storage.objects
  for insert to authenticated
  with check (bucket_id = 'written-answers' and (storage.foldername(name))[1] = (select auth.uid())::text);
create policy written_answers_update_own_folder on storage.objects
  for update to authenticated
  using (bucket_id = 'written-answers' and (storage.foldername(name))[1] = (select auth.uid())::text)
  with check (bucket_id = 'written-answers' and (storage.foldername(name))[1] = (select auth.uid())::text);
create policy written_answers_delete_own_folder on storage.objects
  for delete to authenticated
  using (bucket_id = 'written-answers' and (storage.foldername(name))[1] = (select auth.uid())::text);
