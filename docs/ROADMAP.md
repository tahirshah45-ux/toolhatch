# ToolHatch roadmap

Source plans: 911 Makers project docs 33 (free tools site plan) and 34 (domains, ads, Founder Office).

## Phase 1 (weeks 1–3): 45 tools
- [x] Batch 1: 22 tools (developer, text, generators, SEO, converters, calculators). Engine tests and browser QA pass.
- [x] Batch 2: 10 PDF tools (pdf-lib, PDF.js): merge, split, compress (basic and strong), JPG to PDF, PDF to JPG, rotate, organize (reorder and delete), page numbers, watermark, metadata editor. Engine tests and browser QA with real files pass.
- [x] Batch 3: 11 image tools: compress, resize, crop, HEIC to JPG, image to text (OCR), PNG/JPG/WebP converters (6 pages). Browser QA with real files pass.
- [x] Mobile side menu (native popover, no JavaScript) and canonical URLs fixed to the live domain.
- [ ] Domain bought and connected (Founder approval), Search Console and Bing Webmaster verified, sitemap submitted.

## Phase 2 (weeks 4–7): +40 tools
- [x] Batch A (15): 6 unit converters (kg/lbs, cm/in, mm/in, km/mi, ft/m, L/gal), age, days between dates, loan, discount, HEX/RGB/HSL converter, contrast checker, palette generator, image color picker, signature generator.

### Proposed next 6 tools (2026-12-14, waiting for Founder approval)
Picked from Batch B because each answers a common everyday search and reuses code that already ships (the unit converter engine or the calculator layout), so each can be built, tested and given a full guide in about a day.
- Week 1: Ounces to Grams, Milliliters to Ounces (US fluid ounces), Mph to Km/h. All three use `UnitConverter` and `engine/src/units.js`.
- Week 2: Inches to Feet (shows feet and inches, reuses `feetInches`), Tip Calculator (split the bill, round up), Time Zone Converter (uses the browser's built-in time zone data, so no server).
Each ships with its registry entry, a guide, tests in `scripts/check-phase2.mjs`, a What's new entry and a real `updated` date.

- [ ] Batch B (next): more unit pairs with demand (oz/g, ml/oz, inches/feet, mph/kmh), BMI, tip, GPA, time zone, word-to-number tools, PSD to PNG.
Long-tail converters and calculators from doc 33 section 5.2, color palette tools, contrast checker, signature generator.

## Phase 3 (weeks 8–12): +35 tools
Server SEO tools (meta analyzer, header checker, redirect checker, broken links) behind SSRF-safe Vercel functions, US tax and small-business calculators, Founder's niche list.

## Ads
1. Launch with ads off. Add Adsterra banner/native only after the domain is live (no popunder, social bar or push).
2. At 30+ tools with all policy pages: remove Adsterra, add AdSense code site-wide, `ads.txt`, consent message, request review.
3. After approval: rewarded ads (opt-in) for premium actions only.

## Founder Office
Tool Sites module on 911 HQ Founder Office (911makers.com/founder): sites, repos, deploy status, AdSense + Adsterra earnings, Search Console. Keys in Vercel env only.
