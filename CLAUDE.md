# ToolHatch repository rules

ToolHatch is a standalone 911 Makers product. It is never merged into 911makers.com, GrowthOS, the portfolio site, AIwithTahir or another tool site. Each tool site (ToolHatch, the PDF site, the SEO site, niche sites) has its own repository, brand, design and Vercel project.

## Git
- Commits are authored as `tahirshah45-ux`. Never force push to `main`.
- Never commit `.env*` files or keys. Keys live in Vercel environment variables only.

## Product rules
- Browser-side processing by default. User files and text never reach a server unless a tool cannot work otherwise (then document it on the page and in /privacy/).
- Only list tools that work end to end. No placeholder success states, no "coming soon" pages in the index.
- Every tool page: registry entry with unique title, description, intro, 3 steps, 2+ FAQs, related tools.
- Do not copy text, icons, layouts or code from reference sites (All Free Tools, iLovePDF, Semrush, Ahrefs). Research only.
- Licenses: no AGPL or GPL dependencies. LGPL only as an unmodified, separately loaded library. Add every new package to THIRD_PARTY_NOTICES.md.
- Ads: never forced. Rewarded ads are opt-in and skippable; skipping must not block the basic tool. Ad code lives only in `AdSlot.astro` / layout, never inside tool UIs. Max 3 ad units per page, none over tool inputs or download buttons.
- Keep the ToolHatch design tokens (`src/styles/tokens.css`). Do not reuse 911 Makers or other tool sites' styles.
- Writing: clear American English, active voice, no marketing filler.
- Footer keeps "© 911 Makers. All rights reserved" and the "Website by 911 Makers" link.

## Before a release
`npm run check:tools`, `npm run build`, open each changed tool with real input on desktop and a 390 px phone width, check keyboard focus and contrast, check no console or CSP errors.

## README stays designed (Founder, 2026-12-28)

- The README on `main` is always designed and current, never text heavy: banner, badges, one-line nav, short sections, tables or diagrams.
- Every PR that changes what this repo does, its setup or its usage also updates `README.md` in the same PR, keeping the design.
- Reference style: the designed README in the `storyhatch` repo.
