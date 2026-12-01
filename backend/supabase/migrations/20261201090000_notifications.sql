create table public.notifications (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.profiles(id) on delete cascade,
  type text not null,
  title text not null,
  body text not null,
  link text not null,
  read_at timestamptz,
  metadata jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now()
);
create index notifications_user_read_created_idx on public.notifications(user_id, read_at, created_at desc);
alter table public.notifications enable row level security;
revoke all on public.notifications from anon, authenticated;
grant select, update(read_at) on public.notifications to authenticated;
create policy notifications_select_own on public.notifications for select to authenticated using (auth.uid() = user_id);
create policy notifications_update_own on public.notifications for update to authenticated using (auth.uid() = user_id) with check (auth.uid() = user_id);

create function public.notify_employer_on_application() returns trigger
language plpgsql security definer set search_path = '' as $$
begin
  insert into public.notifications(user_id, type, title, body, link, metadata)
  select c.user_id, 'NEW_APPLICATION', 'Lamaran baru', 'Kandidat melamar ' || j.title,
    '/employer/jobs/' || j.id || '/applicants', jsonb_build_object('applicationId', new.id)
  from public.jobs j join public.companies c on c.id = j.company_id where j.id = new.job_id;
  return new;
end; $$;
create trigger notify_employer_on_application after insert on public.applications for each row execute function public.notify_employer_on_application();

create function public.notify_seeker_on_status_change() returns trigger
language plpgsql security definer set search_path = '' as $$
begin
  if new.status is distinct from old.status then
    insert into public.notifications(user_id, type, title, body, link, metadata)
    select new.seeker_id, 'STATUS_CHANGED', 'Status lamaran berubah', j.title || ': ' || new.status::text,
      '/seeker/applications', jsonb_build_object('applicationId', new.id, 'status', new.status)
    from public.jobs j where j.id = new.job_id;
  end if;
  return new;
end; $$;
create trigger notify_seeker_on_status_change after update of status on public.applications for each row execute function public.notify_seeker_on_status_change();
