# Plan 016: Remove dead SmoothScroll stub from the tree

> **Executor instructions**: Follow this plan step by step. Run every
> verification command and confirm the expected result before moving to the
> next step. If anything in the "STOP conditions" section occurs, stop and
> report — do not improvise. When done, update the status row for this plan
> in `plans/README.md` — unless a reviewer dispatched you and told you they
> maintain the index.
>
> **Drift check (run first)**: `git diff --stat 2df84c6..HEAD -- src/components/ui/SmoothScroll.tsx src/app/layout.tsx`

## Status

- **Priority**: P2
- **Effort**: S
- **Risk**: LOW
- **Depends on**: none
- **Category**: tech-debt
- **Planned at**: commit `2df84c6`, 2026-07-14

## Why this matters

`SmoothScroll` is mounted in the root layout but returns `null`. The file’s own comment says Lenis was removed because its permanent rAF fought the hero WebGL canvas. Leaving a no-op component in the layout confuses future agents into “restoring” smooth scrolling (and reintroducing the FPS cost). Native scroll + CSS `scroll-behavior` (already reduced under prefers-reduced-motion) is the intentional design.

## Current state

`src/components/ui/SmoothScroll.tsx` (entire file):

```tsx
"use client";
/**
 * Native scroll is used site-wide. Lenis was removed — it ran a permanent
 * requestAnimationFrame loop that competed with the hero WebGL canvas.
 */
export function SmoothScroll() {
  return null;
}
```

`src/app/layout.tsx` imports and renders `<SmoothScroll />` inside `LanguageProvider`.

## Commands you will need

| Purpose   | Command                    | Expected on success |
|-----------|----------------------------|---------------------|
| Typecheck | `pnpm exec tsc --noEmit`   | exit 0              |
| Lint      | `pnpm lint`                | exit 0              |
| Build     | `pnpm build`               | exit 0              |

## Scope

**In scope**:
- Delete `src/components/ui/SmoothScroll.tsx`
- Edit `src/app/layout.tsx` (remove import + JSX)
- Optionally one sentence in `CLAUDE.md` if it still mentions SmoothScroll / Lenis (grep first)

**Out of scope**:
- Reintroducing Lenis or any smooth-scroll library.
- Changing `data-scroll-behavior="smooth"` on `<html>` (browser-native; already auto under reduced-motion CSS).

## Git workflow

- Commit: `chore: remove no-op SmoothScroll stub`
- Do NOT push unless instructed.

## Steps

### Step 1: Unmount

In `src/app/layout.tsx`, remove the `SmoothScroll` import and `<SmoothScroll />` line. Leave `BackToTop` as-is.

**Verify**: `grep -rn "SmoothScroll" src/` → no matches.

### Step 2: Delete the file

```
rm src/components/ui/SmoothScroll.tsx
```

**Verify**: file gone; `pnpm exec tsc --noEmit` → 0.

### Step 3: Docs

If `grep -n SmoothScroll\|Lenis CLAUDE.md README.md` hits, replace with: native scroll only; do not add Lenis (competes with hero WebGL rAF).

### Step 4: Gate

**Verify**: `pnpm lint`, `pnpm build` exit 0.

## Test plan

Smoke: load `/`, scroll with wheel/trackpad — native feel, no console errors.

## Done criteria

- [ ] `SmoothScroll.tsx` deleted; no importers
- [ ] Layout still mounts Nav children + BackToTop
- [ ] Gate green; `plans/README.md` → DONE

## STOP conditions

- Another file imports SmoothScroll for a real purpose — report (unexpected).

## Maintenance notes

- If someone proposes Lenis again: decline unless hero frameloop is paused and a budgeted scroll library is measured against WebGL FPS.
