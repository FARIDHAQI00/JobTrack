# Manual Setup — Vercel + Supabase

> Dokumen ini untuk aksi manual yang **tidak bisa dilakukan dari kode**.
> Kerjakan berurutan. Ganti placeholder `<...>` dengan nilai aktual.

## 0. Prasyarat

- Repo: `https://github.com/FARIDHAQI00/JobTrack`
- Branch: `main` (PR #9 sudah merged)
- Akun Vercel: `haqiff16-2628s-projects` (atau akun yang punya project JobTrack)
- Akun Supabase project `qplsfdrnftpbbvfrooma`
- Akses GitHub untuk merge PR

### 0.1 Local env (satu file di root)

```bash
cp .env.example .env.local
# edit root .env.local — ada section FRONTEND dan BACKEND
node scripts/sync-env.mjs
```

Script membuat:
- `frontend/.env.local` (hanya key FE)
- `backend/.env` (hanya key BE, termasuk service role)

`npm run dev` di frontend/backend juga otomatis sync lewat `predev`.

---

## 1. Supabase

### 1.1 Ambil kredensial

Supabase Dashboard → **Project Settings → API Keys**:

- `Project URL` → `https://<ref>.supabase.co`
- **Publishable key** (`sb_publishable_...`) → `NEXT_PUBLIC_SUPABASE_ANON_KEY` / `SUPABASE_ANON_KEY`
- **Secret key** (`sb_secret_...`) → **hanya backend** (`SUPABASE_SERVICE_ROLE_KEY`)

> Supabase sudah memakai format key baru. `service_role` sekarang ada di bagian **Secret keys**.
> Jika perlu format lama, klik **View legacy API keys** → copy `anon`/`service_role` JWT (`eyJ...`).

> Jangan pernah menaruh secret/service role di frontend/Vercel frontend/`NEXT_PUBLIC_*`.

### 1.2 Auth URL

Supabase Dashboard → **Authentication → URL Configuration**:

- **Site URL:** `https://<frontend-url>.vercel.app`
- **Redirect URLs:**
  - `http://localhost:3000/**`
  - `https://<frontend-url>.vercel.app/**`

Untuk demo: **Authentication → Providers → Email → Confirm email = OFF**.
(Lalu buat/seed user demo dengan email confirmed.)

### 1.3 Push migration

Dari lokal:

```bash
cd backend
supabase login
supabase link --project-ref qplsfdrnftpbbvfrooma
supabase db push
```

Ini menerapkan:
- `20261005090000_init_schema.sql`
- `20261129120000_uas_app_logs.sql`

Cek di **Table Editor**: `profiles`, `jobs`, `applications`, `saved_jobs`, `seeker_profiles`, `companies`, `app_logs`.

### 1.4 Seed data demo

Pilihan A — SQL Editor:

1. Supabase Dashboard → **SQL Editor**.
2. Copy isi `backend/supabase/seed.sql`.
3. Run.

Pilihan B — psql:

```bash
psql "<DATABASE_URL>" -f backend/supabase/seed.sql
```

Verifikasi:

```sql
select count(*) from public.jobs; -- minimal 6
select id, email from public.profiles; -- 2 akun demo
select count(*) from public.app_logs; -- 4 sample
```

Cek key + akses backend:

```bash
cd backend
npm run check:supabase
```

Output yang diharapkan: `Secret key valid`, `app_logs rows`, `profiles rows`.

Akun demo:

| Role | Email | Password |
|---|---|---|
| Job Seeker | `seeker@demo.jobtrack` | `demo1234` |
| Employer | `employer@demo.jobtrack` | `demo1234` |

> Jika seed `auth.users` ditolak di cloud, buat user lewat **Authentication → Users → Add user**, lalu jalankan bagian `profiles`, `seeker_profiles`, `companies`, `jobs`, `applications`, `saved_jobs`, `app_logs` dari seed.

### 1.5 Storage CV (setelah Hanif H-08)

- Storage → buat bucket **`cvs`**, **private**.
- Policy: seeker hanya folder `{userId}/...`; employer mengakses lewat signed URL backend.
- Jangan membuat bucket public.

### 1.6 Logs

- Pastikan `service_role` sudah ada di backend Vercel.
- Set `ADMIN_EMAILS` = email akun yang akan membuka `/admin/logs` (contoh `employer@demo.jobtrack` atau email pribadi).
- Setelah backend live, buka `/jobs` beberapa kali.
- Cek Table Editor → `app_logs` → harus ada row `api.request`.
- Login dengan email admin → buka `/admin/logs`.

---

## 2. Vercel — Frontend

### 2.1 Root Directory (WAJIB)

Project frontend yang sudah ada (`job-track`):

1. Vercel Dashboard → project → **Settings → General**.
2. **Root Directory** → ubah dari root repo menjadi **`frontend`**.
3. Framework Preset: **Next.js**.
4. Node.js Version: **22.x**.
5. Install Command: `npm ci`.
6. Build Command: `npm run build`.
7. Save → **Redeploy**.

Jika tidak diubah, build gagal karena `package.json` ada di `frontend/`, bukan root.

### 2.2 Environment Variables

Project frontend → **Settings → Environment Variables** (Production + Preview):

| Name | Value |
|---|---|
| `NEXT_PUBLIC_API_URL` | `https://<backend-url>.vercel.app` |
| `NEXT_PUBLIC_SUPABASE_URL` | `https://<ref>.supabase.co` |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | anon key |
| `NEXT_PUBLIC_SITE_URL` | `https://<frontend-url>.vercel.app` |

> `NEXT_PUBLIC_API_URL` baru bisa diisi setelah backend deploy. Sementara bisa isi placeholder, lalu redeploy setelah backend live.

### 2.3 Verifikasi frontend

- `https://<frontend-url>` = 200
- `/jobs` tampil
- Login/register tidak error
- Console browser tidak ada CORS error

---

## 3. Vercel — Backend API

### 3.1 Buat project kedua

1. Vercel Dashboard → **Add New → Project**.
2. Import repo yang sama (`JobTrack`).
3. **Root Directory = `backend`**.
4. Framework Preset: **Other** (Node.js).
5. Node.js Version: **22.x**.
6. Install Command: `npm ci`.
7. Build Command: `npm run build`.
8. Output Directory: biarkan default (Vercel mendeteksi `api/index.ts`).
9. Region: **Singapore (`sin1`)**.

### 3.2 Environment Variables

Project backend → **Settings → Environment Variables** (Production + Preview):

| Name | Value |
|---|---|
| `NODE_ENV` | `production` |
| `SUPABASE_URL` | `https://<ref>.supabase.co` |
| `SUPABASE_ANON_KEY` | anon key |
| `SUPABASE_SERVICE_ROLE_KEY` | service_role key |
| `CORS_ORIGIN` | `https://<frontend-url>.vercel.app,http://localhost:3000` |
| `ADMIN_EMAILS` | email admin (contoh `employer@demo.jobtrack`) |
| `LOG_LEVEL` | `info` |

> `CORS_ORIGIN` tanpa trailing slash. Pisahkan dengan koma jika lebih dari satu.

### 3.3 Deploy + verifikasi

Deploy, lalu cek:

- `https://<backend-url>.vercel.app/health` → `{ "status": "ok" }`
- `https://<backend-url>.vercel.app/openapi.json`
- `https://<backend-url>.vercel.app/docs`

Jika `/docs` 500, cek log Vercel: `openapi.yaml` harus ikut ter-bundle (`vercel.json` sudah `includeFiles`).

### 3.4 Hubungkan frontend → backend

1. Copy URL backend.
2. Frontend Vercel → `NEXT_PUBLIC_API_URL` = URL backend.
3. Redeploy frontend.
4. Test dari browser: `/jobs` harus mengambil data dari API.

### 3.5 CORS test

```bash
curl -i -X OPTIONS "https://<backend-url>.vercel.app/jobs" \
  -H "Origin: https://<frontend-url>.vercel.app" \
  -H "Access-Control-Request-Method: GET"
```

Harus ada `access-control-allow-origin: https://<frontend-url>.vercel.app`.

---

## 4. GitHub / CI

1. Buka PR #9: `https://github.com/FARIDHAQI00/JobTrack/pull/9`
2. Pastikan **Frontend**, **Backend**, **Supabase** hijau.
3. **Jangan merge sebelum Vercel preview hijau.**
4. Setelah Vercel Root Directory diperbaiki + redeploy, Vercel check harus hijau.
5. Merge PR ke `main` → Vercel production deploy.
6. Optional: branch protection `main` require PR + 1 review + status checks.
7. Optional: set secrets `VERCEL_FRONTEND_DEPLOY_HOOK`, `VERCEL_BACKEND_DEPLOY_HOOK` untuk job `deploy`.

---

## 5. Deployment production

Urutan yang disarankan:

1. Supabase: migration + seed + auth URL + (nanti) storage.
2. Vercel backend: deploy + env + `/health` + `/docs`.
3. Vercel frontend: Root Directory `frontend` + env `NEXT_PUBLIC_API_URL` + redeploy.
4. Smoke test:
   - Landing, `/jobs`, detail.
   - Login seeker, apply, saved, profile.
   - Login employer, dashboard, create job, applicants, ubah status.
   - CV upload/download (setelah Hanif H-08).
   - Notifikasi (setelah Hanif H-10).
   - `/admin/logs` (admin).
5. Rollback drill: Vercel → Deployments → Promote to Production deployment sebelumnya.

---

## 6. Screenshot evidence

Simpan ke `docs/uas/evidence/`:

- `07-vercel-frontend.png` — project frontend + root directory `frontend`
- `08-vercel-backend.png` — project backend + root directory `backend`
- `09-live-app.png` — frontend production
- `10-log-viewer.png` — `/admin/logs`
- `11-debug-case-1.png` — production 500 / log
- `19-supabase-table-editor.png` — tabel `jobs`/`profiles`
- `20-supabase-rls.png` — RLS policy
- `21-supabase-auth-users.png` — akun demo
- `22-supabase-storage-cvs.png` — bucket `cvs` (setelah H-08)

Masking nilai secret sebelum screenshot.

---

## 7. Troubleshooting

| Gejala | Penyebab | Fix |
|---|---|---|
| Vercel build: `No package.json found` | Root Directory masih root | Set ke `frontend` / `backend` |
| Frontend fetch gagal / CORS | `NEXT_PUBLIC_API_URL` salah atau `CORS_ORIGIN` tidak cocok | Samakan URL, tanpa trailing slash |
| `/auth/me` 401 | Token kosong/kedaluwarsa | Refresh session Supabase, kirim Bearer token |
| Login demo gagal | User seed belum ada/email belum confirmed | Seed ulang / Add user + confirm |
| `/admin/logs` 403 | Email tidak ada di `ADMIN_EMAILS` | Set env, redeploy backend |
| `app_logs` kosong | Service role key belum diset | Set `SUPABASE_SERVICE_ROLE_KEY`, redeploy |
| `/docs` 500 | `openapi.yaml` tidak ter-bundle | Pastikan `vercel.json` `includeFiles` + redeploy |
| CV upload gagal | Bucket `cvs`/policy belum ada | Selesaikan H-08 Hanif |
| Vercel preview fail | Root Directory | Settings → General → Root Directory |
