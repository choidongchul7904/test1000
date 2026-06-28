# SoloWorks

SoloWorks is a starter SaaS app for solo founders, freelancers, and multi-hyphenate creators who want one place to run projects and publish proof of work.

## What is included

- Next.js 16 App Router starter with Tailwind CSS
- Dashboard route group with a polished MVP demo UI
- Public portfolio route that renders from project data
- Supabase-ready environment hooks and starter schema
- GitHub-friendly project structure for fast deployment

## Routes

- `/` landing page
- `/login` authentication placeholder
- `/dashboard` internal workspace
- `/projects/p-1` sample project detail
- `/jiyoon` sample public portfolio

## Local development

```bash
npm install
npm run dev
```

Then open `http://localhost:3000`.

## Supabase setup

1. Create a Supabase project.
2. Copy `.env.example` to `.env.local`.
3. Add your project URL and anon key.
4. Run the SQL in [supabase/schema.sql](supabase/schema.sql) inside the Supabase SQL editor.
5. Replace the demo data functions in `src/lib/data.ts` with real Supabase queries.

## Deployment

The project is ready for Vercel-style deployment.

1. Push this repository to GitHub.
2. Import the repository into Vercel.
3. Add `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_ANON_KEY` in the deployment environment settings.
4. Redeploy.

## Notes

- The current UI uses demo data by default so the app still builds without secrets.
- The login page is intentionally a placeholder until Supabase Auth is configured.
