// Ad configuration, read once at build time from public env vars.
// Nothing ad-related is rendered or allowed by the CSP unless these are set.
//
// PUBLIC_ADSENSE_CLIENT     ca-pub-XXXXXXXXXXXXXXXX. Adds the AdSense script to every page
//                           (needed for site review and Auto ads) and the Google line in ads.txt.
// PUBLIC_ADS_ENABLED        "true" to render the in-page ad slots.
// PUBLIC_AD_PROVIDER        "adsense" (default) or "adsterra". Picks what the slots show.
// PUBLIC_ADSENSE_SLOT_TOOL  AdSense display unit ID for the slot below each tool.
// PUBLIC_ADSENSE_SLOT_HOME  AdSense display unit ID for the slot below the home grid.
// PUBLIC_ADSTERRA_HOST      Script host from the Adsterra banner code, e.g. www.highperformanceformat.com
// PUBLIC_ADSTERRA_KEY_WIDE  Adsterra 728x90 banner key.
// PUBLIC_ADSTERRA_KEY_NARROW Adsterra 320x50 banner key (phones).
// PUBLIC_ADS_TXT_EXTRA      Extra ads.txt lines from other networks, separated by "|".

const env = import.meta.env;
const clean = (v: unknown) => (typeof v === 'string' ? v.trim() : '');

const client = clean(env.PUBLIC_ADSENSE_CLIENT);
export const adsenseClient = /^ca-pub-\d{10,20}$/.test(client) ? client : '';
export const adsEnabled = clean(env.PUBLIC_ADS_ENABLED) === 'true';
export const adProvider: 'adsense' | 'adsterra' = clean(env.PUBLIC_AD_PROVIDER) === 'adsterra' ? 'adsterra' : 'adsense';

const slotId = (v: unknown) => (/^\d{6,20}$/.test(clean(v)) ? clean(v) : '');
export const adsenseSlots: Record<string, string> = {
  tool: slotId(env.PUBLIC_ADSENSE_SLOT_TOOL),
  home: slotId(env.PUBLIC_ADSENSE_SLOT_HOME),
};

const host = clean(env.PUBLIC_ADSTERRA_HOST).replace(/^https?:\/\//, '').replace(/\/.*$/, '');
export const adsterra = {
  host: /^[a-z0-9.-]+\.[a-z]{2,}$/i.test(host) ? host : '',
  wide: /^[a-f0-9]{16,64}$/i.test(clean(env.PUBLIC_ADSTERRA_KEY_WIDE)) ? clean(env.PUBLIC_ADSTERRA_KEY_WIDE) : '',
  narrow: /^[a-f0-9]{16,64}$/i.test(clean(env.PUBLIC_ADSTERRA_KEY_NARROW)) ? clean(env.PUBLIC_ADSTERRA_KEY_NARROW) : '',
};

export function adsTxtLines(): string[] {
  const lines: string[] = [];
  if (adsenseClient) lines.push(`google.com, ${adsenseClient.replace('ca-', '')}, DIRECT, f08c47fec0942fa0`);
  for (const l of clean(env.PUBLIC_ADS_TXT_EXTRA).split('|')) {
    const line = l.trim();
    if (line && /^[\w.-]+\s*,\s*[\w-]+\s*,\s*(DIRECT|RESELLER)/i.test(line)) lines.push(line);
  }
  return lines;
}
