# Pesan untuk Hanif — Revisi PPT UAS

## Versi singkat (siap kirim WhatsApp/Telegram)

Hanif, backend, deployment, CI/CD, logging, dan log viewer production sudah selesai dan sudah saya verifikasi. Sekarang tugasmu **hanya revisi PPT/laporan**, bukan ubah fitur atau kode.

Buka `docs/presentation/ppt.md`, ikuti per slide. Jangan redesign dari nol dan **jangan tambah slide “Kendala & Solusi”**. Deck tetap **7 slide**: 1 Judul, 2 Ringkasan UTS→UAS, 3 Fitur, 4 CI/CD, 5 Deployment, 6 Logging, 7 Demo (poin 8 di instruksi).

Yang wajib diganti:
1. Slide 1: screenshot lokal → `review/prod-landing.png`, caption production.
2. Slide 2: update status production; perbaiki baris Rekruten (upload CV milik job seeker, bukan rekruter).
3. Slide 3: dashboard lokal → `review/prod-seeker-dashboard.png`; tambah `prod-cv-section.png`, `prod-notifications-seeker.png`, `prod-applicant-detail-cv.png`.
4. Slide 4: pipeline PR #9 → `review/ci-latest.png`; tambah cuplikan YAML; caption run `46594824468`.
5. Slide 5: tambah URL backend `https://job-track-be.vercel.app` + `vercel-deployment-frontend-current.png` + `vercel-deployment-backend-current.png`.
6. Slide 6: tambah `prod-admin-logs-current.png`, `admin-log-detail.png`, `supabase-app-logs.png`, dan 3 contoh kasus debugging.
7. Slide 7: screenshot demo lokal → `review/prod-jobs.png`; hapus tulisan “demo lokal” dan “uji production sebelum demo”.

Jangan:
- pakai screenshot lama, screenshot 404, atau screenshot demo lokal;
- menambah slide baru;
- menaruh password/token di slide;
- mengubah kode/fitur;
- menulis “masih perlu verifikasi” — production sudah live.

Kirim balik ke saya:
1. File PPTX final (atau link Canva public view).
2. PDF final.
3. Konfirmasi checklist di `ppt.md` sudah dicentang.
4. Screenshot slide 4, 5, dan 6 bagian bukti, untuk saya cek terakhir.

Kalau ada yang tidak jelas, tanya dulu — jangan improvisasi.

---

## Checklist penerimaan

- [ ] Deck tetap 7 slide, tidak ada slide “Kendala & Solusi”.
- [ ] Slide 1 memakai screenshot production dan caption production.
- [ ] Slide 2 status production benar; tidak ada klaim “belum verifikasi”.
- [ ] Slide 3 menampilkan dashboard, CV, notifikasi, dan employer melihat CV.
- [ ] Slide 4 memakai `ci-latest.png`, ada cuplikan YAML, caption run `46594824468`.
- [ ] Slide 5 memuat URL backend dan dua screenshot deployment Vercel.
- [ ] Slide 6 memuat screenshot log production, tabel `app_logs`, dan 3 kasus debugging.
- [ ] Slide 7 demo memakai `prod-jobs.png`; tidak ada tulisan “demo lokal”.
- [ ] Footer tetap `0X / 07`.
- [ ] Export PDF/Canva sudah dicek, link bisa dibuka.
- [ ] Tidak ada token, service role key, atau password di slide.

## Referensi

- Panduan lengkap: `docs/presentation/ppt.md`
- Hasil audit demo: `docs/uas/demo-readiness.md`
- Bukti screenshot: `docs/presentation/review/`
- URL frontend: `https://job-track-ivory-omega.vercel.app`
- URL backend: `https://job-track-be.vercel.app`
- CI hijau: `https://github.com/FARIDHAQI00/JobTrack/actions/runs/46604512237`
