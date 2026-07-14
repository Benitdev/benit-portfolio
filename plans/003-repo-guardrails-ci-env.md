# Plan 003: Add CI for the verification gate, git-ignore `.env*`, and document `NEXT_PUBLIC_SITE_URL`

> **Executor instructions**: Follow this plan step by step. Run every
> verification command and confirm the expected result before moving to the
> next step. If anything in the "STOP conditions" section occurs, stop and
> report — do not improvise. When done, update the status row for this plan
> in `plans/README.md` — unless a reviewer dispatched you and told you they
> maintain the index.
>
> **Drift check (run first)**: `git diff --stat 2e5e7d9..HEAD -- .gitignore .env.example .github/`
> If `.github/workflows/` already exists or `.gitignore` already contains
> `.env`, compare against the "Current state" excerpts and report the overlap
> before proceeding.

## Status

- **Priority**: P1
- **Effort**: S
- **Risk**: LOW
- **Depends on**: plans/002-pin-dependencies-and-upgrade-next.md (recommended — `--frozen-lockfile` CI is most meaningful once the manifest is pinned; CI itself works either way)
- **Category**: dx + security
- **Planned at**: commit `2e5e7d9`, 2026-07-14

## Why this matters

Three independent guardrail gaps, all one-file fixes:

1. **No CI.** `CLAUDE.md` names `pnpm exec tsc --noEmit` + `pnpm lint` + `pnpm build` as the "CI-equivalent gate" — the repo has no tests, so this gate is the entire correctness contract — yet nothing runs it automatically. A type error can land on `main` and reach the deployed site unnoticed.
2. **`.gitignore` has no `.env` patterns.** The contact form requires `RESEND_API_KEY` in `.env.local`; nothing prevents that file from being committed. One `git add -A` away from a burned credential.
3. **`.env.example` is missing `NEXT_PUBLIC_SITE_URL`**, which `src/app/rss.xml/route.ts:15` reads. An operator following the documented onboarding never sets it, so the production RSS feed silently emits `http://localhost:3000` links.

## Current state

`.gitignore` (repo root) — full current content:

```
.next
node_modules

# fumadocs generated content
.source

*.tsbuildinfo
out
.vercel
dist
*.log
.DS_Store
```

`.env.example` — full current content (values here are the committed public defaults, not secrets):

```
RESEND_API_KEY=
RESEND_FROM_EMAIL="Portfolio Contact <onboarding@resend.dev>"
CONTACT_TO_EMAIL=benitdev@gmail.com
```

The env-var consumer that is undocumented — `src/app/rss.xml/route.ts:15`:

```ts
const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";
```

No `.github/` directory exists. `package.json` declares `"packageManager": "pnpm@10.20.0"` (Corepack-compatible) and a `postinstall` script that runs `fumadocs-mdx` (generates `.source/`, required before typecheck/build).

## Commands you will need

| Purpose   | Command                    | Expected on success |
|-----------|----------------------------|---------------------|
| Install   | `pnpm install --frozen-lockfile` | exit 0        |
| Typecheck | `pnpm exec tsc --noEmit`   | exit 0              |
| Lint      | `pnpm lint`                | exit 0              |
| Build     | `pnpm build`               | exit 0              |

## Scope

**In scope**:
- `.gitignore` (append env patterns)
- `.env.example` (add one variable)
- `.github/workflows/ci.yml` (create)

**Out of scope** (do NOT touch):
- Deployment config, Vercel settings, branch protection (GitHub UI concerns).
- `src/` — no source changes belong in this plan.
- Adding a test job — there is no test runner yet (plan 005 introduces one; whoever executes 005 extends this workflow).

## Git workflow

- Work on `main` (repo convention), conventional commit: `chore: add CI workflow, env gitignore patterns, and NEXT_PUBLIC_SITE_URL example`
- Do NOT push unless instructed.

## Steps

### Step 1: Add env patterns to `.gitignore`

Append to `.gitignore`:

```
# local env files
.env
.env.local
.env*.local
```

**Verify**: `touch .env.test.local && git status --short | grep -c "env.test"` → `0` (git ignores it). Then `rm .env.test.local`.

### Step 2: Document `NEXT_PUBLIC_SITE_URL` in `.env.example`

Append:

```
# Absolute origin used for RSS links and canonical/OG URLs (no trailing slash)
NEXT_PUBLIC_SITE_URL=https://example.com
```

**Verify**: `grep -c NEXT_PUBLIC_SITE_URL .env.example` → `1`

### Step 3: Create the CI workflow

Create `.github/workflows/ci.yml`:

```yaml
name: CI

on:
  push:
    branches: [main]
  pull_request:

jobs:
  verify:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: pnpm/action-setup@v4   # reads pnpm version from packageManager field
      - uses: actions/setup-node@v4
        with:
          node-version: 22
          cache: pnpm
      - run: pnpm install --frozen-lockfile
      - run: pnpm exec tsc --noEmit
      - run: pnpm lint
      - run: pnpm build
```

**Verify**: `node -e "const y=require('fs').readFileSync('.github/workflows/ci.yml','utf8'); if(!/frozen-lockfile/.test(y)||!/tsc --noEmit/.test(y)) process.exit(1)"` → exit 0.

### Step 4: Run the gate locally (CI-equivalence check)

```
pnpm install --frozen-lockfile && pnpm exec tsc --noEmit && pnpm lint && pnpm build
```

**Verify**: exit 0 end-to-end. This is exactly what CI will run; if it fails locally, CI would fail too — fix or STOP per conditions below.

## Test plan

No test runner exists. The workflow's correctness is verified by Step 4 (local equivalence) and, after the user pushes, by the first green run on GitHub (outside this plan's control — note it in your report).

## Done criteria

- [ ] `.gitignore` contains `.env`, `.env.local`, `.env*.local`
- [ ] `.env.example` contains `NEXT_PUBLIC_SITE_URL`
- [ ] `.github/workflows/ci.yml` exists with install → typecheck → lint → build on push + PR
- [ ] Step 4's local chain exits 0
- [ ] Only the three in-scope files modified (`git status`)
- [ ] `plans/README.md` status row updated

## STOP conditions

Stop and report back (do not improvise) if:

- `pnpm install --frozen-lockfile` fails — the lockfile and manifest are out of sync (plan 002 may not have landed or has drifted); report rather than regenerating the lockfile.
- A `.env` or `.env.local` file is already **tracked** by git (`git ls-files | grep '^\.env'` returns anything other than `.env.example`) — that means a credential may already be in history; report immediately and recommend rotating the Resend key. Never print the file's contents.
- Step 4 fails on code that this plan did not touch.

## Maintenance notes

- When plan 005 adds vitest, extend this workflow with a `pnpm test` step.
- If the repo moves to Vercel-managed CI, keep this workflow anyway — it gates PRs, which Vercel previews do not.
- Reviewer: check the workflow triggers (`push` to main + all PRs) match how the user actually works — they commit straight to `main` today, so the push trigger is the one that matters.
