# Plan 022: Surface Experience in nav + enlarge language-switcher hit targets

> **Executor instructions**: Follow this plan step by step. Run every
> verification command and confirm the expected result before moving to the
> next step. If anything in the "STOP conditions" section occurs, stop and
> report — do not improvise. When done, update the status row for this plan
> in `plans/README.md` — unless a reviewer dispatched you and told you they
> maintain the index.
>
> **Drift check (run first)**: `git diff --stat 2df84c6..HEAD -- src/data/portfolio.ts src/i18n/dictionaries/ src/components/ui/LanguageSwitcher.tsx src/components/ui/Nav.tsx`
> Also re-check `assertAlignment.ts` pairs — adding a nav link changes lengths.

## Status

- **Priority**: P2
- **Effort**: S
- **Risk**: LOW (i18n length tripwire will catch mistakes)
- **Depends on**: none (run after 018 so `#experience` clears the nav)
- **Category**: direction / UX (IA)
- **Planned at**: commit `2df84c6`, 2026-07-14

## Why this matters

1. **IA gap**: Homepage order is Hero → Proof → About → Projects → Stack → Approach → **Experience** → Blog → Contact, but nav omits Experience entirely (`portfolio.ts` `navLinks` only has projects, about, stack, approach, blog-preview). Users cannot jump to a major career section without scrolling past half the page. That wastes a high-signal section.

2. **Touch targets**: `LanguageSwitcher` buttons use `px-2 py-1` + `text-[10px]` — well under the ~44px comfort target. Easy miss on mobile (switcher also appears inside the mobile menu).

## Current state

`src/data/portfolio.ts`:

```ts
export const navLinks = [
  { href: "#projects" },
  { href: "#about" },
  { href: "#stack" },
  { href: "#approach" },
  { href: "#blog-preview" },
];
```

`en.ts` / `vi.ts` — `nav.links` arrays must stay **same length and order** as `navLinks` (enforced by `src/i18n/assertAlignment.ts`).

Current EN labels (order): Work, About, Toolkit, Approach, Writing.  
Experience section id: `experience` (`Experience.tsx`).

`LanguageSwitcher.tsx:28-35` — small padding.

Recommended nav order after change (logical page flow):

```ts
export const navLinks = [
  { href: "#projects" },
  { href: "#about" },
  { href: "#stack" },
  { href: "#approach" },
  { href: "#experience" },
  { href: "#blog-preview" },
];
```

EN labels: `["Work", "About", "Toolkit", "Approach", "Experience", "Writing"]`  
VI labels: mirror meaning — e.g. `"Kinh nghiệm"` or existing product vocabulary if already used in `dict.experience.title`; **reuse a short word**, not the full section title if too long for nav.

## Commands you will need

| Purpose   | Command                  | Expected on success |
|-----------|--------------------------|---------------------|
| Typecheck | `pnpm exec tsc --noEmit` | exit 0 (Dictionary shape) |
| Lint      | `pnpm lint`              | exit 0              |
| Build     | `pnpm build`             | exit 0 (**assertAlignment** must pass) |

## Scope

**In scope**:
- `src/data/portfolio.ts` (`navLinks` only)
- `src/i18n/dictionaries/en.ts` (`nav.links`)
- `src/i18n/dictionaries/vi.ts` (`nav.links`)
- `src/components/ui/LanguageSwitcher.tsx` (padding / min size)

**Out of scope**:
- Reordering homepage sections.
- Adding Experience to footer.
- Redesigning the whole nav.

## Git workflow

- Commit: `feat: add Experience to nav and enlarge language switcher targets`
- Do NOT push unless instructed.

## Steps

### Step 1: Extend navLinks + both dictionaries

Update the three arrays to the six-item order above. Keep `assertAlignment` green — it compares `navLinks.length` to `dict.nav.links.length` per locale.

**Verify**: `pnpm build` → exit 0 (alignment tripwire). If build fails with alignment error, fix lengths — do not disable assertAlignment.

### Step 2: Language switcher hit area

In `LanguageSwitcher.tsx`, change button classes roughly to:

```tsx
className={cn(
  "min-h-9 min-w-9 rounded-[2px] px-2.5 py-2 font-mono text-[10px] uppercase tracking-[0.1em] transition-colors duration-200",
  isActive ? "…" : "…",
)}
```

Keep visual quiet; only increase hit box. Group container may need slightly more padding (`p-1`).

**Verify**: on mobile width, EN/VI buttons are easy to tap without precision.

### Step 3: Gate

**Verify**: `pnpm exec tsc --noEmit`, `pnpm lint`, `pnpm build` all 0. Click nav “Experience” → lands on `#experience` (with plan 018 offset).

## Test plan

Build is the automated gate (alignment). Manual: six nav items desktop + mobile menu; language switch still toggles copy.

## Done criteria

- [ ] Six nav links including `#experience`
- [ ] EN + VI `nav.links` length 6, same order
- [ ] Language buttons ≥ ~36px min dimension
- [ ] Build green with assertAlignment
- [ ] README status DONE

## STOP conditions

- `nav.links` is used in a hard-coded length elsewhere that breaks — report.
- VI translation uncertain — use a short literal consistent with `dict.experience` wording; do not leave English in `vi.ts`.

## Maintenance notes

- Any new nav item = portfolio.ts + en + vi + (assertAlignment already covers length).
