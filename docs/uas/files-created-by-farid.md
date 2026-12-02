# File yang dibuat T. Farid Haqi - rekap git

Dibuat: **2 Desember 2026**

Rekap ini dibuat dari riwayat git, bukan dari daftar file yang sekarang saja.

```text
Author : T. Farid Haqi - haqiff16@gmail.com
Commit : 53 commit non-merge (52 sebagai T. Farid Haqi + 1 sebagai faridhaqi)
Metode : git log --author=... --no-merges --diff-filter=A --name-only --all
```

## Ringkasan

| Ukuran | Jumlah |
|---|---:|
| Path unik yang pertama kali ditambahkan | **316** |
| Path historis yang masih ada (tetap + dipindahkan) | **306** |
| Path unik di repo setelah deduplikasi rename | **301** |
| Sudah dihapus / diganti | **10** |
| File yang dibuat Hanif (pembanding) | 41 |

Catatan: 5 path lama berbagi path baru yang sama setelah rename, sehingga jumlah path unik di repo (301) lebih kecil dari jumlah path historis (306).

## Breakdown path asli

| Folder asli | Jumlah file |
|---|---:|
| src | 124 |
| backend | 86 |
| docs | 63 |
| (root) | 33 |
| supabase | 5 |
| frontend | 2 |
| design-system | 1 |
| .github | 1 |
| scripts | 1 |

Catatan: 124 file di src/ adalah aplikasi UTS yang kemudian dipindahkan ke frontend/src/. Lima file supabase/ dipindahkan ke backend/supabase/. Dokumen blueprint di root dipindahkan ke docs-blueprint/.

## Breakdown path yang masih ada

| Folder sekarang | Jumlah file |
|---|---:|
| frontend | 129 |
| backend | 91 |
| docs | 54 |
| docs-blueprint | 20 |
| (root) | 4 |
| scripts | 1 |
| .github | 1 |
| design-system | 1 |

## Daftar file yang masih ada

### frontend (129)

- frontend/components.json
- frontend/eslint.config.mjs
- frontend/next.config.ts
- frontend/package.json
- frontend/package-lock.json
- frontend/postcss.config.mjs
- frontend/src/app/(public)/jobs/[id]/page.tsx
- frontend/src/app/(public)/jobs/page.tsx
- frontend/src/app/(public)/layout.tsx
- frontend/src/app/(public)/page.tsx
- frontend/src/app/(public)/styleguide/page.tsx
- frontend/src/app/(public)/styleguide/styleguide-content.tsx
- frontend/src/app/employer/dashboard/page.tsx
- frontend/src/app/employer/jobs/[id]/applicants/page.tsx
- frontend/src/app/employer/jobs/[id]/page.tsx
- frontend/src/app/employer/jobs/new/page.tsx
- frontend/src/app/employer/jobs/page.tsx
- frontend/src/app/employer/layout.tsx
- frontend/src/app/employer/profile/page.tsx
- frontend/src/app/globals.css
- frontend/src/app/icon.svg
- frontend/src/app/layout.tsx
- frontend/src/app/login/page.tsx
- frontend/src/app/register/page.tsx
- frontend/src/app/seeker/applications/page.tsx
- frontend/src/app/seeker/dashboard/page.tsx
- frontend/src/app/seeker/layout.tsx
- frontend/src/app/seeker/profile/page.tsx
- frontend/src/app/seeker/saved/page.tsx
- frontend/src/components/layout/dashboard-shell.tsx
- frontend/src/components/layout/nav-links.tsx
- frontend/src/components/layout/site-footer.tsx
- frontend/src/components/layout/site-header.tsx
- frontend/src/components/shared/activity-list.tsx
- frontend/src/components/shared/dashboard-section.tsx
- frontend/src/components/shared/kpi-stat-card.test.ts
- frontend/src/components/shared/kpi-stat-card.tsx
- frontend/src/components/shared/page-placeholder.tsx
- frontend/src/components/shared/status-badge.tsx
- frontend/src/components/ui/avatar.tsx
- frontend/src/components/ui/badge.tsx
- frontend/src/components/ui/button.tsx
- frontend/src/components/ui/card.tsx
- frontend/src/components/ui/dialog.tsx
- frontend/src/components/ui/dropdown-menu.tsx
- frontend/src/components/ui/input.tsx
- frontend/src/components/ui/label.tsx
- frontend/src/components/ui/progress.tsx
- frontend/src/components/ui/select.tsx
- frontend/src/components/ui/separator.tsx
- frontend/src/components/ui/sheet.tsx
- frontend/src/components/ui/skeleton.tsx
- frontend/src/components/ui/sonner.tsx
- frontend/src/components/ui/table.tsx
- frontend/src/components/ui/tabs.tsx
- frontend/src/components/ui/textarea.tsx
- frontend/src/components/ui/tooltip.tsx
- frontend/src/domain/application.ts
- frontend/src/domain/company.ts
- frontend/src/domain/job.ts
- frontend/src/domain/seeker-profile.ts
- frontend/src/domain/status.test.ts
- frontend/src/domain/status.ts
- frontend/src/domain/user.ts
- frontend/src/features/applicants/components/applicant-row.tsx
- frontend/src/features/applicants/components/hiring-pipeline.tsx
- frontend/src/features/applications/actions.ts
- frontend/src/features/applications/components/application-list.tsx
- frontend/src/features/applications/components/application-status-badge.tsx
- frontend/src/features/applications/components/application-timeline.tsx
- frontend/src/features/applications/components/apply-dialog.tsx
- frontend/src/features/auth/actions.ts
- frontend/src/features/auth/components/login-form.tsx
- frontend/src/features/auth/components/register-form.tsx
- frontend/src/features/auth/components/user-menu.tsx
- frontend/src/features/employer/actions.ts
- frontend/src/features/employer/components/applicant-table.tsx
- frontend/src/features/employer/components/company-profile-form.tsx
- frontend/src/features/employer/components/employer-jobs-list.tsx
- frontend/src/features/employer/components/interview-card.tsx
- frontend/src/features/employer/components/job-form.tsx
- frontend/src/features/jobs/actions.ts
- frontend/src/features/jobs/components/job-card.tsx
- frontend/src/features/jobs/components/job-filter-panel.tsx
- frontend/src/features/jobs/components/job-search-input.tsx
- frontend/src/features/jobs/components/job-status-badge.tsx
- frontend/src/features/jobs/components/save-job-button.tsx
- frontend/src/features/seeker/actions.ts
- frontend/src/features/seeker/components/profile-form.tsx
- frontend/src/features/seeker/components/saved-jobs-list.tsx
- frontend/src/hooks/use-apply-to-job.ts
- frontend/src/hooks/use-saved-job.ts
- frontend/src/lib/auth/access.test.ts
- frontend/src/lib/auth/access.ts
- frontend/src/lib/auth/constants.ts
- frontend/src/lib/auth/demo-session.ts
- frontend/src/lib/auth/service.ts
- frontend/src/lib/auth/session-codec.ts
- frontend/src/lib/auth/types.ts
- frontend/src/lib/format.ts
- frontend/src/lib/initials.ts
- frontend/src/lib/job-filters.test.ts
- frontend/src/lib/job-filters.ts
- frontend/src/lib/supabase/client.ts
- frontend/src/lib/supabase/config.ts
- frontend/src/lib/supabase/server.ts
- frontend/src/lib/utils.ts
- frontend/src/proxy.ts
- frontend/src/repositories/application-repository.ts
- frontend/src/repositories/company-repository.ts
- frontend/src/repositories/index.ts
- frontend/src/repositories/job-repository.ts
- frontend/src/repositories/mock/job-data.ts
- frontend/src/repositories/mock/mock-application-repository.ts
- frontend/src/repositories/mock/mock-company-repository.ts
- frontend/src/repositories/mock/mock-job-repository.ts
- frontend/src/repositories/mock/mock-saved-job-repository.ts
- frontend/src/repositories/mock/mock-seeker-profile-repository.ts
- frontend/src/repositories/mock/store.ts
- frontend/src/repositories/saved-job-repository.ts
- frontend/src/repositories/seeker-profile-repository.ts
- frontend/src/services/application-service.test.ts
- frontend/src/services/application-service.ts
- frontend/src/services/job-service.test.ts
- frontend/src/services/job-service.ts
- frontend/tsconfig.json
- frontend/vercel.json
- frontend/vitest.config.mts
- frontend/vitest.setup.ts

### backend (91)

- backend/.env.example
- backend/api/index.ts
- backend/eslint.config.mjs
- backend/openapi.yaml
- backend/package.json
- backend/package-lock.json
- backend/README.md
- backend/scripts/check-supabase.cjs
- backend/scripts/copy-openapi.cjs
- backend/src/app.ts
- backend/src/config/env.ts
- backend/src/domain/application.ts
- backend/src/domain/company.ts
- backend/src/domain/job.ts
- backend/src/domain/seeker-profile.ts
- backend/src/domain/status.ts
- backend/src/domain/user.ts
- backend/src/index.ts
- backend/src/lib/async-handler.ts
- backend/src/lib/demo-accounts.ts
- backend/src/lib/errors.ts
- backend/src/lib/job-filters.ts
- backend/src/lib/logger.ts
- backend/src/lib/openapi.ts
- backend/src/lib/params.test.ts
- backend/src/lib/params.ts
- backend/src/lib/supabase.ts
- backend/src/middleware/auth.ts
- backend/src/middleware/error-handler.ts
- backend/src/middleware/request-id.ts
- backend/src/middleware/request-logger.ts
- backend/src/middleware/services.ts
- backend/src/middleware/validate.ts
- backend/src/modules/index.ts
- backend/src/repositories/application-repository.ts
- backend/src/repositories/company-repository.ts
- backend/src/repositories/index.ts
- backend/src/repositories/job-repository.ts
- backend/src/repositories/mock/job-data.ts
- backend/src/repositories/mock/mock-application-repository.ts
- backend/src/repositories/mock/mock-company-repository.ts
- backend/src/repositories/mock/mock-job-repository.ts
- backend/src/repositories/mock/mock-saved-job-repository.ts
- backend/src/repositories/mock/mock-seeker-profile-repository.ts
- backend/src/repositories/mock/store.ts
- backend/src/repositories/saved-job-repository.ts
- backend/src/repositories/seeker-profile-repository.ts
- backend/src/repositories/supabase/application-repository.ts
- backend/src/repositories/supabase/company-repository.ts
- backend/src/repositories/supabase/job-repository.ts
- backend/src/repositories/supabase/saved-job-repository.ts
- backend/src/repositories/supabase/seeker-profile-repository.ts
- backend/src/routes/admin-logs.routes.ts
- backend/src/routes/auth.routes.ts
- backend/src/routes/companies.routes.ts
- backend/src/routes/employer-applications.routes.ts
- backend/src/routes/employer-dashboard.routes.ts
- backend/src/routes/employer-jobs.routes.ts
- backend/src/routes/employer-profile.routes.ts
- backend/src/routes/jobs.routes.ts
- backend/src/routes/seeker-applications.routes.ts
- backend/src/routes/seeker-dashboard.routes.ts
- backend/src/routes/seeker-jobs.routes.ts
- backend/src/routes/seeker-profile.routes.ts
- backend/src/routes/seeker-saved-jobs.routes.ts
- backend/src/schemas/application.schema.ts
- backend/src/schemas/job.schema.ts
- backend/src/schemas/log.schema.ts
- backend/src/schemas/profile.schema.ts
- backend/src/services/application-service.test.ts
- backend/src/services/application-service.ts
- backend/src/services/job-service.test.ts
- backend/src/services/job-service.ts
- backend/src/types/express.d.ts
- backend/supabase/.gitignore
- backend/supabase/config.toml
- backend/supabase/migrations/20261005090000_init_schema.sql
- backend/supabase/migrations/20261129120000_uas_app_logs.sql
- backend/supabase/migrations/20261130100000_uas_perf_indexes.sql
- backend/supabase/migrations/20261201092000_profiles_applicant_select.sql
- backend/supabase/seed.sql
- backend/supabase/tests/rls.test.sql
- backend/tests/admin-logs.test.ts
- backend/tests/auth.test.ts
- backend/tests/docs.test.ts
- backend/tests/health.test.ts
- backend/tests/http.test.ts
- backend/tests/logger.test.ts
- backend/tsconfig.json
- backend/vercel.json
- backend/vitest.config.mts

### docs (54)

- docs/backlog/backlog.md
- docs/backlog/jira-import.csv
- docs/backlog/sprint-plan.md
- docs/design-pattern-verification.md
- docs/evidence/git-review.md
- docs/persyaratan uts.md
- docs/phase-0/scope-lock.md
- docs/phase-5-checklist.md
- docs/presentation/pesan-hanif.md
- docs/presentation/ppt.md
- docs/presentation/review/admin-log-detail.png
- docs/presentation/review/ci-latest.png
- docs/presentation/review/ci-workflow.png
- docs/presentation/review/prod-admin-logs-current.png
- docs/presentation/review/prod-api-docs.png
- docs/presentation/review/prod-api-health.png
- docs/presentation/review/prod-applicant-detail-cv.png
- docs/presentation/review/prod-cv-section.png
- docs/presentation/review/prod-employer-applicants-backend.png
- docs/presentation/review/prod-employer-applicants-frontend.png
- docs/presentation/review/prod-employer-dashboard.png
- docs/presentation/review/prod-job-detail.png
- docs/presentation/review/prod-jobs.png
- docs/presentation/review/prod-landing.png
- docs/presentation/review/prod-notifications-seeker.png
- docs/presentation/review/prod-seeker-dashboard.png
- docs/presentation/review/prod-seeker-profile.png
- docs/presentation/review/slide-1.png
- docs/presentation/review/slide-2.png
- docs/presentation/review/slide-3.png
- docs/presentation/review/slide-4.png
- docs/presentation/review/slide-5.png
- docs/presentation/review/slide-6.png
- docs/presentation/review/slide-7.png
- docs/presentation/review/supabase-app-logs.png
- docs/presentation/review/vercel-deployment-backend-current.png
- docs/presentation/review/vercel-deployment-frontend-current.png
- docs/presentation/uas-slide-outline.md
- docs/README.md
- docs/sprint/sprint-1.md
- docs/sprint/sprint-2.md
- docs/sprint/sprint-3.md
- docs/superpowers/plans/2026-10-06-jobtrack-visual-redesign.md
- docs/superpowers/specs/2026-10-06-jobtrack-visual-redesign-design.md
- docs/uas/api-contract.md
- docs/uas/ci-cd.md
- docs/uas/debugging-cases.md
- docs/uas/demo-readiness.md
- docs/uas/deployment.md
- docs/uas/fe-audit.md
- docs/uas/logging.md
- docs/uas/manual-setup.md
- docs/uas/performance.md
- docs/uas/README.md

### docs-blueprint (20)

- docs-blueprint/agent.md
- docs-blueprint/api.md
- docs-blueprint/architecture.md
- docs-blueprint/backend.md
- docs-blueprint/CONTRIBUTING.md
- docs-blueprint/database.md
- docs-blueprint/design.md
- docs-blueprint/designpattern.md
- docs-blueprint/docker.md
- docs-blueprint/documentation.md
- docs-blueprint/evidence-checklist.md
- docs-blueprint/git.md
- docs-blueprint/jira.md
- docs-blueprint/prd.md
- docs-blueprint/presentation-checklist.md
- docs-blueprint/requirements.md
- docs-blueprint/roadmap.md
- docs-blueprint/supabase.md
- docs-blueprint/testing.md
- docs-blueprint/vercel.md

### (root) (4)

- .env.example
- .gitignore
- README.md
- tasks.md

### scripts (1)

- scripts/sync-env.mjs

### .github (1)

- .github/workflows/ci.yml

### design-system (1)

- design-system/jobtrack/MASTER.md

## File yang sudah dihapus / diganti

- docs/presentation/review/admin-logs-viewer.png
- docs/presentation/review/prod-admin-logs-404.png
- docs/presentation/review/vercel-deployment-lama-87accf9.png
- docs/presentation/review/vercel-fetch-error.png
- docs/uas/evidence/04-ci-workflow.png
- docs/uas/evidence/05-ci-run-green.png
- docs/uas/evidence/06-pr-checks.png
- docs/uas/evidence/18-api-docs.png
- docs/uas/evidence/README.md
- src/app/page.tsx

## File yang dibuat Hanif (bukan file Farid)

Total: **41** file. Daftar ini disertakan hanya sebagai pembanding kontribusi.

- .dockerignore
- backend/src/modules/cv/cv.routes.ts
- backend/src/modules/notifications/notifications.routes.ts
- backend/supabase/migrations/20261201090000_notifications.sql
- backend/supabase/migrations/20261201091000_cv_storage.sql
- backend/supabase/seed_notifications.sql
- backend/supabase/tests/hanif_features.test.sql
- backend/tests/hanif-features.test.ts
- Dockerfile
- docs/evidence/README.md
- docs/presentation/demo-script.md
- docs/presentation/JobTrack_UAS_Draft.pdf
- docs/presentation/JobTrack_UAS_Draft.pptx
- docs/presentation/slide-outline.md
- docs/presentation/uas-demo-script.md
- docs/sprint/sprint-4.md
- docs/uas/evidence/hanif-local-jobs.png
- docs/uas/evidence/hanif-local-landing.png
- docs/uas/evidence/hanif-local-profile.png
- docs/uas/evidence/hanif-local-seeker-dashboard.png
- docs/uas/hanif-handoff.md
- frontend/src/app/admin/logs/page.tsx
- frontend/src/app/notifications/page.tsx
- frontend/src/features/logs/log-viewer.tsx
- frontend/src/features/notifications/notification-bell.tsx
- frontend/src/features/notifications/notification-list.tsx
- frontend/src/features/seeker/components/cv-upload.test.ts
- frontend/src/features/seeker/components/cv-upload.tsx
- frontend/src/lib/api/browser.ts
- frontend/src/lib/api/client.test.ts
- frontend/src/lib/api/client.ts
- frontend/src/lib/api/data.ts
- frontend/src/lib/api/forms.test.ts
- frontend/src/lib/api/forms.ts
- frontend/src/lib/api/server.ts
- frontend/src/lib/api/types.ts
- public/.gitkeep
- src/app/(public)/jobs/[id]/loading.tsx
- src/app/(public)/jobs/loading.tsx
- src/app/error.tsx
- src/app/not-found.tsx

