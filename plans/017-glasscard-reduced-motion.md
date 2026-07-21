# Plan 017: Skip GlassCard pointer spotlight under reduced motion

> **Executor instructions**: Follow this plan step by step. Run every
> verification command and confirm the expected result before moving to the
> next step. If anything in the "STOP conditions" section occurs, stop and
> report — do not improvise. When done, update the status row for this plan
> in `plans/README.md` — unless a reviewer dispatched you and told you they
> maintain the index.
>
> **Drift check (run first)**: `git diff --stat 2df84c6..HEAD -- src/components/ui/GlassCard.tsx src/app/globals.css`

## Status

- **Priority**: P3
- **Effort**: S
- **Risk**: LOW
- **Depends on**: none
- **Category**: bug (a11y polish)
- **Planned at**: commit `2df84c6`, 2026-07-14

## Why this matters

`GlassCard` tracks the pointer on every move to drive a CSS spotlight (`--mx` / `--my`). That is continuous reactive motion. Users who prefer reduced motion still get a chasing highlight on blog cards and contact panels. Cheap to gate; aligns with Hero which already skips pointer parallax when `reduce` is true.

## Current state

`src/components/ui/GlassCard.tsx`:

```tsx
const handlePointer = (event: PointerEvent<HTMLDivElement>) => {
  const target = event.currentTarget;
  const rect = target.getBoundingClientRect();
  target.style.setProperty("--mx", `${event.clientX - rect.left}px`);
  target.style.setProperty("--my", `${event.clientY - rect.top}px`);
};

export function GlassCard({ className, children, interactive = true, ...props }: GlassCardProps) {
  return (
    <div
      onPointerMove={interactive ? handlePointer : undefined}
      className={cn(
        "spotlight-card glass-panel relative overflow-hidden rounded-2xl transition duration-500",
        ...
```

Spotlight CSS lives under `.spotlight-card` in `globals.css` (hover `::before` opacity). Do not redesign the effect — only gate input.

## Commands you will need

| Purpose   | Command                    | Expected on success |
|-----------|----------------------------|---------------------|
| Typecheck | `pnpm exec tsc --noEmit`   | exit 0              |
| Lint      | `pnpm lint`                | exit 0              |
| Build     | `pnpm build`               | exit 0              |

## Scope

**In scope**: `src/components/ui/GlassCard.tsx` only  
**Out of scope**: redesigning glass/spotlight visuals; `globals.css` edits unless required for a static fallback.

## Git workflow

- Commit: `fix: disable GlassCard pointer spotlight under reduced motion`
- Do NOT push unless instructed.

## Steps

### Step 1: Gate pointer handler

```tsx
"use client";

import type { PointerEvent } from "react";
import { useReducedMotion } from "motion/react";
import { cn } from "@/lib/utils";
// ... types unchanged

const handlePointer = (event: PointerEvent<HTMLDivElement>) => { /* unchanged */ };

export function GlassCard({ className, children, interactive = true, ...props }: GlassCardProps) {
  const reduce = useReducedMotion();
  const trackPointer = interactive && !reduce;

  return (
    <div
      onPointerMove={trackPointer ? handlePointer : undefined}
      className={cn(
        "spotlight-card glass-panel relative overflow-hidden rounded-2xl transition duration-500",
        interactive && "hover:border-white/[0.14]",
        className,
      )}
      {...props}
    >
      <div className="relative h-full">{children}</div>
    </div>
  );
}
```

Card stays `"use client"` (already is). Border hover may remain (color transition is near-instant under the global reduced-motion CSS).

**Verify**: `pnpm exec tsc --noEmit` → 0; `grep -n useReducedMotion src/components/ui/GlassCard.tsx` → ≥1.

### Step 2: Gate

**Verify**: `pnpm lint`, `pnpm build` exit 0.

## Test plan

With reduce motion off: hover blog cards — spotlight follows. With reduce on: no CSS var thrashing on pointer move (optional: DevTools event listener count).

## Done criteria

- [ ] Pointer tracking disabled when `useReducedMotion()` is true
- [ ] `interactive={false}` still never tracks
- [ ] Gate green; `plans/README.md` → DONE

## STOP conditions

- GlassCard converted to a server component — cannot use the hook; then use `matchMedia('(prefers-reduced-motion: reduce)')` in the pointer handler once, or leave a note.

## Maintenance notes

- Any new pointer-reactive UI should follow Hero/GlassCard: check reduce first.
