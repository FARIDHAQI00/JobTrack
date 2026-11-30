-- UAS: index performa untuk query yang paling sering dipakai.
-- Aman dijalankan berulang (if not exists).

create extension if not exists pg_trgm;

-- Employer: daftar lowongan per company, urut terbaru.
create index if not exists jobs_company_created_idx
  on public.jobs (company_id, created_at desc);

-- Company lookup by name (detail job / public company).
create index if not exists companies_name_idx
  on public.companies (name);

-- Publik: listing lowongan OPEN terbaru.
create index if not exists jobs_open_created_idx
  on public.jobs (created_at desc)
  where status = 'OPEN';

-- Pencarian teks (ILIKE %term%) di listing.
create index if not exists jobs_title_trgm_idx
  on public.jobs using gin (title gin_trgm_ops);
create index if not exists jobs_location_trgm_idx
  on public.jobs using gin (location gin_trgm_ops);
create index if not exists jobs_category_trgm_idx
  on public.jobs using gin (category gin_trgm_ops);

-- Applicant list per job + riwayat per seeker.
create index if not exists applications_job_applied_idx
  on public.applications (job_id, applied_at desc);
create index if not exists applications_job_status_idx
  on public.applications (job_id, status);
create index if not exists applications_seeker_applied_idx
  on public.applications (seeker_id, applied_at desc);

-- Saved jobs per seeker.
create index if not exists saved_jobs_seeker_created_idx
  on public.saved_jobs (seeker_id, created_at desc);
