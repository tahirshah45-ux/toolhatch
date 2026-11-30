// ToolHatch engine. MIT License, see ../LICENSE.
// Pure functions only: no DOM, no network. Every tool page calls into this file.

// ---------- Text ----------
export function countText(text) {
  const t = String(text ?? '');
  const words = (t.match(/[\p{L}\p{N}][\p{L}\p{N}'’-]*/gu) || []).length;
  const sentences = (t.match(/[^.!?\n]+[.!?]+(\s|$)/g) || []).length || (t.trim() ? 1 : 0);
  const paragraphs = t.split(/\n\s*\n/).filter((p) => p.trim()).length;
  return {
    words,
    characters: [...t].length,
    charactersNoSpaces: [...t.replace(/\s/g, '')].length,
    sentences: t.trim() ? sentences : 0,
    paragraphs,
    readingMinutes: words / 238,
    speakingMinutes: words / 140,
  };
}

export function formatMinutes(m) {
  if (m <= 0) return '0 sec';
  const s = Math.round(m * 60);
  if (s < 60) return `${s} sec`;
  const min = Math.floor(s / 60), rem = s % 60;
  return rem ? `${min} min ${rem} sec` : `${min} min`;
}

const SMALL_WORDS = new Set(['a', 'an', 'the', 'and', 'but', 'or', 'nor', 'for', 'so', 'yet', 'as', 'at', 'by', 'in', 'of', 'on', 'to', 'up', 'via', 'vs', 'per']);

function splitWords(s) {
  return String(s)
    .replace(/([a-z\d])([A-Z])/g, '$1 $2')
    .replace(/[_\-]+/g, ' ')
    .split(/\s+/)
    .filter(Boolean);
}

export function convertCase(text, mode) {
  const t = String(text ?? '');
  switch (mode) {
    case 'upper': return t.toUpperCase();
    case 'lower': return t.toLowerCase();
    case 'title':
      return t.toLowerCase().replace(/[\p{L}\p{N}][\p{L}\p{N}'’]*/gu, (w, offset, all) => {
        const before = all.slice(0, offset);
        const isFirst = !/[\p{L}\p{N}]/u.test(before) || /[.!?:]\s*$/.test(before);
        return !isFirst && SMALL_WORDS.has(w) ? w : w.charAt(0).toUpperCase() + w.slice(1);
      });
    case 'sentence':
      return t.toLowerCase().replace(/(^\s*\p{L}|[.!?]\s+\p{L})/gu, (m) => m.toUpperCase());
    case 'camel': {
      const w = splitWords(t).map((x) => x.toLowerCase());
      return w.map((x, i) => (i ? x.charAt(0).toUpperCase() + x.slice(1) : x)).join('');
    }
    case 'pascal':
      return splitWords(t).map((x) => x.charAt(0).toUpperCase() + x.slice(1).toLowerCase()).join('');
    case 'snake': return splitWords(t).map((x) => x.toLowerCase()).join('_');
    case 'kebab': return splitWords(t).map((x) => x.toLowerCase()).join('-');
    case 'constant': return splitWords(t).map((x) => x.toUpperCase()).join('_');
    default: return t;
  }
}

export function cleanText(text, opts = {}) {
  let t = String(text ?? '').replace(/\r\n?/g, '\n');
  if (opts.tabs) t = t.replace(/\t+/g, ' ');
  if (opts.joinLines) t = t.replace(/([^\n])\n(?!\n)/g, '$1 ');
  if (opts.emptyLines) t = t.replace(/\n\s*\n+/g, '\n');
  if (opts.allBreaks) t = t.replace(/\s*\n\s*/g, ' ');
  if (opts.spaces) t = t.replace(/[  ]{2,}/g, ' ');
  if (opts.trim) t = t.split('\n').map((l) => l.trim()).join('\n').trim();
  return t;
}

// ---------- Encoding ----------
export function base64Encode(text) {
  const bytes = new TextEncoder().encode(String(text ?? ''));
  let bin = '';
  for (let i = 0; i < bytes.length; i += 0x8000) bin += String.fromCharCode(...bytes.subarray(i, i + 0x8000));
  return btoa(bin);
}

export function base64Decode(input) {
  let s = String(input ?? '').trim().replace(/\s+/g, '').replace(/-/g, '+').replace(/_/g, '/');
  if (!/^[A-Za-z0-9+/]*={0,2}$/.test(s)) throw new Error('This is not valid Base64. Only A–Z, a–z, 0–9, +, /, - and _ are allowed.');
  while (s.length % 4) s += '=';
  const bin = atob(s);
  const bytes = Uint8Array.from(bin, (c) => c.charCodeAt(0));
  return new TextDecoder('utf-8', { fatal: true }).decode(bytes);
}

export function urlEncode(text) { return encodeURIComponent(String(text ?? '')); }
export function urlDecode(text) {
  try { return decodeURIComponent(String(text ?? '').replace(/\+/g, ' ')); }
  catch { throw new Error('This text has a % sign that is not followed by two hex digits, so it cannot be decoded.'); }
}

export function decodeJwt(token) {
  const parts = String(token ?? '').trim().split('.');
  if (parts.length < 2) throw new Error('A JWT has three parts separated by dots. This token has ' + parts.length + '.');
  const parse = (p, label) => {
    try { return JSON.parse(base64Decode(p)); }
    catch { throw new Error(`The ${label} is not valid Base64URL-encoded JSON.`); }
  };
  const header = parse(parts[0], 'header');
  const payload = parse(parts[1], 'payload');
  const now = Math.floor(Date.now() / 1000);
  let status = 'No expiry (exp) claim';
  if (typeof payload.exp === 'number') status = payload.exp < now ? 'Expired' : 'Not expired';
  return { header, payload, status, hasSignature: Boolean(parts[2]) };
}

// ---------- JSON ----------
export function formatJson(text, indent = 2) {
  const src = String(text ?? '');
  try {
    const value = JSON.parse(src);
    return { ok: true, output: indent === 0 ? JSON.stringify(value) : JSON.stringify(value, null, indent) };
  } catch (e) {
    return { ok: false, error: describeJsonError(src, e) };
  }
}

function describeJsonError(src, e) {
  const msg = String(e && e.message || e);
  const m = msg.match(/position (\d+)/i);
  const lc = msg.match(/line (\d+) column (\d+)/i);
  if (lc) return `Invalid JSON at line ${lc[1]}, column ${lc[2]}. ${msg}`;
  if (m) {
    const pos = Number(m[1]);
    const before = src.slice(0, pos);
    const line = before.split('\n').length;
    const col = pos - before.lastIndexOf('\n');
    return `Invalid JSON at line ${line}, column ${col}. ${msg}`;
  }
  return `Invalid JSON. ${msg}`;
}

// ---------- SEO ----------
const STOP = new Set('a an and are as at be but by for from has have in is it its of on or that the this to was were will with your you our we they their i me my he she his her them then than so if not no do does did can could should would about into over after before between'.split(' '));

export function slugify(text, { separator = '-', removeStopWords = false, maxLength = 0 } = {}) {
  let words = String(text ?? '')
    .normalize('NFKD').replace(/[̀-ͯ]/g, '')
    .toLowerCase()
    .replace(/&/g, ' and ')
    .replace(/[^a-z0-9]+/g, ' ')
    .trim().split(/\s+/).filter(Boolean);
  if (removeStopWords) {
    const kept = words.filter((w) => !STOP.has(w));
    if (kept.length) words = kept;
  }
  let slug = words.join(separator);
  if (maxLength > 0 && slug.length > maxLength) {
    slug = slug.slice(0, maxLength);
    const cut = slug.lastIndexOf(separator);
    if (cut > 0) slug = slug.slice(0, cut);
  }
  return slug;
}

export function escapeHtmlAttr(s) {
  return String(s ?? '').replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}

export function buildMetaTags(o) {
  const e = escapeHtmlAttr;
  const lines = [];
  if (o.title) lines.push(`<title>${e(o.title)}</title>`);
  if (o.description) lines.push(`<meta name="description" content="${e(o.description)}">`);
  if (o.url) lines.push(`<link rel="canonical" href="${e(o.url)}">`);
  if (o.noindex) lines.push('<meta name="robots" content="noindex, follow">');
  lines.push('<meta property="og:type" content="website">');
  if (o.siteName) lines.push(`<meta property="og:site_name" content="${e(o.siteName)}">`);
  if (o.title) lines.push(`<meta property="og:title" content="${e(o.title)}">`);
  if (o.description) lines.push(`<meta property="og:description" content="${e(o.description)}">`);
  if (o.url) lines.push(`<meta property="og:url" content="${e(o.url)}">`);
  if (o.image) lines.push(`<meta property="og:image" content="${e(o.image)}">`);
  lines.push(`<meta name="twitter:card" content="${o.image ? 'summary_large_image' : 'summary'}">`);
  if (o.title) lines.push(`<meta name="twitter:title" content="${e(o.title)}">`);
  if (o.description) lines.push(`<meta name="twitter:description" content="${e(o.description)}">`);
  if (o.image) lines.push(`<meta name="twitter:image" content="${e(o.image)}">`);
  return lines.join('\n');
}

export const AI_CRAWLERS = ['GPTBot', 'OAI-SearchBot', 'ChatGPT-User', 'ClaudeBot', 'Claude-SearchBot', 'Google-Extended', 'PerplexityBot', 'CCBot', 'Applebot-Extended', 'Bytespider'];

export function buildRobotsTxt({ allowAll = true, disallow = [], sitemap = '', aiPolicy = 'allow', crawlDelay = 0 } = {}) {
  const out = ['User-agent: *'];
  const paths = disallow.map((p) => p.trim()).filter(Boolean).map((p) => (p.startsWith('/') ? p : '/' + p));
  if (!allowAll) out.push('Disallow: /');
  else if (paths.length) paths.forEach((p) => out.push(`Disallow: ${p}`));
  else out.push('Allow: /');
  if (crawlDelay > 0) out.push(`Crawl-delay: ${crawlDelay}`);
  if (aiPolicy === 'block') {
    out.push('');
    AI_CRAWLERS.forEach((b) => out.push(`User-agent: ${b}`));
    out.push('Disallow: /');
  }
  if (sitemap) { out.push(''); out.push(`Sitemap: ${sitemap.trim()}`); }
  return out.join('\n') + '\n';
}

export function buildUtmUrl(base, params) {
  let url;
  try { url = new URL(String(base).trim()); }
  catch { throw new Error('Enter a full URL that starts with http:// or https://.'); }
  if (!/^https?:$/.test(url.protocol)) throw new Error('Only http and https links can carry UTM tags.');
  for (const key of ['utm_source', 'utm_medium', 'utm_campaign', 'utm_term', 'utm_content', 'utm_id']) {
    const v = (params[key] || '').trim();
    if (v) url.searchParams.set(key, v); else url.searchParams.delete(key);
  }
  return url.toString();
}

export function keywordDensity(text, { n = 1, includeStopWords = false, limit = 20 } = {}) {
  const words = (String(text ?? '').toLowerCase().match(/[\p{L}\p{N}][\p{L}\p{N}'’-]*/gu) || []);
  const total = words.length;
  const counts = new Map();
  for (let i = 0; i + n <= words.length; i++) {
    const gram = words.slice(i, i + n);
    if (!includeStopWords) {
      if (n === 1 && STOP.has(gram[0])) continue;
      if (n > 1 && (STOP.has(gram[0]) || STOP.has(gram[n - 1]))) continue;
    }
    const k = gram.join(' ');
    counts.set(k, (counts.get(k) || 0) + 1);
  }
  const rows = [...counts.entries()]
    .filter(([, c]) => n === 1 || c > 1)
    .sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]))
    .slice(0, limit)
    .map(([term, count]) => ({ term, count, density: total ? (count * n * 100) / total : 0 }));
  return { total, rows };
}

// ---------- Generators ----------
const SETS = {
  lower: 'abcdefghijklmnopqrstuvwxyz',
  upper: 'ABCDEFGHIJKLMNOPQRSTUVWXYZ',
  digits: '0123456789',
  symbols: '!@#$%^&*()-_=+[]{};:,.?/~',
};
const AMBIGUOUS = /[Il1O0o]/g;

export function secureRandomInt(max, rand = (arr) => crypto.getRandomValues(arr)) {
  if (max <= 0 || max > 0x100000000) throw new Error('max out of range');
  const limit = Math.floor(0x100000000 / max) * max;
  const buf = new Uint32Array(1);
  let x;
  do { rand(buf); x = buf[0]; } while (x >= limit);
  return x % max;
}

export function generatePassword({ length = 16, lower = true, upper = true, digits = true, symbols = true, avoidAmbiguous = false } = {}) {
  const chosen = [];
  if (lower) chosen.push(SETS.lower);
  if (upper) chosen.push(SETS.upper);
  if (digits) chosen.push(SETS.digits);
  if (symbols) chosen.push(SETS.symbols);
  if (!chosen.length) throw new Error('Pick at least one character type.');
  const sets = chosen.map((s) => (avoidAmbiguous ? s.replace(AMBIGUOUS, '') : s));
  const pool = sets.join('');
  const len = Math.min(128, Math.max(sets.length, Math.floor(length)));
  const chars = sets.map((s) => s[secureRandomInt(s.length)]); // one from each chosen set
  while (chars.length < len) chars.push(pool[secureRandomInt(pool.length)]);
  for (let i = chars.length - 1; i > 0; i--) { const j = secureRandomInt(i + 1); [chars[i], chars[j]] = [chars[j], chars[i]]; }
  return { password: chars.join(''), entropyBits: Math.round(len * Math.log2(pool.length)) };
}

export function strengthLabel(bits) {
  if (bits < 40) return 'Weak';
  if (bits < 60) return 'Fair';
  if (bits < 80) return 'Strong';
  return 'Very strong';
}

export function buildQrPayload(type, f) {
  const esc = (s) => String(s ?? '').replace(/([\\;,:"])/g, '\\$1');
  switch (type) {
    case 'url': return String(f.url ?? '').trim();
    case 'text': return String(f.text ?? '');
    case 'email': {
      const q = new URLSearchParams();
      if (f.subject) q.set('subject', f.subject);
      if (f.body) q.set('body', f.body);
      const qs = q.toString().replace(/\+/g, '%20');
      return `mailto:${String(f.email ?? '').trim()}${qs ? '?' + qs : ''}`;
    }
    case 'phone': return `tel:${String(f.phone ?? '').replace(/[^\d+]/g, '')}`;
    case 'sms': return `SMSTO:${String(f.phone ?? '').replace(/[^\d+]/g, '')}:${f.text ?? ''}`;
    case 'wifi': return `WIFI:T:${f.security || 'WPA'};S:${esc(f.ssid)};P:${f.security === 'nopass' ? '' : esc(f.password)};${f.hidden ? 'H:true;' : ''};`;
    default: return '';
  }
}

// ---------- Converters and calculators ----------
export const cToF = (c) => (c * 9) / 5 + 32;
export const fToC = (f) => ((f - 32) * 5) / 9;
export const cToK = (c) => c + 273.15;

export function round(n, dp = 2) {
  if (!Number.isFinite(n)) return NaN;
  const f = 10 ** dp;
  return Math.round((n + Number.EPSILON) * f) / f;
}

export const percentOf = (pct, value) => (pct / 100) * value;
export const whatPercent = (part, whole) => (whole === 0 ? NaN : (part / whole) * 100);
export const percentChange = (from, to) => (from === 0 ? NaN : ((to - from) / Math.abs(from)) * 100);

export function marginFromCostPrice(cost, price) {
  const profit = price - cost;
  return {
    profit,
    margin: price === 0 ? NaN : (profit / price) * 100,
    markup: cost === 0 ? NaN : (profit / cost) * 100,
  };
}

export function priceForMargin(cost, marginPct) {
  if (marginPct >= 100) throw new Error('Margin must be below 100%.');
  return cost / (1 - marginPct / 100);
}

export function convertPay(amount, period, hoursPerWeek = 40, weeksPerYear = 52, daysPerWeek = 5) {
  const hoursPerYear = hoursPerWeek * weeksPerYear;
  const perYear = {
    hour: amount * hoursPerYear,
    day: amount * daysPerWeek * weeksPerYear,
    week: amount * weeksPerYear,
    biweek: amount * (weeksPerYear / 2),
    month: amount * 12,
    year: amount,
  }[period];
  if (perYear === undefined) throw new Error('Unknown pay period.');
  return {
    year: perYear,
    month: perYear / 12,
    biweek: perYear / (weeksPerYear / 2),
    week: perYear / weeksPerYear,
    day: perYear / (daysPerWeek * weeksPerYear),
    hour: perYear / hoursPerYear,
  };
}
