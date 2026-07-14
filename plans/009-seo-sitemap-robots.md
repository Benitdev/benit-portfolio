# Plan 009: Complete the SEO surface — sitemap.ts, robots.ts, metadataBase (+ optional JSON-LD)

> **Executor instructions**: Follow this plan step by step. Run every
> verification command and confirm the expected result before moving to the
> next step. If anything in the "STOP conditions" section occurs, stop and
> report — do not improvise. When done, update the status row for this plan
> in `plans/README.md` — unless a reviewer dispatched you and told you they
> maintain the index.
>
> **Drift check (run first)**: `git diff --stat 2e5e7d9..HEAD -- src/app/ .env.example`
> If `src/app/sitemap.ts` or `src/app/robots.ts` already exist, STOP — the
> work landed elsewhere.

## Status

- **Priority**: P3
- **Effort**: S
- **Risk**: LOW
- **Depends on**: plans/003-repo-guardrails-ci-env.md (documents `NEXT_PUBLIC_SITE_URL`, which this plan consumes)
- **Category**: direction
- **Planned at**: commit `2e5e7d9`, 2026-07-14

## Why this matters

This is a portfolio — its entire purpose is being found. The repo already deliberately built 80% of the discoverability surface: an RSS route (`src/app/rss.xml/route.ts`), a web manifest (`src/app/manifest.ts`), a dynamic icon (`src/app/icon.tsx`), OpenGraph metadata on the root layout and per blog post. The missing 20% is the cheapest part: in the App Router, a sitemap and robots policy are one small file each, and `metadataBase` is one line that upgrades all existing relative OG URLs to absolute (required for correct link previews). This was a direction finding, not a defect — scope it as completing an evidently-intended surface, nothing more.

## Current state

- `src/app/` contains: `api/`, `blog/`, `globals.css`, `icon.tsx`, `layout.tsx`, `manifest.ts`, `page.tsx`, `rss.xml/`. **No `sitemap.ts`, no `robots.ts`.**
- `src/app/layout.tsx:11-34` exports `metadata: Metadata` with `title`, `description`, `keywords`, `openGraph`, `manifest` — but **no `metadataBase`**.
- The canonical-origin convention already exists — `src/app/rss.xml/route.ts:15`:

```ts
const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";
```

Match this exact pattern (same env var, same fallback) everywhere in this plan.

- Blog post metas come from `src/lib/blog.ts`: `getAllPostMetas(): BlogPostMeta[]` where `BlogPostMeta` has `slug: string` and `publishedAt: string` (ISO-parseable date string). The blog list page is `/blog`, posts are `/blog/<slug>`.
- The site has exactly these indexable routes: `/`, `/blog`, `/blog/<slug>` (4 posts currently). The single-page portfolio sections are anchors on `/`, not routes.

## Commands you will need

| Purpose   | Command                    | Expected on success |
|-----------|----------------------------|---------------------|
| Typecheck | `pnpm exec tsc --noEmit`   | exit 0              |
| Lint      | `pnpm lint`                | exit 0              |
| Build     | `pnpm build`               | exit 0              |
| Dev       | `pnpm dev`                 | serves :3000        |

## Scope

**In scope**:
- `src/app/sitemap.ts` (create)
- `src/app/robots.ts` (create)
- `src/app/layout.tsx` (add `metadataBase` — one property; optionally the JSON-LD block, Step 4)

**Out of scope** (do NOT touch):
- `src/app/rss.xml/route.ts` — already correct.
- Per-post OG image generation, keywords tuning, copy changes.
- Any component or styling change.

## Git workflow

- Work on `main`, conventional commit: `feat: add sitemap, robots, and metadataBase`
- Do NOT push unless instructed.

## Steps

### Step 1: Create `src/app/sitemap.ts`

```ts
import type { MetadataRoute } from "next";
import { getAllPostMetas } from "@/lib/blog";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";

export default function sitemap(): MetadataRoute.Sitemap {
  const posts = getAllPostMetas().map((post) => ({
    url: `${siteUrl}/blog/${post.slug}`,
    lastModified: new Date(post.publishedAt),
  }));

  return [
    { url: siteUrl, changeFrequency: "monthly", priority: 1 },
    { url: `${siteUrl}/blog`, changeFrequency: "weekly", priority: 0.8 },
    ...posts,
  ];
}
```

**Verify**: `pnpm exec tsc --noEmit` → exit 0. Then `pnpm dev` and `curl -s http://localhost:3000/sitemap.xml | grep -c "<url>"` → `6` (home + blog + 4 posts).

### Step 2: Create `src/app/robots.ts`

```ts
import type { MetadataRoute } from "next";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [{ userAgent: "*", allow: "/", disallow: ["/api/"] }],
    sitemap: `${siteUrl}/sitemap.xml`,
  };
}
```

**Verify**: `curl -s http://localhost:3000/robots.txt` → contains `Allow: /`, `Disallow: /api/`, and the sitemap URL.

### Step 3: Add `metadataBase` to the root layout

In `src/app/layout.tsx`, add as the first property of the `metadata` object:

```ts
metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000"),
```

**Verify**: `pnpm build` → exit 0 AND the build output no longer prints Next's "metadataBase is not set" warning (grep the build log if unsure).

### Step 4 (optional — do it, but flag it clearly in your report as the optional part): JSON-LD Person schema

In `src/app/layout.tsx`, inside `<body>`, add a JSON-LD script describing the site owner using ONLY facts already present in the file's metadata (name "Phan Van Thien", job title from the description, no invented URLs or social profiles):

```tsx
<script
  type="application/ld+json"
  dangerouslySetInnerHTML={{
    __html: JSON.stringify({
      "@context": "https://schema.org",
      "@type": "Person",
      name: "Phan Van Thien",
      jobTitle: "Frontend & Full-stack Software Engineer",
      url: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
    }),
  }}
/>
```

(`dangerouslySetInnerHTML` over a `JSON.stringify` of static literals is safe — no user input flows in. Do not add fields you cannot source from the repo.)

**Verify**: `curl -s http://localhost:3000 | grep -c "application/ld+json"` → `1`.

### Step 5: Full gate

**Verify**: `pnpm exec tsc --noEmit`, `pnpm lint`, `pnpm build` all exit 0.

## Test plan

No test runner applies (by documented decision). Behavioral gate: the three curl checks above plus, post-deploy (outside this plan), Google Search Console fetch of `/sitemap.xml` — mention that handoff step in your report.

## Done criteria

- [ ] `curl -s localhost:3000/sitemap.xml` lists 6 URLs (grows with future posts)
- [ ] `curl -s localhost:3000/robots.txt` shows allow-all, disallow `/api/`, sitemap link
- [ ] `metadataBase` set; build has no metadataBase warning
- [ ] `pnpm exec tsc --noEmit`, `pnpm lint`, `pnpm build` all exit 0
- [ ] Only the three in-scope files modified (`git status`)
- [ ] `plans/README.md` status row updated

## STOP conditions

Stop and report back (do not improvise) if:

- `sitemap.ts`/`robots.ts` already exist (drift check).
- `getAllPostMetas` has changed signature or `BlogPostMeta` lost `slug`/`publishedAt`.
- You are tempted to add social-profile URLs or an image to the JSON-LD — those facts aren't in the repo; report the gap instead of inventing them.

## Maintenance notes

- New blog posts appear in the sitemap automatically (it derives from the content layer). New top-level ROUTES must be added to `sitemap.ts` by hand — note for whoever adds one.
- If per-post OG images are ever generated (`next/og`), `metadataBase` from this plan is what makes their relative URLs resolve.
- Reviewer: confirm `NEXT_PUBLIC_SITE_URL` is actually set in the production environment — all three files fall back to localhost silently (same tradeoff the RSS route already made).
