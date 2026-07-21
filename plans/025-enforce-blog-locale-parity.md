# Plan 025: Fail fast when English and Vietnamese blog slugs drift

> **Executor instructions**: Follow this plan step by step. Run every
> verification command and confirm the expected result before moving to the
> next step. If anything in the "STOP conditions" section occurs, stop and
> report — do not improvise. When done, update this plan's status row in
> `plans/README.md` unless a reviewer says they maintain the index.
>
> **Drift check (run first)**:
> `git diff --stat 2df84c6..HEAD -- source.config.ts src/lib/source.ts src/lib/blog.ts src/lib/blogParity.ts src/lib/blogParity.test.ts src/components/blog/BlogLanguageSwitcher.tsx src/app/blog src/content/blog src/content/blog-vi`
> The Vietnamese collection and routes are currently uncommitted. Preserve
> them and compare Current state carefully; never reset the working tree.

## Status

- **Priority**: P1
- **Effort**: S
- **Risk**: LOW
- **Depends on**: none (execute before adding more translated posts)
- **Category**: bug prevention (correctness / content integrity)
- **Planned at**: commit `2df84c6`, 2026-07-19

## Why this matters

The language switcher and article metadata always emit both EN and VI URLs for
the current slug. The two Fumadocs collections are maintained independently,
so a missing translation currently builds successfully and leaves a language
link plus `hreflang` pointing to a 404. A small pure parity assertion should
make this authoring mistake fail in tests and during production build.

## Current state

- `source.config.ts:13-23` defines independent `blogPosts` and `blogPostsVi`
  collections under `src/content/blog` and `src/content/blog-vi`.
- `src/lib/source.ts` exposes independent `blog` and `blogVi` loaders.
- `src/lib/blog.ts:30-42` selects a loader by locale and derives route slugs
  from `page.slugs[0]`.
- `src/components/blog/BlogLanguageSwitcher.tsx:21-35` renders both links
  unconditionally.
- Both article metadata functions unconditionally advertise both language URLs.
- Current content is aligned: four EN and four VI files with identical route
  slugs. Titles, descriptions, tags, and reading-time strings are intentionally
  translated and must **not** be compared for equality.
- Vitest discovers `src/**/*.test.ts` in a Node environment. Follow
  `src/app/api/contact/route.test.ts` for assertion style.

The intended policy for this portfolio is strict publication parity: an
article must not ship until both locale files exist under the same route slug.

## Commands you will need

| Purpose | Command | Expected on success |
|---|---|---|
| Focused tests | `pnpm test -- src/lib/blogParity.test.ts` | all parity tests pass |
| Typecheck | `pnpm exec tsc --noEmit` | exit 0 |
| Lint | `pnpm lint` | exit 0 |
| Full tests | `pnpm test` | all tests pass |
| Build | `pnpm build` | exit 0; 4 EN + 4 VI article pages |

## Scope

**In scope**:

- `src/lib/blogParity.ts` (create)
- `src/lib/blogParity.test.ts` (create)
- `src/lib/blog.ts`

**Out of scope**:

- Editing existing MDX article prose or frontmatter.
- Changing URL paths, language-switcher design, metadata shape, sitemap, or RSS.
- Comparing translated title, description, tags, headings, or reading time.
- Adding draft/translation-status workflow or partial-translation support.
- Adding dependencies.

## Git workflow

- Suggested branch: `codex/025-blog-locale-parity`
- Suggested commit: `test: enforce bilingual blog slug parity`
- Do not push or open a PR unless instructed.

## Steps

### Step 1: Add a pure parity contract with unit tests

Create `src/lib/blogParity.ts` with a small exported assertion. It should accept
two readonly slug arrays, normalize them as sets, and throw an `Error` when:

- a slug exists in English but not Vietnamese;
- a slug exists in Vietnamese but not English; or
- either input contains a duplicate slug.

The error message must identify the collection direction and list only the
affected slugs in stable sorted order. It must not include full MDX content.
Use a domain-specific name such as `assertBlogLocaleParity`.

Create `src/lib/blogParity.test.ts` covering:

1. same slugs in different ordering -> does not throw;
2. missing Vietnamese slug -> throws and names it;
3. missing English slug -> throws and names it;
4. drift in both directions -> reports both sets;
5. duplicate slug -> throws deterministically;
6. an empty-string slug in either collection -> throws clearly;
7. empty/empty -> does not throw.

**Verify**: focused test command -> all pure helper tests pass.

### Step 2: Assert the live Fumadocs collections at module initialization

In `src/lib/blog.ts`, derive route slugs directly from `blog.getPages()` and
`blogVi.getPages()`, then invoke the pure assertion once at module load. Do not
call `getAllPostMetas()` from the assertion if doing so creates initialization
cycles. Keep the existing public helper signatures unchanged.

Target shape:

```ts
const englishSlugs = blog.getPages().map((page) => page.slugs[0] ?? "");
const vietnameseSlugs = blogVi.getPages().map((page) => page.slugs[0] ?? "");
assertBlogLocaleParity(englishSlugs, vietnameseSlugs);
```

Treat an empty route slug as an invalid duplicate/missing value and produce a
clear failure; do not silently filter it out.

This module is imported by homepage post selection, blog pages, sitemap, and
RSS, so production build will evaluate the invariant without adding a custom
build plugin.

**Verify**:

- `pnpm exec tsc --noEmit` -> exit 0.
- `pnpm test` -> all tests pass.
- `pnpm build` -> exit 0 and still emits four pages per locale.

### Step 3: Prove the guard fails on drift without keeping content edits

Temporarily rename one VI MDX file outside the collection or invoke the helper
in a one-off test with the live slug arrays minus one item. Confirm the focused
test/build fails with the missing slug named. Restore the file immediately and
confirm `git status --short src/content` is identical to its pre-step state.

Do not commit any MDX rename or generated `.source` artifact.

## Test plan

- Pure unit tests exercise set comparison independently of Fumadocs.
- The existing real collections are evaluated by `pnpm build`.
- Negative drift proof confirms the build-time import path actually runs.
- No snapshot of article content is needed.

## Done criteria

- [ ] A pure, deterministic EN/VI slug assertion exists with seven test cases.
- [ ] Current four EN and four VI article slugs pass the assertion.
- [ ] Removing either locale counterpart makes tests or build fail clearly.
- [ ] Existing blog helper APIs and route URLs are unchanged.
- [ ] No MDX content or generated `.source` file is modified.
- [ ] `pnpm exec tsc --noEmit`, `pnpm lint`, `pnpm test`, and `pnpm build` pass.
- [ ] No files outside Scope are modified, apart from `plans/README.md` status.

## STOP conditions

- Product policy has changed to allow publishing one locale before the other.
  That requires a translation-status model and conditional links, not this plan.
- Importing the generated Fumadocs collections in `blog.ts` no longer occurs at
  build time; report the observed build behavior before adding custom tooling.
- Existing content is already mismatched when the drift check runs.
- The implementation would require changing generated `.source` files.

## Maintenance notes

- Add both locale files in the same change whenever a new post is published.
- Keep route slugs language-neutral and identical; translated titles belong in
  frontmatter and headings, not in route identity.
- If partial translations become a product requirement, replace this strict
  invariant with explicit translation status and make language links/hreflang
  conditional.
