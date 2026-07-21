# Plan 020: Mobile menu keyboard UX (Escape, focus trap, scroll lock)

> **Executor instructions**: Follow this plan step by step. Run every
> verification command and confirm the expected result before moving to the
> next step. If anything in the "STOP conditions" section occurs, stop and
> report — do not improvise. When done, update the status row for this plan
> in `plans/README.md` — unless a reviewer dispatched you and told you they
> maintain the index.
>
> **Drift check (run first)**: `git diff --stat 2df84c6..HEAD -- src/components/ui/Nav.tsx`
> Compare "Current state" to live file before editing.

## Status

- **Priority**: P1
- **Effort**: M
- **Risk**: LOW–MED (focus management easy to get wrong — follow steps)
- **Depends on**: none
- **Category**: bug (a11y / UI)
- **Planned at**: commit `2df84c6`, 2026-07-14

## Why this matters

Mobile nav (`Nav.tsx`) toggles an overlay panel (`open` state) with `aria-expanded` on the menu button but:

1. **Escape does not close** the menu.
2. **Focus is not trapped** — Tab can leave the panel into the page behind.
3. **Body still scrolls** under the open menu.
4. **Focus does not return** to the toggle when closed.

That fails basic dialog/menu patterns (WCAG 2.1.1 / 2.4.3 / 2.4.11-related UX). Mouse users are fine; keyboard and screen-reader users are not.

## Current state

`src/components/ui/Nav.tsx` (patterns to preserve):

- `const [open, setOpen] = useState(false);`
- Toggle button: `aria-label={t.toggleMenu}`, `aria-expanded={open}`, `md:hidden`
- Panel: `AnimatePresence mode="wait"` + `motion.div` when `open` (lines ~140–196)
- Links call `onClick={() => setOpen(false)}`
- Already uses `useReducedMotion` from motion plans

Conventions: `"use client"`, `cn()`, `useLanguage()`, no new dependencies (no headless-ui). Keep implementation to hooks + refs in this file.

## Commands you will need

| Purpose   | Command                  | Expected on success |
|-----------|--------------------------|---------------------|
| Typecheck | `pnpm exec tsc --noEmit` | exit 0              |
| Lint      | `pnpm lint`              | exit 0              |
| Build     | `pnpm build`             | exit 0              |

## Scope

**In scope**: `src/components/ui/Nav.tsx` only  
**Out of scope**: desktop nav redesign, new packages, rewriting to a Dialog primitive library.

## Git workflow

- Commit: `fix: keyboard-accessible mobile navigation menu`
- Do NOT push unless instructed.

## Steps

### Step 1: Refs on toggle + panel

```tsx
const toggleRef = useRef<HTMLButtonElement>(null);
const panelRef = useRef<HTMLDivElement>(null);
```

Attach `ref={toggleRef}` to the menu button and `ref={panelRef}` to the mobile `motion.div` panel (motion components forward refs in Motion for React — if TypeScript complains, wrap panel in a plain `div` with the ref and put motion on the inner shell; prefer single motion.div if types allow).

### Step 2: Escape + scroll lock

```tsx
useEffect(() => {
  if (!open) return;

  const onKeyDown = (event: KeyboardEvent) => {
    if (event.key === "Escape") {
      event.preventDefault();
      setOpen(false);
    }
  };

  const previousOverflow = document.body.style.overflow;
  document.body.style.overflow = "hidden";
  window.addEventListener("keydown", onKeyDown);

  return () => {
    document.body.style.overflow = previousOverflow;
    window.removeEventListener("keydown", onKeyDown);
  };
}, [open]);
```

### Step 3: Focus trap (minimal)

When `open` becomes true, focus the first focusable link inside the panel (or the panel itself with `tabIndex={-1}`).

On Tab/Shift+Tab inside the panel, cycle among focusable elements:

```tsx
// Inside the open-only effect, or a second effect keyed on open:
const focusable = panelRef.current?.querySelectorAll<HTMLElement>(
  'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])',
);
// On keydown Tab: if activeElement is last and !shiftKey → focus first (preventDefault)
// if activeElement is first and shiftKey → focus last
```

When `open` transitions true → false, `toggleRef.current?.focus()`.

Also set on the panel:

```tsx
role="dialog"
aria-modal="true"
aria-label={t.menuIndex} // or t.toggleMenu — use an existing dict string, do not invent keys
```

### Step 4: Optional backdrop click

If there is no full-screen backdrop, skip. Do not expand design chrome.

### Step 5: Gate + manual keyboard matrix

**Verify**:

1. ≤767px: open menu → Tab cycles only inside menu.
2. Escape closes and focus returns to hamburger.
3. Choosing a link closes menu.
4. Body does not scroll while open.
5. `pnpm exec tsc --noEmit`, `pnpm lint`, `pnpm build` → 0.

## Test plan

Manual keyboard matrix above. No Playwright required.

## Done criteria

- [ ] Escape closes menu
- [ ] Focus trapped while open; restored to toggle on close
- [ ] Body scroll locked while open
- [ ] `aria-modal` (or equivalent) present on panel
- [ ] Gate green; only `Nav.tsx` changed; README status DONE

## STOP conditions

- Motion `ref` typing blocks cleanly attaching to `motion.div` and a wrapper would break layout — report the TS error before large refactors.
- You feel the need to add `@radix-ui/react-dialog` — stop; keep zero new deps.

## Maintenance notes

- Desktop `md:flex` links stay unchanged.
- If a future full-screen drawer lands, reuse this effect pattern.
