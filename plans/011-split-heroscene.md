# Plan 011: Split the 1,161-line HeroScene.tsx into focused modules (behavior-preserving)

> **Executor instructions**: Follow this plan step by step. Run every
> verification command and confirm the expected result before moving to the
> next step. If anything in the "STOP conditions" section occurs, stop and
> report — do not improvise. When done, update the status row for this plan
> in `plans/README.md` — unless a reviewer dispatched you and told you they
> maintain the index.
>
> **Drift check (run first)**: `git diff --stat 2e5e7d9..HEAD -- src/components/three/`
> `HeroScene.tsx` is uncommitted WIP at planning time. Before starting,
> confirm the hero WIP has been COMMITTED — refactoring uncommitted work
> destroys the user's ability to diff their own changes. If
> `git status --short src/components/three/` is not clean, STOP.

## Status

- **Priority**: P3
- **Effort**: M
- **Risk**: LOW (pure moves) — but MED consequence if done sloppily: the scene is the site's centerpiece and has no automated coverage
- **Depends on**: plans/001-remove-dead-hero-code-and-assets.md (removes sibling files first) + the hero WIP being committed
- **Category**: tech-debt
- **Planned at**: commit `2e5e7d9`, 2026-07-14

## Why this matters

`src/components/three/HeroScene.tsx` is 1,161 lines — roughly ten components (Monitor, ScreenContent, Keyboard, Desk, PcFan, MeshVent, PcTower, Chair, RoomShell, DeskLamp, CeilingLamp, DeskDetails, DeveloperRoom, CameraRig) plus a canvas-texture drawing subsystem, in one file. The repo owner's style rules cap files at ~800 lines. Every future hero tweak — and this file changes often; it is the active WIP surface — means navigating a monolith. The split is mechanical: these components communicate only via props and module constants, so extraction is move-only.

## Current state

`src/components/three/HeroScene.tsx` structure (line numbers at planning; they WILL shift — cluster by symbol name, which is stable):

| Lines | Symbol(s) | Notes |
|---|---|---|
| 11–40 | `PointerState` type, color constants (`GOLD`, `GOLD_HOT`, `INK`, …), `mat` presets | shared by everything |
| 42–189 | `CODE_PRIMARY`, `CODE_SECONDARY`, `CodeSurface` type, `CODE_SURFACE`, `drawCodeSurface`, `createCodeTexture` | canvas-texture subsystem |
| 191–252 | `ScreenContent` | consumes the subsystem |
| 254–369 | `Monitor` | |
| 371–451 | `Keyboard` | |
| 453–490 | `Desk` | renders `<Keyboard />` |
| 492–605 | `FAN_MAT`, `PcFan`, `MeshVent` | |
| 607–749 | `PcTower` | renders `PcFan`, `MeshVent` |
| 751–811 | `Chair` | |
| 813–869 | `RoomShell` | |
| 871–967 | `DeskLamp`, `CeilingLamp` | |
| 969–998 | `DeskDetails` | |
| 1000–1043 | `DeveloperRoom` | composes everything + `HumanDeveloper` |
| 1045–1100 | `CAMERA_*` constants, `CameraRig` | |
| 1102–1161 | `HeroScene` (the only current export) | lights + rig + room + sparkles + fog |

Only `HeroScene` is imported externally (by `HeroCanvas.tsx:9`). Everything else is file-private today. The file carries load-bearing comments (perf rationale on materials, shadow sizes, texture scaling) — **move comments with their code, verbatim**.

## Commands you will need

| Purpose   | Command                    | Expected on success |
|-----------|----------------------------|---------------------|
| Typecheck | `pnpm exec tsc --noEmit`   | exit 0              |
| Lint      | `pnpm lint`                | exit 0              |
| Build     | `pnpm build`               | exit 0              |
| Dev       | `pnpm dev`                 | serves :3000        |

## Scope

**In scope**:
- `src/components/three/HeroScene.tsx` (shrinks to composition + lights + pointer tracking)
- `src/components/three/hero/` (new directory, files below)

**Out of scope** (do NOT touch):
- ANY behavior change: no renamed props, no retuned constants, no "improvements" to materials/lights/animation, no added memoization. Move-only.
- `HeroCanvas.tsx`, `HumanDeveloper.tsx`, `Hero.tsx` — the external contract (`import { HeroScene } from "@/components/three/HeroScene"`) must not change.

## Git workflow

- Work on `main` AFTER the hero WIP commit exists. Commit message: `refactor: split HeroScene into hero/ modules`
- Do NOT push unless instructed.

## Steps

Target layout (one file per cohesive cluster; each takes its cluster verbatim):

```
src/components/three/hero/
  palette.ts        ← colors + `mat` presets + PointerState type
  codeSurface.ts    ← CODE_* constants, drawCodeSurface, createCodeTexture, CodeSurface type
  ScreenContent.tsx
  Monitor.tsx
  Keyboard.tsx
  Desk.tsx          ← Desk + DeskDetails
  PcTower.tsx       ← FAN_MAT, PcFan, MeshVent, PcTower
  Chair.tsx
  RoomShell.tsx
  Lamps.tsx         ← DeskLamp + CeilingLamp
  DeveloperRoom.tsx
  CameraRig.tsx     ← CAMERA_* constants + CameraRig
```

### Step 1: Extract leaf modules (`palette.ts`, `codeSurface.ts`)

Create the two non-component modules; export what downstream files need (colors, `mat`, `PointerState`, `drawCodeSurface`, `createCodeTexture`, `CodeSurface`, `CODE_PRIMARY`, `CODE_SECONDARY`, `CODE_SURFACE`). In `HeroScene.tsx`, delete the moved code and import from the new modules.

**Verify**: `pnpm exec tsc --noEmit` → exit 0.

### Step 2: Extract components bottom-up

Order: `ScreenContent` → `Monitor` → `Keyboard` → `Desk` → `PcTower` → `Chair` → `RoomShell` → `Lamps` → `CameraRig` → `DeveloperRoom`. After EACH extraction the codebase must compile — run the typecheck each time. Each component keeps its exact JSX, hooks, and comments; add only the imports it needs (`palette`, drei/fiber/three, sibling hero components). Component files need the `"use client"` directive (they use hooks — match how `HumanDeveloper.tsx` declares it).

**Verify** (after each move): `pnpm exec tsc --noEmit` → exit 0.

### Step 3: Shrink HeroScene.tsx to the composition

`HeroScene.tsx` retains: the `"use client"` directive, lights, `<CameraRig>`, the scaled group with `<DeveloperRoom>`, `<Sparkles>`, `<fog>`, and the pointer-tracking effect — importing everything else from `./hero/*`. The exported symbol stays `export function HeroScene()`.

**Verify**: `wc -l src/components/three/HeroScene.tsx` → under 250; `wc -l src/components/three/hero/*.ts*` → every file under 400.

### Step 4: Full gate + move-only diff check

**Verify**: `pnpm exec tsc --noEmit`, `pnpm lint`, `pnpm build` all exit 0. Then `pnpm dev` → the hero renders identically: dark room, two monitors with animated typing code, PC tower with amber glow, chair, human figure, camera intro dolly + pointer parallax. Review `git diff --color-moved=dimmed-zebra` — no changed numeric literal, color string, or prop value; every removed line reappears added elsewhere (imports/directives excepted).

## Test plan

No automated coverage exists for the scene (by documented decision). The regression gate is Step 4's move-only diff review plus the visual identity check. Do not add tests.

## Done criteria

- [ ] `src/components/three/hero/` exists with the 12 files above
- [ ] `HeroScene.tsx` < 250 lines; no hero file > 400 lines
- [ ] External import `@/components/three/HeroScene` unchanged (grep `HeroCanvas.tsx`)
- [ ] Diff is move-only (no literal/value changes)
- [ ] `pnpm exec tsc --noEmit`, `pnpm lint`, `pnpm build` all exit 0
- [ ] `plans/README.md` status row updated

## STOP conditions

Stop and report back (do not improvise) if:

- `git status --short src/components/three/` is not clean at start (uncommitted hero WIP — see drift check).
- A symbol from the cluster table is missing or renamed in the live file — re-derive clusters only when unambiguous; otherwise report.
- You feel the need to change any behavior "while you're in there" — exactly what this plan forbids.

## Maintenance notes

- Future hero additions get their own file in `hero/`.
- Reviewer: read the PR with `git diff --color-moved=dimmed-zebra` — anything not dimmed as a pure move deserves scrutiny.
- Deferred deliberately: any perf or visual change (the perf audit found the current setup healthy).
