# Plan 012: Enable AVIF output for next/image

> **Executor instructions**: Follow this plan step by step. Run every
> verification command and confirm the expected result before moving to the
> next step. If anything in the "STOP conditions" section occurs, stop and
> report — do not improvise. When done, update the status row for this plan
> in `plans/README.md` — unless a reviewer dispatched you and told you they
> maintain the index.
>
> **Drift check (run first)**: `git diff --stat 2e5e7d9..HEAD -- next.config.ts`
> If an `images` block already exists in `next.config.ts`, reconcile instead
> of duplicating. Plan 007 also edits this file (headers) — both changes are
> additive and non-overlapping.

## Status

- **Priority**: P3
- **Effort**: S
- **Risk**: LOW
- **Depends on**: none (coordinate textually with plan 007 if both run)
- **Category**: perf
- **Planned at**: commit `2e5e7d9`, 2026-07-14

## Why this matters

The blog cover images are heavy photographic-style PNGs — `public/blog/edge-rendering-control-planes.png` is 2.29 MB, `cloud-systems-observability.png` 2.08 MB, all four are 1.7–2.3 MB — served through `next/image`, which by default optimizes to WebP only. Enabling AVIF typically cuts another 20–40% off transfer for this kind of imagery, and the blog index shows several covers at once. One config line; browsers without AVIF support automatically fall back to WebP.

## Current state

`next.config.ts` — full content at planning (plan 007 may have added `headers()` by the time you run; that coexists fine):

```ts
import type { NextConfig } from "next";
import { createMDX } from "fumadocs-mdx/next";

const nextConfig: NextConfig = {
  reactStrictMode: true,
};

const withMDX = createMDX();

export default withMDX(nextConfig);
```

Image consumers verified during audit: `src/app/blog/page.tsx:20`, `src/components/blog/PostCard.tsx:17`, `src/components/sections/About.tsx:42` — all use `next/image` with proper `sizes`/`fill`/`priority`. No raw `<img>` tags for these assets.

## Commands you will need

| Purpose   | Command                    | Expected on success |
|-----------|----------------------------|---------------------|
| Typecheck | `pnpm exec tsc --noEmit`   | exit 0              |
| Build     | `pnpm build`               | exit 0              |
| Prod serve| `pnpm build && pnpm start` | serves :3000        |

## Scope

**In scope**:
- `next.config.ts` (add `images.formats`)

**Out of scope** (do NOT touch):
- Re-encoding/resizing the source PNGs in `public/blog/` (worthwhile someday, different task).
- Any component change — the `next/image` usage is already correct.

## Git workflow

- Work on `main`, conventional commit: `perf: enable AVIF for optimized images`
- Do NOT push unless instructed.

## Steps

### Step 1: Add the images block

Add to the `nextConfig` object:

```ts
images: {
  formats: ["image/avif", "image/webp"],
},
```

**Verify**: `pnpm exec tsc --noEmit` → exit 0.

### Step 2: Verify AVIF is actually served

```
pnpm build && (pnpm start &) && sleep 3
curl -s -o /dev/null -w "%{content_type}\n" \
  -H "Accept: image/avif,image/webp,image/*" \
  "http://localhost:3000/_next/image?url=%2Fblog%2Fwebgl-interface-performance.png&w=828&q=75"
```

**Verify**: prints `image/avif`. Then repeat with `-H "Accept: image/webp,image/*"` → `image/webp` (fallback intact). Kill the server.

## Test plan

Step 2 is the behavioral test. Optionally note in your report the byte size of the AVIF vs WebP response (`-w "%{size_download}"`) to quantify the win.

## Done criteria

- [ ] AVIF Accept header → `image/avif` response from `/_next/image` (prod build)
- [ ] WebP-only Accept header → `image/webp` (fallback works)
- [ ] `pnpm exec tsc --noEmit`, `pnpm build` exit 0
- [ ] Only `next.config.ts` modified (`git status`)
- [ ] `plans/README.md` status row updated

## STOP conditions

Stop and report back (do not improvise) if:

- The `/_next/image` endpoint 404s or errors on the prod build (image optimization may be disabled in this deployment mode — report what `pnpm start` serves).
- First-request AVIF encoding is pathologically slow (>10s) on the largest PNG — still fine in hosted environments with caching, but report the observation.

## Maintenance notes

- On Vercel, optimized-image transformations are metered — AVIF adds one more variant per (image, width). Irrelevant at this site's scale; worth knowing if the blog grows large.
- The real follow-up win (deferred): re-export the 2 MB source PNGs at sane dimensions — optimization cost and LCP both improve at the source.
