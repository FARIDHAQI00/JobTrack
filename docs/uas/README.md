# Dokumentasi UAS — JobTrack

Folder ini berisi artefak teknis UAS:

| File | Isi | Task |
|---|---|---|
| `api-contract.md` | Kontrak REST API, request/response, error code | S-01 |
| `logging.md` | Arsitektur custom logger, schema `app_logs`, redaction, retention | F-12 |
| `ci-cd.md` | Workflow GitHub Actions, branch protection, alur CI → CD | F-14 |
| `deployment.md` | Vercel frontend + backend, env, smoke test, rollback | F-15 |
| `debugging-cases.md` | 1–3 kasus debugging dengan bukti log | S-03 |
| `manual-setup.md` | Checklist manual Vercel + Supabase | F-15 |
| `performance.md` | Baseline latency + optimasi region/query/index | F-15 |
| `fe-audit.md` | Audit route, link, sinkronisasi FE, dan temuan fungsional | H-11 |
| `evidence/` | Screenshot bukti untuk PPT | F-16 / H-15 |
| `../presentation/uas-slide-outline.md` | Materi teknis slide 4–6 + handoff | F-16 |

> Jangan menyimpan secret, token, atau isi `.env` di folder ini.
