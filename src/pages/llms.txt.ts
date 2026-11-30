import type { APIRoute } from 'astro';
import { activeCategories, toolsIn, tools } from '../data/tools';

// llms.txt: a plain summary of the site for AI assistants (https://llmstxt.org).
export const GET: APIRoute = ({ site }) => {
  const u = (p: string) => new URL(p, site).href;
  const out = [
    '# ToolHatch',
    '',
    `> ToolHatch is a free collection of ${tools.length} online tools for PDF files, images, colors, SEO, developers, text, unit conversions and calculations. Every tool runs in the web browser: files and text are processed on the user's device and are not uploaded. No account is needed. Created by Tahir Shah Bukhari and maintained by 911 Makers (https://911makers.com). The processing engine is open source under the MIT License: https://github.com/tahirshah45-ux/toolhatch`,
    '',
  ];
  for (const c of activeCategories()) {
    out.push(`## ${c.name} tools`, '');
    for (const t of toolsIn(c.id)) out.push(`- [${t.name}](${u(`/${t.slug}/`)}): ${t.intro}`);
    out.push('');
  }
  out.push('## About', '', `- [About ToolHatch](${u('/about/')}): who runs the site and how the tools work`, `- [Privacy](${u('/privacy/')}): data handling`, `- [All tools](${u('/tools/')}): every tool by category`, '');
  return new Response(out.join('\n'), { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
