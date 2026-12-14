// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import { tools } from './src/data/tools.ts';
import { updates } from './src/data/updates.ts';

// Canonical domain: https://toolhatch.net (Cloudflare Pages, 2026-12-02).
// SITE_URL overrides it; local dev and preview builds keep their own origin so canonicals
// and the sitemap never point at the wrong host.
const site =
  process.env.SITE_URL ||
  (process.env.CF_PAGES_BRANCH === 'main' || process.env.VERCEL_ENV === 'production'
    ? 'https://toolhatch.net'
    : process.env.CF_PAGES_URL || 'http://localhost:4321');

// Sitemap lastmod comes from real content dates only: each tool's registry date, the newest
// tool date for listing pages, and the newest "What's new" entry for that page. Pages with no
// tracked date get no lastmod rather than the build time.
const maxDate = (dates) => dates.reduce((a, b) => (b > a ? b : a), '');
const toolDate = new Map(tools.map((t) => [t.slug, t.updated]));
const newestTool = maxDate(tools.map((t) => t.updated));
function withLastmod(item) {
  const path = new URL(item.url).pathname.replace(/^\/|\/$/g, '');
  let date = '';
  if (toolDate.has(path)) date = toolDate.get(path);
  else if (path.startsWith('category/')) date = maxDate(tools.filter((t) => t.category === path.slice(9)).map((t) => t.updated));
  else if (path === '' || path === 'tools') date = newestTool;
  else if (path === 'whats-new') date = maxDate(updates.map((u) => u.date));
  return date ? { ...item, lastmod: `${date}T00:00:00.000Z` } : item;
}

export default defineConfig({
  site,
  output: 'static',
  trailingSlash: 'always',
  build: { inlineStylesheets: 'never', format: 'directory' },
  vite: { build: { assetsInlineLimit: 0 } },
  integrations: [sitemap({ serialize: (item) => withLastmod(item) })],
});
