# ToolHatch roadmap

The full plan to the end, by phase. Updated every Monday from that week's SEOHatch crawl of toolhatch.net, the Search Console numbers and the work merged that week (see "Weekly update" at the end).

Last updated: 2026-12-14 (first version of this plan).

Source plans: 911 Makers project docs 33 (free tools site plan) and 34 (domains, ads, Founder Office), and the Founder's approved tool list of 2026-12-14.

Labels: **Done** (merged and live), **In review** (open pull request), **Approved** (Founder approved, not built), **Proposed** (needs Founder approval), **Founder** (only the Founder can do it).

## This week (2026-12-14 to 2026-12-20)

Numbers this week:
- SEOHatch crawl of toolhatch.net: none yet. The weekly crawl (Monday 04:17 UTC) starts once the crawl schedule change in the SeoHatch repo is merged.
- Search Console: not read yet for this plan. Target: 60 of 73 pages indexed, held for 2 weekly checks in a row.
- Last site update: 2026-12-14 (guides on all 58 tool pages).

Done:
- Guides on the 48 tool pages that had none, so all 58 tool pages have one (PR #4, merged 2026-12-14).
- What's new page, real "Last updated" dates, category intros, About page, two shorter titles, Cloudflare Web Analytics allowed in the CSP (PR #5, merged 2026-12-14).
- Font package patch updates (PRs #6 to #9, merged 2026-12-14).
- SEOHatch field notes: no 100/100 while a check fails, Cloudflare email links, CSP check (SeoHatch PR #3, merged 2026-12-14).

Next:
- Founder: add toolhatch.net in Bing Webmaster Tools (import from Search Console) and submit `https://toolhatch.net/sitemap-index.xml`.
- Build Tip Calculator and Time Zone Converter (Phase 2, Batch B).

## Phase 1: launch with 45 tools (Done, 2026-11-30)

- [x] Batch 1: 22 tools (developer, text, generators, SEO, converters, calculators).
- [x] Batch 2: 10 PDF tools: merge, split, compress (basic and strong), JPG to PDF, PDF to JPG, rotate, organize, page numbers, watermark, metadata editor.
- [x] Batch 3: 11 image tools: compress, resize, crop, HEIC to JPG, image to text (OCR), and six PNG, JPG and WebP converters.
- [x] Mobile side menu and canonical URLs on the live domain.
- [x] Domain toolhatch.net connected on Cloudflare Pages (2026-12-01) and verified in Search Console (2026-12-02).
- [ ] **Founder:** verify toolhatch.net in Bing Webmaster Tools and submit the sitemap. Bing lost verification of the old toolhatch.vercel.app on 2026-12-10.

Phase 1 shipped 43 tools against the 45 planned.

## Phase 2: +40 tools (in progress, 15 of 40 done)

### Batch A (Done, 2026-12-01)
- [x] 15 tools: 6 unit converters (kg/lbs, cm/in, mm/in, km/mi, ft/m, L/gal), age, days between dates, loan, discount, HEX/RGB/HSL converter, contrast checker, palette generator, image color picker, signature generator.

### Content pass (Done, 2026-12-14)
- [x] Guides on every tool page (PR #4).
- [x] What's new page, "Last updated" dates, category intros, About page (PR #5, 2026-12-14).

### Batch B: Founder-approved tools (Approved, 2026-12-14; Percentage Calculator swapped for Profit Margin and Markup, 2026-12-14)
Build in this order, 2 or 3 a week. Each one ships with its registry entry, a guide, engine tests, a What's new entry and a real `updated` date, and passes `npm run check:tools`, `npm run build` and a browser check at 1440 px and 390 px with no console or CSP errors.

| # | Tool | Planned week | Notes |
|---|---|---|---|
| 1 | Tip Calculator | 2026-12-14 | Bill, tip percent, split between people, round up. Calculator layout already exists. |
| 2 | Time Zone Converter | 2026-12-14 | Uses the browser's built-in time zone data (`Intl`), so no server and no data file to maintain. Must handle daylight saving dates correctly; tests cover a DST change. |
| 3 | Invoice Generator | 2026-12-21 | Fill in seller, client, items and tax, download a PDF made in the browser with pdf-lib (already a dependency). Nothing stored. |
| 4 | US Sales Tax Calculator | 2026-12-21 | Base rate for each state comes from that state's own revenue department page, and the page shows the date each rate was checked. Local city and county rates are not included unless the user enters one, and the page says so. |
| 5 | Profit Margin and Markup Calculator | 2026-12-28 | Cost and price in, margin and markup out, or work back to a price from a target margin or markup. Shows why a 50% markup is only a 33% margin. Replaces the Percentage Calculator, which is already live at `/percentage-calculator/`. |
| 6 | Business Days Calculator | 2026-12-28 | Working days between two dates, or a date N working days away, excluding weekends and, optionally, US federal holidays computed by rule. Builds on the Days Between Dates engine. |

### Batch B: remaining candidates (Proposed, need Founder approval)
From doc 33 and the earlier Batch B list: Ounces to Grams, Milliliters to Ounces (US), Mph to Km/h, Inches to Feet, BMI Calculator, GPA Calculator, word-to-number tools, PSD to PNG. The four unit pairs reuse `UnitConverter` and take about a day each. With the 6 approved tools, these bring Phase 2 to 29 of 40; the last 11 come from doc 33 section 5.2 and are listed for approval when Batch B is done.

## Phase 3: +35 tools (Planned)

- Server SEO tools: meta tag analyzer, HTTP header checker, redirect checker, broken link checker. These fetch other sites, so they run behind SSRF-safe functions (block private and internal addresses, follow a limited number of redirects, time out, rate limit) and are documented on the Privacy page, since they are the first tools that send something to a server.
- US tax and small-business calculators beyond Batch B (for example paycheck, self-employment tax and break-even), each with a dated source for any rate.
- The Founder's niche list (doc 34).
- Exact list of 35: **Founder to approve** at the start of Phase 3.

## AdSense readiness (in progress)

Status: AdSense turned toolhatch.net down for "Low-value content" on 2026-12-13. Site ownership is verified, the AdSense code and `ads.txt` are live.

Steps, in order:
1. [x] Guides on every tool page (PR #4, 2026-12-14).
2. [x] What's new page, real "Last updated" dates, category intros, About page (PR #5, 2026-12-14).
3. [ ] **Founder:** Bing Webmaster Tools set up and sitemap submitted.
4. [ ] Keep shipping: 2 or 3 Batch B tools a week, each listed on What's new with its date.
5. [ ] SEOHatch crawl of toolhatch.net every Monday: no blockers, no console or CSP errors.
6. [ ] Search Console: at least 60 of 73 pages indexed, held for 2 weekly checks in a row, with impressions and clicks growing week on week.
7. [ ] Nora sends the "ToolHatch ready for AdSense review" card when step 6 holds.
8. [ ] **Founder:** request the review in AdSense and tick "I confirm that I have fixed the issues". Claude never requests the review.

## Ads (after approval)

1. AdSense units in the two existing slots (below each tool and below the home grid), never over inputs or download buttons, at most 3 per page.
2. Remove Adsterra once AdSense is approved; no popunder, social bar or push ads.
3. Rewarded ads, opt-in and skippable, for premium actions only. Skipping never blocks the basic tool.

## Founder Office

Tool Sites module on 911 HQ Founder Office (911makers.com/founder): sites, repos, deploy status, AdSense and Adsterra earnings, Search Console. Keys in environment variables only.

## Weekly update (every Monday)

A pull request every Monday, after the 04:17 UTC SEOHatch crawl, that updates "This week", ticks finished items and moves dates.

Inputs:
- **Crawl:** the toolhatch.net report on the `crawl-reports` branch of `tahirshah45-ux/SeoHatch` (`latest.md` and `latest.json`): verdict, score, blockers and the change list since the previous crawl.
- **Search Console** (property toolhatch.net): indexed pages and the sitemap URL count from Indexing > Pages, and daily clicks and impressions for the last 7 days from Performance. These need a signed-in Search Console, so they come from the Founder, Nora's weekly readiness check, or a Search Console connector. A week that could not be read is written as "not read", never estimated.
- **Work done:** pull requests merged into `main` since the previous Monday, and the newest What's new entry.

Rules: numbers carry their source and date; nothing here requests the AdSense review; tools are only marked Done when they are merged and live.
