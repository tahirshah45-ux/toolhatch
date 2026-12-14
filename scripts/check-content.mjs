// Content checks for the tool registry, guides and the What's new log. Run: npm run check:tools
// Reads the TypeScript data files as text so it needs no build step.
import { readFileSync } from 'node:fs';

const read = (p) => readFileSync(new URL(`../${p}`, import.meta.url), 'utf8');
const t = (name, fn) => { try { fn(); console.log('ok  ', name); } catch (e) { console.error('FAIL', name, '\n', e.message); process.exitCode = 1; } };
const today = new Date().toISOString().slice(0, 10);
const isDate = (d) => /^\d{4}-\d{2}-\d{2}$/.test(d) && !Number.isNaN(Date.parse(`${d}T00:00:00Z`));

const registry = read('src/data/tools.ts');
const entries = [...registry.matchAll(/slug: '([a-z0-9-]+)'[\s\S]*?updated: '([^']*)'[\s\S]*?title: '((?:[^'\\]|\\.)*)'/g)]
  .map(([, slug, updated, title]) => ({ slug, updated, title: title.replace(/\\'/g, "'") }));
const slugs = [...registry.matchAll(/slug: '([a-z0-9-]+)'/g)].map((m) => m[1]);
const guides = read('src/data/guides.ts');
const updates = [...read('src/data/updates.ts').matchAll(/date: '([^']*)'/g)].map((m) => m[1]);

t('every tool has a real updated date', () => {
  if (entries.length !== slugs.length) throw new Error(`${slugs.length} tools but ${entries.length} have an updated date`);
  for (const e of entries) {
    if (!isDate(e.updated)) throw new Error(`${e.slug}: "${e.updated}" is not YYYY-MM-DD`);
    if (e.updated > today) throw new Error(`${e.slug}: ${e.updated} is in the future`);
  }
});
t('every tool has a guide', () => {
  const missing = slugs.filter((s) => !guides.includes(`'${s}': {`));
  if (missing.length) throw new Error(`no guide for: ${missing.join(', ')}`);
});
t('page titles fit in 60 characters with " | ToolHatch"', () => {
  const long = entries.filter((e) => `${e.title} | ToolHatch`.length > 60).map((e) => `${e.slug} (${e.title.length + 12})`);
  if (long.length) throw new Error(`too long: ${long.join(', ')}`);
});
t("What's new dates are real and newest first", () => {
  if (!updates.length) throw new Error('no entries');
  updates.forEach((d, i) => {
    if (!isDate(d)) throw new Error(`"${d}" is not YYYY-MM-DD`);
    if (d > today) throw new Error(`${d} is in the future`);
    if (i && d > updates[i - 1]) throw new Error(`${d} is out of order`);
  });
});
