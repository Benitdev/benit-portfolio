# Plan 024: Bound and normalize Resend transport failures

> **Executor instructions**: Follow this plan step by step. Run every
> verification command and confirm the expected result before moving to the
> next step. If anything in the "STOP conditions" section occurs, stop and
> report — do not improvise. When done, update this plan's status row in
> `plans/README.md` unless a reviewer says they maintain the index.
>
> **Drift check (run first)**:
> `git diff --stat 2df84c6..HEAD -- src/app/api/contact/route.ts src/app/api/contact/route.test.ts`
> Compare Current state to the live files because contact-form UI work was
> already uncommitted when this plan was written.

## Status

- **Priority**: P1
- **Effort**: S
- **Risk**: LOW
- **Depends on**: none
- **Category**: bug (correctness / resilience)
- **Planned at**: commit `2df84c6`, 2026-07-19

## Why this matters

The contact endpoint awaits Resend without a timeout and only handles resolved
non-2xx responses. A rejected network request currently escapes the route, and
a stalled provider can keep the request pending until the platform terminates
it. Visitors should receive the same controlled 502 response for a timeout,
DNS/TLS/network rejection, or Resend 5xx, without exposing provider details.

## Current state

`src/app/api/contact/route.ts:125-162`:

```ts
const response = await fetch("https://api.resend.com/emails", {
  method: "POST",
  headers: { /* authorization + JSON */ },
  body: JSON.stringify({ /* validated message */ }),
});

if (!response.ok) {
  const error = await response.text();
  console.error("Resend contact email failed:", error);
  return NextResponse.json(
    { message: "Unable to send message right now. Please email me directly." },
    { status: 502 },
  );
}
```

- The `fetch` has no `signal` and is outside a `try/catch`.
- The route already returns intentionally generic public errors.
- `src/app/api/contact/route.test.ts` uses Vitest, resets modules per test, and
  stubs global `fetch`; match that pattern.
- Do not reproduce environment variable values in logs, tests, or plan output.

## Commands you will need

| Purpose | Command | Expected on success |
|---|---|---|
| Focused tests | `pnpm test -- src/app/api/contact/route.test.ts` | all contact tests pass |
| Typecheck | `pnpm exec tsc --noEmit` | exit 0 |
| Lint | `pnpm lint` | exit 0 |
| Full tests | `pnpm test` | all tests pass |
| Build | `pnpm build` | exit 0 |

## Scope

**In scope**:

- `src/app/api/contact/route.ts`
- `src/app/api/contact/route.test.ts`

**Out of scope**:

- Contact form UI or localized response copy.
- Changing validation, rate-limit thresholds, honeypot behavior, recipients,
  sender configuration, or the public response schema.
- Adding an SDK, retry queue, CAPTCHA, database, or new dependency.
- Retrying email sends automatically; retries can create duplicate mail.

## Git workflow

- Suggested branch: `codex/024-resend-transport-boundary`
- Suggested commit: `fix: bound contact email transport failures`
- Do not push or open a PR unless instructed.

## Steps

### Step 1: Add failing transport tests first

Extend `src/app/api/contact/route.test.ts` with these cases, using unique IPs so
the module-level rate limiter cannot interfere:

1. `fetch` rejects with a normal `TypeError` -> route returns status 502 and the
   existing generic JSON message.
2. `fetch` rejects with `new DOMException("Timed out", "AbortError")` -> same
   controlled 502 response.
3. Happy-path `fetch` options include an `AbortSignal`.

In both rejection cases, assert the API response contains neither the thrown
error message nor configuration identifiers. Do not assert console text unless
temporarily spying to keep test output quiet.

**Verify before implementation**: focused test command -> the new rejection
tests fail because `POST` rejects instead of returning a Response.

### Step 2: Bound the provider call

Add a module-level timeout constant near the other request constants:

```ts
const RESEND_TIMEOUT_MS = 8_000;
```

Pass `signal: AbortSignal.timeout(RESEND_TIMEOUT_MS)` to Resend's `fetch`.
Node 22 is the CI runtime and the current TypeScript libs include `esnext` and
DOM, so no package or polyfill should be needed.

Wrap the fetch in `try/catch`. On any transport rejection, log only a bounded
classification such as whether the error name is `AbortError`; never log the
submitted name, email, message, API key, or raw error object. Return the same
generic status-502 JSON used for resolved upstream errors.

Keep the existing resolved `!response.ok` branch. Prefer removing the raw
upstream response body from logs or truncating it to a small non-sensitive
status summary; the public response must remain unchanged.

**Verify**: focused tests -> all pass, including the three new cases.

### Step 3: Run the full gate

Run typecheck, lint, all tests, and build. Confirm the existing happy path still
sends the same `from`, `to`, `reply_to`, subject, text, and escaped HTML body.

## Test plan

- Existing 12 contact tests remain green.
- Add network rejection, AbortError, and signal-presence tests.
- Preserve the resolved Resend 500 test.
- Do not use real network calls or real credential values.

## Done criteria

- [ ] Every Resend request has an 8-second abort signal.
- [ ] Network rejection and timeout return controlled status 502 JSON.
- [ ] No transport error path exposes submitted content or provider details.
- [ ] Existing public response shapes and successful email payload stay unchanged.
- [ ] `pnpm exec tsc --noEmit`, `pnpm lint`, `pnpm test`, and `pnpm build` pass.
- [ ] No files outside Scope are modified, apart from `plans/README.md` status.

## STOP conditions

- `AbortSignal.timeout` is unavailable in the configured Node/TypeScript target.
  Report the exact compiler/runtime failure before adding a dependency.
- A clean implementation appears to require changing the response schema or UI.
- Tests would need real network access or credentials.
- The live route has moved away from direct `fetch` to an SDK or queue.

## Maintenance notes

- Keep the timeout below the hosting platform's request timeout.
- Do not add automatic retries without idempotency; duplicate contact emails are
  worse than one explicit failure.
- Localized API/UI notices are handled separately from this transport boundary.

