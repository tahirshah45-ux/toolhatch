// Public "What's new" log. One entry per shipped update, newest first.
// Dates come from git history (the day the change reached main). Add an entry in the same
// pull request as the change, and set its date to the day it merges. Never guess a date.

export interface Update { date: string; title: string; items: string[] }

export const updates: Update[] = [
  {
    date: '2026-12-14',
    title: 'Tip Calculator and Time Zone Converter',
    items: [
      'Tip Calculator: works out the tip and each person\'s share, can tip on the amount before tax, and can round each share up to the dollar.',
      'Time Zone Converter: converts a date and time between cities, with daylight saving worked out for the exact day, and compares several cities at once.',
    ],
  },
  {
    date: '2026-12-14',
    title: 'Update dates, this page and clearer category pages',
    items: [
      'Every tool page now shows the date it was last updated, taken from its change history.',
      'Started this What\'s new page, linked in the footer.',
      'Category pages and the All tools page now explain what the tools in them do, and the About page explains how the tools work and are tested.',
      'The Privacy page now describes the cookie-free visit counts from Cloudflare Web Analytics.',
    ],
  },
  {
    date: '2026-12-14',
    title: 'Guides on every tool page',
    items: [
      'Added a guide to the 48 tool pages that did not have one yet, so all 58 tools now have one.',
      'Each guide explains when to use the tool, walks through a worked example or the exact formula, lists its limits, and answers one or two more common questions.',
    ],
  },
  {
    date: '2026-12-06',
    title: 'Search clean-up',
    items: [
      'Preview copies of the site on Cloudflare Pages addresses now tell search engines not to index them, so only toolhatch.net appears in results.',
    ],
  },
  {
    date: '2026-12-02',
    title: 'New home at toolhatch.net',
    items: [
      'ToolHatch moved to its own domain, toolhatch.net. The old Vercel address now redirects here.',
      'Added security headers and the ads.txt file.',
    ],
  },
  {
    date: '2026-12-01',
    title: '15 new tools and a Color category',
    items: [
      'Converters: Kg to Lbs, Cm to Inches, Mm to Inches, Km to Miles, Feet to Meters and Liters to Gallons.',
      'Calculators: Age Calculator, Days Between Dates, Loan Calculator and Discount Calculator.',
      'Color: HEX to RGB, Color Contrast Checker, Color Palette Generator and Image Color Picker.',
      'Generators: Signature Generator.',
      'Rewrote page titles and descriptions so each one fits in search results.',
    ],
  },
  {
    date: '2026-11-30',
    title: 'ToolHatch launches',
    items: [
      '22 tools for developers, text, SEO, generators, converters and calculators.',
      '10 PDF tools, including Merge, Split and Compress PDF, all running in the browser.',
      '11 image tools, including Compress Image, Resize Image, HEIC to JPG and Image to Text.',
      'Guides and extra questions on the 10 most-used tools.',
    ],
  },
];
