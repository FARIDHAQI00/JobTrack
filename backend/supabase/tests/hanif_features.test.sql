begin;
create extension if not exists pgtap with schema extensions;
select plan(5);

select ok((select not public from storage.buckets where id = 'cvs'), 'CV bucket is private');
select is((select file_size_limit::integer from storage.buckets where id = 'cvs'), 5242880, 'CV bucket size limit 5MB');

set local role authenticated;
set local request.jwt.claims = '{"sub":"22222222-2222-2222-2222-222222222222","role":"authenticated"}';
select is((select count(*)::integer from public.notifications where user_id <> auth.uid()), 0, 'seeker cannot read another user notifications');
select ok(not has_table_privilege('authenticated', 'public.notifications', 'INSERT'), 'user cannot insert notification');
select ok(not has_column_privilege('authenticated', 'public.notifications', 'body', 'UPDATE'), 'user cannot change notification text');
reset role;
select * from finish();
rollback;
