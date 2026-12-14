# Changelog

All notable changes to ToolHatch are recorded here. The format follows [Keep a Changelog](https://keepachangelog.com/en/1.1.0/).

## [Unreleased]

### Added
- Tip Calculator (`/tip-calculator/`): tip and per-person share, tip on the amount before tax, round each share up to the dollar. Engine `tip()` in `engine/src/dates.js`.
- Time Zone Converter (`/time-zone-converter/`): converts a date and time between zones with the browser's own time zone rules, flags skipped and repeated times on daylight saving days, compares several zones at once. Engine in `engine/src/timezone.js`.
- "What's new" page (`/whats-new/`) listing every update with its date, linked in the footer. Entries live in `src/data/updates.ts`.
- "Last updated" date on every tool page, from a new `updated` field in the registry. Dates were taken from git history. The same date now feeds `dateModified` in the page schema and the sitemap `lastmod`, instead of the build date.
- Introductions on the 9 category pages and the All tools page.
- `scripts/check-content.mjs` (part of `npm run check:tools`): every tool has a real, non-future `updated` date and a guide, titles fit in 60 characters, and What's new dates are valid and newest first.

### Changed
- About page: how the tools work, how they are tested, how pages are written, and the latest update.
- Shorter titles for Color Palette Generator and Image Color Picker, so both fit in 60 characters.
- Content Security Policy allows Cloudflare Web Analytics (`static.cloudflareinsights.com` for the script, `cloudflareinsights.com` for the beacon). Privacy page describes it.
- Proposed the next 6 tools in `docs/ROADMAP.md`.

### Added
- Guides and extra FAQs on the remaining 48 tool pages, so every tool page now has a guide in `src/data/guides.ts`.

## [0.4.0] - 2026-12-01

### Added
- Phase 2 batch A, 15 tools: Kg to Lbs, Cm to Inches, Mm to Inches, Km to Miles, Feet to Meters, Liters to Gallons, Age Calculator, Days Between Dates, Loan Calculator, Discount Calculator, HEX to RGB, Color Contrast Checker, Color Palette Generator, Image Color Picker, Signature Generator.
- New Color category.
- `engine/src/units.js`, `color.js`, `dates.js` with tests (`scripts/check-phase2.mjs`).
- llms.txt, Organization schema, WebSite SearchAction, CollectionPage schema on categories, explicit AI crawler rules in robots.txt.

### Changed
- Meta descriptions 120–160 characters and titles 60 characters or less on every page.
- Desktop navigation switches to the side menu below 1180 px so categories never wrap.

### Added
- Guides and extra FAQs on the 10 highest-demand tool pages (compress, merge, split PDF; PDF to JPG; JPG to PDF; HEIC to JPG; compress, resize image; image to text; PNG to JPG), in `src/data/guides.ts`.
- Search Console and Bing verification tags from environment variables.

## [0.3.0] - 2026-11-30

### Added
- 11 image tools: Compress Image, Resize Image, Crop Image, HEIC to JPG, Image to Text (OCR), PNG to JPG, JPG to PNG, WebP to JPG, WebP to PNG, PNG to WebP, JPG to WebP.
- `engine/src/image.js` with tests (`scripts/check-image.mjs`).
- Mobile side menu with every tool, grouped by category.
- Sitemap `lastmod` dates.

### Fixed
- Canonical URLs, Open Graph URLs and the sitemap used a domain that is not live yet. They now use `SITE_URL`, or the Vercel production URL when it is not set.

## [0.2.0] - 2026-11-30

### Added
- 10 PDF tools that run in the browser: Merge PDF, Split PDF, Compress PDF (basic and strong), JPG to PDF, PDF to JPG, Rotate PDF, Organize PDF Pages, Add Page Numbers to PDF, Watermark PDF, PDF Metadata Editor.
- `engine/src/pdf.js` with tests (`scripts/check-pdf.mjs`).
- Shared file picker with drag and drop, reordering and 100 MB per-file limit.
- PDF.js fonts, character maps and WASM served from the site's own origin.

### Changed
- Content Security Policy allows `wasm-unsafe-eval` for PDF.js image decoders.

## [0.1.0] - 2026-11-30

### Added
- Astro static site with the ToolHatch brand, homepage search and category filters.
- MIT engine (`engine/`) with tests for every function.
- 22 browser tools: JSON Formatter, Base64, URL Encode/Decode, YAML ↔ JSON, UUID Generator, SHA Hash Generator, JWT Decoder, Word Counter, Case Converter, Text Cleaner, Password Generator, QR Code Generator, Meta Tag Generator, Robots.txt Generator, Slug Generator, SERP Snippet Preview, UTM Builder, Keyword Density Checker, Celsius to Fahrenheit, Percentage Calculator, Margin Calculator, Salary to Hourly Calculator.
- Structured data, sitemap, robots.txt, About, Contact, Privacy and Terms pages.
- Security headers for Vercel (CSP, HSTS, frame-ancestors, Permissions-Policy).
