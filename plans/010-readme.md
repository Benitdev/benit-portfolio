# Plan 010: Write a human-facing README for the repository

> **Executor instructions**: Follow this plan step by step. Run every
> verification command and confirm the expected result before moving to the
> next step. If anything in the "STOP conditions" section occurs, stop and
> report — do not improvise. When done, update the status row for this plan
> in `plans/README.md` — unless a reviewer dispatched you and told you they
> maintain the index.
>
> **Drift check (run first)**: `ls README.md` — if it exists, STOP (someone
> already wrote it; review instead of overwriting).

## Status

- **Priority**: P3
- **Effort**: S
- **Risk**: LOW
- **Depends on**: none (but if plan 005 has landed, include `pnpm test` in the commands section)
- **Category**: docs
- **Planned at**: commit `2e5e7d9`, 2026-07-14

## Why this matters

This is a public personal portfolio — the repository itself is part of the owner's professional signal. Today a visiting recruiter or engineer lands on a bare file listing: no project description, no live URL, no stack summary, no run instructions. `CLAUDE.md` exists but is agent guidance, not a human front door. A tight README converts repo visitors into people who understand what they're looking at in 30 seconds.

## Current state

- No `README.md` at repo root. `CLAUDE.md` (root) is the only prose doc and contains accurate commands/architecture — mine it for facts; do not duplicate its agent-specific guidance.
- Verified facts to build from:
  - Owner: Phan Van Thien ("Benit"), Da Nang-based frontend/full-stack engineer (from `src/app/layout.tsx:12-14` metadata).
  - Stack: Next.js 16 (App Router), React 19, TypeScript, Tailwind CSS v4, Three.js (`@react-three/fiber`/`drei`) hero, Fumadocs MDX blog, client-side EN/VI i18n, Resend-backed contact form. Package manager pnpm.
  - Commands: `pnpm dev`, `pnpm build`, `pnpm lint`, `pnpm exec tsc --noEmit` (+ `pnpm test` if plan 005 landed — check `package.json` scripts).
  - Env setup: copy `.env.example` → `.env.local` (`RESEND_API_KEY`, `RESEND_FROM_EMAIL`, `CONTACT_TO_EMAIL`, and `NEXT_PUBLIC_SITE_URL` if plan 003 landed — check the file).
  - Distinctive features worth naming: hand-built Three.js developer-room hero with FPS-adaptive quality; two deliberate design systems (locked dark+amber portfolio vs Fumadocs blog); dictionary-based EN/VI i18n with compile-time key checking.

## Commands you will need

| Purpose | Command      | Expected on success |
|---------|--------------|---------------------|
| Lint    | `pnpm lint`  | exit 0 (README is lint-inert; run to prove nothing broke) |

## Scope

**In scope**:
- `README.md` (create, repo root)

**Out of scope** (do NOT touch):
- `CLAUDE.md` — stays agent-facing.
- Any source file, screenshots/asset generation, badges that require external services.

## Git workflow

- Work on `main`, conventional commit: `docs: add repository README`
- Do NOT push unless instructed.

## Steps

### Step 1: Write `README.md`

Structure (keep total length ~60–90 lines; confident, plain tone; no marketing fluff, no emoji headers):

1. `# <site name>` + one-line pitch: personal portfolio + engineering blog of Phan Van Thien.
2. **Live site** — use the placeholder `> Live: <production URL — TODO(owner): fill in>` — the deployed URL is not derivable from the repo; do NOT invent one.
3. **Stack** — the verified list above, one line per item, with a one-sentence "why it's interesting" for the hero and i18n.
4. **Getting started** — clone, `pnpm install`, copy `.env.example` → `.env.local` (name the variables and what each does — values come from Resend; never include a real key), `pnpm dev`.
5. **Commands** — table of the verified scripts (check `package.json` first; include `pnpm test` only if it exists).
6. **Structure** — 6–8 line tree of `src/` top-level dirs with one-phrase descriptions (sections/components, three/, i18n/, content/blog, lib/, data/).
7. **Notes** — blog is English-only by design; portfolio UI is EN/VI; pointer: "agent contributors: see CLAUDE.md".

**Verify**: `test -f README.md && head -1 README.md` → prints the title line.

### Step 2: Fact-check pass

Re-verify every command and env var named in the README against `package.json` and `.env.example` as they exist NOW (plans 002/003/005 may have changed them).

**Verify**: for each script named in the README: `node -p "Object.keys(require('./package.json').scripts).join()"` contains it. For each env var: `grep -c <VAR> .env.example` → ≥1.

## Test plan

Not applicable (docs). The gate is Step 2's fact-check — a README that names a nonexistent command is worse than no README.

## Done criteria

- [ ] `README.md` exists with all seven sections
- [ ] Every command in it exists in `package.json` scripts (or is `pnpm exec tsc --noEmit`)
- [ ] Every env var in it exists in `.env.example`
- [ ] Contains the literal TODO placeholder for the live URL (or the real URL if the owner supplied it)
- [ ] No secret values anywhere in the file
- [ ] `plans/README.md` status row updated

## STOP conditions

Stop and report back (do not improvise) if:

- `README.md` already exists.
- You cannot verify a claim you want to make from the repo itself — drop the claim or mark it TODO(owner); never guess (especially the live URL and social links).

## Maintenance notes

- The README duplicates command names from `CLAUDE.md` by necessity — whoever changes scripts in `package.json` must update both (this is the known cost of a human front door).
- Reviewer: check tone (plain, confident) and that the live-URL TODO reached the owner's attention.
