# 3 Kasus Debugging — JobTrack UAS

> Screenshot menyusul setelah `SUPABASE_SERVICE_ROLE_KEY` tersedia dan `/admin/logs` terisi.
> Ganti placeholder request ID dengan ID dari log production saat demo.

## Kasus 1 — Production 500 karena Supabase tidak resolve

**Gejala:** `https://job-track-ivory-omega.vercel.app` mengembalikan HTTP 500.

**Investigasi:**
- Cek DNS `qplsfdrnftpbbvfrooma.supabase.co` dari Google DNS (8.8.8.8) dan Cloudflare (1.1.1.1) → NXDOMAIN.
- Cek live Vercel → 500.
- Cek Supabase Auth health setelah project diaktifkan → 200.

**Log/evidence:**
- Request ID: `<isi dari Vercel log>`
- Error: `getaddrinfo ENOTFOUND qplsfdrnftpbbvfrooma.supabase.co`
- Sebelum: HTTP 500; sesudah: HTTP 200.

**Fix:** aktifkan project Supabase, pastikan URL/anon key di env Vercel benar, redeploy.

**Verifikasi:** `GET /auth/v1/health` = 200; live = 200; `GET /jobs` mengembalikan data.

---

## Kasus 2 — 401 saat token tidak valid

**Gejala:** `GET /auth/me` dengan `Authorization: Bearer invalid-token` mengembalikan 401.

**Investigasi:**
- Cek header Authorization.
- Cek `supabase.auth.getUser(token)` → error.
- Cek response error code `UNAUTHORIZED`.

**Log/evidence:**
- Request ID: `<isi dari X-Request-Id>`
- `event: api.request`, `statusCode: 401`, `path: /auth/me`.

**Fix:** frontend harus refresh session (`supabase.auth.refreshSession`) atau redirect ke login; jangan mengirim token kosong/kedaluwarsa.

**Verifikasi:** tanpa token 401; token valid 200; role guard 403 untuk role salah.

---

## Kasus 3 — 404 + request ID untuk endpoint salah

**Gejala:** request ke `/tidak-ada` mengembalikan 404 JSON.

**Investigasi:**
- Cek `X-Request-Id` di response.
- Cari request ID tersebut di log.
- Cek daftar route di `app.ts`/OpenAPI.

**Log/evidence:**
- Request ID contoh: `8c3355d2-80b2-4557-a3ee-9b335b513ef2`
- `event: api.request`, `statusCode: 404`, `path: /tidak-ada`.

**Fix:** gunakan endpoint yang benar dari `/docs`; jika route memang belum ada, tambahkan di router yang tepat.

**Verifikasi:** 404 JSON konsisten; route yang benar 200.

---

## Cara mengambil screenshot

1. Login sebagai akun yang emailnya ada di `ADMIN_EMAILS`.
2. Buka `/admin/logs`.
3. Filter `level=error` atau `event=api.request`.
4. Screenshot list + detail (request ID terlihat).
5. Buka Supabase Table Editor → `app_logs` → screenshot.
