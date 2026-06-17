# Handoff — AimHuge Training Starter + Platform (Model B) research

_Last updated: 2026-06-18_

This doc captures (1) what was built, (2) the business/architecture research on
turning it into a paid multi-trainee platform, and (3) concrete next steps.

---

## 1. What was built — the starter repo

A **bring-your-own-keys template** trainees clone to learn AI-assisted coding.

- **Repo:** https://github.com/fotoflo/aimhuge-training-starter (private, marked as a GitHub **template**)
- **Local:** `~/dev/aimhuge-training-starter`
- **Status:** complete, lint/typecheck/test/build all green, CI passing. Two commits on `main`.

### Stack
- Next.js 16 (App Router, Server Components/Actions), React 19, TS strict, Tailwind v4
- Supabase magic-link auth (`@supabase/ssr`) + protected `/dashboard`
- `notes` demo table with Row Level Security done right (DB enforces ownership)
- Zod-validated env (`src/lib/env.ts`) — fails fast on missing vars
- Optional Resend (`src/lib/email.ts`) — no-ops without a key
- Vitest unit tests + Puppeteer e2e smoke test
- GitHub Actions CI: lint, typecheck, test, build
- `.claude/`: CLAUDE.md, two-row status line, `/done` `/commit` `/lint-fix` skills, `.mcp.json` (Supabase MCP example)
- `docs/your-first-task.md` — trainee exercise ("add pinned notes")
- `scripts/sync-env.mjs` + `pnpm run env:sync` — push `.env.local` → Vercel

### Key decisions made
- Location: standalone repo (not a subfolder of aimhuge)
- Auth: email magic-link (realistic full-stack)
- Resend: **optional** dependency, logs instead of crashing without a key
- Env rule (in CLAUDE.md): `src/lib/env.ts` ↔ `.env.example` ↔ Vercel must always agree
- Repo kept **private**; flip to public when ready:
  `gh repo edit fotoflo/aimhuge-training-starter --visibility public`

### Gotchas hit (already fixed)
- Next 16 removed `next lint` → lint script is `eslint .`
- Next 16 dropped the `eslint` config key in `next.config.ts`
- `eslint-config-next` 16 ships a flat config → import it directly, no `FlatCompat`
- `pnpm.onlyBuiltDependencies` set so Puppeteer's Chromium installs for e2e

### NOT done (intentionally)
- No central Supabase project or Vercel deployment was created. The model is
  **trainees bring their own keys** — the README walks them through it.

---

## 2. Platform research — "Model B" (own the trainees' stack, charge them)

The conversation explored turning the starter into a paid platform where you
provision + own trainees' infra. Findings, with sources verified against live docs:

### Cost shape per vendor (the asymmetry is the whole story)
| Vendor | Per-website cost on paid plan | Why |
|---|---|---|
| **Vercel Pro ($20/mo)** | **Projects unlimited** (Hobby caps at 200). Cost = **seats + usage**, not project count | one team hosts unlimited sites |
| **Resend ($20/mo)** | ~$0 — 50k emails covers thousands of trainees' magic links | volume-based |
| **Supabase Pro ($25/mo)** | **~$10/mo per active project** (each = its own Postgres compute instance; $25 includes one Micro) | the only real per-head cost |

→ To near-zero Supabase COGS, use **one shared project with RLS tenants** instead
of a project per trainee. A project-per-trainee (~$10 each) is what makes
"transfer the DB to them at graduation" clean — that's the tradeoff.

### The Vercel deployment problem (important — corrected mid-convo)
- **Rule:** to deploy a commit under a Pro team, the **commit author must be a
  team member**. A non-member trainee pushing to your private repo is **blocked**
  with _"Team access required to deploy."_ (My earlier "no seat needed" was wrong.)
- So native Git integration = **$20/seat per trainee**. Not cheap.

### The unlock: **deploy hooks bypass the check** (verified)
- A deploy hook is a **project-scoped URL** that triggers a branch build.
  Per Vercel docs: no auth header, _"doesn't care about Git commit emails."_
  No commit-author lookup → **no seat per trainee.**
- Security collapses from "full team token in a trainee-editable repo"
  (deploy + delete across your whole account) to "a per-project trigger URL"
  (can only rebuild that one app; revocable). **Acceptable to hand a trainee.**
- Flow: provision creates the Vercel project + deploy hook → hook URL stored as a
  repo secret → 3-line GitHub Action `curl -X POST $DEPLOY_HOOK_URL` on push.
- Wrinkle: the native git connection also tries to deploy on push and gets
  blocked (cosmetic noise) — suppress via the project's git deploy settings, let
  the hook be the real trigger.

### What deploy hooks do NOT fix
Trainees still have **no Vercel seat**, so **you become their dashboard** for env
vars, runtime/function logs, domains, rollbacks. (Build logs ARE visible via the
GitHub Action output.) This ops-proxy load scales with cohort size — a people
cost, not a technical blocker.

### Cross-account Git note
Don't have trainees clone into their personal GitHub accounts (your Vercel team
can't reach those repos). Put each trainee's repo under **your GitHub org** with
the trainee as a **collaborator** → one GitHub App install, all repos reachable.

### The two ownership models
- **A — Reseller:** host everything under your paid orgs, invoice with markup.
  Simple, you carry the bill + support; per-project cost attribution is manual.
- **B — Platform:** programmatically provision in trainees' own accounts (or your
  org), they/you split who pays; you charge for curriculum + environment, not
  raw infra. More to build; the margin is in the teaching, not reselling Postgres.

### Recommendation reached
- **Time-boxed workshop → trainees BYO** (free Hobby Vercel + own Supabase). Zero
  cost, zero gatekeeping, full real dashboards. **This is what the repo does today.**
- **Recurring product → Model B is now viable** thanks to deploy hooks (Vercel
  ~$0/head, safe). Remaining real costs: ops support + provisioning + billing.
- If going serious multi-tenant, look at **Vercel for Platforms** (their actual
  product for this) rather than hand-rolling.

---

## 3. Next steps / open threads

### Immediate (starter repo)
- [ ] Decide public vs private; flip if public.
- [ ] Decide the magic-link sender (Supabase built-in mailer is fine for workshops;
      point Auth at Resend/SMTP for an AimHuge-branded sender).
- [ ] Optional second worked example: `profiles` table + first-sign-in welcome email.

### If pursuing Model B
- [ ] **Verify the deploy-hook "wrinkle"** — exact project git setting to suppress
      the redundant blocked native deploy while keeping the hook live.
- [ ] Prototype **`provision-trainee <name> <email>`**: (1) generate repo from
      template in your GitHub org, (2) invite collaborator, (3) create Vercel
      project + deploy hook via API, (4) inject hook URL as repo secret + add the
      curl Action, (5) provision Supabase (shared-tenant vs own-project decision)
      + Resend subdomain, (6) print/set env vars.
- [ ] Decide **Supabase isolation**: shared RLS tenant (~$0/head, no clean handoff)
      vs project-per-trainee (~$10/head, clean transfer at graduation).
- [ ] Build the **ops-proxy** surface (env-var updates, log access) since trainees
      have no Vercel seat — small UI or scripts.
- [ ] Billing: Stripe + usage attribution (Vercel usage is team-level → per-trainee
      via API/manual).
- [ ] Reputation guard: per-trainee **Resend subdomains** so one bad sender can't
      tank deliverability for everyone (incl. real aimhuge.com mail).

### Vercel/Supabase facts to remember (verified 2026-06)
- Vercel Pro: unlimited projects; 6000 deploys/day; 12 concurrent builds; 1 TB
  bandwidth included; **150 projects per single Git repo** (doesn't bind — each
  trainee has their own repo); seats are the cost driver.
- Supabase: free org capped at **2 active projects** (already hit on `aimhuge` org);
  Pro has no project cap but ~$10/mo compute per active project.
- Supabase **project transfer between orgs** is supported (for graduation handoff),
  subject to plan-gating — dry-run before relying on it.

---

## Sources
- https://vercel.com/docs/limits
- https://vercel.com/docs/deploy-hooks
- https://vercel.com/docs/git
- https://vercel.com/docs/deployments/troubleshoot-project-collaboration
- https://supabase.com/pricing
