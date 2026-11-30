// ToolHatch engine: color math. MIT License, see ../LICENSE.

const clamp = (n, lo, hi) => Math.min(hi, Math.max(lo, n));

export function parseHex(hex) {
  let h = String(hex ?? '').trim().replace(/^#/, '');
  if (/^[0-9a-f]{3,4}$/i.test(h)) h = [...h].map((c) => c + c).join('');
  if (!/^[0-9a-f]{6}([0-9a-f]{2})?$/i.test(h)) throw new Error('Enter a hex color like #2B4FE0 or #fff.');
  return { r: parseInt(h.slice(0, 2), 16), g: parseInt(h.slice(2, 4), 16), b: parseInt(h.slice(4, 6), 16), a: h.length === 8 ? parseInt(h.slice(6, 8), 16) / 255 : 1 };
}

export function rgbToHex({ r, g, b }) {
  return '#' + [r, g, b].map((v) => clamp(Math.round(v), 0, 255).toString(16).padStart(2, '0')).join('').toUpperCase();
}

export function rgbToHsl({ r, g, b }) {
  r /= 255; g /= 255; b /= 255;
  const max = Math.max(r, g, b), min = Math.min(r, g, b), l = (max + min) / 2;
  let h = 0, s = 0;
  if (max !== min) {
    const d = max - min;
    s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
    h = max === r ? (g - b) / d + (g < b ? 6 : 0) : max === g ? (b - r) / d + 2 : (r - g) / d + 4;
    h *= 60;
  }
  return { h: Math.round(h), s: Math.round(s * 100), l: Math.round(l * 100) };
}

export function hslToRgb({ h, s, l }) {
  h = ((h % 360) + 360) % 360; s = clamp(s, 0, 100) / 100; l = clamp(l, 0, 100) / 100;
  const k = (n) => (n + h / 30) % 12, a = s * Math.min(l, 1 - l);
  const f = (n) => l - a * Math.max(-1, Math.min(k(n) - 3, Math.min(9 - k(n), 1)));
  return { r: Math.round(f(0) * 255), g: Math.round(f(8) * 255), b: Math.round(f(4) * 255) };
}

/** Parse #hex, rgb(), rgba(), hsl() or hsla() into { r, g, b }. */
export function parseColor(input) {
  const s = String(input ?? '').trim().toLowerCase();
  let m;
  if ((m = s.match(/^rgba?\(\s*(\d{1,3})[\s,]+(\d{1,3})[\s,]+(\d{1,3})/))) {
    const [r, g, b] = m.slice(1, 4).map(Number);
    if ([r, g, b].some((v) => v > 255)) throw new Error('RGB values must be between 0 and 255.');
    return { r, g, b };
  }
  if ((m = s.match(/^hsla?\(\s*(-?\d+(?:\.\d+)?)(?:deg)?[\s,]+(\d+(?:\.\d+)?)%[\s,]+(\d+(?:\.\d+)?)%/))) {
    return hslToRgb({ h: Number(m[1]), s: Number(m[2]), l: Number(m[3]) });
  }
  const { r, g, b } = parseHex(s);
  return { r, g, b };
}

export function relativeLuminance({ r, g, b }) {
  const ch = (v) => { v /= 255; return v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4; };
  return 0.2126 * ch(r) + 0.7152 * ch(g) + 0.0722 * ch(b);
}

/** WCAG 2.x contrast ratio, 1 to 21. */
export function contrastRatio(fg, bg) {
  const a = relativeLuminance(fg), b = relativeLuminance(bg);
  return (Math.max(a, b) + 0.05) / (Math.min(a, b) + 0.05);
}

export function wcagResults(ratio) {
  return {
    normalAA: ratio >= 4.5, normalAAA: ratio >= 7,
    largeAA: ratio >= 3, largeAAA: ratio >= 4.5,
    uiAA: ratio >= 3,
  };
}

/** Color harmony palettes from a base color. Returns hex strings. */
export function harmony(baseHex, scheme = 'analogous') {
  const base = rgbToHsl(parseColor(baseHex));
  const at = (dh, ds = 0, dl = 0) => rgbToHex(hslToRgb({ h: base.h + dh, s: clamp(base.s + ds, 0, 100), l: clamp(base.l + dl, 0, 100) }));
  switch (scheme) {
    case 'complementary': return [at(0), at(0, 0, 18), at(180), at(180, 0, 18), at(0, -40, 40)];
    case 'triadic': return [at(0), at(120), at(240), at(0, 0, 25), at(120, 0, 25)];
    case 'split': return [at(0), at(150), at(210), at(0, 0, 25), at(0, -30, -20)];
    case 'monochrome': return [-30, -15, 0, 15, 30].map((d) => at(0, 0, d));
    case 'tetradic': return [at(0), at(90), at(180), at(270), at(0, 0, 25)];
    default: return [at(-30), at(-15), at(0), at(15), at(30)];
  }
}

/**
 * Dominant colors from RGBA pixel data (Uint8ClampedArray) by median cut.
 * Ignores transparent pixels. Returns [{ hex, share }] sorted by share.
 */
export function dominantColors(data, count = 6, step = 4) {
  const px = [];
  for (let i = 0; i < data.length; i += 4 * step) if (data[i + 3] > 128) px.push([data[i], data[i + 1], data[i + 2]]);
  if (!px.length) return [];
  let boxes = [px];
  while (boxes.length < count) {
    let bi = -1, bestRange = -1, bestCh = 0;
    boxes.forEach((box, i) => {
      if (box.length < 2) return;
      for (let c = 0; c < 3; c++) {
        let lo = 255, hi = 0;
        for (const p of box) { if (p[c] < lo) lo = p[c]; if (p[c] > hi) hi = p[c]; }
        if (hi - lo > bestRange) { bestRange = hi - lo; bi = i; bestCh = c; }
      }
    });
    if (bi < 0 || bestRange === 0) break;
    const box = boxes[bi].sort((p, q) => p[bestCh] - q[bestCh]);
    const mid = box.length >> 1;
    boxes.splice(bi, 1, box.slice(0, mid), box.slice(mid));
  }
  // Refine the median-cut boxes with a few k-means passes so clusters follow real color groups.
  let cents = boxes.map((box) => box.reduce((s, p) => [s[0] + p[0] / box.length, s[1] + p[1] / box.length, s[2] + p[2] / box.length], [0, 0, 0]));
  let counts = new Array(cents.length).fill(0);
  for (let iter = 0; iter < 8; iter++) {
    const sums = cents.map(() => [0, 0, 0]); counts = new Array(cents.length).fill(0);
    for (const p of px) {
      let bi = 0, bd = Infinity;
      for (let k = 0; k < cents.length; k++) {
        const c = cents[k], d = (p[0] - c[0]) ** 2 + (p[1] - c[1]) ** 2 + (p[2] - c[2]) ** 2;
        if (d < bd) { bd = d; bi = k; }
      }
      sums[bi][0] += p[0]; sums[bi][1] += p[1]; sums[bi][2] += p[2]; counts[bi]++;
    }
    cents = cents.map((c, k) => (counts[k] ? sums[k].map((v) => v / counts[k]) : c));
  }
  return cents
    .map((c, k) => ({ hex: rgbToHex({ r: c[0], g: c[1], b: c[2] }), share: counts[k] / px.length }))
    .filter((c) => c.share > 0)
    .sort((a, b) => b.share - a.share);
}
