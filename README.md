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

You'll bring your own free Supabase project — it takes about five minutes.

### 1. Install (this repo uses pnpm)

```bash
pnpm install
cp .env.example .env.local
```

### 2. Create your Supabase project

1. Go to [database.new](https://database.new) and create a free project. Give it
   a name and a database password (any region is fine).
2. Wait ~2 minutes for it to provision.
3. Open **Project Settings → API** and copy two values into `.env.local`:
   - **Project URL** → `NEXT_PUBLIC_SUPABASE_URL`
   - **anon / public** key → `NEXT_PUBLIC_SUPABASE_ANON_KEY`

### 3. Create the database table

In the Supabase dashboard, open the **SQL Editor**, paste the contents of
[`supabase/migrations/0001_init.sql`](supabase/migrations/0001_init.sql), and run
it. (Prefer the CLI? `supabase link` then `supabase db push`.)

### 4. Allow the magic-link redirect

**Authentication → URL Configuration:**

- **Site URL:** `http://localhost:3000`
- **Redirect URLs:** add `http://localhost:3000/auth/confirm`

> Skip this and sign-in emails will send but the link won't log you in.

### 5. Run it

```bash
pnpm run dev          # http://localhost:3000
```

Sign in with your email, click the magic link, and you'll land on the dashboard.

## Everyday commands

```bash
pnpm run dev          # dev server
pnpm run check        # lint + typecheck + unit tests (run before committing)
pnpm run build        # production build
pnpm run test:e2e     # Puppeteer smoke test (run after a build)
pnpm run env:sync     # push .env.local → Vercel (all environments)
```

## Deploying to your own Vercel

1. Click **Use this template** on GitHub to make your own copy, then import it at
   [vercel.com/new](https://vercel.com/new).
2. Push your environment variables. The easy way:
   ```bash
   vercel link          # once, to connect the local repo to the Vercel project
   pnpm run env:sync    # pushes everything in .env.local to all environments
   ```
3. Set `NEXT_PUBLIC_SITE_URL` to your real production URL (e.g.
   `https://your-app.vercel.app`).
4. Back in Supabase → **Authentication → URL Configuration**, set the **Site URL**
   to your production URL and add `https://YOUR-DOMAIN/auth/confirm` to the
   **Redirect URLs**. (Same step as local — production just needs its own entry.)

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
