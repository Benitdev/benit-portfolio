# Plan 019: Add skip-to-content link and a stable main focus target

> **Executor instructions**: Follow this plan step by step. Run every
> verification command and confirm the expected result before moving to the
> next step. If anything in the "STOP conditions" section occurs, stop and
> report — do not improvise. When done, update the status row for this plan
> in `plans/README.md` — unless a reviewer dispatched you and told you they
> maintain the index.
>
> **Drift check (run first)**: `git diff --stat 2df84c6..HEAD -- src/app/page.tsx src/app/layout.tsx src/components/`
> If a skip link already exists (`grep -rn "skip" src/ --include="*.tsx"`), STOP.

## Status

- **Priority**: P1
- **Effort**: S
- **Risk**: LOW
- **Depends on**: plans/018-section-scroll-margin.md (soft — skip target should clear the same nav offset)
- **Category**: bug (a11y / UI)
- **Planned at**: commit `2df84c6`, 2026-07-14

## Why this matters

Keyboard users land on a dense fixed nav (logo, 5 links, language switcher, contact, mobile menu) before any page content. There is no “Skip to content” control. WCAG 2.4.1 (Bypass Blocks) expects a way past repeated chrome. The homepage already wraps content in `<main>` (`page.tsx:18`) but `main` has no `id` and is not focusable, so a skip link cannot target it cleanly.

## Current state

`src/app/page.tsx`:

```tsx
return (
  <main className="relative min-h-screen bg-ink text-zinc-100">
    <div className="pointer-events-none fixed inset-0 z-0 page-mesh" />
    <Nav />
    <div className="relative z-10">
      <Hero />
      ...
```

- `Nav` is inside `main` (unusual but fine). Skip target should be the first content region after nav — preferably an id on a wrapper around sections, **or** move Nav outside main (larger change — avoid unless needed).
- Preferred minimal approach: keep structure; put `id="main-content"` + `tabIndex={-1}` on the `relative z-10` content wrapper (first focusable content block after chrome), and skip link as first focusable element in the page tree.

## Commands you will need

| Purpose   | Command                  | Expected on success |
|-----------|--------------------------|---------------------|
| Typecheck | `pnpm exec tsc --noEmit` | exit 0              |
| Lint      | `pnpm lint`              | exit 0              |
| Build     | `pnpm build`             | exit 0              |

## Scope

**In scope**:
- `src/app/page.tsx`
- Optionally a tiny presentational class in `src/app/globals.css` for the skip link (or pure Tailwind on the link)

**Out of scope**:
- Blog layout skip link (separate surface; may note as follow-up).
- Refactoring Nav out of `main` unless skip cannot work without it.

## Git workflow

- Commit: `feat: add skip-to-content for keyboard users`
- Do NOT push unless instructed.

## Steps

### Step 1: Content target

In `page.tsx`, on the content wrapper:

```tsx
<div id="main-content" tabIndex={-1} className="relative z-10 outline-none">
```

`tabIndex={-1}` allows programmatic/focus via skip without adding it to the tab order permanently.

### Step 2: Skip link as first child inside main (before Nav)

```tsx
<main className="relative min-h-screen bg-ink text-zinc-100">
  <a
    href="#main-content"
    className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-md focus:bg-accent focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-[#1a1206] focus:shadow-lg"
  >
    Skip to content
  </a>
  ...
```

If the project has no `sr-only` utility under Tailwind v4, use the standard pattern:

```css
/* globals.css — only if sr-only missing */
.sr-only {
  position: absolute;
  width: 1px;
  height: 1px;
  padding: 0;
  margin: -1px;
  overflow: hidden;
  clip: rect(0, 0, 0, 0);
  white-space: nowrap;
  border-width: 0;
}
```

Check first: `grep -r "sr-only" src node_modules/tailwindcss 2>/dev/null | head` — Tailwind v4 usually ships it.

Copy language: English string is fine for now (site chrome mixes EN default); do **not** expand i18n unless dictionaries already have a key — keep scope small. Optional: hardcode is OK; note in report.

**Verify**: `pnpm exec tsc --noEmit` → 0. Keyboard: Tab once on `/` → skip link visible; Enter → focus lands in content (Hero region), not stuck on nav.

### Step 3: Gate

**Verify**: `pnpm lint`, `pnpm build` exit 0.

## Test plan

Manual keyboard only (no e2e suite). Confirm skip link is invisible until focused.

## Done criteria

- [ ] Skip link is first focusable control on homepage
- [ ] `#main-content` exists and receives focus
- [ ] Gate green; `plans/README.md` → DONE

## STOP conditions

- Tailwind lacks `sr-only` and `focus:not-sr-only` — implement the CSS clip pattern instead of inventing a broken class.
- Moving Nav outside main seems required — report options before large structural change.

## Maintenance notes

- Mirror on blog layouts later if keyboard users report friction there.
