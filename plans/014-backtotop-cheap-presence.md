# Plan 014: Make BackToTop presence animation cheap and reduce-aware

> **Executor instructions**: Follow this plan step by step. Run every
> verification command and confirm the expected result before moving to the
> next step. If anything in the "STOP conditions" section occurs, stop and
> report — do not improvise. When done, update the status row for this plan
> in `plans/README.md` — unless a reviewer dispatched you and told you they
> maintain the index.
>
> **Drift check (run first)**: `git diff --stat 2df84c6..HEAD -- src/components/ui/BackToTop.tsx`
> If plan 013 already edited this file, merge with its reduce-aware scroll
> change rather than overwriting.

## Status

- **Priority**: P1
- **Effort**: S
- **Risk**: LOW
- **Depends on**: plans/013-reduced-motion-gaps.md (soft — both edit BackToTop; do 013 first if both run)
- **Category**: perf
- **Planned at**: commit `2df84c6`, 2026-07-14

## Why this matters

`BackToTop` enter/exit animates `filter: blur(6px) → blur(0px)` on every show/hide after scrollY > 640. Filter animation forces off-main-thread paint and is on the motion-ui anti-pattern list (safe props = transform + opacity only). Combined with scale + y, the button is the heaviest chrome animation on an otherwise restrained site. Under reduced motion it still blurs in/out because `initial`/`exit` ignore `reduce`.

## Current state

`src/components/ui/BackToTop.tsx:20-36` (full relevant block):

```tsx
<AnimatePresence>
  {visible ? (
    <motion.button
      type="button"
      aria-label="Back to top"
      initial={{ opacity: 0, y: 20, scale: 0.85, filter: "blur(6px)" }}
      animate={{ opacity: 1, y: 0, scale: 1, filter: "blur(0px)" }}
      exit={{ opacity: 0, y: 20, scale: 0.85, filter: "blur(6px)" }}
      whileHover={reduce ? undefined : { y: -4, scale: 1.06 }}
      whileTap={reduce ? undefined : { scale: 0.94 }}
      transition={springSnappy}
      onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
      ...
```

`springSnappy` lives in `src/lib/motion.ts:3`. Keep using it for hover/tap; presence can use a short tween.

## Commands you will need

| Purpose   | Command                    | Expected on success |
|-----------|----------------------------|---------------------|
| Typecheck | `pnpm exec tsc --noEmit`   | exit 0              |
| Lint      | `pnpm lint`                | exit 0              |
| Build     | `pnpm build`               | exit 0              |

## Scope

**In scope**:
- `src/components/ui/BackToTop.tsx` only

**Out of scope**:
- Changing visibility threshold (640) or button styling.
- Replacing spring tokens globally.

## Git workflow

- Commit: `perf: drop filter blur from BackToTop presence animation`
- Do NOT push unless instructed.

## Steps

### Step 1: Rewrite presence props

Replace the `AnimatePresence` / button motion props with:

```tsx
<AnimatePresence mode="wait">
  {visible ? (
    <motion.button
      type="button"
      aria-label="Back to top"
      initial={reduce ? false : { opacity: 0, y: 12, scale: 0.94 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={reduce ? undefined : { opacity: 0, y: 12, scale: 0.94 }}
      whileHover={reduce ? undefined : { y: -4, scale: 1.06 }}
      whileTap={reduce ? undefined : { scale: 0.94 }}
      transition={reduce ? { duration: 0 } : springSnappy}
      onClick={() =>
        window.scrollTo({ top: 0, behavior: reduce ? "auto" : "smooth" })
      }
      className="..." // unchanged
    >
```

Rules:
- **No `filter` key** anywhere in this file after the change.
- Keep `aria-label`, classes, and scroll listener logic.

**Verify**: `grep -c filter src/components/ui/BackToTop.tsx` → `0`; `grep -c 'mode="wait"' src/components/ui/BackToTop.tsx` → `1`.

### Step 2: Gate

**Verify**: `pnpm exec tsc --noEmit`, `pnpm lint`, `pnpm build` all exit 0.

## Test plan

Manual: scroll past hero until button appears — fade/slide only, no blur haze. Toggle reduce motion — button appears/disappears instantly.

## Done criteria

- [ ] No `filter` animation on BackToTop
- [ ] Enter/exit respect `reduce`
- [ ] `AnimatePresence mode="wait"`
- [ ] Typecheck/lint/build green
- [ ] `plans/README.md` → DONE

## STOP conditions

- File no longer uses Motion (rewritten to CSS) — report instead of reintroducing Motion.
- Plan 013 not applied and you would clobber a concurrent edit — re-read file and merge.

## Maintenance notes

- Prefer opacity + small Y for chrome; never reintroduce filter/blur on fixed UI chrome.
