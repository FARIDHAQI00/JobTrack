# JobTrack API

REST API JobTrack: **Express 5 + TypeScript + Supabase**.

## Menjalankan

```bash
cd backend
cp .env.example .env
npm install
npm run dev
```

- API: http://localhost:4000
- Health: http://localhost:4000/health

## Script

```bash
npm run dev        # tsx watch
npm run build      # tsc
npm run start      # node dist/src/index.js
npm run lint       # ESLint
npm run typecheck  # tsc --noEmit
npm test           # Vitest
```

## Supabase

```bash
cd backend
supabase start
supabase db reset
supabase test db
```

Migrasi, seed, dan RLS test ada di `backend/supabase/`.

## Deploy

Vercel project terpisah dengan **Root Directory = `backend`**.

- `api/index.ts` adalah entry serverless.
- `vercel.json` mengarahkan semua request ke Express.
- Region: `sin1` (Singapore), dekat dengan Supabase.
