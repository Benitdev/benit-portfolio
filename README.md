# Benit Portfolio

Personal portfolio and engineering blog of Phan Van Thien — frontend and full-stack work, WebGL craft, and production delivery notes.

> Live: <production URL — TODO(owner): fill in>

## Stack

- **Next.js 16** (App Router, Turbopack) + **React 19** + **TypeScript**
- **Tailwind CSS v4** — locked dark + amber portfolio identity; Fumadocs UI on `/blog`
- **Three.js / R3F** — hand-built developer-room hero with FPS-adaptive quality and reduced-motion fallbacks
- **Fumadocs MDX** — English-only blog content layer under `src/content/blog/`
- **Client EN/VI i18n** — dictionary-based copy with compile-time key checking (and build-time array-length alignment)
- **Resend** — contact form delivery via `POST /api/contact`
- **pnpm** package manager

## Getting started

```bash
pnpm install
cp .env.example .env.local
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000).

### Environment variables

| Variable | Purpose |
|----------|---------|
| `RESEND_API_KEY` | Resend API key for contact form email |
| `RESEND_FROM_EMAIL` | From address shown on outbound mail |
| `CONTACT_TO_EMAIL` | Inbox that receives form submissions |
| `NEXT_PUBLIC_SITE_URL` | Absolute site origin for RSS, sitemap, robots, and OG URLs (no trailing slash) |

## Commands

| Command | Purpose |
|---------|---------|
| `pnpm dev` | Dev server |
| `pnpm build` | Production build (also regenerates Fumadocs `.source/`) |
| `pnpm start` | Serve the production build |
| `pnpm lint` | ESLint |
| `pnpm exec tsc --noEmit` | Typecheck |
| `pnpm test` | Vitest (contact API route only) |

## Structure

```
src/
  app/            # App Router pages, API routes, metadata, RSS
  components/     # Portfolio sections, UI, Three.js hero
  content/blog/   # MDX posts
  data/           # Structural portfolio data (icons, hrefs, metrics)
  i18n/           # Locale config, dictionaries, LanguageProvider
  lib/            # Blog adapters, motion helpers, utils
```

## Notes

- Portfolio UI is bilingual (EN/VI); the blog is English-only by design.
- Two design systems are intentional — do not restyle `/blog` to match the portfolio chrome.
- Agent contributors: see `CLAUDE.md` for project conventions and the verification gate.
