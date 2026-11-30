-- UAS: custom logger sink.
-- Hanya service role yang boleh menulis/membaca; user biasa tidak punya policy.

create table public.app_logs (
  id uuid primary key default gen_random_uuid(),
  level text not null check (level in ('debug', 'info', 'warn', 'error', 'fatal')),
  event text not null,
  message text,
  request_id text,
  user_id uuid references public.profiles (id) on delete set null,
  role text,
  method text,
  path text,
  status_code integer,
  duration_ms integer,
  error_name text,
  stack text,
  metadata jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now()
);

create index app_logs_created_at_idx on public.app_logs (created_at desc);
create index app_logs_level_idx on public.app_logs (level);
create index app_logs_event_idx on public.app_logs (event);
create index app_logs_request_id_idx on public.app_logs (request_id);

alter table public.app_logs enable row level security;

-- Authenticated boleh SELECT, tetapi RLS tanpa policy membuat hasilnya kosong.
-- Insert/update/delete hanya service role (bypass RLS).
grant select on public.app_logs to authenticated;
grant select, insert, update, delete on public.app_logs to service_role;
