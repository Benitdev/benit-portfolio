# Implementation Plans

## Batch A — general audit (2026-07-14, `2e5e7d9`)

Plans **001–012**: **DONE**.

## Batch B — `/improve animate` (2026-07-14, `2df84c6`)

Plans **013–017**: **DONE** (reduced-motion, BackToTop, motion primitives, SmoothScroll, GlassCard).

## Batch C — `/improve ui/ux` (2026-07-14, `2df84c6`)

Focused audit of **portfolio UI/UX and accessibility**: fixed nav + anchors, keyboard chrome, contact focus, information architecture, touch targets. **Advisor wrote plans only — no application source edits in this pass.**

Blog Fumadocs chrome was **not** deeply audited (separate design system by design). No automated contrast measurement tools were run.

### Execution order & status

| Plan | Title | Priority | Effort | Depends on | Status |
|------|-------|----------|--------|------------|--------|
| 001–017 | (prior batches) | — | — | — | DONE |
| **018** | Section scroll-margin under fixed nav | P1 | S | — | DONE |
| **019** | Skip-to-content + main focus target | P1 | S | 018 soft | DONE |
| **020** | Mobile nav Escape / focus trap / scroll lock | P1 | M | — | DONE |
| **021** | Contact focus rings + form busy UX | P1 | S | — | DONE |
| **022** | Experience in nav + language switcher hit targets | P2 | S | 018 soft | DONE |

Recommended: **018 → 019 → 020 ∥ 021 → 022**.

### Dependency notes (batch C)

- **019 → 018 (soft)**: skip landing should clear the same offset as hash links.
- **022 → 018 (soft)**: `#experience` jumps need the same scroll-margin.
- **022** touches `navLinks` + EN/VI dictionaries — `pnpm build` must pass `assertAlignment`.
- Do **not** reintroduce Lenis.

### Findings table (batch C — vetted)

| # | Finding | Category | Impact | Effort | Risk | Evidence |
|---|---------|----------|--------|--------|------|----------|
| 1 | Hash links hide section titles under fixed nav | UX | High | S | Low | `Nav.tsx:48` fixed + `h-14`; **no** `scroll-margin`/`scroll-padding` in `src/` |
| 2 | No skip-to-content; main not a focus target | a11y | High | S | Low | `page.tsx:18-21` — dense nav first in tab order |
| 3 | Mobile menu: no Escape, no focus trap, body still scrolls | a11y | High | M | Low | `Nav.tsx:129-196` — only `aria-expanded` + click-to-close |
| 4 | Contact fields use `outline-none`, killing global focus ring | a11y | High | S | Low | `Contact.tsx:14-15`, textarea ~106; globals define `:focus-visible` |
| 5 | Experience section not in nav (IA gap) | UX | Med | S | Low | `portfolio.ts` navLinks vs `Experience.tsx` `id="experience"` |
| 6 | Language switcher hit targets too small | UX | Med | S | Low | `LanguageSwitcher.tsx:28-35` `px-2 py-1` + `text-[10px]` |

### Considered and rejected (batch C)

- **`document.documentElement.lang` not updated**: **false** — `LanguageProvider.tsx:76-78` sets `lang` on locale change.
- **Contact labels missing**: labels wrap inputs; structure is fine.
- **Social links missing `target=_blank`**: same-tab navigation is a valid choice; not a defect. Optional `rel` only if target blank is added later.
- **Hero WebGL competing with copy on mobile**: already mitigated (`pb-52`, gradients, canvas `pointer-events-none` path). No plan without device repro.
- **Restyling portfolio to “more modern” / multi-accent**: blocked by locked design system in CLAUDE.md.
- **Full contrast audit of zinc-600 mono labels**: many are decorative/secondary; redesigning type scale is product taste, not a one-line fix.
- **Blog skip-link / Fumadocs a11y**: out of scope this batch (separate identity).

### Direction (optional, not planned)

1. **Sticky section mini-progress** in nav (active already via IntersectionObserver) — optional progress bar under the pill nav.
2. **Project card → case study route** if depth grows beyond homepage cards.
3. **Contact success confetti/motion** — low value; keep restrained.

### Operator notes

- Advisor is **read-only** on application source. Implement with `execute 018` (etc.) or hand plans to any executor.
- Verify gate: `pnpm exec tsc --noEmit`, `pnpm lint`, `pnpm test`, `pnpm build`.
- Stamped against commit **`2df84c6`** (working tree may have later logo/motion WIP — honor each plan’s drift check).

## Batch D — bilingual blog correctness and contact resilience (2026-07-19, `2df84c6`)

Selected from the standard `$improve` audit. Plans **023–025** are advisor
handoffs only; no application source was modified while writing them. The
working tree already contains an uncommitted bilingual-blog redesign, so every
executor must run the plan-specific drift check and preserve that work.

### Execution order & status

| Plan | Title | Priority | Effort | Depends on | Status |
|------|-------|----------|--------|------------|--------|
| **023** | Server-correct blog document language | P1 | M | — | DONE (verified, uncommitted) |
| **024** | Bound Resend transport failures | P1 | S | — | DONE (`3e87db5`) |
| **025** | Enforce EN/VI blog slug parity | P1 | S | — | DONE (`d1e1eb6`) |

Recommended execution: **025 ∥ 024 → 023**. Plans 024 and 025 are isolated and
can run independently. Run 025 before 023 when serial because the route-group
move in 023 changes paths inspected by the parity plan's drift check.

### Dependency notes (batch D)

- **025 before 023 (soft)**: parity is independent, but landing it first keeps
  its scope to current route paths and reduces drift during the root-layout move.
- **024 is independent**: it touches only the contact route and its tests.
- **023 must preserve SSG**: reject any implementation that makes localized
  blog pages dynamic merely to read request path/headers.

### Findings selected

| # | Finding | Category | Impact | Effort | Risk | Evidence |
|---|---------|----------|--------|--------|------|----------|
| 1 | VI blog prerenders with `<html lang="en">` | Correctness / SEO / a11y | High | M | Medium | `src/app/layout.tsx:45`, confirmed in fresh production HTML |
| 2 | Resend transport has no timeout/rejection boundary | Correctness / resilience | High | S | Low | `src/app/api/contact/route.ts:125-162` |
| 3 | EN/VI collections can drift while links assume parity | Correctness / architecture | High | S | Low | `source.config.ts:13-23`, `BlogLanguageSwitcher.tsx:21-35` |

### Verification gate (batch D)

All executors run: `pnpm exec tsc --noEmit`, `pnpm lint`, `pnpm test`, and
`pnpm build`. Plan 023 additionally runs `pnpm test:static-lang` after build.
