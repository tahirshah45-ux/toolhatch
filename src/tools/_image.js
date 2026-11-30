// Browser image helpers: decode, draw, encode. Nothing leaves the device.
import { FORMATS, formatFromFile, renameExt, savings } from '../../engine/src/image.js';
import { formatBytes } from '../../engine/src/pdf.js';
import { zipBlob } from './_files.js';

export const isImage = (f) => ['jpg', 'png', 'webp', 'gif', 'bmp', 'avif', 'heic'].includes(formatFromFile(f.name, f.type));
export const isHeic = (f) => formatFromFile(f.name, f.type) === 'heic';

/** Decode any supported image to an ImageBitmap (EXIF orientation applied). */
export async function decodeImage(file) {
  let blob = file;
  if (isHeic(file)) {
    // libheif (LGPL-3.0) via heic-to, loaded as a separate, unmodified chunk only when needed.
    // The /csp build avoids eval, so it works under our Content Security Policy.
    const { heicTo } = await import('heic-to/csp');
    try { blob = await heicTo({ blob: file, type: 'image/png' }); }
    catch { throw new Error(`${file.name} could not be read as a HEIC photo.`); }
  }
  try { return await createImageBitmap(blob, { imageOrientation: 'from-image' }); }
  catch { throw new Error(`${file.name} could not be opened. The file may be damaged or in a format your browser cannot read.`); }
}

/**
 * Draw (optionally cropped) source into width×height and encode.
 * crop: { x, y, width, height } in source pixels. background fills transparency (needed for JPG).
 */
export async function encodeImage(bitmap, { width, height, crop, format = 'jpg', quality = 0.85, background = '#ffffff' }) {
  const f = FORMATS[format];
  const canvas = document.createElement('canvas');
  canvas.width = width ?? (crop ? crop.width : bitmap.width);
  canvas.height = height ?? (crop ? crop.height : bitmap.height);
  const ctx = canvas.getContext('2d');
  if (!f.alpha) { ctx.fillStyle = background; ctx.fillRect(0, 0, canvas.width, canvas.height); }
  ctx.imageSmoothingEnabled = true; ctx.imageSmoothingQuality = 'high';
  const c = crop || { x: 0, y: 0, width: bitmap.width, height: bitmap.height };
  ctx.drawImage(bitmap, c.x, c.y, c.width, c.height, 0, 0, canvas.width, canvas.height);
  const blob = await new Promise((resolve) => canvas.toBlob(resolve, f.mime, f.lossy ? quality : undefined));
  canvas.width = canvas.height = 1;
  if (!blob) throw new Error('The image could not be saved. It may be too large for this device.');
  if (blob.type !== f.mime) throw new Error(`Your browser cannot save ${f.label} files. Try Chrome, Edge or Firefox.`);
  return blob;
}

/**
 * Run fn on each file, then package: one file → the file, several → ZIP.
 * fn(file, bitmap) returns { blob, name }. keepIfLarger returns the original when the result is bigger.
 */
export async function processImages(files, fn, { keepIfLarger = false, zipName = 'images.zip' } = {}) {
  const out = [];
  let before = 0, after = 0, kept = 0;
  for (const file of files) {
    const bitmap = await decodeImage(file);
    let r = await fn(file, bitmap);
    bitmap.close?.();
    if (keepIfLarger && r.blob.size >= file.size) { r = { blob: file, name: file.name }; kept++; }
    before += file.size; after += r.blob.size;
    let name = r.name, i = 2;
    while (out.some((o) => o.name === name)) name = r.name.replace(/(\.[^.]+)$/, `-${i++}$1`);
    out.push({ ...r, name });
  }
  const parts = [`${formatBytes(before)} → ${formatBytes(after)}`];
  if (keepIfLarger && after < before) parts.push(`${savings(before, after)}% smaller`);
  if (kept) parts.push(`${kept} file${kept > 1 ? 's were' : ' was'} already smaller, so the original is kept`);
  if (out.length === 1) return { blob: out[0].blob, name: out[0].name, note: parts.join(' · ') };
  const zipped = zipBlob(await Promise.all(out.map(async (r) => ({ name: r.name, bytes: new Uint8Array(await r.blob.arrayBuffer()) }))));
  return { blob: zipped, name: zipName, note: `${out.length} images in a ZIP · ` + parts.join(' · ') };
}

export { FORMATS, renameExt };
