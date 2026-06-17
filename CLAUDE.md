# CLAUDE.md

Guidance for Claude Code when working in this repo.

## Project

AimHuge training starter — a Next.js 16 + Supabase + Vercel app trainees use to
learn AI-assisted development. Keep it simple, well-commented, and idiomatic;
this code is read by people learning the stack.

## Stack

- Next.js 16 (App Router, Server Components, Server Actions), React 19, TypeScript strict
- Tailwind CSS v4 (`@import "tailwindcss"` + `@theme inline` — NOT v3 directives)
- Supabase (Postgres + Auth) via `@supabase/ssr`
- Vitest (unit) + Puppeteer (e2e)
- Deployed on Vercel
- **Package manager: pnpm** (never npm/yarn)

## Commands

- `pnpm run dev` — dev server (http://localhost:3000)
- `pnpm run build` — production build
- `pnpm run check` — lint + typecheck + unit tests (run before committing)
- `pnpm run test:e2e` — Puppeteer smoke test (needs a build first)
- `pnpm run env:sync` — push `.env.local` to Vercel

## Environment variables — the rule

There are **three** places env vars live, and they must always agree:

1. `.env.local` — your real local values (gitignored)
2. `.env.example` — the committed template (no secrets, just keys + placeholders)
3. **Vercel** — production / preview / development

**Whenever you add, rename, or remove an env var:**

1. Add it to `src/lib/env.ts` (zod schema) so it's validated.
2. Add it to `.env.example` with a placeholder and a comment.
3. Run `pnpm run env:sync` to push it to Vercel.

Never read `process.env` directly in app code — import the validated `env` from
`@/lib/env`. Never prefix a secret with `NEXT_PUBLIC_`.

## Supabase patterns

- Browser code → `createClient()` from `@/lib/supabase/client`
- Server code (components, route handlers, actions) → `await createClient()` from `@/lib/supabase/server`
- **Row Level Security is the source of truth.** App code does not filter by
  `user_id`; the database policies do. See `supabase/migrations/0001_init.sql`.
- Auth session refresh + route protection live in `middleware.ts` → `src/lib/supabase/middleware.ts`.

## Conventions

- Path alias `@/*` → `./src/*`
- Dark theme, accent `#7c5cfc` (`text-accent`, `bg-accent`)
- Keep files small and commented — this is teaching code.
- Run `pnpm run check` and fix everything before you commit.
- Use `/done` to wrap up a session, `/commit` to commit, `/lint-fix` to clean up.
