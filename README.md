# JobTrack

[![CI](https://github.com/FARIDHAQI00/JobTrack/actions/workflows/ci.yml/badge.svg)](https://github.com/FARIDHAQI00/JobTrack/actions/workflows/ci.yml)

Mini job portal berbasis web yang mempertemukan **Job Seeker** dan **Employer**: mencari lowongan, melamar, mengelola lowongan, sampai memantau status rekrutmen.

| Informasi | Nilai |
|---|---|
| Live frontend | https://job-track-ivory-omega.vercel.app |
| Live API | `https://<backend-vercel>.vercel.app` — isi setelah deploy backend |
| Docker Hub | [faridhaqi/jobtrack:v1-UTS](https://hub.docker.com/r/faridhaqi/jobtrack) — `docker pull faridhaqi/jobtrack:v1-UTS` (`docs-blueprint/docker.md`) |
| Demo mode | Tanpa konfigurasi Supabase, aplikasi berjalan dengan data & akun demo |

## Fitur

**Public** — landing, daftar lowongan, pencarian + filter (kategori, lokasi, tipe), detail lowongan.

**Job Seeker** — register/login, dashboard ringkasan, melamar dengan surat lamaran, riwayat + progres status, simpan lowongan, kelola profil.

**Employer** — register/login, dashboard KPI + hiring pipeline, buat/edit/tutup/hapus lowongan, daftar kandidat + ubah status (validasi transisi), profil perusahaan (tampil di detail lowongan).

**UX** — responsif sampai mobile, aksesibilitas dasar (label, focus state, target sentuh), toast feedback, state loading/empty/error.

## Tech Stack

| Layer | Teknologi |
|---|---|
| Framework | Next.js 16 (App Router) + TypeScript |
| Backend API | Express 5 + TypeScript (REST, Zod, Supabase) |
| UI | Tailwind CSS v4 + shadcn/ui + Lucide |
| Data | Supabase PostgreSQL + RLS (backend service/repository) |
| Auth | Supabase Auth + Bearer token ke REST API |
| Hosting | Vercel (frontend + API, production + preview) |
| CI/CD | GitHub Actions (lint, typecheck, test, build) |
| Logging | Custom logger JSON + Supabase `app_logs` + `/admin/logs` |
| Container | Docker (multi-stage, standalone output) |
| Testing | Vitest + Testing Library + Supertest |
| Manajemen | Jira/GitHub Issues (Scrum, sprint 2 minggu) |

## Struktur Repository

```text
frontend/   # Next.js 16 App Router (UI + server components)
backend/    # Express API + Supabase (migrations, seed, RLS tests)
docs/       # backlog, sprint, evidence, presentasi
docs-blueprint/  # dokumen blueprint produk & arsitektur
scripts/    # sync-env.mjs (master env → FE/BE)
```

> **Vercel:** frontend Root Directory = `frontend`, backend Root Directory = `backend`. Lihat `docs/uas/manual-setup.md`.

## Environment Lokal (Satu File di Root)

```bash
cp .env.example .env.local
# isi root .env.local — ada section FE dan BE
node scripts/sync-env.mjs
```

- File master: **`.env.local`** (root) — jangan di-commit.
- Script membuat otomatis:
  - `frontend/.env.local` (hanya key FE)
  - `backend/.env` (hanya key BE)
- `npm run dev` di frontend/backend juga otomatis sync lewat `predev`.
- Key BE seperti `SUPABASE_SERVICE_ROLE_KEY` **tidak pernah** masuk ke frontend.

## Menjalankan Lokal

```bash
cd frontend
npm install
npm run dev
```

Backend (terminal terpisah):

```bash
cd backend
npm install
npm run dev
```

Buka http://localhost:3000. Tanpa environment Supabase, aplikasi otomatis masuk **demo mode**:

| Peran | Email | Password |
|---|---|---|
| Job Seeker | `seeker@demo.jobtrack` | `demo1234` |
| Employer | `employer@demo.jobtrack` | `demo1234` |

Script (dijalankan dari `frontend/`):

```bash
npm run lint        # ESLint
npm run typecheck   # tsc --noEmit
npm test            # Vitest (unit test)
npm run build       # production build
npm run start       # jalankan hasil build
```

## Supabase

Isi kredensial Supabase di **root `.env.local`** (section FE + BE), lalu sync:

```bash
node scripts/sync-env.mjs

cd backend
supabase start               # butuh Docker
supabase db reset            # jalankan migration + seed
npm run check:supabase       # cek secret key + akses app_logs/profiles
```

`SUPABASE_SERVICE_ROLE_KEY` hanya ada di `backend/.env`; jangan pernah menaruhnya di frontend.

Supabase key baru:

- **Publishable key** (`sb_publishable_...`) = pengganti anon → `NEXT_PUBLIC_SUPABASE_ANON_KEY`.
- **Secret key** (`sb_secret_...`) = pengganti service_role → `SUPABASE_SERVICE_ROLE_KEY`.
- Legacy `anon`/`service_role` JWT masih tersedia lewat **View legacy API keys**.

Detail: `docs-blueprint/supabase.md` (auth, RLS, migration, storage).

## Docker

```bash
cd frontend
docker build -t faridhaqi/jobtrack:v1-UTS .
docker run --rm -p 3000:3000 \
  -e NEXT_PUBLIC_SUPABASE_URL=... \
  -e NEXT_PUBLIC_SUPABASE_ANON_KEY=... \
  faridhaqi/jobtrack:v1-UTS

docker push faridhaqi/jobtrack:v1-UTS
```

Tag wajib berakhiran `-UTS`; tanpa env Supabase image berjalan pada demo mode. Detail: `docs-blueprint/docker.md`.

## Struktur Singkat

```text
frontend/
├── src/
│   ├── app/            # route: (public), seeker, employer, login/register
│   ├── components/     # ui (shadcn), layout, shared
│   ├── features/       # auth, jobs, applications, applicants, seeker, employer
│   ├── domain/         # entity, status, aturan transisi (UI)
│   ├── repositories/   # sementara di frontend; dipindah ke backend bertahap
│   ├── services/       # sementara di frontend; dipindah ke backend bertahap
│   └── lib/            # auth, supabase client, filters, format
backend/
└── supabase/           # config, migrations, seed, tests
docs/                   # backlog, sprint, presentasi, evidence
docs-blueprint/         # dokumen blueprint & panduan (prd, arsitektur, deployment)
```

> Catatan: pemisahan kode backend (Express API) dilakukan bertahap pada task F-03/F-06. Setelah itu `frontend/` hanya berisi UI + auth client.

Mode Supabase frontend menggunakan REST API lewat `frontend/src/lib/api` dan `NEXT_PUBLIC_API_URL`. Mode demo lokal masih mempertahankan data mock tanpa Supabase. Fitur CV, notifikasi, dan log viewer membutuhkan backend serta migration terbaru. Detail status dan checklist integrasi: [handoff Hanif](docs/uas/hanif-handoff.md).

Draft presentasi UAS: [PPTX](docs/presentation/JobTrack_UAS_Draft.pptx) dan [PDF](docs/presentation/JobTrack_UAS_Draft.pdf). Bukti fitur production yang belum tersedia ditandai pada slide.

## Dokumentasi

| Dokumen | Isi |
|---|---|
| `docs-blueprint/prd.md` | Product requirement, user story, prioritas |
| `docs-blueprint/architecture.md` | Arsitektur, folder, deployment topology |
| `docs-blueprint/database.md` | Skema, relasi, RLS |
| `docs-blueprint/design.md` | Design system, token, wireframe 14 layar |
| `docs-blueprint/designpattern.md` | Container-Presenter, Hooks, Repository, OOP service |
| `docs-blueprint/roadmap.md` | Phase 0-7 dan pembagian sprint |
| `docs-blueprint/git.md` | Branch naming dan commit convention |
| `docs-blueprint/docker.md` / `vercel.md` / `supabase.md` | Panduan deployment |
| `docs-blueprint/testing.md` / `jira.md` | Strategi testing dan Scrum/Jira |
| `docs/backlog/` | Backlog awal + sprint plan |
| `docs/sprint/` | Catatan per sprint |
| `docs/presentation/` | Slide outline + demo script |

## Tim

Dikerjakan oleh **2 anggota** (sesuai requirement tugas). Kontribusi masing-masing terlihat pada riwayat branch, commit, dan pull request di repository ini.
