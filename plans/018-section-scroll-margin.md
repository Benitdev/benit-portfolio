# Plan 018: Fix fixed-nav covering section headings on in-page anchors

> **Executor instructions**: Follow this plan step by step. Run every
> verification command and confirm the expected result before moving to the
> next step. If anything in the "STOP conditions" section occurs, stop and
> report — do not improvise. When done, update the status row for this plan
> in `plans/README.md` — unless a reviewer dispatched you and told you they
> maintain the index.
>
> **Drift check (run first)**: `git diff --stat 2df84c6..HEAD -- src/app/globals.css src/components/ui/Nav.tsx src/data/portfolio.ts`
> If `scroll-margin` or `scroll-padding` already exists in `globals.css`, STOP
> and report (work may already be done).

## Status

- **Priority**: P1
- **Effort**: S
- **Risk**: LOW
- **Depends on**: none
- **Category**: bug (UI/UX)
- **Planned at**: commit `2df84c6`, 2026-07-14

## Why this matters

The portfolio nav is `fixed` (`Nav.tsx:48` — `fixed inset-x-0 top-0 z-50`, bar `h-14` plus outer `py-3`/`py-4`). Every primary CTA and nav link is a hash jump (`#projects`, `#about`, `#stack`, `#approach`, `#blog-preview`, `#contact`). There is **zero** `scroll-margin` / `scroll-padding` in `src/` (verified by repo-wide grep). Browser scroll aligns the section top to the viewport top, so the fixed chrome covers the section heading and the first ~72–96px of content. That is the single most frequent navigation friction on a one-page portfolio.

## Current state

- `src/components/ui/Nav.tsx:48-54` — fixed header, `h-14` nav shell, padding on header.
- Section ids (must remain): `home`, `projects`, `about`, `stack`, `approach`, `experience`, `blog-preview`, `contact` under `src/components/sections/*`.
- `src/app/globals.css` — has `.section-shell` (`@apply relative px-5 py-24 …`) but no scroll offset utilities.
- Design system: dark + amber; do not restyle sections, only offset.

## Commands you will need

| Purpose   | Command                  | Expected on success |
|-----------|--------------------------|---------------------|
| Typecheck | `pnpm exec tsc --noEmit` | exit 0              |
| Lint      | `pnpm lint`              | exit 0              |
| Build     | `pnpm build`             | exit 0              |

## Scope

**In scope**:
- `src/app/globals.css` only (add scroll offset rules)

**Out of scope**:
- Changing nav height, sticky strategy, or Lenis/smooth-scroll libraries.
- Blog routes (Fumadocs has its own chrome).

## Git workflow

- Commit: `fix: offset section anchors under fixed portfolio nav`
- Do NOT push unless instructed.

## Steps

### Step 1: Add scroll padding on html + scroll-margin on sections

In `src/app/globals.css`, after the existing `html { … }` block (around lines 28–33), ensure:

```css
html {
  background: #0a0a0b;
  scroll-behavior: smooth;
  scroll-padding-top: 5.5rem; /* fixed nav + breathing room (~88px) */
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
}
```

(Merge into the existing `html` rule — do not duplicate the selector.)

Also add a section rule near `.section-shell`:

```css
/* Keep in-page anchors clear of the fixed nav chrome */
.section-shell,
section[id] {
  scroll-margin-top: 5.5rem;
}
```

`#home` is a section without `section-shell` on Hero — the `section[id]` selector covers it. If 5.5rem feels tight on mobile after visual check, bump to `6rem` only; do not invent per-breakpoint complexity unless the visual check fails.

**Verify**: `grep -n "scroll-padding-top\|scroll-margin-top" src/app/globals.css` → ≥2 matches.

### Step 2: Manual anchor check

With `pnpm dev`, click nav “Work” / “About” / “Toolkit” and hero primary CTA. Heading text must sit **fully below** the nav bar, not under it.

**Verify**: visual pass on desktop + ≤767px width.

### Step 3: Gate

**Verify**: `pnpm lint` → 0; `pnpm build` → 0 (CSS-only; tsc optional).

## Test plan

No automated runner for layout. Done criteria = grep + manual anchor clicks.

## Done criteria

- [ ] `html` has `scroll-padding-top`
- [ ] Sections with `id` have effective scroll-margin ≥ nav height
- [ ] Clicking `#projects` does not hide the Projects heading under the nav
- [ ] Only `globals.css` changed; `plans/README.md` status → DONE

## STOP conditions

- Nav is no longer fixed — re-measure and report instead of adding large margins.
- Another scroll library reappears — report (conflicts with deliberate native scroll).

## Maintenance notes

- If nav height changes, update the `5.5rem` token in both places (or extract a CSS variable `--nav-offset`).
