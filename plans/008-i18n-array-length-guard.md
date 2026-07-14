# Plan 008: Enforce the i18n index-zipping invariant (structural arrays ↔ dictionary arrays)

> **Executor instructions**: Follow this plan step by step. Run every
> verification command and confirm the expected result before moving to the
> next step. If anything in the "STOP conditions" section occurs, stop and
> report — do not improvise. When done, update the status row for this plan
> in `plans/README.md` — unless a reviewer dispatched you and told you they
> maintain the index.
>
> **Drift check (run first)**: `git diff --stat 2e5e7d9..HEAD -- src/data/portfolio.ts src/i18n/`
> Also re-verify each pair in the table below still exists (grep the component
> files); on a mismatch, STOP.

## Status

- **Priority**: P2
- **Effort**: M
- **Risk**: LOW
- **Depends on**: none
- **Category**: tech-debt (latent bug prevention)
- **Planned at**: commit `2e5e7d9`, 2026-07-14

## Why this matters

The portfolio's i18n architecture deliberately splits structural data (`src/data/portfolio.ts`: icons, hrefs, metric values) from prose (dictionaries in `src/i18n/dictionaries/`), and components zip the two **by array index**. CLAUDE.md documents the invariant ("keep both arrays in the same order and length") but nothing enforces it: `Dictionary = typeof en` + `satisfies Dictionary` catches missing keys, not array-length drift, and `tsconfig` does not set `noUncheckedIndexedAccess`, so `t.items[index]` is typed as always defined. If any pair drifts, `ProofBand`/`TechStack`/`SkillsSystems` throw at runtime (`undefined.title` — whole page crashes) while `Projects` renders silently blank cards. The failure lands on production visitors while the documented verification gate (`tsc`/`lint`/`build`) passes green — unless we make the build fail on drift, which is exactly what this plan does.

## Current state

The zip sites (verified at planning):

| Structural array (`src/data/portfolio.ts`) | Dictionary array | Zip site | Current length |
|---|---|---|---|
| `stats` (line 25) | `proof.stats` | `ProofBand.tsx:167-192` (`t.stats[index]`) | 3 |
| `projects` (line 49) | `projects.items` | `Projects.tsx:11` (`{ ...t.items[index], ...meta }`) | 4 |
| `toolkitGroups` (line 34) | `toolkit.groups` | `TechStack.tsx:37-38` | 3 |
| `principles` (line 72) | `approach.principles` | `SkillsSystems.tsx:49-50` | 3 |
| `profileSignals` (line 27) | `about.signalLabels` | `About.tsx:65` | 4 |
| `navLinks` (line 17) | `nav.links` | `Nav.tsx` | 5 |
| `socials` (line 74) | social labels (locate exact key) | `Contact.tsx:159` | 3 |

Verify each dictionary path with `grep -n "stats:\|items:\|groups:\|principles:\|signalLabels\|links:" src/i18n/dictionaries/en.ts` before hardcoding it — the dictionary-key column comes from audit notes; the `socials` label key especially must be confirmed from the code, not from this table.

Representative zip-site excerpt — `src/components/sections/Projects.tsx:8-12`:

```tsx
export function Projects() {
  const { dict } = useLanguage();
  const t = dict.projects;
  const items = projects.map((meta, index) => ({ ...t.items[index], ...meta }));
```

i18n architecture files: `src/i18n/types.ts` (`Dictionary = typeof en`), `src/i18n/config.ts` (locale list), `src/i18n/dictionaries/en.ts` (source of truth), `vi.ts` (`satisfies Dictionary`), `src/i18n/index.ts` (re-exports). There are exactly two locales.

**Chosen approach — build-time runtime assertion** (not type-level tuples): making the dictionary arrays tuples would require `as const`-ing prose objects and distorts `Dictionary` inference; `noUncheckedIndexedAccess` would force undefined-handling at dozens of call sites. Instead: a module that compares lengths for every (locale × pair) and **throws at module load**. Because the homepage is statically prerendered, `pnpm build` executes the module and a mismatch fails the build with a descriptive error — drift becomes machine-caught by the existing gate.

## Commands you will need

| Purpose   | Command                    | Expected on success |
|-----------|----------------------------|---------------------|
| Typecheck | `pnpm exec tsc --noEmit`   | exit 0              |
| Lint      | `pnpm lint`                | exit 0              |
| Build     | `pnpm build`               | exit 0              |

## Scope

**In scope**:
- `src/i18n/assertAlignment.ts` (create)
- `src/i18n/LanguageProvider.tsx` (one import line)

**Out of scope** (do NOT touch):
- `tsconfig.json` (`noUncheckedIndexedAccess` rejected above — too invasive for the payoff).
- The zip sites themselves — no component refactors, no optional-chaining band-aids.
- `portfolio.ts` / dictionary content — this plan adds enforcement, not data changes.

## Git workflow

- Work on `main`, conventional commit: `feat: assert i18n structural/dictionary array alignment at build time`
- Do NOT push unless instructed.

## Steps

### Step 1: Create the assertion module

Create `src/i18n/assertAlignment.ts`. Shape (adjust dictionary paths to what you verified from `en.ts`, and check `src/i18n/index.ts` for how locale dictionaries are exposed — import them directly from `dictionaries/en.ts` / `dictionaries/vi.ts` if there is no map export):

```ts
import { navLinks, principles, profileSignals, projects, socials, stats, toolkitGroups } from "@/data/portfolio";
import { en } from "@/i18n/dictionaries/en";
import { vi } from "@/i18n/dictionaries/vi";

type AlignmentMismatch = { name: string; structural: number; dictionary: number };

const locales = { en, vi } as const;

function collectMismatches(): AlignmentMismatch[] {
  const mismatches: AlignmentMismatch[] = [];
  for (const [locale, dict] of Object.entries(locales)) {
    const pairs: AlignmentMismatch[] = [
      { name: `${locale}: stats ↔ proof.stats`, structural: stats.length, dictionary: dict.proof.stats.length },
      { name: `${locale}: projects ↔ projects.items`, structural: projects.length, dictionary: dict.projects.items.length },
      // ...one entry per pair in the table above, using the VERIFIED dictionary paths
    ];
    mismatches.push(...pairs.filter((p) => p.structural !== p.dictionary));
  }
  return mismatches;
}

const mismatches = collectMismatches();
if (mismatches.length > 0) {
  throw new Error(
    "i18n alignment violated (portfolio.ts array vs dictionary array lengths differ):\n" +
      mismatches.map((m) => `  ${m.name}: structural=${m.structural} dictionary=${m.dictionary}`).join("\n"),
  );
}

export {};
```

The module must cover EVERY locale in `src/i18n/config.ts`, not just `en`.

**Verify**: `pnpm exec tsc --noEmit` → exit 0.

### Step 2: Load the assertion from the provider

Add to `src/i18n/LanguageProvider.tsx` (top of imports):

```ts
import "@/i18n/assertAlignment";
```

`LanguageProvider` wraps the root layout, so every prerender executes the check — that is what makes `pnpm build` the enforcement point.

**Verify**: `pnpm build` → exit 0 (all pairs currently match).

### Step 3: Prove the tripwire works (mutation test)

Temporarily remove the last element of one dictionary array in `vi.ts` (e.g. one `proof.stats` entry). Run `pnpm build`.

**Verify**: the build FAILS with the descriptive alignment error naming the locale and pair. Then restore `vi.ts` exactly (`git diff src/i18n/dictionaries/vi.ts` → empty) and re-run `pnpm build` → exit 0.

### Step 4: Full gate

**Verify**: `pnpm exec tsc --noEmit`, `pnpm lint`, `pnpm build` all exit 0; `git status` shows only the two in-scope files changed.

## Test plan

Step 3 IS the test (mutation test at the build level). If plan 005's vitest exists, you MAY additionally export `collectMismatches` and add a `src/i18n/assertAlignment.test.ts` asserting it returns `[]` — optional; note it in your report either way.

## Done criteria

- [ ] `pnpm build` exits 0 on the current data
- [ ] Mutation test (Step 3) demonstrably failed the build, and the mutation was fully reverted (`git diff` clean for `vi.ts`)
- [ ] Every pair in the table is covered for every locale in `src/i18n/config.ts`
- [ ] `pnpm exec tsc --noEmit`, `pnpm lint` exit 0
- [ ] Only `src/i18n/assertAlignment.ts` + `src/i18n/LanguageProvider.tsx` modified
- [ ] `plans/README.md` status row updated

## STOP conditions

Stop and report back (do not improvise) if:

- A pair in the table doesn't exist in the code (component refactored, key renamed) — fix the table entry only if the correct pairing is unambiguous from the zip site; otherwise report.
- The lengths GENUINELY mismatch already at Step 2 — that is a live production bug this audit believed absent; report it with the pair and lengths instead of "fixing" data you don't own.
- Throwing at module load breaks `pnpm dev` in a way that hides the error message (it shouldn't — Next surfaces module-load errors in the overlay) — report what you see.

## Maintenance notes

- Adding a new zipped section = one line in `collectMismatches`. Adding a locale = one entry in the `locales` map (consider deriving it from `src/i18n/index.ts` exports if a map exists there).
- CLAUDE.md's i18n section may optionally gain one sentence pointing at `assertAlignment.ts` as the invariant's enforcement — nice-to-have, executor's call.
- Reviewer: check every pair from the table is present and that the error message names locale + pair + both lengths (greppable, actionable).
