# Performance — JobTrack UAS

## Baseline (29–30 Nov 2026)

| Target | Sebelum | Setelah region `sin1` |
|---|---|---|
| Live `/` (Vercel) | ~1.675 ms | ~369–432 ms warm; 1.4 s cold |
| Live `/jobs` (Vercel) | ~1.237 ms | ~325–728 ms warm; 2.8 s cold pertama |
| Supabase REST (dari lokal) | ~101–121 ms | ~101–121 ms |
| Backend lokal `/jobs` | ~90–280 ms | ~90–280 ms |
| Vercel function region | `sin1::iad1` ❌ | `sin1::sin1` ✅ |

Penyebab utama:

- `x-vercel-id` menunjukkan function berjalan di **`iad1` (US East)**, sedangkan Supabase di **Singapore**.
- Beberapa halaman dashboard melakukan query **berurutan**.
- Beberapa query sort/filter belum punya index komposit.

## Optimasi yang diterapkan

1. **Vercel region `sin1`**
   - `frontend/vercel.json`: `{"regions":["sin1"]}`
   - `frontend/src/app/layout.tsx`: `export const preferredRegion = "sin1"`
   - Tujuan: function dekat Supabase, mengurangi latency per query.

2. **Query paralel**
   - Seeker dashboard: applications + saved jobs + profile + open jobs via `Promise.all`.
   - Employer dashboard: company + jobs via `Promise.all`.
   - Job detail: job di-cache dengan React `cache()`, company + session paralel.

3. **Index database**
   - Migration `20261130100000_uas_perf_indexes.sql`:
     - `jobs (company_id, created_at desc)`
     - partial index `jobs (created_at desc) where status = 'OPEN'`
     - GIN trigram untuk `title`, `location`, `category`
     - `applications (job_id, applied_at desc)`
     - `applications (seeker_id, applied_at desc)`
     - `saved_jobs (seeker_id, created_at desc)`

4. **Backend API** sudah memakai `findByJobIds` (satu query) untuk dashboard employer — dipakai setelah frontend migrasi ke REST API (Hanif).

## Cara menerapkan

1. Deploy ulang frontend (Vercel) agar region `sin1` aktif.
2. Jalankan migration index:

   ```bash
   cd backend
   supabase db push
   ```

   Atau copy `20261130100000_uas_perf_indexes.sql` ke SQL Editor.

3. Cek region function:

   ```bash
   curl -sI https://job-track-ivory-omega.vercel.app/jobs | grep -i x-vercel-id
   ```

   Target: `sin1::sin1` (bukan `sin1::iad1`).

## Catatan

- “Instan” 0 ms tidak mungkin karena ada network + Supabase. Target realistis: **<500 ms** untuk halaman publik.
- Data masih kecil; index belum terasa besar, tetapi penting saat data bertambah.
- Setelah Hanif migrasi frontend ke REST API, query dashboard employer sudah satu request (`findByJobIds`), bukan N+1.
