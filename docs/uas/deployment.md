# Deployment — Vercel + Supabase

## Status 29 Nov 2026

- Vercel preview PR #9 **fail** karena Root Directory project masih root.
- **Fix wajib:** Vercel → project JobTrack → Settings → General → Root Directory → `frontend` → Save → Redeploy.
- Buat project Vercel kedua untuk backend dengan Root Directory `backend`.
- Isi `SUPABASE_SERVICE_ROLE_KEY` di backend (Supabase → Project Settings → API) sebelum seed cloud/log/storage.

## Topologi

```text
Browser
  ├── Vercel project 1: frontend/ (Next.js)
  └── Vercel project 2: backend/  (Express API)
            └── Supabase (Postgres + Auth + Storage + RLS)
```

## 1. Supabase

1. Pastikan project aktif; catat `Project URL`, `anon key`, `service_role key`.
2. Link + push migration:

   ```bash
   cd backend
   supabase link --project-ref <ref>
   supabase db push
   ```

3. Jalankan `backend/supabase/seed.sql` lewat SQL Editor (atau service role).
4. Authentication → URL Configuration:
   - Site URL: `https://<frontend>.vercel.app`
   - Redirect URLs: `http://localhost:3000/**`, `https://<frontend>.vercel.app/**`
5. Untuk demo: matikan email confirmation.
6. Verifikasi: `https://<ref>.supabase.co/auth/v1/health` = 200.

## 2. Backend Vercel (`jobtrack-api`)

- Import repo GitHub → **Root Directory = `backend`**.
- Framework: Other (Node.js).
- Install: `npm ci`; Build: `npm run build`.
- Region: `sin1`.
- Env:

| Name | Nilai |
|---|---|
| `SUPABASE_URL` | Project URL |
| `SUPABASE_ANON_KEY` | anon key |
| `SUPABASE_SERVICE_ROLE_KEY` | service role key (server only) |
| `CORS_ORIGIN` | `https://<frontend>.vercel.app,http://localhost:3000` |
| `ADMIN_EMAILS` | email admin log viewer |
| `LOG_LEVEL` | `info` |
| `NODE_ENV` | `production` |

- `vercel.json` sudah berisi rewrite ke `/api` + `includeFiles: openapi.yaml`.
- Deploy → cek:
  - `https://<api>.vercel.app/health` = 200
  - `https://<api>.vercel.app/openapi.json`
  - `https://<api>.vercel.app/docs`

## 3. Frontend Vercel (`jobtrack-web`)

- Import repo GitHub → **Root Directory = `frontend`**.
- Framework: Next.js.
- Env:

| Name | Nilai |
|---|---|
| `NEXT_PUBLIC_API_URL` | `https://<api>.vercel.app` |
| `NEXT_PUBLIC_SUPABASE_URL` | Project URL |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | anon key |
| `NEXT_PUBLIC_SITE_URL` | `https://<frontend>.vercel.app` |

- Deploy → cek landing, `/jobs`, login.

## 4. Smoke test production

- [ ] Landing 200.
- [ ] `/jobs` menampilkan data.
- [ ] Login seeker/employer.
- [ ] Apply → aplikasi muncul.
- [ ] Employer create job → tampil di listing.
- [ ] Applicant status berubah → seeker melihat.
- [ ] CV upload/download.
- [ ] Notifikasi muncul.
- [ ] `/admin/logs` bisa dibuka admin.
- [ ] Tidak ada CORS error di console.

## 5. Rollback

- Vercel → Deployments → pilih deployment stabil → **Promote to Production**.
- Lakukan untuk frontend dan backend.
- Catat waktu, alasan, dan hasil di evidence.

## 6. Evidence

- Screenshot 2 project Vercel.
- Screenshot production deployment sukses.
- Screenshot preview deployment dari PR.
- Live URL frontend + API `/health`.
- Screenshot rollback (opsional).
