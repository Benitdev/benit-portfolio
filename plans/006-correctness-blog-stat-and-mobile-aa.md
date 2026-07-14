# Plan 006: Fix the blog `NaN` average-read stat and the mobile hero anti-aliasing dead-end

> **Executor instructions**: Follow this plan step by step. Run every
> verification command and confirm the expected result before moving to the
> next step. If anything in the "STOP conditions" section occurs, stop and
> report — do not improvise. When done, update the status row for this plan
> in `plans/README.md` — unless a reviewer dispatched you and told you they
> maintain the index.
>
> **Drift check (run first)**: `git diff --stat 2e5e7d9..HEAD -- src/app/blog/page.tsx src/components/three/HeroCanvas.tsx`
> Note: `HeroCanvas.tsx` has uncommitted WIP changes at planning time, so also
> compare the "Current state" excerpts below against the live file; on a
> mismatch, STOP.

## Status

- **Priority**: P2
- **Effort**: S
- **Risk**: LOW
- **Depends on**: none
- **Category**: bug
- **Planned at**: commit `2e5e7d9`, 2026-07-14

## Why this matters

Two small, verified latent bugs:

1. **Blog header stat renders `NaNm`** the moment any post omits `readingTime` — a field the content schema explicitly marks optional (`source.config.ts:9`: `readingTime: z.string().optional()`) and that `src/lib/blog.ts:22` defaults to `""`. `Number.parseInt("", 10)` is `NaN` and poisons the whole sum; an empty post list divides by zero. All four current posts happen to set the field, so this works today by luck.
2. **Mobile hero gets no anti-aliasing at all.** The intent in `HeroCanvas.tsx` is: desktop uses the post-processing composer for AA (`antialias: false` on the base pass), mobile/degraded uses MSAA. But `isSmallViewport` initializes to `false` and is corrected only in a post-mount effect — after the WebGL context has already been created with `antialias: false`. WebGL context attributes are immutable after creation, so on phones the composer is off AND MSAA is off: visibly aliased 3D edges.

## Current state

**Bug 1** — `src/app/blog/page.tsx:86-92`:

```tsx
export default function BlogPage() {
  const posts = getAllPostMetas();
  const tags = getAllTags();
  const [featured] = posts;
  const averageRead = Math.round(
    posts.reduce((total, post) => total + Number.parseInt(post.readingTime, 10), 0) / posts.length,
  );
```

`averageRead` is rendered further down the same file as a stat (find usage with `grep -n averageRead src/app/blog/page.tsx`). `BlogPostMeta.readingTime` is `string` (possibly `""`) — see `src/lib/blog.ts:9,22`.

**Bug 2** — `src/components/three/HeroCanvas.tsx`:

```tsx
// :14
const SMALL_VIEWPORT_QUERY = "(max-width: 767px)";
// :21
const [isSmallViewport, setIsSmallViewport] = useState(false);
// :36-42 — corrects the value only AFTER mount
useEffect(() => {
  const query = window.matchMedia(SMALL_VIEWPORT_QUERY);
  const update = () => setIsSmallViewport(query.matches);
  update();
  query.addEventListener("change", update);
  return () => query.removeEventListener("change", update);
}, []);
// :45
const postEnabled = !degraded && !isSmallViewport;
// :58 — context attribute, fixed at creation
antialias: !postEnabled,
```

Important context: `HeroCanvas` is only ever loaded via `next/dynamic` with `ssr: false` (from `src/components/sections/Hero.tsx`), so `window` exists at first render of this component — a lazy `useState` initializer may safely touch `window.matchMedia`.

## Commands you will need

| Purpose   | Command                    | Expected on success |
|-----------|----------------------------|---------------------|
| Typecheck | `pnpm exec tsc --noEmit`   | exit 0              |
| Lint      | `pnpm lint`                | exit 0              |
| Build     | `pnpm build`               | exit 0              |
| Dev       | `pnpm dev`                 | serves :3000        |

## Scope

**In scope**:
- `src/app/blog/page.tsx` (the `averageRead` computation only)
- `src/components/three/HeroCanvas.tsx` (the `isSmallViewport` initialization only)

**Out of scope** (do NOT touch):
- `src/lib/blog.ts`, `source.config.ts` — the optional schema is a valid authoring decision; the consumer must be robust to it, not the other way round.
- `HeroScene.tsx`, post-processing configuration, DPR logic — plan 011 and the existing tuned perf setup own those.
- Blog visual design — the stat's rendering markup stays as-is.

## Git workflow

- Work on `main`, conventional commit: `fix: guard blog average-read stat and mobile hero antialiasing`
- Do NOT push unless instructed.

## Steps

### Step 1: Guard the average-read computation

In `src/app/blog/page.tsx`, replace the `averageRead` computation with one that (a) parses each `readingTime`, (b) keeps only finite results, (c) averages over the kept count, (d) yields `0` when nothing is parseable:

```tsx
const readingMinutes = posts
  .map((post) => Number.parseInt(post.readingTime, 10))
  .filter((minutes) => Number.isFinite(minutes));
const averageRead = readingMinutes.length
  ? Math.round(readingMinutes.reduce((total, minutes) => total + minutes, 0) / readingMinutes.length)
  : 0;
```

Keep naming/style consistent with the file (camelCase consts, no helper extraction needed at this size).

**Verify**: `pnpm exec tsc --noEmit` → exit 0. Then `pnpm dev` and `curl -s http://localhost:3000/blog | grep -c "NaN"` → `0`, and the read-time stat shows the same number as before the change (all four posts have `readingTime`, so the average must be unchanged).

### Step 2: Initialize `isSmallViewport` at first render

In `HeroCanvas.tsx`, change the state initialization to a lazy initializer so the value is correct BEFORE the Canvas creates the GL context:

```tsx
const [isSmallViewport, setIsSmallViewport] = useState(
  () => typeof window !== "undefined" && window.matchMedia(SMALL_VIEWPORT_QUERY).matches,
);
```

Keep the existing effect (`:36-42`) unchanged — it still handles viewport changes after mount. Add a one-line comment on the known residual limitation: crossing the 767px boundary after mount cannot retroactively change the already-created context's `antialias` attribute (acceptable; the composer/DPR paths still adapt).

**Verify**: `pnpm exec tsc --noEmit` → exit 0.

### Step 3: Full gate + behavioral check

**Verify**: `pnpm lint` → exit 0; `pnpm build` → exit 0. Then `pnpm dev`, open http://localhost:3000 with devtools mobile emulation (≤767px wide), hard-reload, and run in the console:

```js
const gl = document.querySelector("canvas").getContext("webgl2");
gl.getContextAttributes().antialias
```

Expected: `true` in the mobile-emulated viewport (was `false` before this fix). In a desktop-width window after hard-reload: `false` (composer provides AA there — unchanged).

## Test plan

No test runner for UI code exists (by documented decision). Verification is Step 1's curl grep, Step 3's `getContextAttributes()` check, and the three-command gate. Even if plan 005's vitest exists, do NOT add UI tests — its scope is the contact route only.

## Done criteria

- [ ] `curl -s http://localhost:3000/blog | grep -c "NaN"` → 0 (dev server)
- [ ] Average-read stat value unchanged for the current four posts
- [ ] `gl.getContextAttributes().antialias` → `true` on a ≤767px first paint
- [ ] `pnpm exec tsc --noEmit`, `pnpm lint`, `pnpm build` all exit 0
- [ ] Only the two in-scope files modified (`git status`)
- [ ] `plans/README.md` status row updated

## STOP conditions

Stop and report back (do not improvise) if:

- Either "Current state" excerpt no longer matches the live file (the hero WIP is active; `HeroCanvas.tsx` may evolve).
- The `averageRead` variable no longer exists in `blog/page.tsx` (blog page refactored since planning).
- Enabling base MSAA on mobile visibly tanks FPS in your manual check (unlikely — mobile already runs reduced DPR and no post) — report rather than silently reverting.

## Maintenance notes

- If the hero's quality tiers are ever reworked (e.g. a `quality` prop), fold the antialias decision into that tier selection at context-creation time — it can never be a reactive value.
- If the blog derives reading time from word count instead of frontmatter someday, delete the guard's `filter` only when the field becomes non-optional in `source.config.ts`.
- Reviewer: the lazy initializer is safe only because this component is `ssr: false`; if anyone ever imports `HeroCanvas` statically, the `typeof window` guard prevents a crash but the first-paint value regresses to `false`.
