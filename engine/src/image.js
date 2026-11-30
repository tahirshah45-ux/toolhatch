// ToolHatch engine: image helpers. MIT License, see ../LICENSE.
// Pure math and naming only. Pixel work happens in the browser with <canvas>.

export const FORMATS = {
  jpg: { mime: 'image/jpeg', ext: 'jpg', label: 'JPG', lossy: true, alpha: false },
  png: { mime: 'image/png', ext: 'png', label: 'PNG', lossy: false, alpha: true },
  webp: { mime: 'image/webp', ext: 'webp', label: 'WebP', lossy: true, alpha: true },
};

export function formatFromFile(name = '', type = '') {
  const t = type.toLowerCase(), n = name.toLowerCase();
  if (t === 'image/png' || n.endsWith('.png')) return 'png';
  if (t === 'image/webp' || n.endsWith('.webp')) return 'webp';
  if (t === 'image/jpeg' || /\.jpe?g$/.test(n)) return 'jpg';
  if (/image\/hei[cf]/.test(t) || /\.hei[cf]$/.test(n)) return 'heic';
  if (t === 'image/gif' || n.endsWith('.gif')) return 'gif';
  if (t === 'image/bmp' || n.endsWith('.bmp')) return 'bmp';
  if (t === 'image/avif' || n.endsWith('.avif')) return 'avif';
  return '';
}

export function renameExt(name, ext) {
  const base = String(name || 'image').replace(/\.[^./\\]+$/, '') || 'image';
  return `${base}.${ext}`;
}

/**
 * Work out output dimensions.
 * mode "percent": { percent }
 * mode "exact":   { width, height, keepAspect } — with keepAspect, a missing side is calculated;
 *                 if both are given, the image fits inside the box.
 * mode "max":     { maxSide } — shrink so the longest side is at most maxSide, never enlarge.
 */
export function targetSize(src, opts) {
  const w0 = src.width, h0 = src.height;
  if (!(w0 > 0 && h0 > 0)) throw new Error('The image has no size.');
  let w, h;
  if (opts.mode === 'percent') {
    const p = Number(opts.percent);
    if (!(p > 0 && p <= 1000)) throw new Error('Enter a percentage between 1 and 1000.');
    w = (w0 * p) / 100; h = (h0 * p) / 100;
  } else if (opts.mode === 'max') {
    const m = Number(opts.maxSide);
    if (!(m > 0)) throw new Error('Enter the longest side in pixels.');
    const s = Math.min(1, m / Math.max(w0, h0));
    w = w0 * s; h = h0 * s;
  } else {
    const tw = Number(opts.width) || 0, th = Number(opts.height) || 0;
    if (!tw && !th) throw new Error('Enter a width, a height, or both.');
    if (opts.keepAspect === false) { w = tw || w0; h = th || h0; }
    else if (tw && th) { const s = Math.min(tw / w0, th / h0); w = w0 * s; h = h0 * s; }
    else if (tw) { w = tw; h = (h0 * tw) / w0; }
    else { h = th; w = (w0 * th) / h0; }
  }
  w = Math.max(1, Math.round(w)); h = Math.max(1, Math.round(h));
  if (w > 16384 || h > 16384) throw new Error('The result would be larger than 16,384 pixels on one side.');
  return { width: w, height: h };
}

export const ASPECTS = { '1:1': 1, '4:5': 4 / 5, '3:4': 3 / 4, '4:3': 4 / 3, '3:2': 3 / 2, '16:9': 16 / 9, '9:16': 9 / 16, '2:1': 2 };

/**
 * Crop rectangle for an aspect ratio. size = share of the largest possible box (10–100%).
 * anchor: center | top | bottom | left | right | top-left | top-right | bottom-left | bottom-right
 */
export function cropRect(src, { aspect = '1:1', size = 100, anchor = 'center' } = {}) {
  const r = ASPECTS[aspect];
  if (!r) throw new Error('Choose an aspect ratio.');
  const s = Math.min(100, Math.max(10, Number(size) || 100)) / 100;
  let w = src.width, h = w / r;
  if (h > src.height) { h = src.height; w = h * r; }
  w = Math.round(w * s); h = Math.round(h * s);
  const freeX = src.width - w, freeY = src.height - h;
  const x = anchor.includes('left') ? 0 : anchor.includes('right') ? freeX : Math.round(freeX / 2);
  const y = anchor.includes('top') ? 0 : anchor.includes('bottom') ? freeY : Math.round(freeY / 2);
  return { x, y, width: w, height: h };
}

export function clampQuality(q) {
  const n = Number(q);
  if (!Number.isFinite(n)) return 0.8;
  return Math.min(1, Math.max(0.05, n > 1 ? n / 100 : n));
}

export function savings(before, after) {
  return before > 0 ? Math.round((1 - after / before) * 100) : 0;
}
