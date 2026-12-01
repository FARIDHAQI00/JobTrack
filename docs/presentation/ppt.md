# Review PPT UAS JobTrack — Arahan Revisi untuk Hanif

Tanggal review: **1 Desember 2026**
File deck: `docs/presentation/JobTrack_UAS_Draft.pptx`
Render slide lama: `docs/presentation/review/slide-1.png` … `slide-7.png`
Folder bukti baru: `docs/presentation/review/`

---

## TL;DR

Desain dan alur deck sudah bagus. Masalah utamanya bukan layout, tapi **bukti masih memakai demo lokal dan status “belum verifikasi”**, padahal production sudah live.

Yang wajib diganti:

1. **Slide 1, 3, 7** masih memakai screenshot demo lokal → ganti dengan screenshot production.
2. **Slide 2** masih menulis “verifikasi production masih diperlukan” → sudah live.
3. **Slide 3** belum menampilkan bukti CV dan notifikasi.
4. **Slide 4** masih memakai pipeline lama PR #9 dan belum ada cuplikan YAML.
5. **Slide 5** belum ada URL backend dan screenshot deploy terbaru.
6. **Slide 6** belum ada screenshot log dan kasus debugging-nya masih generik.
7. **Slide 7** masih berjudul demo, padahal instruksi meminta demo di poin 8.

Rekomendasi: tambah satu slide **“Kendala & Solusi”** sebagai slide 7, lalu jadikan demo sebagai **slide 8**. Ini sekaligus memberi tempat untuk 3 kasus debugging nyata.

---

## Status production saat review

| Komponen | Status | Bukti |
|---|---|---|
| Frontend | Live | `review/prod-landing.png`, `review/prod-jobs.png` |
| Backend API | Live | `review/prod-api-health.png`, `review/prod-api-docs.png` |
| CI/CD | Hijau | `review/ci-latest.png`, `review/ci-workflow.png` |
| Supabase | Auth/DB/Storage/RLS aktif | `review/supabase-app-logs.png` |
| Upload CV | Berhasil upload → signed URL → employer download | `review/prod-cv-section.png`, `review/prod-applicant-detail-cv.png` |
| Notifikasi | Aktif, badge dan daftar notifikasi tampil | `review/prod-notifications-seeker.png` |
| RLS nama pelamar | Aktif — employer melihat nama kandidat | `review/prod-employer-applicants-backend.png` |
| Logging | `app_logs` terisi 500+ baris; viewer berjalan | `review/admin-logs-viewer.png`, `review/admin-log-detail.png` |

**URL production:**

- Frontend: `https://job-track-ivory-omega.vercel.app`
- Backend: `https://job-track-be.vercel.app`
- Health: `https://job-track-be.vercel.app/health`
- Swagger: `https://job-track-be.vercel.app/docs`
- OpenAPI: `https://job-track-be.vercel.app/openapi.json` (25 path)
- CI run terakhir: `https://github.com/FARIDHAQI00/JobTrack/actions/runs/46594824468` (commit `ac23012`, 4 job hijau, 1m 48s)

---

## Jangan pakai file ini di deck final

| File | Alasan |
|---|---|
| `review/slide-1.png` … `slide-7.png` | Render deck lama; bukan sumber editan. |
| `review/prod-admin-logs-404.png` | Masih menampilkan halaman 404 karena `ADMIN_EMAILS` production belum diset. |
| `review/vercel-deployment-lama-87accf9.png` | Screenshot Vercel lama (commit `87accf9`) dan halaman masih error. |
| `review/prod-employer-applicants-frontend.png` | Versi lama; nama kandidat masih “Pelamar”. Pakai versi Backend Developer yang sudah diperbarui. |

Catatan: `review/prod-employer-applicants-backend.png` dan `review/prod-applicant-detail-cv.png` sudah diambil ulang setelah migrasi RLS. Nama kandidat sekarang tampil **Rani Puspita**.

---

## Peta screenshot final

| Slide | File | Caption yang disarankan |
|---|---|---|
| 1 | `review/prod-landing.png` | “Tampilan produksi JobTrack, 1 Desember 2026 — job-track-ivory-omega.vercel.app” |
| 2 | — | Cukup teks status; tidak perlu screenshot baru. |
| 3 | `review/prod-seeker-dashboard.png` | “Dashboard job seeker di production: lamaran, lowongan tersimpan, kelengkapan profil.” |
| 3 | `review/prod-cv-section.png` | “CV PDF tersimpan di Supabase Storage; unduh lewat signed URL.” |
| 3 | `review/prod-notifications-seeker.png` | “Notifikasi in-app: lamaran baru dan perubahan status.” |
| 3 | `review/prod-applicant-detail-cv.png` | “Employer membuka detail kandidat dan tombol Lihat CV.” |
| 4 | `review/ci-latest.png` | “GitHub Actions run 46594824468 — frontend, backend, Supabase, deploy hook hijau.” |
| 4 | `review/ci-workflow.png` | “File `.github/workflows/ci.yml` yang menjalankan lint, typecheck, test, build.” |
| 5 | `review/prod-api-health.png` | “API production merespons 200 dengan JSON health check.” |
| 5 | `review/prod-api-docs.png` | “Swagger UI production.” |
| 6 | `review/admin-logs-viewer.png` | “Admin log viewer: 540 log dari tabel app_logs production.” |
| 6 | `review/admin-log-detail.png` | “Detail log: request ID, status, durasi, dan metadata JSON.” |
| 6 | `review/supabase-app-logs.png` | “Tabel app_logs di Supabase berisi log API dan perubahan status lamaran.” |
| 7 (baru) | `review/vercel-fetch-error.png` | “Runtime log Vercel saat frontend production gagal memanggil API.” |
| 7 (baru) | `review/prod-api-docs.png` | “Setelah perbaikan OpenAPI, /docs kembali 200.” |
| 7 (baru) | `review/prod-api-health.png` | “Setelah perbaikan CORS, health check 200 dari origin frontend.” |
| 8 | `review/prod-jobs.png` | “Daftar lowongan di production — siap didemokan.” |

---

## Revisi per slide

### Slide 1 — Judul Proyek & Anggota

**Yang salah sekarang:** screenshot kanan adalah demo lokal dan captionnya “Tampilan aplikasi pada demo lokal, 1 Desember 2026”.

**Ganti dengan:**

- Screenshot: `review/prod-landing.png`
- Caption: **“Tampilan produksi JobTrack, 1 Desember 2026 — job-track-ivory-omega.vercel.app”**
- Di bawah URL frontend, tambahkan baris kecil: **API: `job-track-be.vercel.app`**

Jangan hapus nama anggota dan role:

- T. Farid Haqi — Backend dan DevOps
- Ahmad Hanif — Frontend dan fitur baru

---

### Slide 2 — Perkembangan UTS ke UAS

**Yang salah sekarang:**

- Status di bawah tabel masih: “Implementasi lokal tersedia. Verifikasi Supabase dan deployment production masih diperlukan.” → **sudah tidak benar**.
- Baris **Rekruten** menulis “Upload CV PDF dan notifikasi”. Upload CV adalah fitur **job seeker**, bukan rekruter.

**Perbaiki tabel:**

| Aspek | UTS | UAS |
|---|---|---|
| Pengguna | Auth, cari lowongan, apply, dashboard | Integrasi REST API + Bearer token, **upload CV PDF** |
| Rekruten | CRUD job dan status kandidat | **Lihat CV PDF kandidat**, notifikasi perubahan status |

**Ganti status menjadi:**

> **Status saat ini:** Production live — frontend dan API berjalan di Vercel, CI hijau (run `46594824468`), Supabase Auth/Storage/RLS dan `app_logs` aktif.

Boleh tambah 3 badge kecil: **Production live** · **CI hijau** · **Supabase aktif**.

---

### Slide 3 — Fitur yang Dikembangkan

**Yang salah sekarang:** screenshot dashboard masih demo lokal dengan angka 0 lamaran dan 0 tersimpan; caption “Dashboard Job Seeker pada demo lokal”; belum ada bukti CV dan notifikasi.

**Ganti screenshot utama:**

- `review/prod-seeker-dashboard.png` — dashboard production dengan data nyata.

**Tambahkan 3 bukti kecil** (bisa jadi strip 3 kolom di bawah screenshot utama):

1. `review/prod-cv-section.png` — CV `CV_Rani_Puspita.pdf`, ukuran 636 KB, tombol Unduh/Hapus.
2. `review/prod-notifications-seeker.png` — notifikasi “Status lamaran berubah” dan “Selamat datang”.
3. `review/prod-applicant-detail-cv.png` — dialog kandidat employer dengan tombol **Lihat CV kandidat**.

**Caption baru:**

- “Dashboard job seeker di production.”
- “CV PDF di Supabase Storage + signed URL.”
- “Notifikasi in-app.”
- “Employer melihat CV kandidat.”

**Hapus kalimat:** “Fitur baru membutuhkan API dan Supabase aktif untuk uji menyeluruh.”

**Ganti dengan:** “Semua fitur baru sudah berjalan di production dan terhubung ke REST API.”

**Poin penting untuk speaker notes:** alur CV sudah diuji end-to-end — upload → commit metadata → signed URL → employer download (HTTP 200).

---

### Slide 4 — CI/CD dengan GitHub Actions

**Yang salah sekarang:**

- Screenshot masih pipeline lama dari **PR #9**; bukan run terbaru.
- Belum ada cuplikan YAML.
- Caption “Bukti pipeline terdahulu dari PR #9” harus dihapus.

**Ganti screenshot dengan:**

- `review/ci-latest.png` — run `46594824468`, commit `ac23012`, 4 job hijau.
- `review/ci-workflow.png` — file `ci.yml` asli.

**Tambahkan code box YAML** (cukup frontend + catatan backend paralel):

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
      - run: npm run typecheck
      - run: npm test
      - run: npm run build
  # backend: job paralel dengan langkah yang sama
```

**Teks bawah:**

> Run `46594824468` · commit `ac23012` · frontend + backend + Supabase + deploy hook hijau · 1m 48s.

**Hapus:** “47 tes frontend + 33 tes backend lulus pada verifikasi lokal terbaru.”
**Ganti:** “47 tes frontend dan 33 tes backend lulus; seluruh job CI hijau.”

---

### Slide 5 — Deployment Vercel dan Supabase

**Yang salah sekarang:**

- Belum ada URL backend.
- Belum ada screenshot deploy terbaru.
- Masih ada catatan “URL API dan bukti deployment terbaru perlu dilengkapi setelah review production.”

**Tambahkan URL backend:**

> **Backend:** `https://job-track-be.vercel.app`
> **Health:** `/health` · **Swagger:** `/docs` · **OpenAPI:** `/openapi.json`

**Ganti catatan bawah menjadi:**

> Frontend dan backend berjalan sebagai dua project Vercel terpisah, region `sin1`; database, auth, storage, dan RLS di Supabase.

**Screenshot deploy:** minta Farid capture dashboard Vercel terbaru (kedua project, status **Ready**, production). Simpan sebagai:

- `review/vercel-deployment-current.png`

Kalau dashboard tidak bisa diakses tepat sebelum submit, minimal gunakan `prod-api-health.png` + `prod-api-docs.png` sebagai bukti live. Tapi screenshot dashboard Vercel tetap yang diminta instruksi.

**Tambahkan baris env frontend:**

| Frontend | Backend |
|---|---|
| `NEXT_PUBLIC_API_URL=https://job-track-be.vercel.app` | `SUPABASE_URL` |
| `NEXT_PUBLIC_SUPABASE_URL` | `SUPABASE_ANON_KEY` |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | `SUPABASE_SERVICE_ROLE_KEY` |
| `NEXT_PUBLIC_SITE_URL` | `CORS_ORIGIN`, `ADMIN_EMAILS`, `LOG_LEVEL` |

---

### Slide 6 — Custom Logger dan Debugging

**Yang salah sekarang:**

- Belum ada screenshot log.
- Tabel 500/401/404 masih generik; bukan kasus debugging proyek ini.
- Masih ada catatan “Bukti produksi log viewer menunggu pengujian akun admin.”

**Ganti isi kanan/bawah dengan screenshot:**

1. `review/admin-logs-viewer.png` — 540 log, filter level/event/tanggal, statistik durasi.
2. `review/admin-log-detail.png` — detail JSON dengan `request_id`, `status_code`, `duration_ms`, `metadata`.
3. `review/supabase-app-logs.png` — tabel `app_logs` di Supabase, termasuk event `application.status_changed`.

**Teks yang disarankan:**

> Custom logger menulis JSON ke stdout Vercel dan ke tabel `app_logs`. Setiap response membawa `requestId` sehingga error bisa dilacak sampai detail metadata.

**Hapus:** “Bukti produksi log viewer menunggu pengujian akun admin.”
**Ganti:** “Log viewer menampilkan 540 baris log dari `app_logs` production.”

**Pindahkan 3 kasus debugging ke slide 7** (lihat di bawah). Slide 6 cukup menjelaskan arsitektur dan bukti log.

---

### Slide 7 (baru) — Kendala dan Solusi

Tambah satu slide sebelum demo. Isi 3 kartu:

**1. Frontend production `TypeError: fetch failed`**

- Gejala: halaman `/`, `/jobs`, dan detail gagal; runtime log Vercel merah.
- Akar masalah: `NEXT_PUBLIC_API_URL` belum diset saat build, sehingga bundle memanggil `localhost:4000`.
- Perbaikan: set env di Vercel frontend ke `https://job-track-be.vercel.app`, lalu redeploy.
- Bukti: `review/vercel-fetch-error.png` → `review/prod-jobs.png`.

**2. Backend Vercel gagal startup / `/docs` error**

- Gejala: function backend tidak siap; Swagger/OpenAPI tidak terbaca.
- Akar masalah: `openapi.yaml` tidak ikut ter-bundle di serverless function.
- Perbaikan: prebuild copy OpenAPI + startup tahan gagal (commit `c6c1f6b`, `51a712f`).
- Bukti: `review/prod-api-docs.png` — Swagger 200, 25 path.

**3. CORS menolak origin frontend production**

- Gejala: request dari frontend diblokir browser.
- Akar masalah: origin `job-track-ivory-omega.vercel.app` belum ada di allowlist.
- Perbaikan: tambah origin production di konfigurasi CORS (commit `097e04c`).
- Bukti: `review/prod-api-health.png` + header `Access-Control-Allow-Origin: https://job-track-ivory-omega.vercel.app`.

Setiap kartu formatnya: **Gejala → Akar masalah → Perbaikan → Bukti**.

---

### Slide 8 — Demo Aplikasi

**Yang salah sekarang:**

- Slide 7 masih memakai screenshot demo lokal.
- Caption “Daftar lowongan pada demo lokal”.
- Teks “Uji production sebelum demo.” sudah tidak relevan.
- Durasi 15–17 menit tidak sama dengan `docs/presentation/demo-script.md` (±12 menit).

**Ganti screenshot dengan:** `review/prod-jobs.png` (6 lowongan production).

**Ganti caption:** “Daftar lowongan di production — siap didemokan.”

**Ganti kalimat penutup:** “Demo langsung di production; fallback screenshot/video jika koneksi bermasalah.”

**Alur demo 12–15 menit:**

1. **Job Seeker (Hanif):** login → cari/filter lowongan → detail → apply → notifikasi → upload CV.
2. **Employer (Farid/Hanif):** login → dashboard → lowongan **Backend Developer** → detail kandidat → **Lihat CV kandidat** → ubah status.
3. **DevOps (Farid):** GitHub Actions run → Vercel → `/admin/logs` → 3 kasus debugging di slide 7.

**Speaker notes (jangan di slide):**

- Akun demo: `seeker@demo.jobtrack` / `employer@demo.jobtrack`, password `demo1234`.
- Untuk demo CV, gunakan lamaran di lowongan **Backend Developer** (`fcdad70d-868d-4dc3-a7f4-ca4c7943b80c`). Jangan memakai lamaran seed `55555555-…` karena UUID seed tidak lolos validasi RFC di endpoint CV.
- Nama kandidat tampil **Rani Puspita** (migrasi RLS sudah dijalankan), bukan “Pelamar”.

---

## Penomoran dan footer

Deck sekarang 7 slide dengan footer `0X / 07`. Kalau menambah slide “Kendala & Solusi”:

- Slide 1–6 tetap.
- Slide 7 = Kendala & Solusi.
- Slide 8 = Demo Aplikasi.
- Ubah semua footer menjadi `0X / 08`.

Ini membuat urutan sesuai instruksi yang meminta **Demo Aplikasi di poin 8**.

Kalau dosen tidak mensyaratkan nomor persis, minimal ubah judul slide terakhir menjadi **“Demo Aplikasi (8)”** dan footer tetap konsisten.

---

## Aksi sebelum submit (Farid/user, bukan Hanif)

### 1. Migrasi RLS nama pelamar — sudah dijalankan

Status: sudah dijalankan di Supabase pada 1 Desember 2026. Screenshot `prod-employer-applicants-backend.png` dan `prod-applicant-detail-cv.png` sudah diambil ulang dan menampilkan **Rani Puspita**.

File referensi: `backend/supabase/migrations/20261201092000_profiles_applicant_select.sql`

Kalau database di-reset, buka Supabase SQL Editor pada project **`qplsfdrnftpbbvfrooma`** (project yang punya tabel `jobs`), lalu jalankan:

```sql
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
```

Kalau dijalankan ulang, ambil ulang:

- `review/prod-employer-applicants-backend.png`
- `review/prod-applicant-detail-cv.png`

Nama kandidat harus tampil **Rani Puspita**, bukan “Pelamar”.

### 2. Set `ADMIN_EMAILS` di Vercel backend

Di Vercel project backend → Settings → Environment Variables, set:

```text
ADMIN_EMAILS=faridcontact16@gmail.com,employer@demo.jobtrack
```

Redeploy backend. Setelah itu:

- Buka `https://job-track-ivory-omega.vercel.app/admin/logs` sebagai employer demo.
- Ambil screenshot production dan simpan sebagai `review/prod-admin-logs-current.png`.
- Ganti `admin-logs-viewer.png` dengan screenshot production ini kalau sudah tersedia.

### 3. Ambil screenshot dashboard Vercel terbaru

Simpan sebagai `review/vercel-deployment-current.png`:

- Project frontend: status **Ready**, production, commit terbaru.
- Project backend: status **Ready**, production, commit terbaru.

### 4. Export dan cek akhir

- Export PPTX ke PDF: `docs/presentation/JobTrack_UAS_Final.pdf`.
- Kalau pakai Canva: pastikan link **Anyone with the link can view**.
- Cek semua link bisa diklik: frontend, backend, `/docs`, GitHub Actions.
- Jangan tampilkan token, service role key, atau password di slide.
- Cocokkan angka test: 47 frontend + 33 backend.
- Pastikan tidak ada tulisan “demo lokal” atau “masih diperlukan” yang tertinggal.

---

## Checklist cepat untuk Hanif

- [ ] Slide 1: ganti screenshot lokal → `prod-landing.png`, caption production.
- [ ] Slide 2: update status production; perbaiki baris Rekruten (CV bukan milik rekruter).
- [ ] Slide 3: ganti dashboard lokal → `prod-seeker-dashboard.png`; tambah CV + notifikasi + employer CV.
- [ ] Slide 4: ganti pipeline PR #9 → `ci-latest.png`; tambah YAML; update caption run `46594824468`.
- [ ] Slide 5: tambah URL backend + screenshot Vercel terbaru.
- [ ] Slide 6: tambah `admin-logs-viewer.png`, `admin-log-detail.png`, `supabase-app-logs.png`.
- [ ] Slide 7 baru: 3 kasus debugging nyata (fetch failed, OpenAPI, CORS).
- [ ] Slide 8: demo production, screenshot `prod-jobs.png`, hapus “demo lokal”.
- [ ] Footer `0X / 08`.
- [ ] Export PDF/Canva dan cek link.
