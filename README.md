# Chuck Norris Fan Page

A tribute to the legend himself. Features 410+ Chuck Norris facts across categories like Reality & Physics, Dominance & Power, and Technology — displayed in an auto-advancing carousel with a rotating hero image background.

**Live site:** https://chuck-norris.site

## Tech Stack

- **Framework:** TanStack Start (React 19, file-based routing)
- **Styling:** Tailwind CSS 4 with custom oklch color tokens
- **Language:** TypeScript (strict)
- **Linting/Formatting:** Biome
- **Testing:** Vitest + Testing Library
- **Deployment:** Netlify (static prerendering enabled)

## Commands

```bash
pnpm dev      # Start dev server on port 3000
pnpm build    # Production build
pnpm test     # Run tests
pnpm lint     # Lint with Biome
pnpm format   # Format with Biome
pnpm check    # Run all Biome checks
```

## Project Structure

```
src/
  routes/
    __root.tsx          # Root layout (header, footer, theme, SEO)
    index.tsx           # Home page — hero + jokes carousel
    about.tsx           # About page
  components/
    JokesCarousel.tsx   # Auto-advancing carousel (6s per joke, 400ms fade)
    HeroBackground.tsx  # Rotating hero images (5s interval, 1.2s fade)
    ThemeToggle.tsx     # Light/dark/auto theme switcher
  content/
    jokes.json          # 410 jokes, each with `joke` and `category` fields
  styles.css            # Tailwind config + custom CSS variables + font setup
```

## Adding Shadcn Components

```bash
pnpm dlx shadcn@latest add button
```
