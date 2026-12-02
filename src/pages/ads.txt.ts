import type { APIRoute } from 'astro';
import { adsTxtLines } from '../lib/ads';

// Authorized ad sellers. Filled from PUBLIC_ADSENSE_CLIENT and PUBLIC_ADS_TXT_EXTRA at build time.
export const GET: APIRoute = () => {
  const lines = adsTxtLines();
  const body = lines.length ? lines.join('\n') : '# No ad sellers authorized yet.';
  return new Response(body + '\n', { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
