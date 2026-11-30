# UAS Slide Outline — JobTrack

> Struktur mengikuti instruksi UAS: 1 Judul, 2 Ringkasan UTS→UAS, 3 Fitur,
> 4 CI/CD, 5 Deployment, 6 Logging, 8 Demo Aplikasi.
> **Full PPT dibuat Hanif.** Farid hanya menyiapkan materi teknis slide 4–6
> dan screenshot pendukung (handoff di bawah).

## Slide 1 — Judul Proyek & Anggota

- **JobTrack** — Mini Job Portal
- UAS Praktikum POPL B
- T. Farid Haqi — Backend, CI/CD, Deployment, Logging
- Ahmad Hanif — Frontend, Fitur Baru, Presentasi
- Repo: `https://github.com/FARIDHAQI00/JobTrack`
- Live: `https://job-track-ivory-omega.vercel.app` + URL API

## Slide 2 — Ringkasan UTS → UAS

| UTS | UAS |
|---|---|
| Next.js frontend + mock/Supabase | Frontend tetap Next.js, data lewat REST API |
| Server actions + repository di Next.js | Backend Express terpisah di `backend/` |
| 22 user story | + US-23 CV upload, US-24 notifikasi, US-25 logging, US-26 CI/CD |
| Docker + Vercel | GitHub Actions + Vercel 2 project + custom logger |
| Belum ada CI/CD & logging | CI/CD + `app_logs` + `/admin/logs` |

Screenshot pendukung: commit history, backlog/Jira, struktur folder.

## Slide 3 — Fitur yang Dikembangkan

**Fitur UTS selesai:**
- Auth, job discovery (search/filter/detail), apply, saved jobs, profil.
- Employer dashboard, CRUD job, applicants, status kandidat, company profile.

**Fitur lanjutan UAS (2):**
- **Upload CV** — Supabase Storage, signed URL, employer view.
- **Notifikasi in-app** — bell + badge, trigger Postgres, mark read.

Screenshot: profil + CV, bell notifikasi, dashboard employer.

## Slide 4 — CI/CD (Farid)

**Judul:** CI/CD dengan GitHub Actions

**Alur:**
```text
Push / Pull Request
   ↓
Frontend job: npm ci → lint → typecheck → test → build
Backend job : npm ci → lint → typecheck → test → build
Supabase job: start → db reset → test db (bonus)
   ↓
PR: preview Vercel + status checks
   ↓
Merge ke main: production Vercel + deploy hook (opsional)
```

**Cuplikan YAML:**
```yaml
name: CI
on:
  push: { branches: [main] }
  pull_request:
jobs:
  frontend:
    runs-on: ubuntu-latest
    defaults: { run: { working-directory: frontend } }
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with: { node-version: 22, cache: npm, cache-dependency-path: frontend/package-lock.json }
      - run: npm ci
      - run: npm run lint
      - run: npm run build
  backend:
    runs-on: ubuntu-latest
    defaults: { run: { working-directory: backend } }
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with: { node-version: 22, cache: npm, cache-dependency-path: backend/package-lock.json }
      - run: npm ci
      - run: npm run lint
      - run: npm run build
```

**Screenshot wajib:**
1. File `.github/workflows/ci.yml`.
2. GitHub Actions run hijau (frontend + backend).
3. PR checks + branch protection.

**Speaker notes:**
- Minimal requirement build + lint; kita tambah typecheck, test, dan Supabase RLS.
- `supabase` job `continue-on-error` agar RLS tetap terlihat tanpa memblokir CI utama.
- CD: Vercel Git integration (preview per PR, production dari main) + deploy hook opsional.

## Slide 5 — Deployment (Farid)

**Judul:** Deployment Vercel + Supabase

**Arsitektur:**
```text
Browser
  ├── Vercel: frontend/ (Next.js)
  └── Vercel: backend/  (Express API)
            └── Supabase (Postgres + Auth + Storage + RLS)
```

**Platform:** Vercel (2 project) + Supabase.

**URL:**
- Frontend: `https://job-track-ivory-omega.vercel.app`
- API: `https://<backend-vercel>.vercel.app` (isi setelah deploy)
- API docs: `https://<backend-vercel>.vercel.app/docs`

**Env (ringkas):**
| Frontend | Backend |
|---|---|
| `NEXT_PUBLIC_API_URL` | `SUPABASE_URL` |
| `NEXT_PUBLIC_SUPABASE_URL` | `SUPABASE_ANON_KEY` |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | `SUPABASE_SERVICE_ROLE_KEY` |
| `NEXT_PUBLIC_SITE_URL` | `CORS_ORIGIN`, `ADMIN_EMAILS`, `LOG_LEVEL` |

**Screenshot wajib:**
1. Vercel project frontend (production sukses).
2. Vercel project backend (production sukses).
3. Live frontend + API `/health`.
4. Preview deployment dari PR.

**Speaker notes:**
- Root Directory frontend = `frontend`, backend = `backend`.
- Backend Express dibungkus `api/index.ts` + rewrite `vercel.json`.
- Rollback: promote deployment sebelumnya di Vercel.

## Slide 6 — Logging (Farid)

**Judul:** Custom Logger + Supabase `app_logs`

**Pilihan:** custom logger (salah satu opsi yang diizinkan instruksi; tidak perlu Grafana).

**Alur:**
```text
Request → request-id → request-logger → controller/service
        → logger JSON stdout + insert app_logs (service role)
        → /admin/logs (admin only)
```

**Schema ringkas:**
`level`, `event`, `message`, `request_id`, `user_id`, `role`, `method`, `path`,
`status_code`, `duration_ms`, `error_name`, `stack`, `metadata`, `created_at`.

**Screenshot wajib:**
1. `/admin/logs` berisi beberapa row.
2. Detail log dengan request ID + metadata.
3. Tabel `app_logs` di Supabase.

**3 kasus debugging (ringkas):**
1. **Production 500** — Supabase host NXDOMAIN → aktifkan project/update env → 200.
2. **401 token invalid** — `supabase.auth.getUser` gagal → refresh/redirect login.
3. **404 endpoint salah** — request ID di response → cari di log → pakai route dari `/docs`.

Detail: `docs/uas/debugging-cases.md`.

**Speaker notes:**
- Redaction: password, token, authorization, service role, signed URL, JWT.
- Fallback stdout jika service role/DB gagal; logging tidak memblokir request.
- Retention: `DELETE /admin/logs/cleanup?before=<ISO>`.

## Slide 8 — Demo Aplikasi (Farid + Hanif)

**Demo Job Seeker (Hanif):**
login → cari/filter → detail → apply → notifikasi → upload CV.

**Demo Employer (Farid/Hanif):**
login → dashboard → buat job → applicants → lihat CV → ubah status.

**Demo DevOps (Farid):**
GitHub Actions run → Vercel deployment → `/admin/logs` → 3 kasus debugging.

**Fallback:** screenshot/video jika live demo gagal.

## Handoff Farid → Hanif

- [x] Isi slide 4–6 (file ini).
- [ ] Screenshot CI/CD setelah push ke GitHub.
- [ ] Screenshot Vercel setelah deploy.
- [ ] Screenshot `/admin/logs` setelah service role key tersedia.
- [ ] Review desain deck bersama.
