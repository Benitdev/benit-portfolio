# Plan 001: Remove dead 3D hero components, orphaned model assets, and fix the stale CLAUDE.md hero description

> **Executor instructions**: Follow this plan step by step. Run every
> verification command and confirm the expected result before moving to the
> next step. If anything in the "STOP conditions" section occurs, stop and
> report — do not improvise. When done, update the status row for this plan
> in `plans/README.md` — unless a reviewer dispatched you and told you they
> maintain the index.
>
> **Drift check (run first)**: `git diff --stat 2e5e7d9..HEAD -- src/components/three/ CLAUDE.md public/models/`
> IMPORTANT: this plan was written against an **uncommitted working tree** —
> the files it deletes are staged or untracked, not committed. The drift check
> above only catches new commits. Additionally verify the "Current state"
> facts below (file existence, zero importers) before proceeding; on a
> mismatch, treat it as a STOP condition.
>
> **This plan must run in the user's actual working tree, NOT an isolated
> worktree** — the files it removes are uncommitted and exist only here.

## Status

- **Priority**: P1
- **Effort**: S
- **Risk**: LOW
- **Depends on**: none — and it must land BEFORE the current WIP is committed
- **Category**: tech-debt
- **Planned at**: commit `2e5e7d9`, 2026-07-14

## Why this matters

The hero went through three iterations (particle field → robot model → realistic model → human model). Only the last one ships. The working tree currently has ~677 lines of unreferenced component code and ~2.8 MB of unreferenced binary assets **staged or untracked, about to be committed**. Git never forgets binary blobs — once committed, the 1.8 MB `developer.glb` and 460 KB `RobotExpressive.glb` bloat every future clone permanently. The window to keep them out of history closes at the next commit. Separately, `CLAUDE.md` still tells agents the hero is a GLSL particle field and to "keep it", which would cause a future agent to protect dead code and misunderstand the live hero.

## Current state

The live hero render path (verified 2026-07-14):
`src/components/sections/Hero.tsx` → dynamic import of `src/components/three/HeroCanvas.tsx` (ssr: false) → renders `HeroScene` (`HeroCanvas.tsx:9,89`) → `HeroScene.tsx:9` imports **only** `HumanDeveloper`:

```tsx
// src/components/three/HeroScene.tsx:9
import { HumanDeveloper } from "@/components/three/HumanDeveloper";
```

`HumanDeveloper.tsx:17` loads `/models/human-developer/ManLongSleeves.glb` — this component and asset directory are LIVE and must be kept.

Dead files (each verified to have zero importers via grep across `src/`):

| File | Size / lines | Git status |
|------|--------------|-----------|
| `src/components/three/RobotDeveloper.tsx` | 148 lines | staged (A) |
| `src/components/three/RealisticDeveloper.tsx` | 386 lines | untracked |
| `src/components/three/ParticleField.tsx` | 143 lines | committed |
| `public/models/robot-expressive/` (GLB + README) | ~460 KB | staged (A) |
| `public/models/realistic-developer/` (GLB + README) | ~1.8 MB | untracked |
| `seat.png` (repo root) | 540 KB | untracked |

Stale doc — `CLAUDE.md`, "Composition & conventions" section, currently reads:

```
- WebGL hero is a hand-written GLSL particle field (`src/components/three/ParticleField.tsx`) loaded via dynamic import with `ssr: false`; it has reduced-motion and mobile fallbacks (the deliberate "senior Three.js" signal — keep it).
```

## Commands you will need

| Purpose   | Command                    | Expected on success |
|-----------|----------------------------|---------------------|
| Typecheck | `pnpm exec tsc --noEmit`   | exit 0, no errors   |
| Lint      | `pnpm lint`                | exit 0              |
| Build     | `pnpm build`               | exit 0              |

(There is no test runner in this repo — do not invent one. These three commands are the documented verification gate.)

## Scope

**In scope** (the only files you may modify/delete):
- `src/components/three/RobotDeveloper.tsx` (delete)
- `src/components/three/RealisticDeveloper.tsx` (delete)
- `src/components/three/ParticleField.tsx` (delete)
- `public/models/robot-expressive/` (delete directory)
- `public/models/realistic-developer/` (delete directory)
- `seat.png` at repo root (delete)
- `CLAUDE.md` (edit one bullet)

**Out of scope** (do NOT touch):
- `src/components/three/HumanDeveloper.tsx` and `public/models/human-developer/` — the LIVE model.
- `src/components/three/HeroScene.tsx` and `HeroCanvas.tsx` — live; a separate plan (011) restructures HeroScene.
- Any git history rewriting. If a binary already exists in a past commit, leave it; this plan only prevents NEW blobs from entering history.

## Git workflow

- The repo works directly on `main` with conventional-commit messages (e.g. `feat: add the blog system`). The dead files are part of an uncommitted WIP owned by the user — **do not commit anything in this plan yourself**; make the deletions/edits and leave the tree for the user to commit together with their hero WIP. If you were explicitly instructed to commit, use: `chore: remove dead hero iterations and orphaned assets`.

## Steps

### Step 1: Re-verify the dead files have zero importers

```
grep -rn "RobotDeveloper\|RealisticDeveloper\|ParticleField" src/ --include="*.ts" --include="*.tsx"
```

**Verify**: matches appear ONLY inside the three files being deleted themselves. If any other file references them → STOP.

### Step 2: Delete the dead components and assets

```
rm src/components/three/RobotDeveloper.tsx
rm src/components/three/RealisticDeveloper.tsx
rm src/components/three/ParticleField.tsx
rm -r public/models/robot-expressive
rm -r public/models/realistic-developer
rm seat.png
git rm --cached -r public/models/robot-expressive 2>/dev/null; git rm --cached src/components/three/RobotDeveloper.tsx 2>/dev/null
```

(The `git rm --cached` calls unstage the staged-but-deleted entries; they may report "did not match" if already unstaged — that is fine.)

**Verify**: `git status --short` shows no `public/models/robot-expressive`, `public/models/realistic-developer`, or `seat.png` entries as added/untracked, and `ls public/models/` prints only `human-developer`.

### Step 3: Fix the CLAUDE.md hero bullet

Replace the ParticleField bullet quoted in "Current state" with:

```
- WebGL hero is a hand-built Three.js "developer room" scene: `src/components/sections/Hero.tsx` dynamically imports `src/components/three/HeroCanvas.tsx` (`ssr: false`), which renders `HeroScene.tsx` (room, desk, monitors with animated canvas-texture code screens) and the `HumanDeveloper` GLTF model (`public/models/human-developer/ManLongSleeves.glb`). It has reduced-motion and mobile fallbacks, an IntersectionObserver frameloop pause, and FPS-adaptive DPR/post-processing (the deliberate "senior Three.js" signal — keep it).
```

**Verify**: `grep -c "ParticleField" CLAUDE.md` → `0`

### Step 4: Full verification gate

**Verify**: `pnpm exec tsc --noEmit` → exit 0; `pnpm lint` → exit 0; `pnpm build` → exit 0.

## Test plan

No test runner exists in this repo. Verification is the three-command gate above plus Step 1's grep. Optionally run `pnpm dev` and load http://localhost:3000 — the hero (dark room, desk, human figure at dual monitors) must render unchanged.

## Done criteria

- [ ] The six dead paths listed in Scope no longer exist on disk
- [ ] `grep -rn "RobotDeveloper\|RealisticDeveloper\|ParticleField" src/` → no matches
- [ ] `grep -c "ParticleField" CLAUDE.md` → 0
- [ ] `pnpm exec tsc --noEmit`, `pnpm lint`, `pnpm build` all exit 0
- [ ] `public/models/human-developer/` and `HumanDeveloper.tsx` untouched (`git status`)
- [ ] `plans/README.md` status row updated

## STOP conditions

Stop and report back (do not improvise) if:

- Step 1's grep finds a reference to any of the three components outside their own files — the hero composition has changed since planning.
- `HeroScene.tsx` no longer imports `HumanDeveloper` — the user may have switched models again; deleting the "dead" ones could destroy the new live one.
- The user has committed the WIP since planning and any of these binaries are already in history — deletion still helps, but flag that history now contains the blobs so the user can decide about a rewrite.
- `pnpm build` fails after deletion for any reason.

## Maintenance notes

- If the user later wants to revisit the robot/realistic model iterations, they exist in this conversation's history and in their original sources (three.js examples / asset store) — the READMEs in the deleted dirs credited the sources.
- Reviewer should scrutinize: that `ManLongSleeves.glb` still loads (network tab, one GLB request) and no 404s for model files.
- Follow-up deferred: splitting the 1,161-line `HeroScene.tsx` is plan 011.
