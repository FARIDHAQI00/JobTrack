alter table public.seeker_profiles
  add column cv_path text,
  add column cv_file_name text,
  add column cv_size integer check (cv_size between 1 and 5242880),
  add column cv_updated_at timestamptz,
  add constraint cv_path_owner check (cv_path is null or split_part(cv_path, '/', 1) = user_id::text);

insert into storage.buckets(id, name, public, file_size_limit, allowed_mime_types)
values ('cvs', 'cvs', false, 5242880, array['application/pdf'])
on conflict (id) do update set public = false, file_size_limit = 5242880, allowed_mime_types = array['application/pdf'];

create policy cv_own_select on storage.objects for select to authenticated using (bucket_id = 'cvs' and (storage.foldername(name))[1] = auth.uid()::text);
create policy cv_own_insert on storage.objects for insert to authenticated with check (bucket_id = 'cvs' and (storage.foldername(name))[1] = auth.uid()::text);
create policy cv_own_delete on storage.objects for delete to authenticated using (bucket_id = 'cvs' and (storage.foldername(name))[1] = auth.uid()::text);
