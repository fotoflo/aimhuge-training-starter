---
name: lint-fix
description: Run the linter and type checker, then fix every error they report.
---

# lint-fix

Get the project to a clean `pnpm run check` state.

## Steps

1. Run `pnpm run lint` and `pnpm run typecheck`.
2. Read each error carefully — fix the underlying cause, don't just silence it.
   - Never add blanket `eslint-disable` or `// @ts-ignore` to make an error vanish.
   - Prefer correct types over `any`.
3. Re-run until both pass with zero errors.
4. Run `pnpm run format` to apply Prettier.
5. Report what you fixed.

## Rules

- Only touch files related to the errors — don't reformat the whole repo.
- If an error reveals a real bug, fix the bug and mention it.
