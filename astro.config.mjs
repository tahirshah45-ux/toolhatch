// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// Canonical domain: https://toolhatch.net (Cloudflare Pages, 2026-12-02).
// SITE_URL overrides it; local dev and preview builds keep their own origin so canonicals
// and the sitemap never point at the wrong host.
const site =
  process.env.SITE_URL ||
  (process.env.CF_PAGES_BRANCH === 'main' || process.env.VERCEL_ENV === 'production'
    ? 'https://toolhatch.net'
    : process.env.CF_PAGES_URL || 'http://localhost:4321');

export default defineConfig({
  site,
  output: 'static',
  trailingSlash: 'always',
  build: { inlineStylesheets: 'never', format: 'directory' },
  vite: { build: { assetsInlineLimit: 0 } },
  integrations: [sitemap({ lastmod: new Date() })],
});
