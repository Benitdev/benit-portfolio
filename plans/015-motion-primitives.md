# Plan 015: Centralize scroll-reveal and viewport motion primitives

> **Executor instructions**: Follow this plan step by step. Run every
> verification command and confirm the expected result before moving to the
> next step. If anything in the "STOP conditions" section occurs, stop and
> report — do not improvise. When done, update the status row for this plan
> in `plans/README.md` — unless a reviewer dispatched you and told you they
> maintain the index.
>
> **Drift check (run first)**: `git diff --stat 2df84c6..HEAD -- src/lib/motion.ts src/components/`
> Prefer running **after** plans 013–014 so reduce-aware call sites are already fixed.

## Status

- **Priority**: P2
- **Effort**: M
- **Risk**: LOW
- **Depends on**: plans/013-reduced-motion-gaps.md (recommended)
- **Category**: tech-debt
- **Planned at**: commit `2df84c6`, 2026-07-14

## Why this matters

The site has a shared token file (`src/lib/motion.ts`) for **variant-based** reveals (`fadeUpItem`, `staggerContainer`, `lineGrow`), but many lists reimplement the same fade-up with **inline** `whileInView` and slightly different numbers:

| File | y | duration | delay formula | margin |
|------|---|----------|---------------|--------|
| `ProjectCard.tsx` | 24 | 0.7 | `index * 0.06` | -70px |
| `BlogCard.tsx` | 24 | 0.65 | `index * 0.07` | -70px |
| `Experience.tsx` | 24 | 0.6 | `index * 0.07` | -80px |
| `Contact.tsx` socials | 16 | 0.5 | `index * 0.06` | (default) |

That drift makes the portfolio feel uneven and forces every future component to re-solve reduced motion. Central primitives + one viewport preset restore a single motion language without changing the visual identity (still dark/amber, still restrained).

## Current state

`src/lib/motion.ts` (full file today):

```ts
export const easeOut = [0.16, 1, 0.3, 1] as const;
export const springSnappy = { type: "spring" as const, stiffness: 380, damping: 32 };
export const springSoft = { type: "spring" as const, stiffness: 120, damping: 22, mass: 0.8 };
export const fadeUpItem = { hidden: { opacity: 0, y: 22 }, visible: { ... } };
export const staggerContainer = { hidden: {}, visible: { transition: { staggerChildren: 0.09, delayChildren: 0.04 } } };
export const lineGrow = { hidden: { scaleX: 0, opacity: 0 }, visible: { ... } };
```

No viewport helper, no reduce-aware factory. Package is `motion` (`motion/react`) — do not introduce `framer-motion`.

## Commands you will need

| Purpose   | Command                    | Expected on success |
|-----------|----------------------------|---------------------|
| Typecheck | `pnpm exec tsc --noEmit`   | exit 0              |
| Lint      | `pnpm lint`                | exit 0              |
| Build     | `pnpm build`               | exit 0              |

## Scope

**In scope**:
- `src/lib/motion.ts` — add primitives
- Migrate these call sites to the new helpers (only):
  - `src/components/ui/ProjectCard.tsx`
  - `src/components/blog/BlogCard.tsx`
  - `src/components/sections/Experience.tsx` (article root only; keep timeline scroll progress)
  - `src/components/sections/Contact.tsx` (social list only)
  - `src/components/sections/About.tsx` (focus list items only)

**Out of scope**:
- Hero load sequence / pointer spotlight (intentional one-off).
- ProofBand custom metric visuals.
- Experience scroll-linked line (`useScroll` / `useSpring`) — keep as-is.
- SectionHeading / staggerContainer paths — already tokenized.
- Blog Fumadocs chrome.

## Git workflow

- Commit: `refactor: centralize scroll-reveal motion primitives`
- Do NOT push unless instructed.

## Steps

### Step 1: Extend `src/lib/motion.ts`

Append (do not rename existing exports — other files depend on them):

```ts
/** Shared in-view trigger for section cards / lists */
export const viewportOnce = { once: true, margin: "-70px" as const };

/** Reduce-aware props for a simple fade-up reveal (use with motion.* + whileInView) */
export function fadeUpInView(
  reduce: boolean | null,
  options?: { index?: number; distance?: number; duration?: number; stagger?: number },
) {
  const index = options?.index ?? 0;
  const distance = options?.distance ?? 24;
  const duration = options?.duration ?? 0.65;
  const stagger = options?.stagger ?? 0.06;

  return {
    initial: reduce ? false : ({ opacity: 0, y: distance } as const),
    whileInView: { opacity: 1, y: 0 } as const,
    viewport: viewportOnce,
    transition: {
      duration: reduce ? 0 : duration,
      delay: reduce ? 0 : index * stagger,
      ease: easeOut,
    },
  };
}
```

Keep types simple enough that `tsc` passes without extra deps. If `initial: false | object` widens poorly, type as `any` only on `initial` with a one-line comment — prefer a proper union:

```ts
initial: (reduce ? false : { opacity: 0, y: distance }) as false | { opacity: number; y: number },
```

**Verify**: `pnpm exec tsc --noEmit` → exit 0.

### Step 2: Migrate call sites

For each in-scope file, replace the inline initial/whileInView/viewport/transition quartet with:

```tsx
const reduce = useReducedMotion();
// ...
<motion.article {...fadeUpInView(reduce, { index })} ...>
```

Preserve all non-motion props (className, children, keys). For About focus items, use `{ index, distance: 12 }` if the current motion is `x: -12` — **or** keep x-based motion only if you extend the helper with an optional `axis: "x" | "y"`; default keep y-only and change About to y for consistency (acceptable visual change: items rise instead of slide from left — document in report). Preferred: add optional `axis?: "x" | "y"` default `"y"`.

**Verify**: after each file, `pnpm exec tsc --noEmit` → exit 0.

### Step 3: Grep for stragglers in scope

```
grep -rn "whileInView={{ opacity: 1, y: 0 }}" src/components --include="*.tsx"
```

**Verify**: remaining matches are only out-of-scope files (ProofBand metrics, Footer if any, etc.). In-scope files must use `fadeUpInView`.

### Step 4: Full gate

**Verify**: `pnpm lint`, `pnpm build` exit 0. Visually scroll Projects / Experience / Contact / About — reveals still fire once; with reduce motion, no travel.

## Test plan

Typecheck/lint/build + manual scroll pass. Optional: if vitest is present, a pure unit test of `fadeUpInView(true)` returning `duration: 0` and `initial: false` is allowed in `src/lib/motion.test.ts` — not required.

## Done criteria

- [ ] `fadeUpInView` + `viewportOnce` exported from `motion.ts`
- [ ] Five call-site files migrated
- [ ] No behavior regression for non-reduce users (still fade-up once)
- [ ] Reduce users get zero travel / zero delay
- [ ] Gate green; `plans/README.md` → DONE

## STOP conditions

- Migrating a file would require changing its DOM structure — stop and report.
- `easeOut` import cycle or Motion type errors that need `// @ts-expect-error` — stop and report the error instead of silencing.

## Maintenance notes

- New cards/lists: always `...fadeUpInView(reduce, { index })`.
- Variant-based sections keep using `fadeUpItem` + `staggerContainer`.
- Reviewer: confirm stagger ≤ 0.1s still holds.
