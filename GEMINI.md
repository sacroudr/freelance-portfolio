# Project: Web Portfolio

High-performance, visually rich portfolio for a freelance developer in Casablanca.

## Architecture & Tech Stack

- **Framework:** Next.js 16.2.9 (App Router)
  - *Warning:* This version contains breaking changes. Refer to `AGENTS.md` and `node_modules/next/dist/docs/`.
- **Language:** TypeScript
- **Styling:** Tailwind CSS 4 & Vanilla CSS (design tokens in `app/globals.css`).
- **Animations:** GSAP 3.15.0 with ScrollTrigger.
- **3D/Graphics:** Three.js for WebGL shaders.

## Directory Structure

- `app/`: Routing and layouts.
- `components/layout/`: Global components (Header, Footer).
- `components/sections/`: Landing page sections.
- `components/ui/`: Reusable, atomic UI primitives.
- `lib/`: Configuration (gsap, site constants), utilities, and custom hooks.

## Core Conventions

- **Components:** Functional components with explicit props typing.
- **Styling:**
  - Use the `cn` utility (`lib/utils.ts`) for conditional class merging.
  - Prioritize CSS variables defined in `globals.css` for colors and spacing (e.g., `--paper`, `--ink`, `--accent`).
  - Use `@layer` (base, components) in CSS to manage specificity.
- **Animations:**
  - Use `useScrollReveal` hook or `Reveal` component for scroll-based entrances.
  - Respect `prefers-reduced-motion` (helper in `lib/gsap.ts`).
  - Use `gsap.context()` within `useEffect` for cleanup.
- **Semantics:** Use `Button` component for links; it defaults to `<a>` for better accessibility and SEO.

## Key Files

- `lib/site.ts`: Central source for contact info (WhatsApp, Email, Phone).
- `app/globals.css`: Design tokens and global styles.
- `lib/gsap.ts`: GSAP plugin registration and motion helpers.

## Common Workflows

- **Dev:** `npm run dev`
- **Build:** `npm run build`
- **Lint:** `npm run lint`
