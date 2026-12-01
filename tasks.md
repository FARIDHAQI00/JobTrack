# JobTrack — Tasks UAS Praktikum POPL B

> **Status:** sedang dikerjakan — F-01…F-05 selesai (29 Nov 2026)
> **Tanggal disusun:** 29 November 2026
> **Tim:** T. Farid Haqi (**backend existing** + pisah folder + CI/CD + deploy + logger) · Ahmad Hanif (**backend + frontend 2 fitur baru** + **full PPT**)
> **Repo:** https://github.com/FARIDHAQI00/JobTrack
> **Live:** https://job-track-ivory-omega.vercel.app — **200** (29 Nov 2026; sudah pulih)
> **Referensi tugas:** `docs/persyaratan uts.md` + screenshot ketentuan UAS POPL B
>
> **Aturan pembagian tegas:**
> - **Farid:** refactor backend existing (F-01…F-11), pisah folder `frontend/` + `backend/`, custom logger (F-12), seed/regression (F-13), CI/CD (F-14), deploy (F-15), materi teknis PPT (F-16).
> - **Hanif:** backend **dan** frontend 2 fitur baru — CV upload (H-08 backend, H-09 frontend) dan notifikasi (H-10 backend, H-11 frontend) — plus **full PPT** (H-16…H-22).
> - Frontend existing (H-01…H-07, H-12…H-15) = Hanif. Backend existing = Farid.
> - Farid hanya review/integrasi untuk backend 2 fitur baru; bukan pemilik task H-08/H-10.
>
> **Update Hanif (1 Des 2026):** implementasi lokal REST API, CV, notifikasi, admin log viewer, test, dan draft PPT/PDF tersedia. Status per task dan bukti yang masih dibutuhkan tercatat di [docs/uas/hanif-handoff.md](docs/uas/hanif-handoff.md). Checkbox final menunggu review dan uji production.

---

## 0. Cara Pakai Dokumen Ini

1. Kerjakan **Phase 0 dulu** — jangan mulai coding fitur sebelum blocker Supabase beres.
2. Satu task = satu branch = satu PR = minimal satu commit. Jangan gabung banyak task dalam satu commit besar.
3. Setiap PR direview anggota lain (Farid review PR Hanif, Hanif review PR Farid).
4. Centang checkbox hanya kalau **kode + test + bukti** sudah ada.
5. Update `docs/backlog/` dan Jira/GitHub Issues setiap kali task selesai.
6. Semua screenshot disimpan di `docs/uas/evidence/` dengan nama file yang sudah ditentukan di §15.

**Legenda:** `[ ]` belum · `[~]` sedang dikerjakan · `[x]` selesai

---

## 1. Traceability Matrix — 100% Requirement UAS

| # | Requirement di instruksi UAS | Implementasi yang akan dibuat | Bukti untuk PPT | Owner | Task |
|---|---|---|---|---|---|
| R1 | Melanjutkan pengembangan project UTS: menyelesaikan fitur belum selesai, **termasuk backend**, meneruskan backlog | Backend Express REST API, Supabase aktif, migrasi + seed + RLS, frontend/backend dipisah, 2 fitur lanjutan | Screenshot app, API docs, backlog UAS, commit history | Farid + Hanif | F-01…F-16, H-01…H-22 |
| R2 | CI/CD GitHub Actions, minimal **build + lint** | `.github/workflows/ci.yml`: frontend + backend (lint, typecheck, test, build) + Supabase RLS test; branch protection | YAML snippet, screenshot pipeline hijau, PR checks | Farid | F-14 |
| R3 | Deployment di platform bebas (Vercel/Netlify/Railway/Cloudflare/AWS/GCP) | Vercel: 1 project frontend + 1 project API; Supabase sebagai database/auth/storage | Live URL, screenshot 2 project Vercel, deploy log | Farid | F-15 |
| R4 | Logging pakai Grafana/Loki, Redis, **atau custom logger** | Custom logger terstruktur JSON → stdout Vercel + tabel `app_logs` + halaman `/admin/logs` | Screenshot log viewer, tabel Supabase, 1–3 kasus debugging | Farid + Hanif | F-12, H-12, S-03 |
| R5 | Project bisa demo app seperti produk final siap deploy | Smoke test end-to-end, seed demo, demo script, rehearsal | Screenshot/video demo, checklist smoke test | Farid + Hanif | S-01…S-06 |
| P1 | PPT poin 1: Judul Proyek & Anggota Kelompok | Slide 1 | Nama app, anggota, repo, live URL | Hanif | H-16 |
| P2 | PPT poin 2: Ringkasan Project UTS → UAS | Slide 2 | Tabel UTS vs UAS, backlog, commit | Hanif | H-16 |
| P3 | PPT poin 3: Fitur yang Dikembangkan (UTS selesai + lanjutan minimal 1–2 + screenshot) | Slide 3 | Screenshot fitur UTS + CV upload + notifikasi | Hanif | H-17 |
| P4 | PPT poin 4: CI/CD (workflow, cuplikan YAML, bukti pipeline) | Slide 4 | YAML, screenshot run hijau | Hanif + Farid | H-18 + F-16 |
| P5 | PPT poin 5: Deployment (platform, link online, bukti deploy) | Slide 5 | URL live, screenshot Vercel | Hanif + Farid | H-19 + F-16 |
| P6 | PPT poin 6: Logging (tools, screenshot log, 1–3 kasus debugging) | Slide 6 | Log viewer, tabel log, 3 kasus | Hanif + Farid | H-20 + F-16 |
| P7 | PPT poin 8 (di instruksi): Demo Aplikasi | Slide 7/8 | Demo script + live demo | Hanif + Farid | H-21 |
| SUB | Pengumpulan: PDF PPT atau link Canva publik | Export PDF + link Canva view-only | File PDF / link Canva | Hanif | H-22 |
| DIS | Setiap anggota wajib bekerja, dibuktikan commit GitHub | Branch + commit terpisah, PR review silang, evidence commit | Screenshot commit/branch masing-masing | Farid + Hanif | S-07 |

> Catatan: instruksi menomori PPT 1–6 lalu langsung **8. Demo Aplikasi**. Di deck, kita tetap tampilkan demo sebagai slide terakhir; boleh diberi label “8. Demo Aplikasi” agar sama persis dengan instruksi.

---

## 2. Audit Kondisi Sekarang (UTS → UAS)

### 2.1 Sudah selesai di UTS

- Next.js 16 App Router + TypeScript + Tailwind v4 + shadcn/ui.
- 22 user story: auth, job discovery, job seeker, employer, shared UI/UX.
- Dual mode mock/Supabase + repository pattern + service layer.
- Supabase schema + RLS + seed + pgTAP test (12/12).
- Docker image `faridhaqi/jobtrack:v1-UTS` sudah di-push.
- Vercel production pernah live.
- Dokumentasi: PRD, arsitektur, database, design system, sprint, evidence, slide outline UTS.
- Unit test Vitest 36 test.

### 2.2 Gap yang harus diselesaikan di UAS

| Gap | Dampak | Solusi |
|---|---|---|
| Supabase project `qplsfdrnftpbbvfrooma.supabase.co` **NXDOMAIN** | Live Vercel 500, backend mati | Aktifkan/buat ulang project, update env, migrasi + seed |
| Backend masih menyatu di Next.js (server actions + repository) | Belum ada pemisahan frontend/backend | Buat Express REST API di `backend/`, frontend murni UI |
| Belum ada CI/CD | Requirement R2 belum terpenuhi | GitHub Actions `ci.yml` |
| Belum ada logging | Requirement R4 belum terpenuhi | Custom logger + `app_logs` + log viewer |
| Belum ada fitur lanjutan | Requirement R1/P3 belum terpenuhi | CV upload + notifikasi in-app |
| Struktur folder masih root Next.js + `supabase/` | Sulit dijelaskan sebagai frontend/backend | Monorepo `frontend/` + `backend/` |
| Commit Hanif hanya 3 vs Farid 21 | Disclaimer kontribusi berisiko | Hanif pegang branch frontend + PPT |
| Slide UAS belum ada | Pengumpulan belum siap | Slide outline + deck final |
| README masih memakai URL live yang 500 | Bukti deployment tidak valid | Update setelah deploy baru |

### 2.3 Blocker kritis — kerjakan paling awal

**B-01. Supabase project tidak aktif.**
- URL lama tidak resolve dari Google DNS (8.8.8.8) maupun Cloudflare (1.1.1.1).
- Live Vercel 500.
- **Aksi:** buka Supabase Dashboard → cek project → copy **Project URL** + **anon key** + **service_role key**. Kalau project sudah dihapus, buat project baru region Singapore (`ap-southeast-1`).
- **Jangan lanjut ke Phase 1 sebelum** `https://<project-ref>.supabase.co/auth/v1/health` mengembalikan 200.

---

## 3. Keputusan Arsitektur Final

### 3.1 Stack final

| Layer | Teknologi | Alasan |
|---|---|---|
| Frontend | Next.js 16 + TypeScript + Tailwind v4 + shadcn/ui | Sudah ada, UI matang |
| Backend API | **Express 5 + TypeScript** | Familiar, ringan, mudah dipahami asisten/dosen |
| Validasi | Zod | Schema request/response + type safety |
| Database/Auth/Storage | Supabase (Postgres + Auth + Storage + RLS) | Sudah ada, backend nyata, gratis |
| API docs | OpenAPI + Swagger UI | Bukti kontrak API untuk PPT |
| Testing | Vitest + Supertest (backend), Vitest + Testing Library (frontend), pgTAP (RLS) | Konsisten dengan stack sekarang |
| CI/CD | GitHub Actions | Requirement R2 |
| Deployment | Vercel (frontend + API) | Requirement R3, satu platform |
| Logging | Custom logger + Supabase `app_logs` + `/admin/logs` | Requirement R4, tanpa akun eksternal |
| Container | Docker (opsional/regression UTS) | Tidak wajib UAS, tapi jangan sampai rusak |

### 3.2 Kenapa bukan Go?

- Instruksi UAS **tidak mewajibkan** bahasa backend tertentu; hanya “menyelesaikan backend”.
- Project sudah TypeScript dari frontend sampai service/repository. Pindah ke Go = rewrite auth, authorization, storage, notifikasi, deployment, CORS.
- Supabase sudah menjadi backend (Postgres + Auth + Storage + RLS); Express hanya lapisan API di depannya.
- Satu bahasa (TypeScript) lebih mudah dirawat 2 orang dan lebih cepat selesai.
- **Keputusan: tetap TypeScript/Express. Go tidak dipakai.**

### 3.3 Kenapa custom logger, bukan Grafana?

- Instruksi tertulis: “Grafana/Loki, Redis, **atau custom logger** (pilih salah satu)”.
- Custom logger = pilihan yang sah, tanpa akun/token eksternal, dan lebih mudah didemokan.
- Log tetap **terstruktur JSON**, disimpan ke Supabase, dan punya viewer sendiri.
- Kalau nanti butuh Grafana, `app_logs` bisa jadi sumber data; tidak perlu sekarang.

### 3.4 Diagram arsitektur

```text
┌─────────────────────────────┐
│ Browser                     │
│  Next.js frontend (Vercel)  │
│  - UI murni                 │
│  - Supabase Auth session    │
│  - fetch REST API           │
└──────────────┬──────────────┘
               │ HTTPS + Bearer access token
               ▼
┌─────────────────────────────┐
│ Express API (Vercel)        │
│  - JWT verification         │
│  - Zod validation           │
│  - business logic           │
│  - custom logger            │
└──────────────┬──────────────┘
               │ supabase-js (user token + service role)
               ▼
┌─────────────────────────────┐
│ Supabase                    │
│  - PostgreSQL + RLS         │
│  - Auth (email/password)    │
│  - Storage bucket `cvs`     │
│  - tabel app_logs           │
│  - tabel notifications      │
└─────────────────────────────┘
```

### 3.5 Struktur folder target

```text
jobtrack/
├── frontend/                         # HANIF — UI murni
│   ├── src/
│   │   ├── app/                      # route pages
│   │   ├── components/               # UI + layout
│   │   ├── features/                 # komponen per fitur (tanpa actions backend)
│   │   ├── hooks/                    # hook UI (notifikasi, upload, dll.)
│   │   ├── lib/
│   │   │   ├── api/                  # API client + tipe DTO
│   │   │   ├── auth/                 # guard + session helper
│   │   │   ├── supabase/             # HANYA auth client (browser/server)
│   │   │   └── format.ts, utils.ts
│   │   └── domain/                   # tipe UI + label status
│   ├── public/
│   ├── package.json
│   ├── package-lock.json
│   ├── next.config.ts
│   ├── tsconfig.json
│   ├── eslint.config.mjs
│   ├── postcss.config.mjs
│   ├── vitest.config.mts
│   ├── vitest.setup.ts
│   ├── components.json
│   ├── Dockerfile                    # opsional, update path
│   └── .env.example
├── backend/                          # FARID (existing) + HANIF (2 fitur baru)
│   ├── src/
│   │   ├── app.ts                    # express app (tanpa listen)
│   │   ├── index.ts                  # local server (listen)
│   │   ├── config/env.ts             # validasi env pakai Zod
│   │   ├── middleware/
│   │   │   ├── auth.ts               # requireAuth, requireRole
│   │   │   ├── request-id.ts
│   │   │   ├── request-logger.ts
│   │   │   ├── error-handler.ts
│   │   │   ├── validate.ts
│   │   │   └── cors.ts
│   │   ├── routes/                   # FARID — auth, jobs, applications, saved,
│   │   │                             # profiles, dashboards, logs, health
│   │   ├── controllers/              # FARID
│   │   ├── services/                 # FARID — business logic existing
│   │   ├── repositories/             # FARID — Supabase + mock existing
│   │   ├── domain/                   # FARID — entity + status transition
│   │   ├── schemas/                   # FARID — Zod request/response existing
│   │   ├── modules/                  # HANIF — 2 fitur baru
│   │   │   ├── cv/                   # H-08: routes, controller, service, schema, storage
│   │   │   └── notifications/        # H-10: routes, controller, service, schema
│   │   └── lib/
│   │       ├── supabase.ts            # user client + admin client (shared, Farid)
│   │       ├── logger.ts              # custom logger + sink app_logs (Farid)
│   │       ├── errors.ts              # AppError + error codes (shared, Farid)
│   │       └── async-handler.ts       # shared, Farid
│   ├── api/index.ts                   # entry Vercel serverless
│   ├── supabase/
│   │   ├── config.toml
│   │   ├── migrations/
│   │   ├── seed.sql
│   │   └── tests/rls.test.sql
│   ├── tests/                         # unit + integration (supertest)
│   ├── openapi.yaml
│   ├── vercel.json
│   ├── package.json
│   ├── package-lock.json
│   ├── tsconfig.json
│   ├── eslint.config.mjs
│   ├── vitest.config.ts
│   └── .env.example
├── docs/
│   ├── uas/
│   │   ├── architecture.md
│   │   ├── api-contract.md
│   │   ├── logging.md
│   │   ├── ci-cd.md
│   │   ├── deployment.md
│   │   ├── debugging-cases.md
│   │   └── evidence/                  # screenshot + file bukti
│   ├── presentation/
│   │   ├── uas-slide-outline.md
│   │   └── uas-demo-script.md
│   ├── backlog/
│   └── sprint/
├── .github/workflows/ci.yml
├── README.md
└── .gitignore
```

### 3.6 Aturan “frontend pure UI”

- `frontend/` **tidak boleh** mengimpor `@/repositories`, `@/services`, atau service role key.
- `frontend/` hanya boleh memakai Supabase untuk **auth/session**, bukan query data.
- Semua data lewat `frontend/src/lib/api/*`.
- `backend/` tidak boleh mengimpor kode dari `frontend/`.
- Tipe DTO boleh duplikat di kedua sisi; kontrak resmi ada di `docs/uas/api-contract.md` dan `backend/openapi.yaml`.

### 3.7 Alur auth

```text
Login/Register (frontend)
  → Supabase Auth (email/password)
  → session cookie via @supabase/ssr
  → frontend ambil access_token
  → fetch API dengan header Authorization: Bearer <token>
  → Express verifikasi token (supabase.auth.getUser)
  → ambil role dari profiles
  → requireRole / ownership check
  → Supabase client dengan token user (RLS tetap aktif)
```

- Email confirmation **dimatikan** untuk demo UAS (Supabase Auth → Providers → Email → Confirm email off), atau tambahkan `/auth/callback` kalau tetap ingin konfirmasi.
- Service role key **hanya** di backend, tidak pernah di frontend.

### 3.8 Alur logging

```text
Request masuk
  → request-id middleware (X-Request-Id)
  → request logger mencatat method, path, user, mulai
  → controller/service mencatat event domain
  → response selesai: status, durasi
  → logger menulis JSON ke stdout (Vercel logs)
  → logger menyimpan row ke Supabase app_logs (service role)
  → /admin/logs membaca app_logs lewat API (admin only)
```

---

## 4. Kontrak API (Ringkas)

**Base URL lokal:** `http://localhost:4000` · **Production:** `https://<backend-vercel>.vercel.app`

**Auth header:** `Authorization: Bearer <supabase_access_token>`

**Response sukses:**
```json
{ "data": {}, "meta": { "page": 1, "total": 0 } }
```

**Response error:**
```json
{ "error": { "code": "VALIDATION_ERROR", "message": "Pesan ramah pengguna", "details": [] } }
```

| Method | Endpoint | Role | Fungsi |
|---|---|---|---|
| GET | `/health` | public | Health check |
| GET | `/auth/me` | auth | User + role + isAdmin |
| GET | `/jobs` | public | List lowongan + filter + pagination |
| GET | `/jobs/:id` | public | Detail lowongan |
| GET | `/companies/by-name/:name` | public | Company untuk detail job |
| POST | `/seeker/jobs/:id/apply` | seeker | Melamar |
| GET | `/seeker/applications` | seeker | Riwayat lamaran |
| GET | `/seeker/saved-jobs` | seeker | Lowongan tersimpan |
| POST | `/seeker/saved-jobs/:jobId` | seeker | Simpan |
| DELETE | `/seeker/saved-jobs/:jobId` | seeker | Hapus simpanan |
| GET | `/seeker/profile` | seeker | Profil seeker |
| PUT | `/seeker/profile` | seeker | Update profil |
| POST | `/seeker/profile/cv/upload-url` | seeker | Signed upload URL CV |
| PUT | `/seeker/profile/cv` | seeker | Simpan path CV setelah upload |
| DELETE | `/seeker/profile/cv` | seeker | Hapus CV |
| GET | `/seeker/profile/cv` | seeker | Signed download URL CV |
| GET | `/seeker/dashboard` | seeker | Agregasi dashboard |
| GET | `/employer/jobs` | employer | Lowongan milik employer |
| POST | `/employer/jobs` | employer | Buat lowongan |
| GET | `/employer/jobs/:id` | employer | Detail lowongan miliknya |
| PATCH | `/employer/jobs/:id` | employer | Update lowongan |
| POST | `/employer/jobs/:id/close` | employer | Tutup lowongan |
| DELETE | `/employer/jobs/:id` | employer | Hapus lowongan |
| GET | `/employer/jobs/:id/applicants` | employer | Kandidat |
| PATCH | `/employer/applications/:id/status` | employer | Ubah status kandidat |
| GET | `/employer/applications/:id/cv` | employer | Signed URL CV kandidat |
| GET | `/employer/profile` | employer | Profil perusahaan |
| PUT | `/employer/profile` | employer | Update profil perusahaan |
| GET | `/employer/dashboard` | employer | Agregasi dashboard |
| GET | `/notifications` | auth | List notifikasi sendiri |
| GET | `/notifications/unread-count` | auth | Jumlah belum dibaca |
| PATCH | `/notifications/:id/read` | auth | Tandai dibaca |
| PATCH | `/notifications/read-all` | auth | Tandai semua |
| GET | `/admin/logs` | admin | List log + filter |
| GET | `/admin/logs/:id` | admin | Detail log |
| GET | `/openapi.json` | public | OpenAPI spec |
| GET | `/docs` | public | Swagger UI |

**Error code standar:** `VALIDATION_ERROR` (400), `UNAUTHORIZED` (401), `FORBIDDEN` (403), `NOT_FOUND` (404), `CONFLICT` (409), `RATE_LIMITED` (429), `INTERNAL_ERROR` (500).

---

## 5. Pembagian Tugas

### 5.1 Ringkasan

| Area | Farid | Hanif |
|---|---|---|
| Backend API existing | ✅ Express, routes, controllers, services, repositories | Review + konsumsi API |
| Backend fitur baru | Review + integrasi | ✅ modul CV (H-08) + notifikasi (H-10) |
| Supabase existing | ✅ migrasi, RLS, seed, pgTAP existing | Auth client + session |
| Fitur baru (UI) | Review + integrasi | ✅ UI CV (H-09) + notifikasi (H-11) |
| CI/CD | ✅ workflow + branch protection | ✅ verifikasi PR + screenshot |
| Deployment | ✅ Vercel frontend + API, env, CORS | ✅ smoke test + evidence |
| Logging | ✅ logger + endpoint logs | ✅ halaman `/admin/logs` |
| Dokumentasi | ✅ API, arsitektur, deployment, logging | ✅ README UI, PPT, demo script |
| PPT | ✅ materi teknis slide 4–6 (F-16) | ✅ **full PPT**: desain, slide 1–3/7–8, export, submit |
| Demo | ✅ demo employer + DevOps | ✅ demo seeker + fitur baru |

### 5.1.1 Pembagian final per anggota

#### BAGIAN A — FARID: backend existing + pisah folder + DevOps

Task berikut berada di `backend/` (backend existing), `.github/`, Vercel backend, dan Supabase:

| Task | Ringkasan |
|---|---|
| F-01 | Perbaiki Supabase + production 500 |
| F-02 | Restructure monorepo (`frontend/` + `backend/`) — pisah folder |
| F-03 | Scaffold Express + TypeScript + health check |
| F-04 | Auth middleware + role guard |
| F-05 | Error handling, validasi, CORS, request ID, rate limit |
| F-06 | Pindahkan domain, repository, service existing ke backend |
| F-07 | Endpoint jobs + employer jobs |
| F-08 | Endpoint applications + status kandidat |
| F-09 | Endpoint saved jobs, profil, company |
| F-10 | Endpoint dashboard agregasi |
| F-11 | OpenAPI + Swagger + backend tests |
| F-12 | Custom logger + endpoint `/admin/logs` |
| F-13 | Seed final + regression backend existing |
| F-14 | GitHub Actions CI/CD |
| F-15 | Deploy frontend + backend ke Vercel |
| F-16 | Materi teknis PPT slide 4–6 + evidence |
| S-03 | Analisis 3 kasus debugging (bagian backend/log) |

> **Backend 2 fitur baru (H-08/H-10) bukan task Farid.** Farid hanya review kontrak API dan integrasi. Hanif yang mengerjakan backend CV + notifikasi.

#### BAGIAN B — HANIF: backend + frontend 2 fitur baru + PPT

Posisi file:
- `H-01…H-07`, `H-09`, `H-11…H-15`: `frontend/`
- `H-08`, `H-10`: `backend/src/modules/cv/` dan `backend/src/modules/notifications/`
- `H-16…H-22`: `docs/presentation/`

| Task | Ringkasan |
|---|---|
| H-01 | Verifikasi struktur frontend + env |
| H-02 | API client + tipe DTO |
| H-03 | Auth frontend + route guard |
| H-04 | Migrasi halaman publik |
| H-05 | Migrasi halaman Job Seeker |
| H-06 | Migrasi halaman Employer |
| H-07 | Form, loading, error, toast |
| **H-08** | **Backend CV upload** (migrasi, bucket `cvs`, signed URL, endpoint, RLS, pgTAP test) |
| **H-09** | **Frontend UI upload CV** (file input, signed upload, preview/download, employer view) |
| **H-10** | **Backend notifikasi** (tabel, trigger, endpoint, RLS, pgTAP test) |
| **H-11** | **Frontend UI notifikasi** (bell, badge, list, mark read, polling) |
| H-12 | UI log viewer `/admin/logs` |
| H-13 | Responsive, accessibility, test frontend |
| H-14 | Bersihkan sisa kode backend dari frontend |
| H-15 | Smoke test production + evidence |
| H-16–H-22 | PPT, demo script, export PDF/Canva |
| S-02 | Repo setup: issue, PR template, branch protection |

#### BAGIAN C — BERSAMA

| Task | Ringkasan |
|---|---|
| S-01 | Bekukan kontrak API + backlog UAS |
| S-03 | 3 kasus debugging (Farid analisis, Hanif screenshot) |
| S-04 | Rollback drill |
| S-05 | Rehearsal demo |
| S-06 | Security & secrets audit |
| S-07 | Commit & branch audit (disclaimer) |
| S-08 | Final smoke test + submission |

### 5.1.2 Pembagian 2 fitur baru — backend + frontend di Hanif

| Fitur | Backend — HANIF | Frontend — HANIF | Bukti PPT |
|---|---|---|---|
| **Upload CV** | H-08: migrasi kolom CV, bucket `cvs`, policy storage, signed upload/download URL, endpoint `/seeker/profile/cv*`, endpoint employer lihat CV, RLS + pgTAP test | H-09: input file PDF ≤5MB, alur signed upload, progress, preview/download, ganti/hapus, tombol employer lihat CV, empty/error state | Screenshot profil + CV, bucket Supabase, employer view |
| **Notifikasi in-app** | H-10: tabel `notifications`, RLS, trigger lamaran baru & perubahan status, endpoint list/unread/read, seed, pgTAP test | H-11: bell + badge unread, dropdown/halaman, mark read/read all, polling, link navigasi, aksesibel | Screenshot bell badge, list notifikasi, notifikasi setelah status berubah |

> **Jangan tertukar:** H-08/H-10 adalah **backend fitur baru milik Hanif**. H-09/H-11 adalah **frontend fitur baru milik Hanif**. Farid hanya review kontrak/integrasi. Backend existing (F-03…F-11) tetap milik Farid.

### 5.2 Aturan branch & commit

- Branch: `feat_{nama_fitur}/{DD-MM-YYYY}`, `fix_{nama_fitur}/{DD-MM-YYYY}`, `chore_{nama}/{DD-MM-YYYY}`, `ci_{nama}/{DD-MM-YYYY}`, `docs_{nama}/{DD-MM-YYYY}`.
- Commit: `feat:`, `fix:`, `style:`, `chore:`, `docs:`, `test:`, `ci:`, `refactor:`.
- Satu commit = satu perubahan logis. Jangan commit `node_modules`, `.env`, atau file build.
- Setiap PR: deskripsi, screenshot (kalau UI), checklist test, link issue.
- PR harus lulus CI sebelum merge.
- **Jangan saling commit ke branch orang lain.** Review boleh, commit tidak.
- **Kepemilikan file:**
  - Backend existing `backend/src/routes|controllers|services|repositories` = **Farid**.
  - `.github/**`, `backend/vercel.json`, deploy backend = **Farid**.
  - Backend fitur baru `backend/src/modules/cv/**`, `backend/src/modules/notifications/**`, dan `backend/src/modules/index.ts` = **Hanif**.
  - `backend/src/app.ts`, `config/`, `middleware/`, `lib/` = **Farid** (Hanif tidak mengubah `app.ts`; cukup daftarkan route di `modules/index.ts`).
  - Migrasi baru `*_cv_*` dan `*_notifications_*` = **Hanif**; migrasi existing = **Farid**.
  - `backend/openapi.yaml`: Farid membuat base (F-11); Hanif menambahkan spec endpoint CV/notifikasi setelah F-11; Farid review.
  - `backend/supabase/seed.sql`: Farid mengelola; Hanif menyiapkan `seed_notifications.sql` terpisah untuk digabung Farid.
  - `frontend/**`, `docs/presentation/**` = **Hanif**.
  - Pengecualian: H-01 (setup frontend) dan review silang.
- **Backend + frontend 2 fitur baru = Hanif. Backend existing = Farid.** Jangan ada task backend fitur baru yang dikerjakan Farid, atau task backend existing yang dikerjakan Hanif.

### 5.3 Target kontribusi commit

| Anggota | Commit UTS | Target commit UAS | Fokus |
|---|---|---|---|
| Farid | 21 | 15–20 | backend existing, refactor, pisah folder, CI/CD, deploy, logging |
| Hanif | 3 | 20–26 | backend + frontend 2 fitur baru, migrasi frontend, PPT |

> Disclaimer dosen: setiap anggota harus benar-benar bekerja dan dibuktikan commit. Hanif **wajib** memiliki commit backend + frontend fitur baru, bukan hanya commit dokumen/PPT. Farid **wajib** memiliki commit refactor backend + DevOps.

---

## 6. Phase 0 — Unblock & Restructure

### F-01 — Perbaiki Supabase & production 500
- **Owner:** Farid
- **Branch:** `fix_production-supabase/29-11-2026` (hanya jika ada perubahan kode/config)
- **Depends on:** akses Supabase Dashboard
- **Status 29 Nov:** health 200, REST jobs 200, live Vercel 200. Dashboard config + seed + login demo belum selesai.
- **Langkah:**
  - [~] Buka Supabase Dashboard, cek project `qplsfdrnftpbbvfrooma` (aktif/paused/deleted).
  - [~] Copy **Project URL**, **anon key**, **service_role key** — URL + anon sudah ada; service role belum.
  - [x] Kalau project hilang: buat project baru region **Singapore (ap-southeast-1)** — tidak perlu, project sudah aktif.
  - [x] Update `.env.local` frontend dan env Vercel — live sudah 200.
  - [ ] Jalankan migrasi + seed ke project cloud (data sekarang hanya 1 job; akun demo belum ada).
  - [ ] Set Auth URL Configuration: Site URL = URL frontend, Redirect URLs = `http://localhost:3000/**`, `https://<frontend>/**`.
  - [ ] Matikan email confirmation untuk demo.
  - [x] Verifikasi `GET https://<ref>.supabase.co/auth/v1/health` = 200.
  - [x] Verifikasi `GET https://<frontend>.vercel.app` = 200 (tidak 500).
  - [ ] Catat root cause + fix di `docs/uas/debugging-cases.md` (kasus debugging #1).
- **Acceptance:** health 200, live 200, data seed tampil, login demo berhasil.
- **Commit:** tidak ada commit kode untuk verifikasi; commit fix hanya jika ada perubahan.
- **Evidence:** screenshot Vercel logs sebelum/sesudah, screenshot Supabase project active.

### F-02 — Restructure ke monorepo `frontend/` + `backend/`
- **Owner:** Farid (dibantu review Hanif)
- **Branch:** `chore_setup-uas/29-11-2026`
- **Status 29 Nov:** frontend + `backend/supabase/` sudah dipisah; build & test frontend lulus. Kode backend masih di frontend sampai F-06; Vercel Root Directory belum diubah.
- **Langkah:**
  - [x] Buat folder `frontend/`, `backend/`, `docs/uas/`.
  - [x] Pindahkan file Next.js ke `frontend/` (`src`, `public`, config, package.json, lockfile, Dockerfile, env example).
  - [x] Pindahkan `supabase/` ke `backend/supabase/`.
  - [ ] Salin kode backend (repositories, services, domain backend, lib/supabase server, auth service, actions) ke `backend/src/` — detail di F-06. **Jangan hapus dari frontend dulu.**
  - [ ] Hapus kode backend dari `frontend/` setelah migrasi frontend ke API selesai — **dikerjakan Hanif di H-14**, bukan Farid.
  - [~] Update `README.md`, `docs/README.md`, path dokumentasi — README sudah; docs menyusul.
  - [x] Update `Dockerfile` (build context `frontend/`).
  - [x] Pastikan `cd frontend && npm install && npm run build` sukses.
  - [x] Pastikan `cd backend && npm install && npm run build` sukses (F-03).
  - [ ] Set **Vercel Root Directory** project frontend ke `frontend` (manual dashboard) — wajib sebelum merge/deploy.
- **Acceptance:** tidak ada import rusak; build kedua folder sukses; Vercel root directory sudah diubah.
- **Commit:** `chore: pisahkan frontend dan backend ke folder monorepo` (`ecf7b40`)
- **Evidence:** screenshot struktur folder + build sukses.

### S-01 — Bekukan kontrak API & backlog UAS
- **Owner:** Farid + Hanif
- **Branch:** `docs_api-contract/29-11-2026`
- **Langkah:**
  - [ ] Tulis `docs/uas/api-contract.md` dari tabel §4 (request/response contoh).
  - [ ] Tambah user story UAS ke `docs/backlog/backlog.md`: US-23 CV upload, US-24 notifikasi, US-25 logging, US-26 CI/CD.
  - [ ] Tambah Epic E8 Backend API, E9 Fitur Lanjutan, E10 Observability/CI-CD, E11 UAS Delivery.
  - [ ] Update `docs/backlog/sprint-plan.md` dengan Sprint 5 & 6.
  - [ ] Import ke Jira/GitHub Issues dan screenshot board.
  - [ ] Hanif review kontrak API (terutama DTO yang dipakai frontend).
- **Acceptance:** kontrak disepakati; Hanif bisa mulai API client tanpa menunggu backend selesai.
- **Commit:** `docs: tambah kontrak api dan backlog uas`

### S-02 — Siapkan branch, issue, dan PR template
- **Owner:** Hanif
- **Branch:** `chore_repo-setup-uas/29-11-2026`
- **Langkah:**
  - [ ] Buat `.github/pull_request_template.md`.
  - [ ] Buat label GitHub: `backend`, `frontend`, `ci-cd`, `logging`, `deployment`, `uas`.
  - [ ] Buat issue untuk setiap task F/H di dokumen ini.
  - [ ] Set branch protection `main`: require PR + CI checks + 1 review.
  - [ ] Pastikan Hanif punya akses tulis repo dan Vercel.
- **Acceptance:** issue + branch protection aktif; kedua anggota bisa membuat PR.
- **Commit:** `chore: tambah template pr dan aturan branch uas`

---

## 7. Phase 1 — Backend API (existing = Farid, fitur baru = Hanif)

> **Pembagian:** F-03…F-11 = backend existing (Farid). H-08/H-10 = backend 2 fitur baru (Hanif). F-12…F-15 = logger, seed, CI/CD, deploy (Farid). F-16 = materi teknis PPT/evidence (Farid).

**7A — Backend existing (Farid)**

### F-03 — Scaffold Express + TypeScript
- **Branch:** `feat_backend-api/30-11-2026`
- **Depends on:** F-02
- **Status 29 Nov:** selesai — health 200, lint/typecheck/test/build lulus.
- **Langkah:**
  - [x] `backend/package.json`: `express`, `cors`, `helmet`, `express-rate-limit`, `zod`, `@supabase/supabase-js`, `dotenv`; dev: `typescript`, `tsx`, `vitest`, `supertest`, `@types/*`, `eslint`.
  - [x] `backend/tsconfig.json` strict, target ES2022, module CommonJS sesuai Vercel.
  - [x] `backend/src/app.ts` (export app) + `backend/src/index.ts` (listen port 4000).
  - [x] Sediakan extension point `backend/src/modules/index.ts` (`registerFeatureRoutes(app)`) agar Hanif bisa menambah route tanpa mengubah `app.ts`. File `modules/index.ts` dimiliki Hanif setelah scaffold.
  - [x] `backend/src/config/env.ts`: validasi env pakai Zod (`SUPABASE_URL`, `SUPABASE_ANON_KEY`, `SUPABASE_SERVICE_ROLE_KEY`, `CORS_ORIGIN`, `ADMIN_EMAILS`, `LOG_LEVEL`, `PORT`).
  - [x] `backend/api/index.ts`: `export default app` untuk Vercel.
  - [x] `backend/vercel.json`: region `sin1`, rewrite ke `/api`.
  - [x] Script: `dev`, `build`, `start`, `lint`, `typecheck`, `test`.
  - [x] `GET /health` → `{ status: "ok", timestamp, version }`.
- **Acceptance:** `npm run dev` jalan; `curl localhost:4000/health` 200; `npm run build` sukses.
- **Commit:** `feat: scaffold express api dan health check` (`08e7924`)

### F-04 — Supabase client + auth middleware + role guard
- **Branch:** `feat_backend-auth/30-11-2026`
- **Status 29 Nov:** selesai — 401 tanpa token, 401 token invalid, 403 role salah; lint/typecheck/test/build lulus. Path token valid belum teruji karena akun demo belum ada.
- **Langkah:**
  - [x] `backend/src/lib/supabase.ts`: `createUserClient(accessToken)` (anon key + Authorization) dan `createAdminClient()` (service role, server-only).
  - [x] `backend/src/middleware/auth.ts`: `requireAuth` verifikasi `supabase.auth.getUser(token)`, ambil profile + role, attach `req.user`.
  - [x] `requireRole("EMPLOYER" | "JOB_SEEKER")`.
  - [x] `GET /auth/me` → user + role + `isAdmin` (cek `ADMIN_EMAILS`).
  - [x] Test: tanpa token 401; token invalid 401; role salah 403.
- **Acceptance:** endpoint terproteksi mengembalikan 401/403 yang benar; user token membuat RLS aktif.
- **Commit:** `feat: tambah auth middleware dan role guard` (`1f7da58`)

### F-05 — Error handling, validasi, CORS, request ID, rate limit
- **Branch:** `feat_backend-hardening/30-11-2026`
- **Status 29 Nov:** selesai — 5 test lulus, 404 JSON, header `X-Request-Id` terisi.
- **Langkah:**
  - [x] `AppError` + error code standar.
  - [x] `error-handler` middleware: log error, response aman, tidak bocorkan stack di production.
  - [x] `validate(schema)` middleware pakai Zod (body, query, params).
  - [x] `request-id` middleware (`crypto.randomUUID`) + header `X-Request-Id`.
  - [x] CORS: hanya `CORS_ORIGIN` + `http://localhost:3000`; methods/headers yang diizinkan.
  - [x] Helmet + rate limit untuk endpoint sensitif (apply, upload, logs).
  - [x] `async-handler` wrapper.
- **Acceptance:** request invalid → 400 dengan `details`; origin asing ditolak; rate limit 429.
- **Commit:** `feat: tambah validasi cors dan error handling` (`94b362d`)

### F-06 — Salin domain, repository, service ke backend
- **Branch:** `feat_backend-data-layer/01-12-2026`
- **Depends on:** F-04 (Supabase client), F-05 (error handler)
- **Strategi:** **salin dulu, jangan pindahkan** — frontend masih memakai file aslinya sampai Hanif menyelesaikan H-01…H-07. Penghapusan salinan frontend dilakukan Hanif di H-14.
- **Status 29 Nov:** selesai — 21 test backend lulus, lint/typecheck/build lulus, frontend tidak diubah.
- **Langkah:**
  - [x] Salin `frontend/src/domain/*` yang dipakai backend → `backend/src/domain/`.
  - [x] Salin `frontend/src/repositories/*` (Supabase + mock) → `backend/src/repositories/`.
  - [x] Salin `frontend/src/services/*` → `backend/src/services/`.
  - [x] Refactor repository Supabase: constructor menerima `SupabaseClient`; ganti `await createClient()` dengan `this.supabase`.
  - [x] Buat factory `createServices(accessToken?)` di `backend/src/repositories/index.ts`: `createUserClient`/`createAnonClient` → repository → service.
  - [x] Ganti import `@/...` menjadi relative import; tidak ada import `next/*` di backend.
  - [x] Copy unit test service ke `backend/src/services/` dan sesuaikan import/factory.
  - [x] Pertahankan mock repository hanya untuk unit test.
  - [x] Pastikan frontend masih build & 36 test lulus (file frontend tidak diubah).
- **Acceptance:** service test backend lulus; frontend tetap build; tidak ada import `next/*` atau `@/` di `backend/src`.
- **Commit:** `refactor: salin domain repository dan service ke backend`

### F-07 — Endpoint jobs
- **Depends on:** F-06
- **Branch:** `feat_backend-jobs/01-12-2026`
- **Status 29 Nov:** selesai — `GET /jobs`, `GET /jobs/:id`, `GET /companies/by-name/:name` teruji dengan Supabase cloud. Lint/typecheck/21 test/build lulus.
- **Langkah:**
  - [x] `GET /jobs` dengan filter `q`, `category`, `location`, `employmentType`, `status`, pagination.
  - [x] `GET /jobs/:id` (OPEN atau owner).
  - [x] `GET /companies/by-name/:name`.
  - [x] `GET /employer/jobs`, `GET /employer/jobs/:id`.
  - [x] `POST /employer/jobs`, `PATCH /employer/jobs/:id`, `POST /employer/jobs/:id/close`, `DELETE /employer/jobs/:id`.
  - [x] Zod schema untuk create/update; validasi salary min/max, employment type.
  - [x] Ownership check di service (bukan hanya RLS).
- **Acceptance:** CRUD jalan; employer lain tidak bisa edit/delete; job CLOSED hilang dari listing publik.
- **Commit:** `feat: tambah endpoint jobs dan employer jobs`

### F-08 — Endpoint applications
- **Depends on:** F-06, F-07
- **Branch:** `feat_backend-applications/01-12-2026`
- **Status 29 Nov:** selesai — endpoint terpasang, 401 teruji, 21 test lulus, build sukses.
- **Langkah:**
  - [x] `POST /seeker/jobs/:id/apply` (cover letter opsional, cek OPEN, cek duplikat).
  - [x] `GET /seeker/applications` + filter status.
  - [x] `GET /employer/jobs/:id/applicants`.
  - [x] `PATCH /employer/applications/:id/status` dengan validasi transisi (`canTransitionStatus`).
  - [x] Error 409 untuk apply duplikat; 403 untuk bukan pemilik job.
- **Acceptance:** alur apply → applicant → status transition jalan; unit test transisi.
- **Commit:** `feat: tambah endpoint applications dan status kandidat`

### F-09 — Endpoint saved jobs, profil, company
- **Depends on:** F-06
- **Branch:** `feat_backend-profiles/02-12-2026`
- **Status 29 Nov:** selesai — endpoint terpasang, 401 teruji, 21 test lulus, build sukses.
- **Langkah:**
  - [x] `GET/POST/DELETE /seeker/saved-jobs` (+ `GET /seeker/saved-jobs/:jobId`).
  - [x] `GET/PUT /seeker/profile`.
  - [x] `GET/PUT /employer/profile` (company).
  - [x] Validasi website (normalize), nama, panjang teks.
- **Acceptance:** CRUD profil + saved jalan; RLS mencegah akses lintas user.
- **Commit:** `feat: tambah endpoint profil dan saved jobs`

### F-10 — Endpoint dashboard agregasi
- **Depends on:** F-07, F-08, F-09
- **Branch:** `feat_backend-dashboards/02-12-2026`
- **Status 29 Nov:** selesai — endpoint terpasang, applicants per job diambil dengan satu query `.in("job_id", ids)`, 401 teruji, build sukses.
- **Langkah:**
  - [x] `GET /seeker/dashboard`: profil, statistik lamaran, lamaran terbaru, saved jobs, rekomendasi.
  - [x] `GET /employer/dashboard`: company, KPI (open jobs, applicants, interview), pipeline, recent applications, kandidat interview.
  - [x] Query efisien: `findByJobIds` satu query untuk semua job; batasi data yang dikirim.
- **Acceptance:** satu request cukup untuk render dashboard; response < 500ms di data seed.
- **Commit:** `feat: tambah endpoint agregasi dashboard`

### F-11 — API docs + backend tests
- **Depends on:** F-07, F-08, F-09, F-10
- **Branch:** `feat_backend-openapi/03-12-2026`
- **Status 29 Nov:** selesai — `openapi.yaml` + Swagger UI `/docs` + `/openapi.json`; 23 test lulus; build sukses.
- **Langkah:**
  - [x] Tulis `backend/openapi.yaml` untuk semua endpoint.
  - [x] Serve Swagger UI di `/docs` dan spec di `/openapi.json`.
  - [x] Unit test service (job, application, notification, logger redaction).
  - [x] Integration test ringan dengan Supertest (health, auth 401, validasi 400, docs).
  - [x] `npm run lint`, `typecheck`, `test`, `build` bersih.
- **Acceptance:** `/docs` bisa dibuka; test lulus; coverage service utama.
- **Commit:** `docs: tambah openapi dan test backend`

**7B — Backend fitur baru (Hanif)**

### H-08 — Backend CV upload (Supabase Storage)
- **Owner:** Hanif
- **Depends on:** F-03 (scaffold), F-04 (auth), F-05 (hardening), F-06 (data layer)
- **Branch:** `feat_backend-cv-storage/03-12-2026`
- **Langkah:**
  - [ ] Buat modul `backend/src/modules/cv/` (`cv.routes.ts`, `cv.controller.ts`, `cv.service.ts`, `cv.schema.ts`, `cv.storage.ts`).
  - [ ] Daftarkan `cvRouter` di `backend/src/modules/index.ts` (extension point dari F-03).
  - [ ] Migrasi: tambah `seeker_profiles.cv_path`, `cv_file_name`, `cv_size`, `cv_updated_at`.
  - [ ] Buat bucket private `cvs` + policy storage (seeker hanya folder sendiri).
  - [ ] `POST /seeker/profile/cv/upload-url`: validasi `application/pdf`, max 5MB, generate path `{userId}/{timestamp}-{safeName}.pdf`, return signed upload URL + token.
  - [ ] `PUT /seeker/profile/cv`: verifikasi object ada, update kolom, hapus file lama.
  - [ ] `DELETE /seeker/profile/cv`: hapus object + kosongkan kolom.
  - [ ] `GET /seeker/profile/cv`: signed download URL (60 detik).
  - [ ] `GET /employer/applications/:id/cv`: cek application milik employer, signed URL.
  - [ ] Test: tipe salah 400, >5MB 400, user lain 403, employer bukan pemilik 404.
  - [ ] Tambahkan spec endpoint CV ke `backend/openapi.yaml` (setelah F-11) dan pastikan muncul di `/docs`.
- **Acceptance:** upload/download/replace/delete jalan; employer hanya bisa lihat CV pelamar ke job-nya.
- **Commit:** `feat: tambah upload cv via supabase storage`

### H-10 — Backend notifikasi in-app
- **Owner:** Hanif
- **Depends on:** F-03 (scaffold), F-04 (auth), F-05 (hardening), F-06 (data layer)
- **Branch:** `feat_backend-notifications/03-12-2026`
- **Langkah:**
  - [ ] Buat modul `backend/src/modules/notifications/` (`notifications.routes.ts`, `notifications.controller.ts`, `notifications.service.ts`, `notifications.schema.ts`).
  - [ ] Daftarkan `notificationsRouter` di `backend/src/modules/index.ts` (extension point dari F-03).
  - [ ] Migrasi tabel `notifications` (`id`, `user_id`, `type`, `title`, `body`, `link`, `read_at`, `metadata`, `created_at`).
  - [ ] Index `(user_id, read_at, created_at desc)`.
  - [ ] RLS: user hanya select/update miliknya; tidak ada insert/delete untuk user.
  - [ ] Trigger `notify_employer_on_application`: insert notification untuk owner company saat ada lamaran baru.
  - [ ] Trigger `notify_seeker_on_status_change`: insert notification untuk seeker saat status berubah.
  - [ ] `GET /notifications`, `GET /notifications/unread-count`, `PATCH /notifications/:id/read`, `PATCH /notifications/read-all`.
  - [ ] Siapkan seed notifikasi demo di `backend/supabase/seed_notifications.sql` (file terpisah; Farid memasukkannya ke `seed.sql` saat F-13).
  - [ ] pgTAP test: user A tidak bisa lihat notifikasi user B; insert langsung ditolak.
  - [ ] Tambahkan spec endpoint notifikasi ke `backend/openapi.yaml` (setelah F-11) dan pastikan muncul di `/docs`.
- **Acceptance:** apply baru → notifikasi employer; ubah status → notifikasi seeker; badge unread benar.
- **Commit:** `feat: tambah notifikasi in-app dengan trigger postgres`

**7C — Logging & regression backend (Farid)**

### F-12 — Custom logger + endpoint logs
- **Depends on:** F-05 (error handler), F-06 (services)
- **Branch:** `feat_backend-logging/04-12-2026`
- **Status 29 Nov:** selesai — migration `app_logs`, logger JSON + redaction + fallback stdout, request logger, admin logs routes, 27 test lulus. Persist ke Supabase menunggu service role key.
- **Langkah:**
  - [x] Migrasi tabel `app_logs` (`id`, `level`, `event`, `message`, `request_id`, `user_id`, `role`, `method`, `path`, `status_code`, `duration_ms`, `error_name`, `stack`, `metadata`, `created_at`).
  - [x] Index `created_at desc`, `level`, `event`, `request_id`.
  - [x] RLS: authenticated tanpa policy (0 row); insert/delete hanya service role.
  - [x] `backend/src/lib/logger.ts`: level debug/info/warn/error/fatal, JSON stdout, redaction (`password`, `token`, `authorization`, `service_role`, signed URL, JWT), fire-and-forget insert ke `app_logs`.
  - [x] Fallback ke stdout bila service role/DB gagal; logging tidak memblokir request.
  - [x] Request logger middleware: log `api.request` + status + durasi.
  - [x] Error handler: log `api.error` + stack + request ID.
  - [x] Log event domain: `job.created`, `job.updated`, `job.closed`, `job.deleted`, `application.created`, `application.status_changed` (CV/notifikasi diserahkan ke modul Hanif).
  - [x] `GET /admin/logs` + `GET /admin/logs/:id` + `DELETE /admin/logs/cleanup` (admin email allowlist), filter level/event/search/date/pagination.
  - [x] Tulis `docs/uas/logging.md`: arsitektur, schema `app_logs`, level, redaction, retention, dan tautan 3 kasus debugging.
- **Acceptance:** setiap request punya row log; error punya stack; admin bisa filter; user biasa 403.
- **Commit:** `feat: tambah custom logger dan endpoint logs`

### F-13 — Backend regression + seed final
- **Depends on:** F-06–F-12, H-10 (seed notifikasi)
- **Branch:** `test_backend-regression/04-12-2026`
- **Status 29 Nov:** seed + migration + RLS test sudah lulus di GitHub Actions (job Supabase: `db reset` + `test db` pass). Cloud seed masih menunggu service role/link.
- **Langkah:**
  - [x] Update `backend/supabase/seed.sql`: akun demo, jobs, applications, saved jobs, app_logs contoh.
  - [ ] Masukkan seed notifikasi dari `backend/supabase/seed_notifications.sql` (H-10) ke `seed.sql` setelah Hanif selesai.
  - [x] Lokal/CI (Docker): `supabase db reset` + `supabase test db` (pgTAP) — pass di GitHub Actions.
  - [ ] Cloud: `supabase link --project-ref <ref>` → `supabase db push` → jalankan seed via SQL editor/service role (jangan `db reset` cloud).
  - [x] Jalankan semua unit/integration test backend — 27 test lulus.
  - [x] Cek `npm audit` — 0 vulnerability setelah upgrade Zod.
- **Acceptance:** seed reset bersih; RLS test lulus; test backend hijau.
- **Commit:** `test: perbarui seed dan regression test backend`

---

## 8. Phase 2 — Frontend Migration ke REST API (Hanif)

> H-08 (backend CV) dan H-10 (backend notifikasi) ada di §7B karena masih bagian backend. Task di bawah ini adalah frontend existing + UI 2 fitur baru.

### H-01 — Verifikasi pemindahan frontend
- **Branch:** `chore_frontend-structure/29-11-2026`
- **Depends on:** F-02
- **Langkah:**
  - [ ] Pastikan seluruh Next.js ada di `frontend/`.
  - [ ] Update `frontend/.env.example`: `NEXT_PUBLIC_API_URL`, `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_ANON_KEY`, `NEXT_PUBLIC_SITE_URL`.
  - [ ] Update `frontend/README`/root README untuk perintah baru.
  - [ ] `cd frontend && npm install && npm run lint && npm run typecheck && npm test && npm run build` sukses.
  - [ ] Set Vercel Root Directory project frontend ke `frontend`.
- **Acceptance:** build frontend sukses; preview Vercel tetap jalan.
- **Commit:** `chore: rapikan struktur frontend dan environment`

### H-02 — API client + tipe DTO
- **Branch:** `feat_frontend-api-client/30-11-2026`
- **Depends on:** S-01
- **Langkah:**
  - [ ] `frontend/src/lib/api/client.ts`: `apiFetch<T>`, base URL, Bearer token, parse error, timeout.
  - [ ] `serverApiFetch` untuk server component (baca cookie Supabase).
  - [ ] `browserApiFetch` untuk client component (`supabase.auth.getSession`).
  - [ ] Handle 401: refresh session sekali, retry; kalau gagal redirect `/login`.
  - [ ] `frontend/src/lib/api/types.ts`: DTO jobs, applications, profiles, notifications, logs, dashboards.
  - [ ] Modul: `jobs.ts`, `applications.ts`, `profiles.ts`, `saved-jobs.ts`, `dashboards.ts`, `notifications.ts`, `logs.ts`.
  - [ ] Unit test parser error + token handling.
- **Acceptance:** semua halaman nanti bisa mengambil data lewat modul ini; tidak ada `fetch` mentah tersebar.
- **Commit:** `feat: tambah api client dan tipe dto frontend`

### H-03 — Auth frontend + route guard
- **Branch:** `feat_frontend-auth/01-12-2026`
- **Langkah:**
  - [ ] Login/register pakai Supabase Auth browser client (`signInWithPassword`, `signUp`).
  - [ ] Hapus demo mode UI/akun palsu; gunakan akun seed Supabase.
  - [ ] Simpan session via `@supabase/ssr`; refresh di middleware/proxy.
  - [ ] `getSessionUser` frontend hanya untuk UI (bukan query database).
  - [ ] Route guard `/seeker`, `/employer` berdasarkan role.
  - [ ] Logout → Supabase signOut + redirect.
  - [ ] Setelah login, panggil `GET /auth/me` untuk role + isAdmin.
- **Acceptance:** login/register/logout jalan dengan Supabase; role guard benar; tidak ada cookie demo.
- **Commit:** `feat: migrasi auth frontend ke supabase auth`

### H-04 — Migrasi halaman publik
- **Branch:** `feat_frontend-public/01-12-2026`
- **Langkah:**
  - [ ] Landing: `GET /jobs?limit=6` + statistik.
  - [ ] `/jobs`: filter/search/pagination lewat API; sinkron URL query.
  - [ ] `/jobs/[id]`: `GET /jobs/:id` + `GET /companies/by-name/:name`; cek saved/applied kalau login.
  - [ ] Loading/empty/error state.
  - [ ] Hapus import repository/service dari halaman publik.
- **Acceptance:** halaman publik tidak mengimpor kode backend; filter tetap berfungsi.
- **Commit:** `feat: migrasi halaman publik ke rest api`

### H-05 — Migrasi halaman Job Seeker
- **Branch:** `feat_frontend-seeker/02-12-2026`
- **Langkah:**
  - [ ] Dashboard: `GET /seeker/dashboard`.
  - [ ] Applications: `GET /seeker/applications` + filter status.
  - [ ] Saved: `GET /seeker/saved-jobs`.
  - [ ] Profile: `GET/PUT /seeker/profile`.
  - [ ] Apply dialog: `POST /seeker/jobs/:id/apply`; toast + refresh.
  - [ ] Save/unsave: `POST/DELETE /seeker/saved-jobs/:jobId`.
- **Acceptance:** semua flow seeker jalan lewat API; tidak ada server action backend.
- **Commit:** `feat: migrasi dashboard seeker ke rest api`

### H-06 — Migrasi halaman Employer
- **Branch:** `feat_frontend-employer/02-12-2026`
- **Langkah:**
  - [ ] Dashboard: `GET /employer/dashboard`.
  - [ ] Jobs list: `GET /employer/jobs`.
  - [ ] Create/edit job: `POST/PATCH /employer/jobs`; validasi form.
  - [ ] Close/delete: endpoint terkait + dialog konfirmasi.
  - [ ] Applicants: `GET /employer/jobs/:id/applicants`; ubah status `PATCH /employer/applications/:id/status`.
  - [ ] Company profile: `GET/PUT /employer/profile`.
  - [ ] Tombol lihat CV kandidat (setelah H-08).
- **Acceptance:** flow employer end-to-end jalan lewat API.
- **Commit:** `feat: migrasi dashboard employer ke rest api`

### H-07 — Form, loading, error, toast
- **Branch:** `feat_frontend-forms/02-12-2026`
- **Langkah:**
  - [ ] Ganti `useActionState` server action dengan client form + API client.
  - [ ] Loading state, disable tombol saat submit, error inline, toast sukses/gagal.
  - [ ] Optimistic update untuk save/unsave dan notifikasi read.
  - [ ] Pastikan tidak double submit.
- **Acceptance:** semua form memberi feedback jelas; tidak ada server action tersisa untuk data.
- **Commit:** `feat: tambah state form dan feedback api`

### H-09 — UI upload CV
- **Owner:** Hanif
- **Branch:** `feat_frontend-cv-upload/03-12-2026`
- **Depends on:** H-08
- **Langkah:**
  - [ ] Form profil: input file PDF, validasi tipe + max 5MB di client.
  - [ ] Alur: minta signed upload URL → upload ke Supabase Storage → `PUT /seeker/profile/cv`.
  - [ ] Progress/loading, toast sukses, error spesifik.
  - [ ] Tampilkan nama file, tanggal update, tombol download (signed URL), tombol hapus/ganti.
  - [ ] Employer applicant detail: tombol “Lihat CV” memanggil `GET /employer/applications/:id/cv`.
  - [ ] Empty state “Belum ada CV”.
  - [ ] Test komponen validasi file.
- **Acceptance:** upload PDF berhasil, tampil di profil, bisa diunduh, employer bisa lihat.
- **Commit:** `feat: tambah ui upload dan preview cv`

### H-11 — UI notifikasi in-app
- **Owner:** Hanif
- **Branch:** `feat_frontend-notifications/03-12-2026`
- **Depends on:** H-10
- **Langkah:**
  - [ ] Bell icon di header dengan badge unread count.
  - [ ] Dropdown/list notifikasi terbaru + halaman `/notifications`.
  - [ ] `GET /notifications`, `GET /notifications/unread-count`, `PATCH /notifications/:id/read`, `PATCH /notifications/read-all`.
  - [ ] Polling 30 detik + refresh saat window focus; berhenti saat logout.
  - [ ] Klik notifikasi → mark read + navigasi ke link.
  - [ ] Empty/loading/error state; aksesibel (aria-label, keyboard).
- **Acceptance:** notifikasi muncul setelah apply/status change; badge berkurang setelah dibaca.
- **Commit:** `feat: tambah bell dan halaman notifikasi`

### H-12 — UI log viewer `/admin/logs`
- **Branch:** `feat_frontend-log-viewer/04-12-2026`
- **Depends on:** F-12
- **Langkah:**
  - [ ] Halaman `/admin/logs` hanya untuk `isAdmin` (dari `/auth/me`).
  - [ ] KPI: total log, error, warning, rata-rata durasi.
  - [ ] Filter: level, event, search, date range; pagination.
  - [ ] Tabel: waktu, level, event, method, path, status, durasi, user, request ID.
  - [ ] Detail drawer: metadata JSON, stack trace.
  - [ ] Link “Logs” hanya tampil untuk admin.
- **Acceptance:** admin bisa melihat/filter log; non-admin 403/hidden.
- **Commit:** `feat: tambah halaman admin log viewer`

### H-13 — Responsive, accessibility, test frontend
- **Branch:** `style_frontend-qa/04-12-2026`
- **Langkah:**
  - [ ] Audit 375px, 768px, 1440px untuk fitur baru.
  - [ ] Keyboard navigation bell, dropdown, upload, log table.
  - [ ] Label form, focus state, contrast.
  - [ ] Test komponen: CV validation, notification badge, log filter.
  - [ ] `npm run lint`, `typecheck`, `test`, `build` bersih.
- **Acceptance:** tidak ada horizontal scroll; axe/keyboard check dasar lulus.
- **Commit:** `style: perbaiki responsive dan aksesibilitas fitur uas`

### H-14 — Bersihkan sisa kode backend dari frontend
- **Branch:** `refactor_frontend-cleanup/05-12-2026`
- **Langkah:**
  - [ ] Hapus `src/repositories`, `src/services`, `src/features/*/actions.ts`, `src/lib/supabase/server.ts` yang tidak dipakai.
  - [ ] Pastikan frontend tidak mengimpor service role / repository.
  - [ ] Update `README` frontend + env example.
  - [ ] Cek bundle tidak membawa kode backend.
- **Acceptance:** `grep -R "SERVICE_ROLE\|@/repositories\|@/services" frontend/src` kosong.
- **Commit:** `refactor: hapus sisa kode backend dari frontend`

---

## 9. Phase 3 — Fitur Lanjutan UAS (Backend + Frontend = Hanif)

> **Pembagian tegas:** semua backend 2 fitur (migrasi, storage, trigger, endpoint, RLS, test) = **Hanif**.
> Semua UI/FE 2 fitur (upload, preview, bell, badge, list, mark read) = **Hanif**.
> Task backend: **H-08** (CV) dan **H-10** (notifikasi). Task frontend: **H-09** (CV) dan **H-11** (notifikasi).
> **Farid:** review kontrak API + integrasi, bukan pemilik task fitur baru.

### 9.1 CV Upload — US-23

**User story:** Sebagai Job Seeker, saya ingin mengunggah CV agar dapat melamar dengan CV terbaru.

**Backend (Hanif, H-08):**
- [ ] Bucket `cvs` private; path `{userId}/{timestamp}-{safeName}.pdf`.
- [ ] Hanya PDF ≤ 5MB.
- [ ] Signed upload URL; backend tidak menerima multipart (menghindari limit Vercel).
- [ ] Simpan `cv_path`, `cv_file_name`, `cv_size`, `cv_updated_at`.
- [ ] Download signed URL 60 detik.
- [ ] Employer hanya bisa download CV pelamar ke job miliknya.
- [ ] Hapus file lama saat ganti/hapus.
- [ ] pgTAP: user lain tidak bisa akses metadata/file.

**Frontend (Hanif, H-09):**
- [ ] Input file + validasi client.
- [ ] Progress + toast.
- [ ] Tampilkan nama file + tanggal.
- [ ] Tombol download/ganti/hapus.
- [ ] Employer melihat tombol “Lihat CV”.
- [ ] Empty/error state.

**Bukti PPT:** screenshot profil dengan CV, bucket Supabase, tombol download, employer view.

### 9.2 Notifikasi In-App — US-24

**User story:** Sebagai user, saya ingin menerima notifikasi in-app agar tidak melewatkan update lamaran.

**Backend (Hanif, H-10):**
- [ ] Tabel `notifications` + RLS.
- [ ] Trigger lamaran baru → notifikasi employer.
- [ ] Trigger perubahan status → notifikasi seeker.
- [ ] Endpoint list/unread/mark read.
- [ ] Seed notifikasi demo.
- [ ] pgTAP isolasi antar user.

**Frontend (Hanif, H-11):**
- [ ] Bell + badge unread.
- [ ] Dropdown + halaman notifikasi.
- [ ] Mark read / read all.
- [ ] Polling + focus refresh.
- [ ] Link ke halaman terkait.
- [ ] Aksesibel.

**Bukti PPT:** screenshot bell badge, list notifikasi, notifikasi setelah status berubah.

---

## 10. Phase 4 — CI/CD (Farid)

### F-14 — GitHub Actions `ci.yml`
- **Depends on:** F-03 (backend), F-06 (frontend stabil)
- **Branch:** `ci_github-actions/04-12-2026`
- **Status 29 Nov:** CI run #1 hijau — frontend, backend, Supabase pass. Screenshot tersimpan di `docs/uas/evidence/`. Vercel preview masih fail karena Root Directory project belum diubah.
- **Langkah:**
  - [x] `.github/workflows/ci.yml`:
    - Trigger: `push` ke `main`, semua `pull_request`.
    - Job `frontend`: `npm ci`, `lint`, `typecheck`, `test`, `build` (working-directory `frontend`).
    - Job `backend`: `npm ci`, `lint`, `typecheck`, `test`, `build` (working-directory `backend`).
    - Job `supabase`: setup CLI, `supabase start`, `supabase db reset`, `supabase test db` (`continue-on-error`, bonus).
    - Cache npm + concurrency cancel-in-progress.
    - Env dummy untuk build frontend dan backend.
  - [x] Build frontend tidak memanggil API saat build (halaman data dynamic).
  - [ ] Branch protection: require PR + 1 review + status check (manual GitHub settings).
  - [x] **CD:** Vercel Git integration + deploy hook opsional di job `deploy`.
  - [x] Dokumentasikan alur **CI → CD** di `docs/uas/ci-cd.md`.
  - [x] Tambah badge CI di README.
  - [x] Screenshot pipeline hijau + PR checks (`04`, `05`, `06`) — Vercel deployment screenshot menunggu root directory.
- **Acceptance:** PR menampilkan check hijau; merge diblokir kalau CI gagal.
- **Commit:** `ci: tambah workflow github actions build lint test`
- **Evidence:** `docs/uas/evidence/04-ci-workflow.png`, `05-ci-run-green.png`, `06-pr-checks.png`.

> Cuplikan YAML untuk PPT (versi ringkas):
> ```yaml
> name: CI
> on: [push, pull_request]
> jobs:
>   frontend:
>     runs-on: ubuntu-latest
>     defaults: { run: { working-directory: frontend } }
>     steps:
>       - uses: actions/checkout@v4
>       - uses: actions/setup-node@v4
>         with: { node-version: 22, cache: npm, cache-dependency-path: frontend/package-lock.json }
>       - run: npm ci
>       - run: npm run lint
>       - run: npm run build
> ```

---

## 11. Phase 5 — Logging (Farid + Hanif)

### S-03 — 3 kasus debugging untuk PPT
- **Owner:** Farid (analisis) + Hanif (screenshot/UI)
- **Langkah:**
  - [ ] **Kasus 1 — Production 500:** log Vercel `getaddrinfo ENOTFOUND` Supabase → aktivasi project/update env → before/after.
  - [ ] **Kasus 2 — 401 token expired:** log API `AUTH_TOKEN_EXPIRED` → refresh session/redirect → before/after.
  - [ ] **Kasus 3 — CV upload 400:** log `CV_INVALID_TYPE`/`CV_TOO_LARGE` → validasi client+server → before/after.
  - [ ] Tulis kronologi, request ID, log snippet, fix, verifikasi di `docs/uas/debugging-cases.md`.
  - [ ] Screenshot log viewer + detail + UI error.
- **Acceptance:** 3 kasus punya bukti log sebelum/sesudah dan penjelasan singkat.
- **Commit:** `docs: tambah tiga kasus debugging logging`

---

## 12. Phase 6 — Deployment (Farid + Hanif)

### F-15 — Deploy frontend + backend ke Vercel
- **Depends on:** F-12, F-14, H-08, H-10, H-12
- **Branch:** `chore_deploy-vercel/05-12-2026`
- **Status 29 Nov:** config + dokumentasi siap (`backend/vercel.json`, env example, `docs/uas/deployment.md`, README). Deploy aktual menunggu Vercel login/root directory + service role key.
- **Langkah:**
  - [ ] Supabase: pastikan migrasi + seed + storage bucket + auth URL sudah benar.
  - [ ] **Vercel Root Directory project frontend = `frontend`** (manual dashboard; wajib).
  - [ ] **Vercel Root Directory project backend = `backend`** (project terpisah).
  - [x] Vercel env frontend didokumentasikan: `NEXT_PUBLIC_API_URL`, `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_ANON_KEY`, `NEXT_PUBLIC_SITE_URL`.
  - [x] Vercel env backend didokumentasikan: `SUPABASE_URL`, `SUPABASE_ANON_KEY`, `SUPABASE_SERVICE_ROLE_KEY`, `CORS_ORIGIN`, `ADMIN_EMAILS`, `LOG_LEVEL`.
  - [x] Backend `vercel.json`: region `sin1`, rewrite ke `/api`, `includeFiles: openapi.yaml`.
  - [ ] Uji `vercel dev` di `backend/` (rewrite + Express + `/health`) sebelum deploy production — Vercel CLI belum terpasang.
  - [x] CORS code siap (`CORS_ORIGIN` exact origin + localhost).
  - [ ] Deploy production dari `main`; cek `/health`, `/docs`, `/openapi.json`.
  - [ ] Review modul backend fitur baru H-08/H-10: route terdaftar di `backend/src/modules/index.ts`, schema/CORS/API contract sesuai.
  - [ ] Smoke test **CV upload + notifikasi** end-to-end di production.
  - [x] Update README dengan live URL frontend + API (API placeholder).
  - [ ] Rollback drill: promote deployment sebelumnya di Vercel; catat hasil.
- **Acceptance:** frontend live 200; API health 200; login + data + 2 fitur baru jalan; CORS tidak error.
- **Commit:** `chore: deploy frontend dan api ke vercel`
- **Evidence:** `07-vercel-frontend.png`, `08-vercel-backend.png`, `09-live-app.png`.

### F-16 — Materi teknis untuk PPT (handoff ke Hanif)
- **Owner:** Farid (materi teknis saja; **deck penuh dibuat Hanif**)
- **Branch:** `docs_ppt-teknis/05-12-2026`
- **Depends on:** F-12 (logging), F-14 (CI/CD), F-15 (deployment), H-12 (log viewer UI), H-18–H-20 (layout slide)
- **Status 29 Nov:** konten teknis slide 4–6 selesai di `docs/presentation/uas-slide-outline.md`; screenshot pipeline sudah, Vercel/log menunggu deploy/service role. **Hanif yang membuat full deck + export + submit.**
- **Langkah:**
  - [x] Slide 4 CI/CD: alur, cuplikan `ci.yml`, daftar screenshot.
  - [x] Slide 5 Deployment: diagram arsitektur, env, URL placeholder, daftar screenshot.
  - [x] Slide 6 Logging: alur custom logger, schema, 3 kasus debugging.
  - [x] Simpan materi di `docs/presentation/uas-slide-outline.md` dan link dari `docs/uas/README.md`.
  - [~] Screenshot asli: pipeline + PR checks sudah (`04`–`06`); Vercel + `/admin/logs` menunggu deploy/service role.
  - [ ] Review materi bersama Hanif; Hanif menyusun deck penuh.
- **Acceptance:** materi slide 4–6 punya bukti asli; Hanif bisa langsung memakai untuk deck penuh.
- **Commit:** `docs: tambah materi teknis ppt uas`
- **Evidence:** `04-ci-workflow.png`, `05-ci-run-green.png`, `07-vercel-frontend.png`, `08-vercel-backend.png`, `10-log-viewer.png`, `11-debug-case-1.png`…`13-debug-case-3.png`.

### H-15 — Smoke test production + evidence
- **Branch:** `test_smoke-production/05-12-2026`
- **Langkah:**
  - [ ] Landing, jobs, detail.
  - [ ] Login seeker → apply → saved → profile → upload CV → download.
  - [ ] Login employer → dashboard → create job → applicants → lihat CV → ubah status.
  - [ ] Cek notifikasi di kedua role.
  - [ ] Cek `/admin/logs` (admin).
  - [ ] Cek responsive mobile.
  - [ ] Catat hasil di `docs/uas/deployment.md` + screenshot.
- **Acceptance:** semua flow lulus; tidak ada error console kritis.
- **Commit:** `test: tambah smoke test production uas`

---

## 13. Phase 7 — PPT & Demo (**Full PPT = Hanif**; Farid hanya materi teknis)

### Struktur PPT — wajib sama dengan instruksi

| No. instruksi | Slide | Isi wajib | Bukti | Owner |
|---|---|---|---|---|
| 1 | Judul Proyek & Anggota | Nama aplikasi, nama anggota, peran, repo, live URL | Screenshot hero | Hanif |
| 2 | Ringkasan UTS → UAS | Apa yang sudah dibuat saat UTS; apa yang dilanjutkan/diselesaikan di UAS | Tabel + screenshot backlog | Hanif |
| 3 | Fitur yang Dikembangkan | Fitur UTS selesai + fitur lanjutan (minimal 1–2) + screenshot hasil | Screenshot app | Hanif |
| 4 | CI/CD | Penjelasan workflow, cuplikan YAML, bukti pipeline berjalan | YAML + screenshot run | Hanif + Farid |
| 5 | Deployment | Platform, link aplikasi online, bukti deploy | Screenshot Vercel | Hanif + Farid |
| 6 | Logging | Tools, screenshot log berjalan, 1–3 kasus debugging | Log viewer + tabel | Hanif + Farid |
| 8 | Demo Aplikasi | Demonstrasi fitur utama, alur live | Demo script + screenshot | Hanif + Farid |

### H-16 — Slide 1–2
- **Branch:** `docs_ppt-uas/06-12-2026`
- **Langkah:**
  - [ ] Slide 1: JobTrack, POPL B, Farid (Backend/DevOps), Hanif (Frontend/PPT), repo, live URL.
  - [ ] Slide 2: tabel “Sudah ada di UTS” vs “Dilanjutkan di UAS”; alasan UAS; timeline.
  - [ ] Masukkan screenshot commit/branch kedua anggota.
- **Commit:** `docs: tambah slide judul dan ringkasan uas`

### H-17 — Slide 3 — Fitur
- **Langkah:**
  - [ ] Grid fitur UTS: auth, job discovery, seeker, employer.
  - [ ] Fitur baru: CV upload + notifikasi, dengan screenshot before/after.
  - [ ] Acceptance criteria singkat + alur demo.
- **Commit:** `docs: tambah slide fitur uas`

### H-18 — Slide 4 — CI/CD
- **Langkah:**
  - [ ] Diagram alur: push/PR → lint → typecheck → test → build → deploy.
  - [ ] Cuplikan `ci.yml` (10–15 baris).
  - [ ] Screenshot pipeline hijau + PR checks + branch protection.
  - [ ] Farid review isi teknis.
- **Commit:** `docs: tambah slide cicd uas`

### H-19 — Slide 5 — Deployment
- **Langkah:**
  - [ ] Platform: Vercel (frontend + API) + Supabase.
  - [ ] Live URL + API `/health` + `/docs`.
  - [ ] Screenshot 2 project Vercel + deployment log.
  - [ ] Diagram arsitektur.
- **Commit:** `docs: tambah slide deployment uas`

### H-20 — Slide 6 — Logging
- **Langkah:**
  - [ ] Pilihan: **custom logger** (sesuai opsi di instruksi).
  - [ ] Alur log: middleware → JSON → `app_logs` → `/admin/logs`.
  - [ ] Screenshot log viewer + Supabase table.
  - [ ] 3 kasus debugging: masalah → log → fix → verifikasi.
- **Commit:** `docs: tambah slide logging uas`

### H-21 — Slide 8 — Demo Aplikasi + speaker notes
- **Langkah:**
  - [ ] Alur demo seeker: login → cari/filter → detail → apply → notifikasi → upload CV.
  - [ ] Alur demo employer: login → dashboard → buat job → applicants → lihat CV → ubah status.
  - [ ] Alur DevOps: GitHub Actions → Vercel → log viewer → debugging.
  - [ ] Tulis `docs/presentation/uas-demo-script.md` dengan durasi.
  - [ ] Siapkan fallback screenshot/video kalau live gagal.
- **Commit:** `docs: tambah slide demo dan script presentasi`

### H-22 — Export PDF / Canva
- **Langkah:**
  - [ ] Desain 16:9, font konsisten (Poppins/Open Sans), kontras cukup.
  - [ ] Export PDF (`UAS_POPL_B_JobTrack_Farid_Hanif.pdf`), cek font/gambar.
  - [ ] Atau Canva: share “Anyone with the link can view”, tes incognito.
  - [ ] Simpan link di README + `docs/uas/evidence/`.
- **Acceptance:** PDF terbuka benar; link Canva publik bisa diakses.
- **Commit:** `docs: export pdf dan link canva presentasi uas`

---

## 14. Phase 8 — Final QA, Commit Audit, Submission

### S-04 — Rollback drill
- [ ] Vercel frontend: promote deployment sebelumnya.
- [ ] Vercel backend: promote deployment sebelumnya.
- [ ] Catat langkah + hasil di `docs/uas/deployment.md`.
- [ ] Screenshot.

### S-05 — Rehearsal demo
- [ ] Latihan 2 anggota, waktu 15–20 menit.
- [ ] Cek mikrofon/screen sharing.
- [ ] Cek akun demo, data seed, CV sample.
- [ ] Siapkan backup screenshot/video.
- [ ] Catat timing per slide.

### S-06 — Security & secrets audit
- [ ] `git grep -i "service_role\|supabase_service\|password"` — tidak ada secret.
- [ ] `.env` tidak tercommit.
- [ ] RLS aktif di semua tabel.
- [ ] CORS hanya origin yang benar.
- [ ] Rate limit endpoint sensitif.
- [ ] Log tidak memuat token/password.
- [ ] Admin logs hanya email allowlist.

### S-07 — Commit & branch audit (disclaimer)
- [ ] Screenshot branch Farid + commit Farid (minimal 10 meaningful).
- [ ] Screenshot branch Hanif + commit Hanif (minimal 10 meaningful).
- [ ] Pastikan tidak ada commit yang “menumpang” pekerjaan anggota lain.
- [ ] Setiap PR punya review anggota lain.
- [ ] Simpan screenshot di `docs/uas/evidence/15-commits-farid.png`, `16-commits-hanif.png`.

### S-08 — Final smoke test + submission
- [ ] Semua checklist §15 terisi.
- [ ] README memuat live URL, API URL, struktur, cara run, akun demo.
- [ ] PPT PDF/Canva link siap.
- [ ] Upload ke Classroom sebelum deadline.
- [ ] Simpan bukti pengumpulan.

---

## 15. Evidence Checklist

Simpan di `docs/uas/evidence/` (jangan simpan secret/token di screenshot).

| File | Isi | Owner | Status |
|---|---|---|---|
| `01-uts-features.png` | Screenshot fitur UTS | Hanif | [ ] |
| `02-cv-upload.png` | Profil + CV upload + download | Hanif | [ ] |
| `03-notifications.png` | Bell + list notifikasi | Hanif | [ ] |
| `04-ci-workflow.png` | File `ci.yml` / snippet | Farid | [ ] |
| `05-ci-run-green.png` | GitHub Actions run hijau | Farid | [ ] |
| `06-pr-checks.png` | PR checks + branch protection | Hanif | [ ] |
| `07-vercel-frontend.png` | Vercel project frontend | Farid | [ ] |
| `08-vercel-backend.png` | Vercel project backend | Farid | [ ] |
| `09-live-app.png` | Live URL frontend | Hanif | [ ] |
| `10-log-viewer.png` | `/admin/logs` | Hanif | [ ] |
| `11-debug-case-1.png` | Kasus 500 Supabase | Farid | [ ] |
| `12-debug-case-2.png` | Kasus 401 token | Farid | [ ] |
| `13-debug-case-3.png` | Kasus CV 400 | Hanif | [ ] |
| `14-jira-backlog.png` | Backlog/sprint UAS | Hanif | [ ] |
| `15-commits-farid.png` | Commit/branch Farid | Farid | [ ] |
| `16-commits-hanif.png` | Commit/branch Hanif | Hanif | [ ] |
| `17-demo-rehearsal.png` | Latihan demo | Hanif | [ ] |
| `18-api-docs.png` | Swagger UI `/docs` | Farid | [x] |
| `uas-presentation.pdf` | Deck final | Hanif | [ ] |

---

## 16. Timeline Usulan (2 Minggu)

| Hari | Tanggal | Farid | Hanif | Output |
|---|---|---|---|---|
| 1 | 29 Nov | F-01 Supabase, F-02 restructure | H-01 verifikasi frontend, S-02 | Repo rapi, live 200 |
| 2 | 30 Nov | F-03, F-04, F-05 | H-02 API client, H-03 auth | API scaffold + auth |
| 3 | 01 Des | F-06, F-07 | H-04 publik, H-05 seeker | Jobs + halaman publik |
| 4 | 02 Des | F-08, F-09, F-10 | H-06 employer, H-07 form | Semua flow utama |
| 5 | 03 Des | F-11 API docs + mulai F-12 logger | H-08 backend CV + H-09 UI CV | CV upload end-to-end |
| 6 | 04 Des | F-12 logging, F-13 test, F-14 CI | H-10 backend notifikasi + H-11 UI notifikasi | Notifikasi + logging + CI |
| 7 | 05 Des | F-15 deploy | H-12 log viewer, H-13 QA, H-14 cleanup, H-15 smoke | Production live |
| 8 | 06 Des | S-03 debugging + F-16 materi slide 4–6 | H-16, H-17 slide | Kasus + slide awal |
| 9 | 07 Des | F-16 final + review deck | H-18, H-19, H-20 | Slide CI/CD/deploy/log |
| 10 | 08 Des | S-04 rollback, S-06 security | H-21, H-22 export | Deck final |
| 11 | 09 Des | Buffer fix | Buffer fix | Stabil |
| 12 | 10 Des | S-05 rehearsal | S-05 rehearsal | Siap demo |
| 13 | 11 Des | S-07 commit audit | S-08 submission | Terkumpul |

> Sesuaikan tanggal dengan deadline actual. Kalau deadline lebih dekat, prioritaskan R1–R5 + PPT; fitur opsional (retention log, realtime notifikasi) bisa dipotong.

---

## 17. Definition of Done UAS

- [ ] **R1** Backend Express aktif; Supabase production tidak 500; semua flow UTS jalan lewat API.
- [ ] **R1** Backend existing direfactor + folder dipisah (F-02…F-11) — Farid.
- [ ] **R1** Backend 2 fitur lanjutan selesai: CV upload (H-08) + notifikasi (H-10) — Hanif.
- [ ] **R1** Frontend 2 fitur lanjutan selesai: UI CV upload (H-09) + UI notifikasi (H-11) — Hanif.
- [ ] **R1** 2 fitur lanjutan terintegrasi end-to-end dan didemokan.
- [ ] **R2** GitHub Actions hijau: lint + build frontend/backend (+ test + RLS).
- [ ] **R3** Frontend + API live di Vercel; URL tercantum di README.
- [ ] **R4** Custom logger menulis ke `app_logs`; `/admin/logs` bisa dibuka; 3 kasus debugging terdokumentasi.
- [ ] **R5** Demo end-to-end 2 role + DevOps berjalan tanpa error kritis.
- [ ] **PPT** Slide 1–6 + Demo lengkap sesuai instruksi; PDF/Canva siap.
- [ ] **Submission** PDF atau link Canva publik diunggah ke Classroom.
- [ ] **Disclaimer** Farid dan Hanif masing-masing punya branch + commit + PR yang jelas.
- [ ] **Docs** README, API contract, arsitektur, logging, deployment, evidence lengkap.
- [ ] **Security** Tidak ada secret di repo; RLS aktif; CORS benar; upload tervalidasi.

---

## 18. Risiko & Mitigasi

| Risiko | Dampak | Mitigasi |
|---|---|---|
| Supabase project mati/NXDOMAIN | Semua fitur gagal, live 500 | F-01 paling awal; buat project baru kalau perlu |
| Express di Vercel cold start/limit body | Upload/latency gagal | Signed upload URL; health check; test `vercel dev` |
| CORS/token auth salah | Frontend tidak bisa akses API | Bearer token; origin exact; test preflight |
| Kontrak API berubah | Frontend/backend tidak sinkron | S-01 freeze contract; Zod; review PR |
| Scope creep | Tidak selesai | Kunci 2 fitur; P0 dulu; cut optional |
| Hanif overload (2 fitur end-to-end + PPT) | Kualitas turun / terlambat | Farid bantu integrasi, review, dan slide teknis; cut optional; audit S-07 |
| Commit Hanif sedikit | Disclaimer dosen | Hanif pegang branch backend + frontend fitur baru + PPT; audit S-07 |
| Waktu habis | PPT/demo buruk | Timeline; buffer; screenshot fallback |
| Data seed hilang | Demo kosong | Seed idempotent; backup SQL |
| Screenshot mengandung secret | Keamanan | Masking; review sebelum upload |
| Vercel env salah | Deploy gagal | Checklist env; smoke test; rollback |

---

## 19. Open Questions / Butuh Konfirmasi

1. **Supabase URL/ref aktif?** — masih NXDOMAIN saat dokumen ini dibuat; perlu dicek di dashboard. Ini blocker F-01.
2. **Deadline UAS exact?** — timeline di atas asumsi 2 minggu; sesuaikan.
3. **Akses Vercel/GitHub Hanif** — pastikan Hanif bisa membuat PR + melihat deployment untuk evidence.
4. **Email admin log viewer** — pakai `employer@demo.jobtrack` untuk demo atau email asli Farid?
5. **Email confirmation Supabase** — rekomendasi dimatikan untuk demo; konfirmasi.
6. **Docker UTS** — tidak wajib UAS; apakah tetap ingin dipertahankan/verify?
7. **Jira vs GitHub Projects** — lanjut Jira (seperti UTS) atau pindah ke GitHub Projects agar dekat dengan repo?

---

## 20. Mapping File Lama → Folder Baru

| File/folder lama | Tujuan baru | Catatan |
|---|---|---|
| `src/app/` | `frontend/src/app/` | UI routes |
| `src/components/` | `frontend/src/components/` | UI |
| `src/features/*/components/` | `frontend/src/features/*/components/` | UI fitur |
| `src/hooks/` | `frontend/src/hooks/` | UI hooks |
| `src/lib/format.ts`, `utils.ts`, `initials.ts` | `frontend/src/lib/` | UI util |
| `src/lib/job-filters.ts` | `frontend/src/lib/` + `backend/src/` | Frontend untuk state URL; backend untuk query |
| `src/domain/status.ts` (label) | `frontend/src/domain/` | Label/badge UI |
| `src/domain/*` (entity) | `backend/src/domain/` | Sumber kebenaran backend |
| `src/repositories/` | `backend/src/repositories/` | Supabase + mock |
| `src/services/` | `backend/src/services/` | Business logic |
| `src/lib/supabase/server.ts` | `backend/src/lib/supabase.ts` | Service role + user client |
| `src/lib/auth/service.ts`, `demo-session.ts`, `session-codec.ts` | `backend/src/middleware/auth.ts` (logika) + frontend auth baru | Demo mode dihapus |
| `src/features/*/actions.ts` | `backend/src/routes/` + `backend/src/controllers/` | Server action → REST |
| `src/proxy.ts` | `frontend/src/proxy.ts` | Route guard UI |
| `supabase/` | `backend/supabase/` | Migrasi, seed, RLS |
| `Dockerfile` | `frontend/Dockerfile` | Update context |
| `.github/` | tetap root | CI |
| `docs/` | tetap root | Dokumentasi |

---

## 21. Catatan Penting untuk Presentasi

- **Slide 2** harus jelas menunjukkan “apa yang sudah ada di UTS” dan “apa yang dilanjutkan di UAS”. Jangan hanya menampilkan fitur baru.
- **Slide 3** harus menampilkan **screenshot hasil** fitur UTS + fitur lanjutan (minimal 1–2). Kita punya 2: CV upload + notifikasi.
- **Slide 4** harus menampilkan **cuplikan file YAML** dan **bukti pipeline berjalan**, bukan hanya diagram.
- **Slide 5** harus menampilkan **link aplikasi online** dan **screenshot deploy**.
- **Slide 6** harus menampilkan **screenshot log yang berjalan** dan **1–3 kasus debugging**.
- **Demo** harus benar-benar dijalankan live; siapkan backup screenshot/video.
- Sebutkan bahwa **custom logger** adalah salah satu opsi yang diizinkan instruksi, jadi tidak perlu Grafana.
- Sebutkan bahwa **Vercel** dipakai untuk frontend dan API (satu platform), Supabase untuk database/auth/storage.
- Tunjukkan **commit masing-masing anggota** dan jelaskan satu commit per anggota saat demo (sesuai disclaimer).

---

## 22. Progress Eksekusi

### 29 November 2026 — Farid

- **F-01 (verifikasi awal):** Supabase `auth/v1/health` = 200, REST `/rest/v1/jobs` = 200, live Vercel = 200. Aksi dashboard (Auth URL, email confirmation, seed lengkap) belum diverifikasi.
- **F-02 (struktur):** `frontend/` + `backend/supabase/` selesai dipisah. `frontend` lint, typecheck, 36 test, dan build lulus.
- **Sisa F-02:** pindahkan kode backend dari `frontend/src` ke `backend/src` (dilakukan bertahap di F-06), update Vercel Root Directory ke `frontend` (manual dashboard), sinkronisasi dokumen path.
- **F-03 (scaffold API):** `backend/` Express 5 + TypeScript + `/health` selesai. `backend` lint, typecheck, 1 test, build, dan smoke test `/health` = 200 lulus. Vercel config (`api/index.ts`, `vercel.json`, region `sin1`) siap.
- **F-04 (auth):** `createUserClient` + `createAdminClient`, `requireAuth`, `requireRole`, dan `GET /auth/me` selesai. Lint, typecheck, 3 test, build lulus. Smoke test: `/health` 200, `/auth/me` tanpa token 401, token invalid 401. Login akun demo gagal (user seed belum tersedia / perlu service role untuk cek), bukan error kode.
- **F-05 (hardening):** `AppError`, `asyncHandler`, `request-id`, validasi Zod, `error-handler`, dan 404 JSON selesai. Lint, typecheck, 5 test, build lulus. Smoke test: health 200, 404 JSON, header `X-Request-Id` terisi.
- **F-06 (data layer):** copy domain/repository/service ke backend + DI `SupabaseClient` + factory. 21 test lulus. Commit `cab913e`.
- **F-07 (jobs):** endpoint jobs/employer jobs/companies; smoke test Supabase cloud. Commit `a1cc643`.
- **F-08 (applications):** apply, list, applicants, status transition; 401 teruji. Commit `9acacac`.
- **F-09 (profiles/saved):** saved jobs, seeker profile, company profile. Commit `a3f9b57`.
- **F-10 (dashboards):** agregasi seeker/employer + `findByJobIds` satu query. Commit `346696d`.
- **F-11 (API docs):** OpenAPI + Swagger UI + 23 test. Commit `7ff5106`.
- **F-12 (logging):** `app_logs`, custom logger, request logger, admin logs, redaction test. Commit `33eddba`.
- **F-13 (seed/regression):** sample app_logs, 27 test, audit 0 vulnerability (Zod 4.6.7). Commit `ea7a8a4`.
- **F-14 (CI/CD):** `ci.yml` frontend/backend/supabase/deploy, badge, docs. Commit `84b8163`. **CI hijau** di PR #9 (frontend 1m0s, backend 16s, Supabase 1m45s); screenshot `04`–`06`. Run: `https://github.com/FARIDHAQI00/JobTrack/actions/runs/46267436109`.
- **F-15 (deployment):** env example, `vercel.json`, deployment docs, README. Commit `d20c083`. Vercel preview masih fail karena Root Directory project belum diubah; PR: `https://github.com/FARIDHAQI00/JobTrack/pull/9`.
- **F-16 (PPT teknis):** slide 4–6 + handoff. Commit `ae14a6b`; screenshot pipeline sudah, Vercel/log menunggu.

### Crosscheck Farid vs Ketentuan UAS (29 Nov 2026)

| Requirement UAS | Task Farid | Status | Catatan |
|---|---|---|---|
| R1 Backend + backlog | F-01, F-02, F-06–F-11, F-13 | **Partial** | F-06–F-11 selesai; F-01 butuh seed/demo user; F-02 butuh Vercel root; F-13 reset DB butuh Docker. |
| R2 CI/CD GitHub Actions | F-14 | **Config done** | `ci.yml` valid, test/build lokal lulus; screenshot menunggu push. |
| R3 Deployment Vercel | F-15 | **Config done** | Config + docs siap; deploy aktual menunggu Vercel login/root directory. |
| R4 Logging custom | F-12 | **Done (code)** | Logger + `app_logs` + `/admin/logs` selesai; persist cloud menunggu service role key. |
| R5 Demo final | F-15, S-03, S-05 | **Partial** | Live 200; fitur baru Hanif + demo end-to-end belum. |
| PPT poin 4–6 | F-16 | **Content done** | Slide 4–6 siap; screenshot asli menunggu CI/deploy/log. |
| Disclaimer commit | S-07 | **Partial** | Farid sudah 21+ commit UAS; Hanif belum mulai. |

**Kesimpulan:** semua task Farid yang bisa dikerjakan dari sisi kode/config **sudah selesai**. Branch sudah di-push, PR #9 dibuat, dan CI GitHub Actions hijau (frontend, backend, Supabase). Sisa pekerjaan bersifat eksternal/manual:
1. **Service role key** Supabase → seed cloud, persist `app_logs`, storage CV, admin logs.
2. **Seed/demo user** → login demo + data 6 lowongan.
3. **Vercel Root Directory** frontend/backend + deploy → bukti URL & screenshot.
4. **Vercel preview** masih merah sampai Root Directory diubah ke `frontend`.
5. **Docker lokal** tidak wajib karena job Supabase di CI sudah pass; opsional untuk lokal.
6. **Hanif** → backend/frontend CV + notifikasi + **full PPT**, lalu H-14 hapus salinan backend dari frontend.

**Gap yang sudah diperbaiki di dokumen ini:** F-01 status aktual, F-02 checklist + Vercel root, F-06 copy-first + DI repository, F-15 integrasi H-08/H-10 + Vercel root, F-16 materi teknis PPT/evidence, dan dependensi F-07–F-15.

### Farid Sign-off (kode/config)

- [x] F-01 verifikasi Supabase health + live Vercel 200
- [x] F-02 pisah `frontend/` + `backend/supabase/`
- [x] F-03 scaffold Express + `/health`
- [x] F-04 auth middleware + role guard + `/auth/me`
- [x] F-05 validasi, CORS, request ID, error handler
- [x] F-06 data layer backend + DI
- [x] F-07 endpoint jobs/employer jobs/companies
- [x] F-08 endpoint applications/status
- [x] F-09 endpoint saved jobs/profiles/company
- [x] F-10 dashboard aggregation
- [x] F-11 OpenAPI + Swagger + tests
- [x] F-12 custom logger + `app_logs` + admin logs
- [x] F-13 seed + RLS test + 27 test + audit 0
- [x] F-14 GitHub Actions CI/CD + docs + evidence
- [x] F-15 config deployment Vercel + docs
- [x] F-16 materi teknis slide 4–6 + handoff
- [ ] **Manual:** Supabase service role + cloud seed + auth URL
- [ ] **Manual:** Vercel Root Directory `frontend` + project backend `backend`
- [ ] **Manual:** merge PR #9 setelah Vercel preview hijau
- [ ] **Hanif:** H-08–H-11 fitur baru + H-16–H-22 full PPT

---

*Dokumen ini adalah source of truth task UAS. Update status checkbox dan tanggal setiap kali task selesai.*
