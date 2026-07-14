# Plan 004: Harden the contact API route — rate limiting, subject-line sanitization, non-leaky 503

> **Executor instructions**: Follow this plan step by step. Run every
> verification command and confirm the expected result before moving to the
> next step. If anything in the "STOP conditions" section occurs, stop and
> report — do not improvise. When done, update the status row for this plan
> in `plans/README.md` — unless a reviewer dispatched you and told you they
> maintain the index.
>
> **Drift check (run first)**: `git diff --stat 2e5e7d9..HEAD -- src/app/api/contact/route.ts`
> If the file changed since `2e5e7d9`, compare the "Current state" excerpts
> below against the live code before proceeding; on a mismatch, STOP.

## Status

- **Priority**: P1
- **Effort**: S
- **Risk**: LOW
- **Depends on**: none
- **Category**: security
- **Planned at**: commit `2e5e7d9`, 2026-07-14

## Why this matters

`POST /api/contact` is the site's only server-side mutation surface: an unauthenticated endpoint that triggers outbound email through the owner's Resend account. Three gaps, in descending severity:

1. **No rate limiting.** The only abuse controls are a honeypot (defeats naive bots that fill every field) and length caps. Any caller that simply omits the honeypot field can drive unbounded email volume — cost, sender-reputation damage, and inbox flooding.
2. **Raw `name` flows into the email subject.** `name` is validated only for length; CR/LF and control characters pass through into a header-role field. Even via Resend's JSON API this is a header-injection-shaped hazard and lets a caller fully control the subject line of mail the owner trusts.
3. **The 503 branch tells anonymous callers the exact env-var name** (`RESEND_API_KEY`) — internal config detail in a client-facing response.

What is already correct and must be preserved: honeypot short-circuit, field validation order and messages, HTML escaping (`escapeHtml`) for the HTML body, generic 502 on Resend failure with server-side `console.error`.

## Current state

`src/app/api/contact/route.ts` (121 lines, the whole route). Key excerpts:

```ts
// :30 — handler entry
export async function POST(request: Request) {

// :44-46 — honeypot (keep as-is)
  if (company) {
    return NextResponse.json({ message: "Message received." });
  }

// :64-73 — the leaky 503 (change)
  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) {
    return NextResponse.json(
      {
        message: "Email service is not configured. Set RESEND_API_KEY to enable contact form delivery.",
      },
      { status: 503 },
    );
  }

// :88 — raw name into subject (change)
      subject: `Portfolio inquiry from ${name}`,
```

Conventions in this file to match: plain `function` helpers at module top (`asText`, `isValidEmail`, `escapeHtml`), early-return validation with user-friendly `message` strings, `NextResponse.json(...)`, no external validation lib used here (zod is a dependency but this route hand-rolls — keep that pattern for this plan; do not introduce zod).

## Commands you will need

| Purpose   | Command                    | Expected on success |
|-----------|----------------------------|---------------------|
| Typecheck | `pnpm exec tsc --noEmit`   | exit 0              |
| Lint      | `pnpm lint`                | exit 0              |
| Build     | `pnpm build`               | exit 0              |
| Dev server| `pnpm dev`                 | serves :3000        |

## Scope

**In scope**:
- `src/app/api/contact/route.ts`

**Out of scope** (do NOT touch):
- `src/components/sections/Contact.tsx` (the client form) — response `message` strings for existing branches must not change, the UI displays them.
- Adding an external rate-limit/KV dependency (Upstash etc.) — see Maintenance notes.
- CAPTCHA or auth — out of proportion for a portfolio contact form.
- Tests — plan 005 adds them after this lands.

## Git workflow

- Work on `main`, conventional commit: `fix: rate-limit contact endpoint and sanitize email subject`
- Do NOT push unless instructed.

## Steps

### Step 1: Add a fixed-window in-memory rate limiter

At module top (below the existing constants), add named constants and a limiter:

```ts
const RATE_LIMIT_WINDOW_MS = 10 * 60 * 1000; // 10 minutes
const RATE_LIMIT_MAX_REQUESTS = 5;
const RATE_MAP_PRUNE_THRESHOLD = 1000;

type RateWindow = { count: number; windowStart: number };
const rateWindows = new Map<string, RateWindow>();

function getClientKey(request: Request): string {
  const forwarded = request.headers.get("x-forwarded-for");
  return forwarded?.split(",")[0]?.trim() || "unknown";
}

function isRateLimited(key: string, now: number): boolean {
  if (rateWindows.size > RATE_MAP_PRUNE_THRESHOLD) {
    for (const [k, v] of rateWindows) {
      if (now - v.windowStart >= RATE_LIMIT_WINDOW_MS) rateWindows.delete(k);
    }
  }
  const entry = rateWindows.get(key);
  if (!entry || now - entry.windowStart >= RATE_LIMIT_WINDOW_MS) {
    rateWindows.set(key, { count: 1, windowStart: now });
    return false;
  }
  if (entry.count >= RATE_LIMIT_MAX_REQUESTS) return true;
  rateWindows.set(key, { ...entry, count: entry.count + 1 });
  return false;
}
```

(Per-instance memory — resets on redeploy and is per-serverless-instance. Acceptable for this site's traffic; note it in a one-line comment. See Maintenance notes.)

At the top of `POST`, before JSON parsing:

```ts
if (isRateLimited(getClientKey(request), Date.now())) {
  return NextResponse.json(
    { message: "Too many messages. Please try again later." },
    { status: 429 },
  );
}
```

**Verify**: `pnpm exec tsc --noEmit` → exit 0.

### Step 2: Sanitize `name` before header use

Add a helper next to `escapeHtml`:

```ts
const HEADER_TEXT_MAX_LENGTH = 100;

function sanitizeHeaderText(value: string) {
  // Header fields must be single-line: strip control chars, collapse whitespace.
  return value
    .replace(/[\u0000-\u001F\u007F]/g, " ")
    .replace(/\s+/g, " ")
    .trim()
    .slice(0, HEADER_TEXT_MAX_LENGTH);
}
```

Use it for the subject (the HTML body already uses `escapeHtml` — keep that):

```ts
subject: `Portfolio inquiry from ${sanitizeHeaderText(name)}`,
```

Also apply `sanitizeHeaderText(name)` to the `Name:` line of the plaintext `text:` body — control characters have no business there either. Leave `message` in `text:` as-is (multiline is legitimate there).

**Verify**: `pnpm exec tsc --noEmit` → exit 0.

### Step 3: Make the 503 generic

Replace the 503 body with a generic client message and move the specific reason to a server-side log:

```ts
if (!apiKey) {
  console.error("Contact form disabled: missing Resend API key configuration.");
  return NextResponse.json(
    { message: "The contact form is temporarily unavailable. Please email me directly." },
    { status: 503 },
  );
}
```

(Do not print the env-var name in the client response. The server log names the credential type, never a value.)

**Verify**: `grep -c "RESEND_API_KEY" src/app/api/contact/route.ts` → `1` (only the `process.env.RESEND_API_KEY` read remains; the string no longer appears in any response body).

### Step 4: Full gate + behavioral smoke test

Run `pnpm dev`, then (RESEND_API_KEY unset locally is fine — expect the 503 path):

```
# Valid-shaped request → 503 (no key configured locally), generic message
curl -s -X POST http://localhost:3000/api/contact -H 'Content-Type: application/json' \
  -d '{"name":"Test Person","email":"t@example.com","message":"Hello, this is a valid length message."}'
# → {"message":"The contact form is temporarily unavailable. Please email me directly."}

# 6th rapid request from same client → 429
for i in 1 2 3 4 5 6; do curl -s -o /dev/null -w "%{http_code}\n" -X POST http://localhost:3000/api/contact \
  -H 'Content-Type: application/json' -d '{"name":"Test Person","email":"t@example.com","message":"Hello, this is a valid length message."}'; done
# → five non-429 codes, then 429
```

**Verify**: outputs as annotated above, then `pnpm exec tsc --noEmit`, `pnpm lint`, `pnpm build` all exit 0. Stop the dev server.

## Test plan

Deferred to plan 005 (which stands up vitest and covers: honeypot, each 400 branch, generic 503, 429 on the 6th request, subject sanitization, HTML escaping). This plan's behavioral verification is the curl matrix in Step 4.

## Done criteria

- [ ] 429 returned on the 6th request within the window (Step 4 loop)
- [ ] 503 body no longer contains the string `RESEND_API_KEY`
- [ ] Subject construction uses `sanitizeHeaderText`
- [ ] Existing branch messages (honeypot, 400s, 502, success) byte-identical to before
- [ ] `pnpm exec tsc --noEmit`, `pnpm lint`, `pnpm build` all exit 0
- [ ] Only `src/app/api/contact/route.ts` modified (`git status`)
- [ ] `plans/README.md` status row updated

## STOP conditions

Stop and report back (do not improvise) if:

- The route file's current content doesn't match the "Current state" excerpts (drifted).
- The client form in `Contact.tsx` turns out to depend on the exact 503 message string (grep first: `grep -rn "not configured" src/components/`) — if it does, the UI copy needs a coordinated change; report.
- You find yourself wanting to add a dependency for rate limiting — that's a scope change; report instead.

## Maintenance notes

- The in-memory limiter is per-instance: on multi-instance/edge deployments each instance has its own window, so the effective global limit is `N_instances × 5`. Fine for this site's traffic. If the form ever gets real abuse, replace the Map with a KV-backed token bucket (e.g. Upstash Redis) — the `isRateLimited(key, now)` seam is where it swaps in.
- Reviewer: confirm no response string the client form pattern-matches on changed, and that `Date.now()` is passed in (testability, plan 005 relies on it indirectly via sequential calls).
- Deferred: schema validation with zod (dependency already present) would consolidate the hand-rolled checks — worthwhile only if the form grows fields.
