# CLAUDE.md - DC Marketing

This file provides guidance for Claude Code agents working in this repository.

## About This Repository

DC Marketing is the public-facing marketing site for DraftCrane, served at **draftcrane.com**. It is a static Astro site deployed to Cloudflare Pages. It is completely separate from the DraftCrane application (draftcrane.app / dc-console repo).

## Tech Stack

| Layer | Technology | Notes |
|---|---|---|
| Framework | Astro (static output) | Zero client-side JS by default |
| Styling | Tailwind CSS v4 | Via @tailwindcss/vite plugin |
| Blog | MDX + Astro Content Collections | Type-safe frontmatter |
| Hosting | Cloudflare Pages | CDN at edge, auto-deploy from GitHub |
| Analytics | Cloudflare Web Analytics | Privacy-first, no cookies |

## Build Commands

```bash
npm run dev          # Local dev server
npm run build        # Production build (typecheck + build)
npm run preview      # Preview production build
npm run typecheck    # Astro check
npm run lint         # ESLint
npm run format       # Prettier format
npm run format:check # Prettier check (CI)
```

## Key Directories

- `src/pages/` — Astro pages (homepage, how-it-works, blog, legal, 404)
- `src/layouts/` — BaseLayout, PageLayout, BlogPostLayout
- `src/components/` — Nav, Footer, CTAButton, section components
- `src/content/blog/` — MDX blog posts with frontmatter
- `src/content.config.ts` — Content Collections schema
- `public/` — Static assets, security headers, favicon

## Design Principles

1. **iPad-first.** Safari on iPad is the primary test target.
2. **Zero client-side JS.** Astro static mode. No hydration.
3. **One CTA per viewport.** "Start writing free" with UTM parameters.
4. **Real product UI only.** No stock photos, no mockups.

## Copy Rules

- Never use: "platform," "workflow," "integrate," "seamless," "powerful," "game-changing," "leverage"
- CTA text is always "Start writing free" (not "Get started" or "Sign up")
- No exclamation points in body copy
- Voice: calm, experienced, un-hyped

## CTA Links

All CTAs link to: `https://draftcrane.app?utm_source=marketing&utm_medium=web&utm_campaign=[campaign]`

Campaign values: `nav`, `homepage-hero`, `homepage-footer`, `how-it-works`, `blog-[slug]`

## Blog Posts

Blog posts are MDX files in `src/content/blog/`. Required frontmatter:
- `title` (max 100 chars)
- `description` (max 155 chars)
- `publishedDate` (date)
- `author` (must be "Alex Hale")
- `tags` (array of: professional-book-problem, nonfiction-writing-craft, progress-signals)
- `readingTime` (positive integer)
- `draft` (boolean, default false — drafts excluded from production build)
