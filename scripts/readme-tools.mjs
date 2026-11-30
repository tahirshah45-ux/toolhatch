// Writes the tool table into README.md between the tools markers.
// Run: npm run readme:tools   ·   CI runs it with --check and fails if README is out of date.
import { readFileSync, writeFileSync } from 'node:fs';
import { tools, categories } from '../src/data/tools.ts';

const site = 'https://toolhatch.app';
const rows = [];
for (const c of categories) {
  const list = tools.filter((t) => t.category === c.id);
  if (!list.length) continue;
  rows.push(`| **${c.name}** | ${list.map((t) => `[${t.name}](${site}/${t.slug}/)`).join(' · ')} |`);
}
const table = ['| Category | Tools |', '|---|---|', ...rows].join('\n');
const block = `<!-- tools:start -->\n${table}\n\n<sub>${tools.length} tools live. Generated from \`src/data/tools.ts\` by \`npm run readme:tools\`.</sub>\n<!-- tools:end -->`;

const readme = readFileSync('README.md', 'utf8');
const next = readme.replace(/<!-- tools:start -->[\s\S]*?<!-- tools:end -->/, block)
  .replace(/tools-\d+%20live/g, `tools-${tools.length}%20live`);
if (process.argv.includes('--check')) {
  if (next !== readme) { console.error('README tool table is out of date. Run: npm run readme:tools'); process.exit(1); }
  console.log('README tool table is up to date.');
} else {
  writeFileSync('README.md', next);
  console.log(`README updated with ${tools.length} tools.`);
}
