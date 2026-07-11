# TOPSAKAL PRODUCTION

A production-ready marketing site for TOPSAKAL PRODUCTION — a creative
technology studio spanning game development, virtual production, brand, and
web. Built with Astro, TypeScript, Tailwind CSS v4, GSAP, and Lenis.

## Stack

- **Astro 7** — static-site generation, content collections, View Transitions
- **TypeScript** — strict mode
- **Tailwind CSS v4** — token-driven design system via `@theme` in `global.css`
- **GSAP + ScrollTrigger** — scroll reveals, parallax, header state
- **Lenis** — smooth scroll, synced to the GSAP ticker so ScrollTrigger stays accurate
- **Astro View Transitions** (`ClientRouter`) — persistent header/cursor/grain across navigations
- **@astrojs/sitemap**, **@astrojs/rss** — SEO plumbing

## Getting started

```bash
npm install
npm run dev       # http://localhost:4321
npm run build     # outputs to ./dist
npm run preview   # preview the production build locally
```

## Project structure

```
src/
  components/
    ui/          Button, Icon, SectionHeading — small, stateless primitives
    layout/      Header, Footer, SeoHead
    sections/    Full-width page sections (Hero, Services, FeaturedWork, ...)
    cards/       ServiceCard, ProjectCard, LabCard, JournalCard
    effects/     GrainOverlay, CursorGlow — pure polish, no layout impact
  layouts/       BaseLayout.astro — fonts, SEO, Lenis/GSAP bootstrap, chrome
  pages/         File-based routing: /, /services, /work, /work/[slug],
                 /labs, /journal, /journal/[slug], /about, /contact, /404
  content/       Markdown journal posts (astro:content collection)
  data/          Typed content: nav links, services, work projects, labs
  lib/           smoothScroll.ts (Lenis), scrollReveal.ts (GSAP helpers)
  utils/         format.ts (dates/reading time), seo.ts (meta tag builder)
  types/         Shared TypeScript interfaces
  styles/        global.css — all design tokens live here
public/
  fonts/         Self-hosted variable font files (see "Fonts" below)
  images/        Placeholder imagery — replace before launch
  icons/         favicon.svg
```

## Design system

All color, type, spacing, and motion tokens are defined once in
`src/styles/global.css` under `@theme`, and consumed as Tailwind utilities
(`bg-background`, `text-muted`, `text-[var(--text-hero)]`, etc.) or raw CSS
variables. Change a token once, and every component picks it up.

- **Background** `#090909` · **Surface** `#111111` · **Text** `#F5F5F5`
- **Muted** `#8E8E8E` · **Border** `#222222`
- **Display** Space Grotesk · **Body** Inter · **Mono** JetBrains Mono

## Animation system

Every animated element opts in via a data attribute rather than bespoke
per-component GSAP code:

- `data-reveal` — fades and rises into place the first time it crosses 85%
  of the viewport. Group related elements with `data-reveal-group="name"` to
  stagger them.
- `data-parallax` (optional `data-parallax-speed`, default `0.15`) — moves at
  a fraction of scroll speed for depth.
- The header adds `.is-scrolled` past 24px of scroll for the blur/opacity
  transition (see `Header.astro`'s `<style>` block).

All of this lives in `src/lib/scrollReveal.ts` and is re-initialized on every
`astro:page-load` event, so it survives View Transitions navigation without
a full page reload.

## Fonts

Font files under `public/fonts/` are **placeholders** — `@font-face` in
`BaseLayout.astro` points at:

- `/fonts/space-grotesk-variable.woff2`
- `/fonts/inter-variable.woff2`
- `/fonts/jetbrains-mono-variable.woff2`

Download the real variable-width woff2 files (Space Grotesk, Inter,
JetBrains Mono are all open-source/OFL) and drop them into `public/fonts/`
with matching filenames before launch. The build succeeds without them —
the browser will just fall back to the system sans-serif/monospace stack.

## Images

`public/images/` currently contains generated placeholder artwork for the
featured project (THE DOOR) and the default Open Graph image. Swap these
for real renders/screenshots — the `<img>` `src` paths in
`src/data/work.ts` and `src/utils/seo.ts` are the only places that need
updating.

## Content

Journal posts are plain Markdown files in `src/content/journal/`, validated
against the schema in `src/content.config.ts` (title, description, date,
category, draft). Add a new `.md` file and it appears automatically on
`/journal` and in the RSS feed at `/journal/rss.xml`.

Services, work projects, and lab experiments are typed data arrays in
`src/data/` — no CMS wiring required to add or edit an entry.

## Contact form

The form on `/contact` validates client-side and shows a success message,
but does not yet submit anywhere — wire `#contact-form`'s submit handler
(in `src/pages/contact/index.astro`) to a real endpoint, e.g. a Cloudflare
Pages Function, Formspree, or your own API, before launch.

## Deploying to Cloudflare Pages

1. Push this repository to GitHub/GitLab.
2. In the Cloudflare dashboard: **Workers & Pages → Create → Pages → Connect to Git**.
3. Build command: `npm run build`. Build output directory: `dist`.
4. Framework preset: **Astro** (or leave as "None" — the build command above is all it needs).
5. Add a custom domain once the first deploy succeeds.

No environment variables are required for the current feature set. If you
wire the contact form to an API that needs a secret key, add it under
**Settings → Environment variables** in the Pages project and read it via
`import.meta.env` in a server-rendered endpoint (requires switching the
relevant route to on-demand rendering, or proxying through a Pages Function).

## Performance & accessibility notes

- Static output (`output: "static"`) — no server runtime required.
- Images use `loading="lazy"` / `decoding="async"` outside the hero.
- Reduced-motion users get instant reveals and no grain/cursor animation
  (see the `prefers-reduced-motion` block in `global.css` and the checks in
  `CursorGlow.astro` / `smoothScroll.ts`).
- Semantic landmarks (`header`, `main`, `footer`, `nav[aria-label]`), visible
  focus rings, and `aria-current`/`aria-selected` states are used throughout
  navigation and filter controls.
- Run `npm run build && npx astro preview` and audit with Lighthouse before
  shipping; the architecture is built to hit 95+ but real font/image assets
  will affect the final score.
