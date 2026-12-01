# Demo Readiness — JobTrack UAS

Tanggal verifikasi: **1 Desember 2026**
Target: frontend `https://job-track-ivory-omega.vercel.app`, API `https://job-track-be.vercel.app`

## Status

**Siap demo.** Semua alur utama job seeker, employer, CV, notifikasi, dan logging berjalan di production, termasuk admin log viewer. Tidak ada item konfigurasi yang tersisa; tinggal revisi PPT oleh Hanif.

| Area | Hasil |
|---|---|
| CI | Hijau — run [46604512237](https://github.com/FARIDHAQI00/JobTrack/actions/runs/46604512237) |
| API smoke test | 37/37 cek lulus |
| Browser smoke test | 18 halaman utama, tanpa console error / request gagal |
| Test otomatis | 47 frontend + 35 backend |
| CV | Upload, signed URL, employer download — 200 |
| Notifikasi | Apply, perubahan status, daftar, unread count — 200 |
| Validasi ID | ID tidak valid mengembalikan 404, bukan 500 |

## Perbaikan yang dilakukan saat audit

1. **CV seed demo 404** — endpoint memakai `z.uuid()` yang menolak ID seed non-RFC. Diganti `z.guid()` agar ID seed diterima; Postgres tetap memvalidasi tipe UUID.
2. **Notifikasi seed tidak bisa ditandai dibaca** — validasi `z.uuid()` diganti `z.guid()`.
3. **ID lowongan/lamaran tidak valid menghasilkan 500** — tambah validasi GUID di route jobs, employer jobs, employer applications, seeker jobs, dan saved jobs; sekarang 404.
4. **Favicon 404** — tambah `frontend/src/app/icon.svg`.
5. **Judul halaman notifikasi** — tambah metadata `Notifikasi | JobTrack`.

## Alur demo yang sudah diuji

### Job seeker
- Login `seeker@demo.jobtrack`
- Dashboard, cari/filter lowongan, detail lowongan
- Apply lowongan (201), apply duplikat ditolak (409)
- Simpan/hapus lowongan tersimpan (200)
- Profil, upload CV, unduh CV
- Daftar lamaran, notifikasi, unread count

### Employer
- Login `employer@demo.jobtrack`
- Dashboard, daftar lowongan, edit lowongan, buat lowongan
- Daftar kandidat, detail kandidat
- Lihat CV kandidat (seed dan aplikasi baru) — 200
- Ubah status kandidat (APPLIED → SCREENING) — 200, notifikasi terkirim
- Profil perusahaan

### DevOps
- `/health` 200
- `/docs` dan `/openapi.json` 200 (25 path)
- CORS origin frontend diizinkan
- CI/CD hijau
- `app_logs` terisi; admin log viewer production menampilkan 176 baris
- `/admin/logs` production mengembalikan 200 dan menampilkan filter, statistik, request ID, dan detail JSON

## Admin log viewer production

Sudah aktif dan diverifikasi. Screenshot bukti: `docs/presentation/review/prod-admin-logs-current.png`.

## Catatan demo

- Akun: `seeker@demo.jobtrack` / `employer@demo.jobtrack`, password `demo1234`.
- CV seed sekarang sudah bisa dibuka semua; tidak perlu menghindari lamaran tertentu.
- Untuk demo perubahan status, pilih kandidat berstatus **APPLIED** lalu ubah ke **SCREENING**.
- Jangan menampilkan token, service role key, atau password di slide.
