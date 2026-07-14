# Plan 005: Stand up vitest and test the contact API route

> **Executor instructions**: Follow this plan step by step. Run every
> verification command and confirm the expected result before moving to the
> next step. If anything in the "STOP conditions" section occurs, stop and
> report — do not improvise. When done, update the status row for this plan
> in `plans/README.md` — unless a reviewer dispatched you and told you they
> maintain the index.
>
> **Drift check (run first)**: `git diff --stat 2e5e7d9..HEAD -- src/app/api/contact/route.ts package.json`
> This plan assumes plan 004 has landed (rate limiter, `sanitizeHeaderText`,
> generic 503). Verify those exist in the route before writing tests for
> them; if plan 004 has NOT landed, STOP and report the ordering problem.

## Status

- **Priority**: P2
- **Effort**: M
- **Risk**: LOW
- **Depends on**: plans/004-harden-contact-route.md
- **Category**: tests
- **Planned at**: commit `2e5e7d9`, 2026-07-14

## Why this matters

This repo deliberately has no test runner — `CLAUDE.md` documents `tsc` + `lint` + `build` as the verification gate, and for the presentational 95% of the codebase that decision is sound. The contact route is the exception: it is the one server-side surface that accepts untrusted input and triggers an external side effect. A regression in `escapeHtml` reopens HTML injection into outbound email; a regression in the honeypot, validation, or rate limiter silently changes abuse behavior. None of that is visible to `tsc` or `build`. This plan introduces a minimal, scoped test setup (vitest, node environment, one test file) — a deliberate, narrow exception to the no-tests decision, not a general testing mandate.

## Current state

- `src/app/api/contact/route.ts` — exports `async function POST(request: Request)`. Module-level reads: `process.env.CONTACT_TO_EMAIL`, `RESEND_FROM_EMAIL` (at import time), `process.env.RESEND_API_KEY` (inside POST, per-request). Sends via global `fetch("https://api.resend.com/emails", ...)`. After plan 004 it also has: fixed-window in-memory rate limiter (5 requests / 10 min per client key from `x-forwarded-for`), `sanitizeHeaderText` applied to the subject, generic 503.
- `package.json` scripts today: `dev`, `build`, `start`, `lint`, `postinstall`. No test script.
- No vitest/jest config anywhere. `tsconfig.json` uses `@/*` → `src/*` path alias (vitest needs the alias mapped — see Step 2).
- `CLAUDE.md` says "There is **no test runner** configured — do not invent test commands." This plan CHANGES that fact and must update CLAUDE.md accordingly (Step 6) so the doc stays true.

## Commands you will need

| Purpose   | Command                    | Expected on success |
|-----------|----------------------------|---------------------|
| Install   | `pnpm add -D vitest`       | exit 0              |
| Tests     | `pnpm test`                | all pass            |
| Typecheck | `pnpm exec tsc --noEmit`   | exit 0              |
| Lint      | `pnpm lint`                | exit 0              |
| Build     | `pnpm build`               | exit 0              |

## Scope

**In scope**:
- `package.json` (add `vitest` devDependency — then replace whatever range `pnpm add -D` wrote with a caret pin of the resolved version, matching the repo's pinning convention from plan 002; add `"test": "vitest run"` script)
- `vitest.config.ts` (create, repo root)
- `src/app/api/contact/route.test.ts` (create)
- `CLAUDE.md` (update the "no test runner" sentence)
- `.github/workflows/ci.yml` (append a `pnpm test` step — only if plan 003 has landed; skip and note it in your report otherwise)

**Out of scope** (do NOT touch):
- `src/app/api/contact/route.ts` itself — tests must pass against the code as-is. If a test can only pass by changing the route, the route has a bug: STOP and report it instead of "fixing" either side quietly. Exception: if the rate limiter's Map/window is impossible to reset between tests, adding a tiny test-only reset export is permitted — keep it to one exported function and say so in your report.
- Testing any React component, page, or the blog — explicitly not the goal.
- jsdom, testing-library, coverage tooling — none needed.

## Git workflow

- Work on `main`, conventional commit: `test: add vitest and contact route coverage`
- Do NOT push unless instructed.

## Steps

### Step 1: Install vitest and add the script

`pnpm add -D vitest`, then pin the resolved version with a caret range in `package.json` (check with `node -p "require('vitest/package.json').version"`). Add `"test": "vitest run"` to scripts.

**Verify**: `pnpm test` → runs, reports no test files found (a non-zero exit for zero files is expected at this step).

### Step 2: Create `vitest.config.ts`

```ts
import { defineConfig } from "vitest/config";
import path from "node:path";

export default defineConfig({
  test: {
    environment: "node",
    include: ["src/**/*.test.ts"],
  },
  resolve: {
    alias: { "@": path.resolve(__dirname, "src") },
  },
});
```

**Verify**: `pnpm exec tsc --noEmit` → exit 0 (config typechecks).

### Step 3: Write the test file

Create `src/app/api/contact/route.test.ts`. Structure: AAA (arrange/act/assert), descriptive behavior names ("returns 429 on the sixth request from one address"). Key mechanics:

- Import the handler with `const { POST } = await import("./route")` inside the suite AFTER setting env vars (`vi.stubEnv("RESEND_API_KEY", "test-key")` etc.), because the module reads some env at import time. Use `vi.resetModules()` between suites that need different env.
- Mock the network: `vi.stubGlobal("fetch", vi.fn().mockResolvedValue(new Response("", { status: 200 })))`. Assert on the mock's calls — URL is the Resend endpoint, and `JSON.parse(init.body)` for payload assertions.
- Give each test a distinct `x-forwarded-for` (e.g. `10.0.0.<n>`) so the plan-004 rate limiter never cross-contaminates tests; the rate-limit test itself reuses ONE address.
- Helper: `const makeRequest = (body: unknown, ip: string) => new Request("http://localhost/api/contact", { method: "POST", headers: { "content-type": "application/json", "x-forwarded-for": ip }, body: JSON.stringify(body) })`.

Cases (each one `test(...)`):

1. malformed JSON body → 400
2. honeypot: `company` non-empty → 200 "Message received." and `fetch` NOT called
3. name shorter than 2 chars → 400
4. invalid email → 400
5. message shorter than 10 chars → 400
6. message longer than 4000 chars → 400
7. missing `RESEND_API_KEY` (unstub for this suite) → 503, body does NOT contain the string `RESEND_API_KEY`
8. happy path → 200, `fetch` called once with Resend URL, payload `to`/`from` match env, `reply_to` equals submitted email
9. HTML escaping: message containing `<script>` → payload `html` contains `&lt;script&gt;` and not `<script>`
10. subject sanitization: name containing `"A\r\nBcc: x"` → payload `subject` contains no `\r` or `\n`
11. Resend returns 500 → route returns 502 with the generic message
12. rate limit: 6 sequential valid requests from the same IP → first 5 not 429, 6th is 429

**Verify**: `pnpm test` → 12 tests pass.

### Step 4: Full gate

**Verify**: `pnpm exec tsc --noEmit`, `pnpm lint`, `pnpm build` all exit 0 (the test file must not break the production build; if `tsc` complains about vitest globals, prefer explicit `import { test, expect, vi } from "vitest"` over config changes).

### Step 5: Extend CI (conditional)

If `.github/workflows/ci.yml` exists (plan 003), add `- run: pnpm test` after the lint step.

**Verify**: `grep -c "pnpm test" .github/workflows/ci.yml` → `1` (or record "plan 003 not landed, skipped").

### Step 6: Update CLAUDE.md

Replace the sentence "There is **no test runner** configured — do not invent test commands." with:

```
Tests: vitest is configured for the contact API route only (`pnpm test`). The rest of the site is deliberately untested — verify with `tsc --noEmit`, `pnpm lint`, and `pnpm build`.
```

Also add `pnpm test` to the Commands list in CLAUDE.md.

**Verify**: `grep -c "pnpm test" CLAUDE.md` → ≥ 1.

## Test plan

This plan IS the test plan. The 12 cases in Step 3 are the deliverable; the pattern for future tests is this file (there is no pre-existing exemplar in the repo).

## Done criteria

- [ ] `pnpm test` → 12 passing tests, 0 failures
- [ ] `pnpm exec tsc --noEmit`, `pnpm lint`, `pnpm build` all exit 0
- [ ] `src/app/api/contact/route.ts` unmodified (`git diff --stat` — unless the single test-only reset export was needed and reported)
- [ ] CLAUDE.md no longer claims there is no test runner
- [ ] `plans/README.md` status row updated

## STOP conditions

Stop and report back (do not improvise) if:

- Plan 004's changes (rate limiter, `sanitizeHeaderText`, generic 503) are absent from the route — ordering violation.
- Any test can only pass by modifying the route — that is a found bug; report it with the failing case.
- Vitest cannot import the route module because Next-specific imports (`next/server`) fail outside Next's runtime — if it needs more than the alias config above, report what's missing rather than stacking mocks.

## Maintenance notes

- Future route changes must keep these 12 behaviors green; the file doubles as the route's behavioral spec.
- If more API routes appear, copy this file's structure (AAA, `makeRequest` helper, env stubbing via `vi.stubEnv`).
- Reviewer: scrutinize cases 9 and 10 — they are the security regression guards; the rest is scaffolding.
