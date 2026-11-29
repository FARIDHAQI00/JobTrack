# CI/CD — GitHub Actions

Workflow: `.github/workflows/ci.yml`

## Status 29 Nov 2026

- PR: https://github.com/FARIDHAQI00/JobTrack/pull/9
- CI run hijau: https://github.com/FARIDHAQI00/JobTrack/actions/runs/46267436109
  - Frontend: pass (1m 0s)
  - Backend: pass (16s)
  - Supabase migration + RLS: pass (1m 45s)
- Vercel preview masih **fail** karena Root Directory project belum diubah ke `frontend`.

## Trigger

- `push` ke `main`
- semua `pull_request`

## Jobs

| Job | Isi | Blocking? |
|---|---|---|
| `frontend` | `npm ci`, `lint`, `typecheck`, `test`, `build` di `frontend/` | Ya |
| `backend` | `npm ci`, `lint`, `typecheck`, `test`, `build` di `backend/` | Ya |
| `supabase` | `supabase start`, `db reset`, `test db` (pgTAP) | Tidak (`continue-on-error`) |
| `deploy` | Trigger Vercel deploy hook setelah CI hijau di `main` | Opsional |

## CD

- Vercel Git integration: preview deployment untuk PR, production untuk `main`.
- Deploy hook hanya backup/opsional; set secrets:
  - `VERCEL_FRONTEND_DEPLOY_HOOK`
  - `VERCEL_BACKEND_DEPLOY_HOOK`

## Branch protection

Di GitHub → Settings → Branches → `main`:

- Require a pull request before merging.
- Require approvals: 1.
- Require status checks: `Frontend (...)`, `Backend (...)`.
- Require branches to be up to date.

## Bukti untuk PPT

1. Screenshot file `ci.yml` (cuplikan).
2. Screenshot GitHub Actions run hijau.
3. Screenshot PR checks + branch protection.
4. Screenshot Vercel deployment (production + preview).
