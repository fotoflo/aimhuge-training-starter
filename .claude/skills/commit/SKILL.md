---
name: commit
description: Stage and commit the current changes with a clean conventional-commit message.
---

# commit

Create a well-formed git commit for the work in progress.

## Steps

1. Run `git status` and `git diff` to see what changed.
2. Group the changes into one logical commit (or tell the user if they should be split).
3. Write a [Conventional Commits](https://www.conventionalcommits.org/) message:
   - `feat:` new feature · `fix:` bug fix · `chore:` tooling · `docs:` docs · `refactor:`, `test:`, `style:`
   - First line ≤ 72 chars, imperative mood ("add", not "added").
   - Optional body explaining *why*, not *what*.
4. Stage the relevant files explicitly (`git add <files>`) — never `git add -A` blindly.
5. Commit. Do **not** use `--no-verify`, `--amend`, or force push.
6. Show `git status` to confirm a clean tree.

## Rules

- Never commit `.env`, `.env.local`, or any secrets.
- Don't push unless the user asks.
