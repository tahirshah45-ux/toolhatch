<p align="center">
  <img src=".github/assets/banner.png" alt="ToolHatch: free online tools that run in your browser" width="820">
</p>

<p align="center">
  <strong>Free online tools that run in the browser. No sign-up. Nothing uploaded.</strong><br>
  A 911 Makers product · Astro static site · Deployed on Vercel
</p>

<p align="center">
  <img alt="Tools live" src="https://img.shields.io/badge/tools-22%20live-111317?style=flat-square">
  <img alt="Engine license" src="https://img.shields.io/badge/engine-MIT-2B4FE0?style=flat-square">
  <img alt="Site license" src="https://img.shields.io/badge/site-All%20rights%20reserved-FFC23D?style=flat-square&labelColor=111317">
</p>

---

## Status

| Item | State |
|---|---|
| Phase 1, batch 1 (22 tools) | Implemented, engine tests pass, browser QA pass |
| Domain | Not bought yet. `SITE_URL` falls back to `https://toolhatch.app` |
| Ads | Off (`PUBLIC_ADS_ENABLED=false`). See `docs/ROADMAP.md` |
| PDF and image tools | Next batch |

## Run locally

```bash
npm install
npm run dev            # http://localhost:4321
npm run check:tools    # engine tests
npm run build          # static output in dist/
```

Node 20 or newer.

## Project layout

```
toolhatch/
├── engine/                 MIT-licensed processing code (pure functions, no DOM)
│   └── src/index.js
├── src/
│   ├── data/tools.ts       Tool registry: one entry = one page at /<slug>/
│   ├── tools/              One UI component per tool (+ _ui.js helpers)
│   ├── layouts/            Base, ToolLayout (schema, FAQ, related), Prose
│   ├── components/         Header, Footer, Logo, ToolCard, AdSlot
│   ├── pages/              Home, /tools/, /category/<id>/, legal pages, [slug]
│   └── styles/             tokens.css (ToolHatch brand), global.css
├── public/                 favicon.svg, og-default.png
├── scripts/check-tools.mjs Engine tests
├── docs/ROADMAP.md
└── vercel.json             Security headers (CSP, HSTS, frame, referrer)
```

## Add a tool

1. Write the logic as a pure function in `engine/src/index.js` and add a test in `scripts/check-tools.mjs`.
2. Create `src/tools/<Name>.astro` with the UI.
3. Add the registry entry in `src/data/tools.ts` (title ≤ 60 chars, description ≤ 155, intro, 3 steps, 2+ FAQs, related slugs).
4. Map the slug to the component in `src/pages/[slug].astro`.
5. `npm run check:tools && npm run build`, then test the page with real input.

A tool is listed only when it works end to end. No "coming soon" pages.

## Deploy (Vercel)

- Import this repo as its own Vercel project. Framework preset: Astro. Root: repository root.
- Environment variables: `SITE_URL`, `PUBLIC_ADS_ENABLED`, `PUBLIC_CONTACT_EMAIL` (see `.env.example`).
- AdSense needs a custom domain. A `*.vercel.app` address will not be approved.

## License

- Website (name, logo, design, content): © 2026 911 Makers. All rights reserved.
- `engine/`: MIT License.
- Third-party packages: see [`THIRD_PARTY_NOTICES.md`](THIRD_PARTY_NOTICES.md).

Website by [911 Makers](https://911makers.com).
