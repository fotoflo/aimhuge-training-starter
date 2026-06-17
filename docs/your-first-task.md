# Your first task

Welcome! This is a hands-on exercise to get you building with Claude Code. You
won't write the code by hand — you'll *direct* Claude to write it, review what it
produces, and ship it.

## Before you start

Make sure the app runs first — follow the **Quick start** in the
[README](../README.md#quick-start) to create your own free Supabase project and
fill in `.env.local`. Then:

```bash
pnpm run dev                 # open http://localhost:3000
```

Sign in with a magic link, and you'll land on the dashboard with the **Notes**
demo. That's what you'll extend.

## The task: add "pinned" notes

Give Claude this goal and let it work. Your job is to guide and review.

> Add the ability to **pin** a note so it sorts to the top of the list.
>
> 1. Add a `pinned boolean not null default false` column to the `notes` table
>    via a new migration in `supabase/migrations/`.
> 2. Add a pin/unpin toggle in the dashboard UI.
> 3. Order pinned notes first, then by newest.
> 4. Add a unit test for the new server action.

## What good direction looks like

- **Start with a clear goal**, then let Claude propose a plan before it edits.
- **Review every change.** Read the diff. Ask "why did you do it that way?"
- **Run `pnpm run check`** (lint + types + tests) before committing.
- When you're happy, run **`/commit`** to commit, or **`/done`** to wrap up the
  whole session (it documents, lints, tests, and commits for you).

## Stretch goals

- Add a character counter to the note input.
- Send a "welcome" email on first sign-in (wire up `RESEND_API_KEY` — it's optional).
- Deploy your branch to a Vercel preview and share the URL.

## Where things live

| You want to…              | Look in…                                  |
| ------------------------- | ----------------------------------------- |
| Change the home page      | `src/app/page.tsx`                        |
| Change the dashboard      | `src/app/dashboard/page.tsx`              |
| Add server-side logic     | `src/actions/` or `src/app/api/`          |
| Change the database       | `supabase/migrations/`                    |
| Add an env var            | `src/lib/env.ts` + `.env.example` + Vercel |
| Understand the rules      | `CLAUDE.md`                               |
