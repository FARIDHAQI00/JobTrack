# Handoff pekerjaan Hanif — 1 Desember 2026

Baseline: branch `main`, commit `0f91041`. Perubahan disiapkan secara lokal; belum di-push, deploy, atau menjalankan migration pada production.

> **Update 1 Desember 2026:** frontend dan backend sudah live di Vercel, CI hijau (run `46604512237`), migration notifications/CV/app_logs dan RLS nama pelamar sudah dijalankan, serta alur CV dan notifikasi sudah teruji di production. Sisa: set `ADMIN_EMAILS` di Vercel backend, screenshot dashboard Vercel terbaru, lalu finalisasi deck. Arahan revisi PPT ada di `docs/presentation/ppt.md`; hasil audit demo ada di `docs/uas/demo-readiness.md`.

| Task | Status | Catatan |
|---|---|---|
| H-01 | Lokal diverifikasi | Struktur frontend dan env sudah tersedia. |
| H-02 | Implementasi awal selesai | REST client, DTO, Bearer token, retry 401, timeout dan unit test. |
| H-03 | Integrasi lokal | Login/register pada Supabase mode via browser Auth dan `/auth/me`; demo lokal dipertahankan untuk pengujian tanpa Supabase. |
| H-04–H-06 | Integrasi lokal | Mode Supabase memakai REST endpoints; dashboard memakai endpoint agregasi. |
| H-07 | Integrasi lokal | Mutasi apply, save, profil, CRUD job dan status kandidat memakai browser API pada Supabase mode; server action hanya fallback demo. |
| H-08–H-11 | Production teruji | Migration, route, storage CV, trigger notifikasi, UI, OpenAPI, dan smoke test production. CV upload → signed URL → employer download berhasil. |
| H-12 | Sebagian | Log viewer admin, filter, pagination, detail JSON dan KPI halaman berjalan dengan data `app_logs` production. `/admin/logs` production menunggu `ADMIN_EMAILS` di Vercel backend. |
| H-13 | Sebagian | Lint, typecheck, unit test, build dan audit halaman publik demo pada 375/768/1440px. |
| H-14 | Sebagian | Lima implementasi repository Supabase lama dihapus; demo dan test lama dipertahankan hingga integrasi cloud lolos. |
| H-15 | Production live | Frontend dan backend Vercel aktif; `/health`, `/jobs`, `/docs`, login, dashboard, CV, notifikasi, dan `app_logs` sudah diverifikasi 1 Desember 2026. |
| H-16–H-22 | Draft PPT/PDF tersedia | `docs/presentation/JobTrack_UAS_Draft.pptx` dan `.pdf`; revisi bukti production mengikuti `docs/presentation/ppt.md`. |

## Verifikasi lokal

- Frontend: lint, typecheck, 47 unit test lulus; build dengan `npm run build -- --webpack` lulus.
- Backend: lint, typecheck, 35 unit/integration test, build lulus.
- Local demo `/`, `/jobs`, login seeker, dashboard dan profil berhasil. Halaman jobs tidak memiliki horizontal overflow pada viewport 375, 768, 1440 px; tidak ada browser page errors pada alur uji.
- Docker tidak berjalan pada saat pemeriksaan. pgTAP dan integrasi CV/notification pada database Supabase belum dieksekusi.

## Verifikasi production (status 1 Desember 2026)

1. ✅ Migration `20261201090000_notifications.sql`, `20261201091000_cv_storage.sql`, `20261201092000_profiles_applicant_select.sql`, dan `20261130100000_uas_perf_indexes.sql` sudah dijalankan di Supabase.
2. ✅ `NEXT_PUBLIC_API_URL` frontend mengarah ke `https://job-track-be.vercel.app`; API dapat diakses dari frontend.
3. ✅ Backend dan frontend sudah deploy di Vercel; CI hijau.
4. ✅ Smoke test production: upload CV, signed URL, employer lihat CV, notifikasi apply/status, dan `app_logs` berhasil. Log viewer berjalan dengan data production.
5. ⏳ Sisa: set `ADMIN_EMAILS` di Vercel backend, ambil screenshot dashboard Vercel terbaru, lalu finalisasi PPT/PDF. Jangan menyimpan secret atau token di bukti.
