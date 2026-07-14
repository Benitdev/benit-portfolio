# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

Package manager is **pnpm** (`pnpm@10.20.0`). Stack: Next.js 16 (App Router, Turbopack), React 19, TypeScript, Tailwind CSS v4.

- `pnpm dev` — dev server (http://localhost:3000)
- `pnpm build` — production build (also regenerates Fumadocs `.source/`)
- `pnpm lint` — ESLint (`eslint-config-next`); CI-equivalent gate
- `pnpm exec tsc --noEmit` — typecheck (the project relies on this heavily; see i18n below)
- `pnpm test` — vitest (contact API route only)
- `pnpm exec fumadocs-mdx` — regenerate the blog content layer (`.source/`) by hand; runs automatically on `postinstall` and on dev/build

Tests: vitest is configured for the contact API route only (`pnpm test`). The rest of the site is deliberately untested — verify with `tsc --noEmit`, `pnpm lint`, and `pnpm build`.

`.source/` (Fumadocs-generated) is gitignored and lint-ignored; never edit it.

## Environment

The contact form (`src/app/api/contact/route.ts`) uses Resend. Copy `.env.example` → `.env.local`: `RESEND_API_KEY`, `RESEND_FROM_EMAIL`, `CONTACT_TO_EMAIL`.

## Architecture

A single-page portfolio (`/`) plus an MDX blog (`/blog`). The two surfaces deliberately use **different design systems** — keep them separate.

### Two design identities (do not cross-contaminate)

- **Portfolio** (`/` and its sections): a locked dark + amber identity. Tokens live in `src/app/globals.css` (`@theme`): ink `#0a0a0b`, single accent `--color-accent` `#e3a857` / `--color-accent-soft` `#f0c283`, zinc neutrals, Geist + Geist Mono only, pill/`rounded-2xl`/`rounded-xl` radii. No multi-color gradients, no neon outer-glows. See the `design-system` memory for the full locked rules before restyling.
- **Blog** (`/blog`): the full **Fumadocs UI** theme, scoped via `src/app/blog/layout.tsx` (`RootProvider` with theme/search disabled, forced dark) importing its own `src/app/blog/blog.css` (Tailwind + `fumadocs-ui` preset + `@source` for the pnpm `node_modules` path). This intentionally overrides the portfolio identity for `/blog` only — don't "fix" it back.

### Blog content layer (Fumadocs MDX)

Posts are `.mdx` in `src/content/blog/`. `source.config.ts` defines the collection + frontmatter schema (zod); `src/lib/source.ts` wraps it with `loader(...)` + `toFumadocsSource(...)` and exposes `blog`. `src/lib/blog.ts` is a **thin adapter** over `blog.getPages()` that re-exposes `BlogPostMeta` + helpers (`getAllPostMetas`, `getFeaturedPosts`, etc.) so the homepage preview and `rss.xml` keep working. The blog is **English-only** and not translated.

### Internationalization (EN/VI) — read before touching portfolio text

Client-side i18n, no URL-locale routing. See the `i18n` memory and `src/i18n/`:
- `dictionaries/en.ts` is the source of truth; `Dictionary = typeof en` and `vi.ts` is `satisfies Dictionary`, so **`tsc` is what catches missing/extra translation keys** — always typecheck after editing dictionaries.
- `LanguageProvider.tsx` is a `useSyncExternalStore` store backed by `localStorage` (`portfolio-locale`); default `en` renders on the server + first paint (no hydration mismatch), then swaps. Consume via `useLanguage()` (client components only).
- **`src/data/portfolio.ts` holds structural data only** (icons, hrefs, tech-name lists, metrics, visual keys) — all portfolio prose lives in the dictionaries. List sections zip `portfolio.X[i]` with `dict.section.items[i]` **by index**, so keep both arrays in the same order and length. `src/data/copy.ts` is now blog-only (`blogPageCopy`).
- Adding a language = add a `dictionaries/<locale>.ts` + a `locales` entry in `config.ts`. Switcher: `src/components/ui/LanguageSwitcher.tsx` (mounted in `Nav`).

### Fonts

Geist is loaded from the **`geist` npm package** (self-hosted, full glyph coverage incl. Vietnamese) in `src/app/layout.tsx`, not `next/font/google` (whose Geist omits the `vietnamese` subset). Same `--font-geist-sans` / `--font-geist-mono` CSS variables used by `globals.css`.

### Composition & conventions

- The homepage (`src/app/page.tsx`, server component) fetches blog posts and composes section components from `src/components/sections/`; nearly all sections are `"use client"` (they use `motion`/`useLanguage`). The root layout (`src/app/layout.tsx`) wraps everything in `LanguageProvider`.
- `@/*` → `src/*`; `collections/*` → `.source/*` (Fumadocs).
- WebGL hero is a hand-built Three.js "developer room" scene: `src/components/sections/Hero.tsx` dynamically imports `src/components/three/HeroCanvas.tsx` (`ssr: false`), which renders `HeroScene.tsx` (room, desk, monitors with animated canvas-texture code screens) and the `HumanDeveloper` GLTF model (`public/models/human-developer/ManLongSleeves.glb`). It has reduced-motion and mobile fallbacks, an IntersectionObserver frameloop pause, and FPS-adaptive DPR/post-processing (the deliberate "senior Three.js" signal — keep it).
- Helpers: `src/lib/motion.ts` (shared framer-motion variants), `src/lib/utils.ts` (`cn`), `src/lib/date.ts` (`formatPostDate`).
