// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// Final domain is set with SITE_URL in Vercel. The fallback is used for local builds only.
const site = process.env.SITE_URL || 'https://toolhatch.app';

export default defineConfig({
  site,
  output: 'static',
  trailingSlash: 'always',
  build: { inlineStylesheets: 'never', format: 'directory' },
  vite: { build: { assetsInlineLimit: 0 } },
  integrations: [sitemap()],
});
