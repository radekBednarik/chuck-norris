# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

```bash
pnpm dev          # Start dev server on port 3000
pnpm build        # Production build
pnpm test         # Run tests with Vitest
pnpm lint         # Lint with Biome
pnpm format       # Format with Biome
pnpm check        # Run all Biome checks
```

To add Shadcn UI components:
```bash
pnpm dlx shadcn@latest add button
```

## Architecture

This is a **TanStack Start** app (full-stack React framework) with **file-based routing** via TanStack Router.

### Routing

Routes live in `src/routes/`. The route tree is auto-generated into `src/routes/routeTree.gen.ts` — never edit this file manually.

- `__root.tsx` — root layout (Header, Footer, theme script, devtools)
- `index.tsx` — home page (`/`)
- `about.tsx` — about page (`/about`)

### Theme System

Theme (light/dark/auto) is managed in two places:
1. `src/routes/__root.tsx` — inline script tag that applies the theme on initial load (prevents flash)
2. `src/components/ThemeToggle.tsx` — runtime toggle cycling auto → light → dark → auto, persisted to localStorage

### Styling

Tailwind CSS 4 with custom CSS variables defined in `src/styles.css`. Color tokens use oklch color space. The `cn()` utility in `src/lib/utils.ts` merges class names (clsx + tailwind-merge).

**Font utilities** (configured via `@theme` in `styles.css`):
- `font-display` → Oswald (hero titles)
- `font-sans` → Manrope (body)
- `font-serif` → Fraunces (accent)

**Custom CSS classes** (defined in `styles.css`, use these instead of duplicating with inline Tailwind):
- `.page-wrap` — constrained width container (`min(1080px, 100% - 2rem)`)
- `.hero-title` — display font, uppercase, tight letter-spacing
- `.joke-progress` — animates width 0→100% over 6s linear (used by `JokesCarousel`)

### Content

Jokes data lives in `src/content/jokes.json` — 410 entries, each with `joke: string` and `category: string`.

### Key Components

- `JokesCarousel.tsx` — auto-advancing carousel (6s per joke, 400ms fade), reads from `jokes.json`
- `HeroBackground.tsx` — rotating image background (5s interval, 1200ms fade), images from `public/chnorris/`

### Path Aliases

`#/*` and `@/*` both resolve to `src/*`.

### Tooling

- **Biome** for linting and formatting (not ESLint/Prettier)
- **Vitest** for tests
- `routeTree.gen.ts` is excluded from Biome and marked read-only in VS Code
