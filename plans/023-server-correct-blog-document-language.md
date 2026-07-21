# Plan 023: Emit the correct document language for every localized blog route

> **Executor instructions**: Follow this plan step by step. Run every
> verification command and confirm the expected result before moving to the
> next step. If anything in the "STOP conditions" section occurs, stop and
> report — do not improvise. When done, update this plan's status row in
> `plans/README.md` unless a reviewer says they maintain the index.
>
> **Drift check (run first)**:
> `git diff --stat 2df84c6..HEAD -- src/app/layout.tsx src/app/page.tsx src/app/blog src/i18n/LanguageProvider.tsx src/components/blog/BlogLanguageSwitcher.tsx src/components/layout src/lib/siteMetadata.ts scripts/assert-static-document-lang.mjs package.json .github/workflows/ci.yml`
> The working tree already contained an uncommitted bilingual-blog redesign
> when this plan was written. Compare the excerpts below against the live code;
> do not discard or overwrite those changes.

## Status

- **Priority**: P1
- **Effort**: M
- **Risk**: MED
- **Depends on**: none
- **Category**: bug (correctness / SEO / accessibility)
- **Planned at**: commit `2df84c6`, 2026-07-19

## Why this matters

The Vietnamese blog is statically generated, but its HTML starts with
`<html lang="en">`. Client effects eventually change the DOM to Vietnamese,
which is too late for the original document consumed by crawlers, non-JS
clients, and assistive technology. The fix must preserve SSG for `/blog`,
`/blog/[slug]`, `/blog/vi`, and `/blog/vi/[slug]`; opting the whole app into
dynamic rendering just to inspect the pathname is not an acceptable trade-off.

## Current state

- `src/app/layout.tsx:41-66` is the only root layout and hard-codes:

  ```tsx
  <html lang="en" data-scroll-behavior="smooth">
    <body className={`${GeistSans.variable} ${GeistMono.variable} antialiased`}>
      {/* Person JSON-LD */}
      <LanguageProvider>
        <BackToTop />
        {children}
      </LanguageProvider>
    </body>
  </html>
  ```

- `src/i18n/LanguageProvider.tsx:73-78` changes
  `document.documentElement.lang` only in a client effect.
- `src/components/blog/BlogLanguageSwitcher.tsx:14-17` also synchronizes the
  portfolio locale in a client effect.
- A fresh `pnpm build` generated both `/blog/vi` and
  `/blog/vi/edge-rendering-control-planes` with `<html lang="en">`.
- `src/app/blog/layout.tsx` scopes `RootProvider` and `blog.css` to the blog.
- The current root exports shared metadata and viewport declarations. Preserve
  those values, Geist fonts, Person JSON-LD, `LanguageProvider`, and
  `BackToTop` in both root layouts.

Use **multiple root layouts through route groups** so language is known from
the filesystem while pages remain static. Next.js route groups do not change
URLs. Moving between different root layouts performs a full page navigation;
that is an accepted trade-off for the EN/VI blog switch and is preferable to
turning every route dynamic.

## Commands you will need

| Purpose | Command | Expected on success |
|---|---|---|
| Typecheck | `pnpm exec tsc --noEmit` | exit 0 |
| Lint | `pnpm lint` | exit 0 |
| Tests | `pnpm test` | all tests pass |
| Build | `pnpm build` | 19 pages; blog routes remain `○`/`●`, not `ƒ` |
| Lang regression | `pnpm test:static-lang` | exit 0; EN and VI assertions pass |

## Scope

**In scope**:

- `src/app/layout.tsx` (remove after extracting its shared document shell)
- `src/app/page.tsx` (move only)
- `src/app/blog/layout.tsx`, `src/app/blog/page.tsx`,
  `src/app/blog/[slug]/page.tsx` (move only)
- `src/app/blog/vi/page.tsx`, `src/app/blog/vi/[slug]/page.tsx` (move only)
- `src/app/blog/blog.css` (move only if needed for clean imports)
- `src/app/(default)/layout.tsx` (create)
- `src/app/(default)/page.tsx` (moved route)
- `src/app/(default)/blog/**` (moved English blog routes)
- `src/app/(vi-blog)/layout.tsx` (create)
- `src/app/(vi-blog)/blog/vi/**` (moved Vietnamese blog routes)
- `src/components/layout/RootDocument.tsx` (create)
- `src/lib/siteMetadata.ts` (create)
- `scripts/assert-static-document-lang.mjs` (create)
- `package.json`
- `.github/workflows/ci.yml`

**Out of scope**:

- Changing blog URL structure or adding `/en` to existing URLs.
- Cookie-based server locale negotiation for the client-toggled homepage.
- Rewriting dictionaries, blog copy, navigation design, or Fumadocs styling.
- Using `headers()`, `cookies()`, middleware/proxy pathname headers, or any
  other approach that changes the four blog pages from SSG to dynamic routes.
- Editing route handlers or metadata routes under `src/app/api`, `icon.tsx`,
  `manifest.ts`, `robots.ts`, `rss.xml`, or `sitemap.ts`.

## Git workflow

- Suggested branch: `codex/023-blog-document-language`
- Suggested commit: `fix: emit localized blog document language`
- Do not push or open a PR unless instructed.

## Steps

### Step 1: Extract the shared root document without changing behavior

Create `src/lib/siteMetadata.ts` containing the current `metadata` and
`viewport` values from `src/app/layout.tsx`. Create
`src/components/layout/RootDocument.tsx` with a required `lang: "en" | "vi"`
prop and `children`. It must render the current `<html>`, `<body>`, Geist font
variables, Person JSON-LD, `LanguageProvider`, and `BackToTop`, changing only
the hard-coded language to `lang={lang}`.

Do not introduce request APIs. Do not duplicate the Person schema or providers
between the two root layouts.

**Verify**: `pnpm exec tsc --noEmit` -> exit 0 before moving routes.

### Step 2: Split routes into default and Vietnamese root groups

Use `git mv` so history remains clear:

1. Move the homepage to `src/app/(default)/page.tsx`.
2. Move the English blog index, detail route, and blog layout under
   `src/app/(default)/blog/` while preserving the public `/blog` paths.
3. Move the Vietnamese index and detail route under
   `src/app/(vi-blog)/blog/vi/` while preserving `/blog/vi` paths.
4. Add an equivalent Fumadocs blog layout for the VI route group. Reuse one
   shared blog CSS file; do not duplicate its 235 lines.
5. Create `src/app/(default)/layout.tsx` exporting the shared metadata/viewport
   and rendering `<RootDocument lang="en">`.
6. Create `src/app/(vi-blog)/layout.tsx` exporting the same base
   metadata/viewport and rendering `<RootDocument lang="vi">`.
7. Remove the old top-level `src/app/layout.tsx` only after both route groups
   compile.

There must be no duplicate route ownership. `/blog/vi` belongs only to the
`(vi-blog)` group; `/`, `/blog`, and English details belong only to
`(default)`.

**Verify**:

- `pnpm exec tsc --noEmit` -> exit 0.
- `pnpm build` -> exit 0 and the four blog route families remain static/SSG.
- `find src/app -path '*blog*' -type f | sort` shows one owner per route.

### Step 3: Add a production-HTML regression check

Create `scripts/assert-static-document-lang.mjs` using only Node built-ins.
After a build, read these generated files:

- `.next/server/app/blog.html` -> expect `<html lang="en"`
- `.next/server/app/blog/edge-rendering-control-planes.html` -> expect EN
- `.next/server/app/blog/vi.html` -> expect `<html lang="vi"`
- `.next/server/app/blog/vi/edge-rendering-control-planes.html` -> expect VI

If Turbopack emits an equivalent URL-keyed path with a minor filename change,
locate it deterministically under `.next/server/app`; do not glob for an
arbitrary first HTML file. The script must print the failing path and expected
language, then exit non-zero on mismatch.

Add `"test:static-lang": "node scripts/assert-static-document-lang.mjs"` to
`package.json`. Add `pnpm test:static-lang` immediately after `pnpm build` in
`.github/workflows/ci.yml`.

**Verify**: `pnpm build && pnpm test:static-lang` -> exit 0 with four passing
language checks.

### Step 4: Verify client synchronization and route navigation

Manually verify:

1. Open `/blog/vi` with JavaScript disabled or inspect View Source: `lang="vi"`.
2. Open a VI detail page: `lang="vi"` before hydration and after hydration.
3. Switch VI -> EN and EN -> VI: destination is correct and final DOM language
   matches the route.
4. Open `/` and `/blog`: both remain `lang="en"` in initial HTML.

Run the full gate afterwards.

## Test plan

- Production artifact assertions for EN index, EN detail, VI index, VI detail.
- Existing unit tests stay green.
- Manual post-hydration language check ensures `LanguageProvider` and
  `BlogLanguageSwitcher` do not overwrite VI permanently.
- Build output must prove that blog pages remain static/SSG.

## Done criteria

- [ ] No top-level root layout hard-codes all routes to English.
- [ ] Initial production HTML for every `/blog/vi` route has `lang="vi"`.
- [ ] Initial production HTML for `/` and English blog routes has `lang="en"`.
- [ ] Blog routes remain statically generated.
- [ ] Shared fonts, providers, metadata, JSON-LD, and BackToTop appear once per document.
- [ ] `pnpm test:static-lang` runs in CI after build.
- [ ] `pnpm exec tsc --noEmit`, `pnpm lint`, `pnpm test`, and `pnpm build` pass.
- [ ] No files outside Scope are modified, apart from `plans/README.md` status.

## STOP conditions

- The route-group split causes any blog page to become dynamic (`ƒ`).
- Next reports duplicate routes or conflicting root layouts.
- The implementation requires request-time headers/cookies or changes public URLs.
- Sharing `blog.css` would require duplicating or broadly rewriting its rules.
- Existing uncommitted bilingual-blog work differs materially from Current state.

## Maintenance notes

- Any future locale with server-visible routes needs its own language-aware root
  group or a deliberate migration to `[locale]` URLs.
- Multiple root layouts intentionally cause a full document navigation between
  EN and VI blog trees. Reviewers should verify this remains acceptable.
- Homepage cookie-based SSR locale is explicitly deferred; this plan fixes
  explicit localized blog routes without sacrificing their static output.

