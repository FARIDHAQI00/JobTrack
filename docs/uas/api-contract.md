# API Contract — JobTrack UAS

> Source of truth: `backend/openapi.yaml` dan Swagger UI `/docs`.
> Dokumen ini ringkasan untuk frontend (Hanif).

## Base URL

- Local: `http://localhost:4000`
- Production: `https://<backend-vercel>.vercel.app`

## Auth

- Frontend login/register memakai Supabase Auth.
- Setiap request terproteksi mengirim:
  ```http
  Authorization: Bearer <supabase_access_token>
  ```
- Backend memverifikasi token, mengambil role dari `profiles`, lalu menegakkan role/ownership.
- RLS tetap aktif karena backend memakai client dengan token user.

## Response

Sukses:
```json
{ "data": {}, "meta": { "page": 1, "total": 0 } }
```

Error:
```json
{
  "error": {
    "code": "VALIDATION_ERROR",
    "message": "Data yang dikirim tidak valid.",
    "details": [],
    "requestId": "..."
  }
}
```

Error code: `VALIDATION_ERROR` 400, `UNAUTHORIZED` 401, `FORBIDDEN` 403,
`NOT_FOUND` 404, `CONFLICT` 409, `RATE_LIMITED` 429, `INTERNAL_ERROR` 500.

## Endpoint (implemented — Farid)

| Method | Path | Auth | Keterangan |
|---|---|---|---|
| GET | `/health` | public | Health check |
| GET | `/auth/me` | bearer | User + role + isAdmin |
| GET | `/jobs` | public | List + filter + pagination |
| GET | `/jobs/:id` | public | Detail |
| GET | `/companies/by-name/:name` | public | Company untuk job detail |
| GET | `/seeker/applications` | seeker | Riwayat lamaran (+ `?status=`) |
| POST | `/seeker/jobs/:id/apply` | seeker | Melamar (`{ coverLetter? }`) |
| GET | `/seeker/saved-jobs` | seeker | Lowongan tersimpan |
| GET | `/seeker/saved-jobs/:jobId` | seeker | `{ saved: boolean }` |
| POST | `/seeker/saved-jobs/:jobId` | seeker | Simpan |
| DELETE | `/seeker/saved-jobs/:jobId` | seeker | Hapus simpanan |
| GET | `/seeker/profile` | seeker | Profil (bisa null) |
| PUT | `/seeker/profile` | seeker | Update profil |
| GET | `/seeker/dashboard` | seeker | Agregasi dashboard |
| GET | `/employer/jobs` | employer | Lowongan milik employer |
| GET | `/employer/jobs/:id` | employer | Detail miliknya |
| POST | `/employer/jobs` | employer | Buat lowongan |
| PATCH | `/employer/jobs/:id` | employer | Update lowongan |
| POST | `/employer/jobs/:id/close` | employer | Tutup |
| DELETE | `/employer/jobs/:id` | employer | Hapus |
| GET | `/employer/jobs/:id/applicants` | employer | Kandidat |
| PATCH | `/employer/applications/:id/status` | employer | Ubah status |
| GET | `/employer/profile` | employer | Company (bisa null) |
| PUT | `/employer/profile` | employer | Update company |
| GET | `/employer/dashboard` | employer | Agregasi dashboard |
| GET | `/admin/logs` | admin | List log + filter |
| GET | `/admin/logs/:id` | admin | Detail log |
| DELETE | `/admin/logs/cleanup?before=` | admin | Retention |
| GET | `/openapi.json` | public | OpenAPI spec |
| GET | `/docs` | public | Swagger UI |

## Endpoint fitur baru (Hanif — H-08/H-10)

| Method | Path | Auth | Keterangan |
|---|---|---|---|
| POST | `/seeker/profile/cv/upload-url` | seeker | Signed upload URL |
| PUT | `/seeker/profile/cv` | seeker | Simpan path CV |
| GET | `/seeker/profile/cv` | seeker | Signed download URL |
| DELETE | `/seeker/profile/cv` | seeker | Hapus CV |
| GET | `/employer/applications/:id/cv` | employer | Signed URL CV kandidat |
| GET | `/notifications` | auth | List notifikasi sendiri |
| GET | `/notifications/unread-count` | auth | Jumlah belum dibaca |
| PATCH | `/notifications/:id/read` | auth | Tandai dibaca |
| PATCH | `/notifications/read-all` | auth | Tandai semua |

## Catatan frontend

- Jangan memakai service role key di `frontend/`.
- Jangan query Supabase langsung untuk data; gunakan API client.
- Kirim `Authorization` dari session Supabase (`getSession()`).
- Jika 401: refresh session sekali; kalau gagal redirect `/login`.
- Semua halaman data harus dynamic/`no-store` agar build CI tidak memanggil API.
