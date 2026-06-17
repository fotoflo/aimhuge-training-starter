# AimHuge Training Starter

A complete, opinionated starting point for the AimHuge AI-coding workshops.
Next.js 16, Supabase, and Vercel — with Claude Code wired in so you spend your
time directing an AI pair-programmer instead of fighting setup.

> **New here?** Once it's running, open [`docs/your-first-task.md`](docs/your-first-task.md).

## What's inside

| Area            | What you get                                                              |
| --------------- | ------------------------------------------------------------------------ |
| Framework       | Next.js 16 App Router, React 19, TypeScript strict, Tailwind v4          |
| Auth            | Supabase email **magic-link** login + protected `/dashboard`            |
| Database        | A `notes` demo table with Row Level Security done right                  |
| Email           | Optional Resend integration (no-ops without a key)                      |
| Env safety      | Zod-validated env (`src/lib/env.ts`) — fails fast with a clear message   |
| Tests           | Vitest unit tests + a Puppeteer e2e smoke test                          |
| CI              | GitHub Actions: lint, typecheck, test, build on every PR                 |
| Claude Code     | `CLAUDE.md`, two-row status line, `/done` `/commit` `/lint-fix` skills, MCP example |

## Quick start

```bash
# 1. Install (this repo uses pnpm)
pnpm install

# 2. Configure environment
cp .env.example .env.local
#    → fill in your Supabase URL + anon key (Supabase dashboard → Project Settings → API)

# 3. Set up the database
#    Option A — hosted: paste supabase/migrations/0001_init.sql into the SQL editor
#    Option B — local:  supabase start && supabase db reset

# 4. Run it
pnpm run dev          # http://localhost:3000
```

Sign in with a magic link, and you'll land on the dashboard.

## Everyday commands

```bash
pnpm run dev          # dev server
pnpm run check        # lint + typecheck + unit tests (run before committing)
pnpm run build        # production build
pnpm run test:e2e     # Puppeteer smoke test (run after a build)
pnpm run env:sync     # push .env.local → Vercel (all environments)
```

## Deploying to Vercel

1. Push this repo to GitHub and import it at [vercel.com/new](https://vercel.com/new).
2. Add your environment variables. The easy way:
   ```bash
   vercel link          # once, to connect the local repo to the project
   pnpm run env:sync    # pushes everything in .env.local
   ```
3. Set `NEXT_PUBLIC_SITE_URL` to your production URL, and add
   `https://YOUR-DOMAIN/auth/confirm` to Supabase → Authentication → URL Configuration.

### The env rule

`.env.local`, `.env.example`, and Vercel must always agree. When you add a
variable: put it in `src/lib/env.ts`, document it in `.env.example`, and run
`pnpm run env:sync`. See [`CLAUDE.md`](CLAUDE.md) for the full convention.

## Working with Claude Code

```bash
claude                # start a session in this directory
```

The repo ships with:

- **`CLAUDE.md`** — project rules Claude reads automatically
- **Status line** — model · directory · git branch
- **Skills** — `/done` (wrap up: docs + lint + test + commit), `/commit`, `/lint-fix`
- **`.mcp.json`** — example Supabase MCP server (uncomment + add a token)

## Project structure

```
src/
  app/                 routes (App Router)
    page.tsx           welcome / home
    login/             magic-link sign-in
    dashboard/         protected — notes demo
    auth/              confirm + signout routes
    api/               health + notes JSON endpoints
  actions/             server actions (notes)
  lib/
    env.ts             validated environment
    email.ts           optional Resend wrapper
    supabase/          browser + server clients, middleware
supabase/migrations/   database schema (RLS)
tests/                 unit (vitest) + e2e (puppeteer)
.claude/               Claude Code config, status line, skills
```

---

Built for AimHuge workshops. Have fun — and let the AI do the typing.
