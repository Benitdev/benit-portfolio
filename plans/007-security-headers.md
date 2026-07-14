# Plan 007: Add security response headers (CSP report-only first)

> **Executor instructions**: Follow this plan step by step. Run every
> verification command and confirm the expected result before moving to the
> next step. If anything in the "STOP conditions" section occurs, stop and
> report — do not improvise. When done, update the status row for this plan
> in `plans/README.md` — unless a reviewer dispatched you and told you they
> maintain the index.
>
> **Drift check (run first)**: `git diff --stat 2e5e7d9..HEAD -- next.config.ts`
> If `next.config.ts` already defines `headers()`, compare with the "Current
> state" excerpt and reconcile rather than duplicating.

## Status

- **Priority**: P2
- **Effort**: M
- **Risk**: MED — a wrongly-scoped CSP can break the WebGL hero, inline styles, or blog rendering; that is why CSP ships REPORT-ONLY in this plan
- **Depends on**: none (composes with plan 012, which also edits `next.config.ts` — coordinate if both run)
- **Category**: security
- **Planned at**: commit `2e5e7d9`, 2026-07-14

## Why this matters

Every response currently ships with zero hardening headers — no `X-Content-Type-Options`, no framing protection, no `Referrer-Policy`, no `Permissions-Policy`, no CSP. The site has a form-bearing surface and an MDX-rendered blog; these headers are cheap defense-in-depth against clickjacking, MIME sniffing, and injected-content escalation. The risk is entirely in over-tight CSP breaking a Next.js + Three.js + Tailwind site, so this plan enforces the safe headers immediately and stages CSP as report-only for observation.

## Current state

`next.config.ts` — full current content:

```ts
import type { NextConfig } from "next";
import { createMDX } from "fumadocs-mdx/next";

const nextConfig: NextConfig = {
  reactStrictMode: true,
};

const withMDX = createMDX();

export default withMDX(nextConfig);
```

Relevant runtime facts (verified during audit): no third-party scripts; no external image domains (`next/image` serves local `public/` assets); fonts self-hosted via the `geist` npm package (no font CDN); no iframes; the WebGL hero loads its GLB via same-origin fetch and uses no web workers. Next.js DEV mode uses `eval` in source maps — CSP must only be asserted against the **production** build (`pnpm build && pnpm start`), never `pnpm dev`.

## Commands you will need

| Purpose   | Command                    | Expected on success |
|-----------|----------------------------|---------------------|
| Typecheck | `pnpm exec tsc --noEmit`   | exit 0              |
| Lint      | `pnpm lint`                | exit 0              |
| Build     | `pnpm build`               | exit 0              |
| Prod serve| `pnpm build && pnpm start` | serves :3000        |

## Scope

**In scope**:
- `next.config.ts`

**Out of scope** (do NOT touch):
- Nonce-based CSP via middleware — deliberate follow-up after report-only data comes back clean; adds a middleware file and per-request work.
- Any `src/` change. If a header breaks something, the fix is tuning the header, not editing components.
- HSTS `preload` directive — requires a domain-level commitment the owner must make personally.

## Git workflow

- Work on `main`, conventional commit: `feat: add security response headers with report-only CSP`
- Do NOT push unless instructed.

## Steps

### Step 1: Add the `headers()` function

Edit `next.config.ts` to:

```ts
import type { NextConfig } from "next";
import { createMDX } from "fumadocs-mdx/next";

// CSP starts in Report-Only mode. After a period with no violation reports
// from real usage, move the value to the enforcing "Content-Security-Policy"
// header. 'unsafe-inline' notes:
//  - style-src: required by Next inline styles + Tailwind.
//  - script-src: required by Next's inline bootstrap scripts until a nonce
//    middleware is added (deliberate follow-up).
const CSP_REPORT_ONLY = [
  "default-src 'self'",
  "script-src 'self' 'unsafe-inline'",
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data: blob:",
  "font-src 'self'",
  "connect-src 'self'",
  "worker-src 'self' blob:",
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self'",
  "frame-ancestors 'none'",
].join("; ");

const securityHeaders = [
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "X-Frame-Options", value: "DENY" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
  { key: "Strict-Transport-Security", value: "max-age=31536000; includeSubDomains" },
  { key: "Content-Security-Policy-Report-Only", value: CSP_REPORT_ONLY },
];

const nextConfig: NextConfig = {
  reactStrictMode: true,
  async headers() {
    return [{ source: "/(.*)", headers: securityHeaders }];
  },
};

const withMDX = createMDX();

export default withMDX(nextConfig);
```

**Verify**: `pnpm exec tsc --noEmit` → exit 0.

### Step 2: Verify headers on the production build

```
pnpm build && (pnpm start &) && sleep 3
curl -sI http://localhost:3000 | grep -ci -E "x-content-type-options|x-frame-options|referrer-policy|permissions-policy|strict-transport|content-security-policy-report-only"
```

**Verify**: `6` (all six headers present on `/`). Repeat the curl for `/blog` — also 6. Kill the server afterwards.

### Step 3: Manual violation sweep on the production build

With `pnpm start` running, open in a real browser: `/` (let the hero animate ≥10s, move the pointer), `/blog`, one blog post, and submit the contact form once (expect the 503 path locally). Watch the devtools console for `Content-Security-Policy-Report-Only` violation messages.

**Verify**: zero violation reports on all four surfaces. If violations appear, loosen ONLY the specific directive (e.g. add `blob:` where a loader needs it) and re-run; record every loosening in your report.

### Step 4: Full gate

**Verify**: `pnpm lint` → exit 0; `pnpm build` → exit 0.

## Test plan

No automated tests (no runner for config; by design). The behavioral gate is Steps 2–3: header presence via curl, violation-free browsing via console observation. State in your report that CSP is report-only and exactly what (if anything) was loosened.

## Done criteria

- [ ] `curl -sI http://localhost:3000` (prod build) shows all six headers
- [ ] Zero CSP violation reports across `/`, `/blog`, a post, and a contact submit
- [ ] CSP is Report-Only — `curl -sI` shows no bare `Content-Security-Policy` header
- [ ] `pnpm exec tsc --noEmit`, `pnpm lint`, `pnpm build` all exit 0
- [ ] Only `next.config.ts` modified (`git status`)
- [ ] `plans/README.md` status row updated

## STOP conditions

Stop and report back (do not improvise) if:

- The hero canvas fails to render or the console shows WebGL errors under the new headers even in report-only mode (report-only must never change behavior — if it does, something else broke).
- You need to add a third-party origin to the CSP — the audit found none in use; a new one appearing means the codebase drifted; report it.
- `X-Frame-Options: DENY` breaks a legitimate embedding the owner relies on (none known) — report, don't switch to SAMEORIGIN on your own.

## Maintenance notes

- **Follow-up (deliberately deferred)**: after violation-free real usage, (1) rename the report-only header to the enforcing `Content-Security-Policy`; (2) optionally replace `script-src 'unsafe-inline'` with nonces via Next middleware.
- Anyone adding a third-party script, font, or image CDN must extend the CSP in the same PR — the report-only header will flag it via console violations.
- If Vercel is the host, it may inject its own HSTS — duplicate HSTS headers are harmless but the reviewer should confirm values don't conflict.
- Plan 012 also edits `next.config.ts` (adds an `images` block) — both changes are additive and non-overlapping; merge cleanly.
