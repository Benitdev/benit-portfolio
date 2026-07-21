# Plan 021: Restore contact form focus rings and polish form UX signals

> **Executor instructions**: Follow this plan step by step. Run every
> verification command and confirm the expected result before moving to the
> next step. If anything in the "STOP conditions" section occurs, stop and
> report — do not improvise. When done, update the status row for this plan
> in `plans/README.md` — unless a reviewer dispatched you and told you they
> maintain the index.
>
> **Drift check (run first)**: `git diff --stat 2df84c6..HEAD -- src/components/sections/Contact.tsx src/app/globals.css`

## Status

- **Priority**: P1
- **Effort**: S
- **Risk**: LOW
- **Depends on**: none
- **Category**: bug (a11y / UI)
- **Planned at**: commit `2df84c6`, 2026-07-14

## Why this matters

Global focus styles in `globals.css` are solid:

```css
:focus-visible {
  outline: 2px solid var(--color-accent);
  outline-offset: 2px;
}
```

But the contact form **removes** outlines on controls:

```tsx
// Contact.tsx:14-15
const inputClass =
  "… outline-none … focus:border-accent/60 …";
```

and the textarea repeats `outline-none` (line ~106). Keyboard users only get a subtle border color change that is easy to miss against `border-white/[0.08]`. That undermines the deliberate global focus system and hurts form completion on keyboard.

Also improve light UX signals already half-present: `aria-busy` on submit while sending; honeypot already `hidden` + `tabIndex={-1}` (keep).

## Current state

- Labels wrap inputs correctly (accessible name via nested control) — keep structure.
- `role="status"` + `aria-live="polite"` on notice — keep.
- Submit button already `disabled={status === "sending"}`.
- Honeypot: `<input className="hidden" name="company" tabIndex={-1} autoComplete="off" />`

## Commands you will need

| Purpose   | Command                  | Expected on success |
|-----------|--------------------------|---------------------|
| Typecheck | `pnpm exec tsc --noEmit` | exit 0              |
| Lint      | `pnpm lint`              | exit 0              |
| Build     | `pnpm build`             | exit 0              |

## Scope

**In scope**: `src/components/sections/Contact.tsx`  
**Out of scope**: redesign form layout, add CAPTCHA, change validation copy, GlassCard behavior.

## Git workflow

- Commit: `fix: restore contact field focus rings and busy state`
- Do NOT push unless instructed.

## Steps

### Step 1: Focus-visible friendly field classes

Replace `outline-none` with a ring that cooperates with keyboard focus:

```tsx
const inputClass =
  "h-12 rounded-xl border border-white/[0.08] bg-white/[0.02] px-4 text-sm text-zinc-100 transition placeholder:text-zinc-600 focus:border-accent/60 focus:bg-white/[0.04] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent";
```

Apply the same focus-visible classes to the textarea (remove its `outline-none`).

Do **not** use only `outline-none` + border — keyboard ring must be visible.

**Verify**: Tab through name → email → message → submit; each field shows amber outline (global accent).

### Step 2: Busy state on form / button

```tsx
<form
  className="grid gap-4"
  onSubmit={handleSubmit}
  aria-busy={status === "sending"}
>
```

```tsx
<button
  type="submit"
  disabled={status === "sending"}
  aria-disabled={status === "sending"}
  ...
>
```

(`disabled` already prevents double submit; `aria-busy` on form helps AT.)

### Step 3: Honeypot a11y (small)

```tsx
<input
  className="hidden"
  name="company"
  tabIndex={-1}
  autoComplete="off"
  aria-hidden="true"
/>
```

### Step 4: Gate

**Verify**: `pnpm exec tsc --noEmit`, `pnpm lint`, `pnpm build` → 0.

## Test plan

Keyboard tab order through form; mouse click still works; submit disabled while sending.

## Done criteria

- [ ] No `outline-none` on contact fields without a focus-visible replacement
- [ ] Visible focus ring on keyboard focus
- [ ] `aria-busy` while sending
- [ ] Gate green; README DONE

## STOP conditions

- Form refactored to a library since planning — re-read and adapt only focus/busy bits.

## Maintenance notes

- Prefer matching `focus-visible:outline-accent` anywhere new fields are added.
