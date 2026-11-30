# FE Audit — JobTrack UAS

Tanggal: 30 November 2026  
Target: `https://job-track-ivory-omega.vercel.app`

## Hasil route

| Route | Status | Catatan |
|---|---|---|
| `/` | 200 | OK |
| `/jobs` | 200 | OK |
| `/jobs/:id` | 200 | OK |
| `/login` | 200 | OK |
| `/register` | 200 | OK |
| `/styleguide` | 200 | OK |
| `/seeker/dashboard` | 307 | Redirect ke `/login?next=...` (benar) |
| `/employer/dashboard` | 307 | Redirect ke `/login?next=...` (benar) |
| `/admin/logs` | 404 | **Halaman belum dibuat** (H-12 Hanif) |
| `/tidak-ada` | 404 | Benar |

## Link audit

- 9 link internal dari `/` dan `/jobs` dicek.
- Semua link publik → 200.
- Tidak ada link rusak pada landing/listing.

## Build & test

- `frontend`: lint, typecheck, 36 test, build — lulus.
- `backend`: lint, typecheck, 27 test, build — lulus.
- GitHub Actions: frontend/backend/Supabase — hijau.

## Temuan sinkronisasi / fungsional

| Temuan | Dampak | Aksi |
|---|---|---|
| FE masih memakai server actions + repository lama, belum REST API | FE dan BE baru belum terintegrasi | Hanif H-01–H-07 |
| `/admin/logs` 404 | Log viewer UI belum ada | Hanif H-12 |
| Backend Vercel masih **Vercel Authentication** | `/health`/API tidak bisa diakses publik | Vercel → backend → Deployment Protection → matikan untuk production |
| Demo account `seeker@demo.jobtrack` / `employer@demo.jobtrack` belum ada | Login demo gagal | Jalankan seed cloud |
| Data cloud hanya 1 job / 1 company | Demo tipis | Jalankan seed cloud |
| `NEXT_PUBLIC_API_URL` belum dipakai FE | Setelah integrasi API | Hanif H-02/H-03 |
| `/admin/logs` butuh backend publik + admin email | Belum bisa didemokan | Setelah backend public + H-12 |

## Performance

| Target | Hasil |
|---|---|
| Vercel region | `sin1::sin1` ✅ |
| `/jobs` warm | ~325–728 ms |
| `/` warm | ~369–432 ms |
| Cold start | ~1.4–2.8 s (Vercel serverless) |
| Supabase REST | ~101–121 ms warm |

Catatan: “instan” 0 ms tidak realistis karena network + cold start. Target <500 ms sudah tercapai untuk warm request.

## Kesimpulan

- Public FE **normal**: route 200, redirect auth benar, tidak ada link rusak.
- Yang belum sinkron adalah **integrasi FE → REST API** dan **UI `/admin/logs`** — keduanya task Hanif.
- Backend Vercel perlu **dimatikan proteksinya** agar API bisa diakses.
- Setelah seed cloud, demo account dan data akan lengkap.
