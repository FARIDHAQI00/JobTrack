# Handoff pekerjaan Hanif — 1 Desember 2026

Baseline: branch `main`, commit `0f91041`. Perubahan disiapkan secara lokal; belum di-push, deploy, atau menjalankan migration pada production.

| Task | Status | Catatan |
|---|---|---|
| H-01 | Lokal diverifikasi | Struktur frontend dan env sudah tersedia. |
| H-02 | Implementasi awal selesai | REST client, DTO, Bearer token, retry 401, timeout dan unit test. |
| H-03 | Integrasi lokal | Login/register pada Supabase mode via browser Auth dan `/auth/me`; demo lokal dipertahankan untuk pengujian tanpa Supabase. |
| H-04–H-06 | Integrasi lokal | Mode Supabase memakai REST endpoints; dashboard memakai endpoint agregasi. |
| H-07 | Integrasi lokal | Mutasi apply, save, profil, CRUD job dan status kandidat memakai browser API pada Supabase mode; server action hanya fallback demo. |
| H-08–H-11 | Kode tersedia | Migration, route, storage CV, trigger notifikasi, UI, OpenAPI dan pengujian awal. Belum smoke test dengan Supabase nyata. |
| H-12 | Kode tersedia | Log viewer admin, filter, pagination, detail JSON dan KPI halaman. Belum diverifikasi akun admin cloud. |
| H-13 | Sebagian | Lint, typecheck, unit test, build dan audit halaman publik demo pada 375/768/1440px. |
| H-14 | Sebagian | Lima implementasi repository Supabase lama dihapus; demo dan test lama dipertahankan hingga integrasi cloud lolos. |
| H-15 | Belum production | Smoke test lokal demo berhasil; perlu verifikasi kedua project Vercel dan migration cloud. |
| H-16–H-22 | Draft PPT/PDF tersedia | `docs/presentation/JobTrack_UAS_Draft.pptx` dan `.pdf`; slide akhir untuk submission harus dilengkapi bukti production yang sebenarnya. |

## Verifikasi lokal

- Frontend: lint, typecheck, 47 unit test lulus; build dengan `npm run build -- --webpack` lulus.
- Backend: lint, typecheck, 33 unit/integration test, build lulus.
- Local demo `/`, `/jobs`, login seeker, dashboard dan profil berhasil. Halaman jobs tidak memiliki horizontal overflow pada viewport 375, 768, 1440 px; tidak ada browser page errors pada alur uji.
- Docker tidak berjalan pada saat pemeriksaan. pgTAP dan integrasi CV/notification pada database Supabase belum dieksekusi.

## Sebelum production (Hanif + Farid)

1. Review migration `20261201090000_notifications.sql` dan `20261201091000_cv_storage.sql`, jalankan test database pada lingkungan development.
2. Pastikan `NEXT_PUBLIC_API_URL` frontend mengarah ke URL API yang benar; pastikan API dapat diakses dari frontend dengan autentikasi aplikasi tetap aktif.
3. Deploy backend dan frontend mengikuti pipeline, gunakan data dummy untuk demonstrasi CV.
4. Smoke test upload/download/replace/delete PDF dan lihat CV oleh employer yang berhak; uji notifikasi saat apply dan status berubah; uji log viewer dengan akun admin dan non-admin.
5. Ambil screenshot production, review bersama Farid, finalisasi PPT/PDF. Jangan menyimpan secret atau token di bukti.
