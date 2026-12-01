-- Optional demo data. Requires the initial seed profiles.
insert into public.notifications(id, user_id, type, title, body, link)
values ('77777777-1111-1111-1111-111111111111', '22222222-2222-2222-2222-222222222222', 'DEMO', 'Selamat datang', 'Pantau perkembangan lamaran dari sini.', '/seeker/applications')
on conflict (id) do nothing;
