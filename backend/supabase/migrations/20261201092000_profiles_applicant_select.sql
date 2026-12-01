-- Employer boleh melihat profil pelamar pada lowongannya.
-- Tanpa policy ini, join `profiles` di applicant list mengembalikan null
-- sehingga nama kandidat jatuh ke fallback "Pelamar".

drop policy if exists "profiles_select_applicant" on public.profiles;

create policy "profiles_select_applicant"
on public.profiles for select
using (
  exists (
    select 1
    from public.applications a
    join public.jobs j on j.id = a.job_id
    join public.companies c on c.id = j.company_id
    where a.seeker_id = profiles.id
      and c.user_id = auth.uid()
  )
);
