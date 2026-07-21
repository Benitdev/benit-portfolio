# Plan 013: Close reduced-motion gaps (Contact, BackToTop scroll, Nav)

> **Executor instructions**: Follow this plan step by step. Run every
> verification command and confirm the expected result before moving to the
> next step. If anything in the "STOP conditions" section occurs, stop and
> report — do not improvise. When done, update the status row for this plan
> in `plans/README.md` — unless a reviewer dispatched you and told you they
> maintain the index.
>
> **Drift check (run first)**: `git diff --stat 2df84c6..HEAD -- src/components/sections/Contact.tsx src/components/ui/BackToTop.tsx src/components/ui/Nav.tsx src/lib/motion.ts`
> If any in-scope file changed since this plan was written, compare the
> "Current state" excerpts against the live code before proceeding; on a
> mismatch, treat it as a STOP condition.

## Status

- **Priority**: P1
- **Effort**: S
- **Risk**: LOW
- **Depends on**: none
- **Category**: bug (a11y)
- **Planned at**: commit `2df84c6`, 2026-07-14

## Why this matters

Most portfolio motion already consults `useReducedMotion()`, but three surfaces still move when the user has asked for less motion:

1. Contact social cards always fade/slide in (no reduce branch).
2. Back-to-top uses `window.scrollTo({ behavior: "smooth" })`, which is **not** covered by the CSS `scroll-behavior: auto` rule in `globals.css`.
3. Nav mobile sheet uses `AnimatePresence` without an explicit `mode`, and the desktop `layoutId` indicator still springs under reduced motion.

CSS already nukes animation/transition durations under `prefers-reduced-motion` (`src/app/globals.css:292-300`), but **Motion/JS-driven** motion bypasses that. Closing these gaps makes the site WCAG 2.2-aligned for motion preference.

## Current state

`src/components/sections/Contact.tsx` (~147–152) — no `useReducedMotion`:

```tsx
{socials.map((social, index) => (
  <motion.a
    key={social.href}
    href={social.href}
    initial={{ opacity: 0, y: 16 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{ duration: 0.5, delay: index * 0.06 }}
```

`src/components/ui/BackToTop.tsx:31`:

```tsx
onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
```

`src/components/ui/Nav.tsx:100-105, 137-143`:

```tsx
{isActive ? (
  <motion.span
    layoutId="nav-indicator"
    ...
    transition={{ type: "spring", stiffness: 380, damping: 32 }}
  />
) : null}
...
<AnimatePresence>
  {open ? (
    <motion.div
      initial={{ opacity: 0, y: -8, scale: 0.98 }}
```

Repo convention (match this): `const reduce = useReducedMotion();` then `initial={reduce ? false : { ... }}` and `whileHover={reduce ? undefined : ...}` — see `ProjectCard.tsx:32-38` and `Hero.tsx:29,84-85`.

## Commands you will need

| Purpose   | Command                    | Expected on success |
|-----------|----------------------------|---------------------|
| Typecheck | `pnpm exec tsc --noEmit`   | exit 0              |
| Lint      | `pnpm lint`                | exit 0              |
| Build     | `pnpm build`               | exit 0              |

## Scope

**In scope**:
- `src/components/sections/Contact.tsx`
- `src/components/ui/BackToTop.tsx`
- `src/components/ui/Nav.tsx`

**Out of scope**:
- Rewriting all fade-up call sites to a shared helper (plan 015).
- Dropping `filter: blur` on BackToTop enter (plan 014).
- `src/lib/motion.ts` token redesign (plan 015).
- Hero WebGL reduced-motion (already handled in `HeroScene` / `CameraRig` / `HumanDeveloper`).

## Git workflow

- Work on `main` (repo convention). Commit: `fix: respect reduced-motion on contact, nav, and back-to-top`
- Do NOT push unless instructed.

## Steps

### Step 1: Contact social cards

In `Contact.tsx`:

1. Import `useReducedMotion` from `motion/react` (file already imports `motion`).
2. `const reduce = useReducedMotion();` next to other hooks.
3. Change each social `motion.a` to:

```tsx
initial={reduce ? false : { opacity: 0, y: 16 }}
whileInView={{ opacity: 1, y: 0 }}
viewport={{ once: true }}
transition={{ duration: reduce ? 0 : 0.5, delay: reduce ? 0 : index * 0.06 }}
```

**Verify**: `pnpm exec tsc --noEmit` → exit 0. `grep -n "useReducedMotion" src/components/sections/Contact.tsx` → ≥1.

### Step 2: Back-to-top scroll behavior

In `BackToTop.tsx`, change the click handler to:

```tsx
onClick={() =>
  window.scrollTo({ top: 0, behavior: reduce ? "auto" : "smooth" })
}
```

(`reduce` is already defined in this file.)

**Verify**: `grep -n "behavior: reduce" src/components/ui/BackToTop.tsx` → 1 match (or equivalent ternary).

### Step 3: Nav AnimatePresence mode + layoutId under reduce

In `Nav.tsx`:

1. Import `useReducedMotion` from `motion/react`.
2. `const reduce = useReducedMotion();` inside `Nav`.
3. Change `<AnimatePresence>` to `<AnimatePresence mode="wait">`.
4. For the mobile sheet `motion.div`, when `reduce` is true use instant presence:

```tsx
initial={reduce ? false : { opacity: 0, y: -8, scale: 0.98 }}
animate={{ opacity: 1, y: 0, scale: 1 }}
exit={reduce ? undefined : { opacity: 0, y: -8, scale: 0.98 }}
transition={{ duration: reduce ? 0 : 0.22 }}
```

5. For the desktop indicator, only use `layoutId` when motion is allowed:

```tsx
{isActive ? (
  <motion.span
    layoutId={reduce ? undefined : "nav-indicator"}
    className="absolute inset-x-3 bottom-0 h-px bg-accent shadow-[0_0_10px_rgba(227,168,87,0.75)] lg:inset-x-4"
    transition={reduce ? { duration: 0 } : { type: "spring", stiffness: 380, damping: 32 }}
  />
) : null}
```

**Verify**: `pnpm exec tsc --noEmit` → exit 0; `grep -n 'mode="wait"' src/components/ui/Nav.tsx` → ≥1.

### Step 4: Full gate

**Verify**: `pnpm lint` → 0; `pnpm build` → 0.

Manual (dev): enable OS “Reduce motion”, reload `/`, scroll to Contact — social cards appear without slide; open mobile nav — no bounce; click Back to top — jumps without smooth scroll.

## Test plan

No UI test runner by design. Gate = typecheck/lint/build + the manual reduced-motion checklist above. Do not invent Playwright for this plan.

## Done criteria

- [ ] Contact socials honor `useReducedMotion`
- [ ] BackToTop uses `behavior: "auto"` when reduce is true
- [ ] Nav `AnimatePresence` has `mode="wait"`; layoutId disabled when reduce
- [ ] `pnpm exec tsc --noEmit`, `pnpm lint`, `pnpm build` exit 0
- [ ] Only the three in-scope files modified
- [ ] `plans/README.md` status row → DONE

## STOP conditions

- Contact form body (not socials) already uses a different motion system that would conflict — report.
- Nav was refactored to a non-`layoutId` indicator — skip step 3.5, note in report.

## Maintenance notes

- Any new `whileInView` list must take the same `initial={reduce ? false : …}` shape (or wait for plan 015’s helper).
- Reviewer: grep `behavior: \"smooth\"` and bare `AnimatePresence>` after this lands — should be zero remaining on portfolio UI (blog may differ).
