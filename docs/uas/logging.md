# Logging — JobTrack UAS

## Pilihan

Instruksi UAS mengizinkan **Grafana/Loki, Redis, atau custom logger**. JobTrack memilih **custom logger** karena:

- Tidak butuh akun/token layanan eksternal.
- Log tetap terstruktur JSON dan tersimpan di Supabase (`app_logs`).
- Bisa ditampilkan di halaman `/admin/logs` untuk screenshot dan demo.
- Tetap bisa dikirim ke Grafana/Loki nanti tanpa mengubah call site.

## Arsitektur

```text
Request
  → request-id middleware (X-Request-Id)
  → request-logger middleware (method, path, status, durasi)
  → controller/service (event domain)
  → logger (JSON stdout + insert app_logs via service role)
  → /admin/logs (admin only) membaca app_logs
```

## Level

`debug` < `info` < `warn` < `error` < `fatal`

Level minimum diatur oleh `LOG_LEVEL` (default `info`).

## Event yang dicatat

| Event | Kapan |
|---|---|
| `api.request` | Setiap request selesai |
| `api.error` | Error 5xx |
| `auth.login.failed` | Login gagal (dari frontend/Supabase; opsional di backend) |
| `job.created` / `job.updated` / `job.closed` | Mutasi lowongan |
| `application.created` | Lamaran baru |
| `application.status_changed` | Status kandidat berubah |
| `cv.uploaded` / `cv.downloaded` | Fitur CV (Hanif) |
| `notification.created` | Notifikasi baru (Hanif) |

## Schema `app_logs`

| Kolom | Tipe | Catatan |
|---|---|---|
| `id` | uuid | Primary key |
| `level` | text | debug/info/warn/error/fatal |
| `event` | text | Nama event |
| `message` | text | Pesan manusiawi |
| `request_id` | text | Korelasi request |
| `user_id` | uuid | Nullable |
| `role` | text | JOB_SEEKER/EMPLOYER |
| `method` | text | HTTP method |
| `path` | text | URL |
| `status_code` | int | Status response |
| `duration_ms` | int | Durasi |
| `error_name` | text | Nama error |
| `stack` | text | Stack trace (5xx) |
| `metadata` | jsonb | Data tambahan (sudah di-redact) |
| `created_at` | timestamptz | Waktu |

RLS: `authenticated` hanya boleh `SELECT` (tanpa policy → 0 row); insert/update/delete hanya service role.

## Redaction

Key yang disamarkan: `password`, `token`, `authorization`, `api_key`, `service_role`, `secret`, `signed_url`. String JWT (`eyJ...`) juga disamarkan.

## Fallback

Jika `SUPABASE_SERVICE_ROLE_KEY` belum diisi atau insert gagal, logger tetap menulis JSON ke stdout (Vercel logs). Logging tidak boleh memblokir request.

## Admin viewer

- `GET /admin/logs?level=&event=&search=&from=&to=&page=&limit=`
- `GET /admin/logs/:id`
- `DELETE /admin/logs/cleanup?before=<ISO>`
- Hanya email di `ADMIN_EMAILS`.

## Bukti untuk PPT

1. Screenshot `/admin/logs` berisi beberapa row.
2. Screenshot detail log (request ID + metadata).
3. Screenshot tabel `app_logs` di Supabase.
4. 3 kasus debugging di `docs/uas/debugging-cases.md`.
