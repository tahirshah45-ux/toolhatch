// ToolHatch engine: PDF functions. MIT License, see ../LICENSE.
// Depends on pdf-lib (MIT). Inputs and outputs are bytes (ArrayBuffer / Uint8Array), so the
// same code runs in the browser and in Node. Page rendering (PDF to image) lives in the site,
// because it needs a canvas.
import { PDFDocument, StandardFonts, degrees, rgb } from 'pdf-lib';

const SAVE = { useObjectStreams: true };

export class PdfError extends Error {}

// Copy into a fresh Uint8Array. pdf-lib reads the underlying buffer from offset 0, so views with
// a byteOffset (for example Node Buffers from a shared pool) must be copied first.
export function toBytes(input) {
  if (input instanceof ArrayBuffer) return new Uint8Array(input);
  if (ArrayBuffer.isView(input)) return new Uint8Array(input.buffer.slice(input.byteOffset, input.byteOffset + input.byteLength));
  throw new PdfError('Expected file bytes.');
}

export async function loadPdf(bytes, label = 'This file') {
  try {
    return await PDFDocument.load(toBytes(bytes), { ignoreEncryption: false, updateMetadata: false });
  } catch (e) {
    const msg = String(e?.message || e);
    if (/encrypt/i.test(msg)) throw new PdfError(`${label} is password-protected. Remove the password first, then try again.`);
    throw new PdfError(`${label} could not be read as a PDF. It may be damaged or not a PDF.`);
  }
}

/** Parse "1-3, 5; 8-10" into groups of zero-based page indexes. Semicolons separate output files. */
export function parsePageRanges(input, pageCount) {
  const raw = String(input ?? '').trim();
  if (!raw) throw new PdfError('Enter at least one page or range, for example 1-3.');
  return raw.split(';').map((g) => g.trim()).filter(Boolean).map((group) => {
    const pages = [];
    for (const part of group.split(',').map((p) => p.trim()).filter(Boolean)) {
      const m = part.match(/^(\d+)\s*(?:-\s*(\d+|end))?$/i);
      if (!m) throw new PdfError(`"${part}" is not a page or range. Use forms like 4 or 2-6.`);
      const a = Number(m[1]);
      const b = m[2] ? (m[2].toLowerCase() === 'end' ? pageCount : Number(m[2])) : a;
      if (a < 1 || b > pageCount || b < a) throw new PdfError(`Pages must be between 1 and ${pageCount}. "${part}" is outside that.`);
      for (let n = a; n <= b; n++) pages.push(n - 1);
    }
    if (!pages.length) throw new PdfError('One of the ranges is empty.');
    return pages;
  });
}

async function copyInto(src, indexes) {
  const out = await PDFDocument.create();
  (await out.copyPages(src, indexes)).forEach((p) => out.addPage(p));
  return out;
}

export async function mergePdfs(list) {
  if (list.length < 2) throw new PdfError('Add at least two PDF files to merge.');
  const out = await PDFDocument.create();
  for (const [i, bytes] of list.entries()) {
    const src = await loadPdf(bytes, `File ${i + 1}`);
    (await out.copyPages(src, src.getPageIndices())).forEach((p) => out.addPage(p));
  }
  return out.save(SAVE);
}

/** Returns [{ name, bytes }]. mode "ranges" uses the range text; mode "every" makes one file per page. */
export async function splitPdf(bytes, { mode = 'ranges', ranges = '' } = {}) {
  const src = await loadPdf(bytes);
  const count = src.getPageCount();
  const groups = mode === 'every' ? src.getPageIndices().map((i) => [i]) : parsePageRanges(ranges, count);
  const files = [];
  for (const [i, g] of groups.entries()) {
    const doc = await copyInto(src, g);
    const label = g.length === 1 ? `page-${g[0] + 1}` : `pages-${g[0] + 1}-${g[g.length - 1] + 1}`;
    files.push({ name: `${String(i + 1).padStart(2, '0')}-${label}.pdf`, bytes: await doc.save(SAVE) });
  }
  return files;
}

export async function rotatePdf(bytes, { angle = 90, pages = '' } = {}) {
  if (![90, 180, 270].includes(Number(angle))) throw new PdfError('Rotate by 90, 180 or 270 degrees.');
  const doc = await loadPdf(bytes);
  const targets = pages.trim() ? new Set(parsePageRanges(pages.replace(/;/g, ','), doc.getPageCount())[0]) : null;
  doc.getPages().forEach((p, i) => {
    if (!targets || targets.has(i)) p.setRotation(degrees((p.getRotation().angle + Number(angle)) % 360));
  });
  return doc.save(SAVE);
}

/** order: zero-based indexes in the new order. Pages not listed are removed. */
export async function reorderPdf(bytes, order) {
  const src = await loadPdf(bytes);
  const count = src.getPageCount();
  if (!order.length) throw new PdfError('Keep at least one page.');
  if (order.some((i) => !Number.isInteger(i) || i < 0 || i >= count)) throw new PdfError(`Page numbers must be between 1 and ${count}.`);
  return (await copyInto(src, order)).save(SAVE);
}

export const PAGE_SIZES = { a4: [595.28, 841.89], letter: [612, 792] };

/** images: [{ bytes, type: 'image/jpeg' | 'image/png', width?, height? }]
 *  With pageSize "fit", the page matches the image. Pass width/height (in points) to set the page size
 *  explicitly, for example when rebuilding a PDF from rendered page images. */
export async function imagesToPdf(images, { pageSize = 'fit', orientation = 'auto', margin = 0 } = {}) {
  if (!images.length) throw new PdfError('Add at least one image.');
  const doc = await PDFDocument.create();
  for (const [i, im] of images.entries()) {
    let img;
    try { const b = toBytes(im.bytes); img = im.type === 'image/png' ? await doc.embedPng(b) : await doc.embedJpg(b); }
    catch { throw new PdfError(`Image ${i + 1} could not be read. Use JPG or PNG files.`); }
    if (pageSize === 'fit') {
      const w = im.width || img.width, h = im.height || img.height;
      const page = doc.addPage([w + margin * 2, h + margin * 2]);
      page.drawImage(img, { x: margin, y: margin, width: w, height: h });
      continue;
    }
    let [w, h] = PAGE_SIZES[pageSize] || PAGE_SIZES.a4;
    const landscape = orientation === 'landscape' || (orientation === 'auto' && img.width > img.height);
    if (landscape) [w, h] = [h, w];
    const page = doc.addPage([w, h]);
    const scale = Math.min((w - margin * 2) / img.width, (h - margin * 2) / img.height, 1);
    const dw = img.width * scale, dh = img.height * scale;
    page.drawImage(img, { x: (w - dw) / 2, y: (h - dh) / 2, width: dw, height: dh });
  }
  return doc.save(SAVE);
}

export function pageNumberLabel(format, n, total) {
  return format === 'n-of-total' ? `${n} of ${total}` : format === 'page-n' ? `Page ${n}` : format === 'page-n-of-total' ? `Page ${n} of ${total}` : String(n);
}

export async function addPageNumbers(bytes, { position = 'bottom-center', start = 1, format = 'n', size = 11, skipFirst = false } = {}) {
  const doc = await loadPdf(bytes);
  const font = await doc.embedFont(StandardFonts.Helvetica);
  const pages = doc.getPages();
  const total = pages.length - (skipFirst ? 1 : 0) + (start - 1);
  pages.forEach((p, i) => {
    if (skipFirst && i === 0) return;
    const n = start + i - (skipFirst ? 1 : 0);
    const label = pageNumberLabel(format, n, total);
    const { width, height } = p.getSize();
    const tw = font.widthOfTextAtSize(label, size);
    const m = 28;
    const x = position.endsWith('left') ? m : position.endsWith('right') ? width - m - tw : (width - tw) / 2;
    const y = position.startsWith('top') ? height - m - size : m;
    p.drawText(label, { x, y, size, font, color: rgb(0.2, 0.2, 0.2) });
  });
  return doc.save(SAVE);
}

export async function watermarkPdf(bytes, { text, size = 48, opacity = 0.25, angle = 45, color = [0.6, 0.6, 0.6] } = {}) {
  const t = String(text ?? '').trim();
  if (!t) throw new PdfError('Enter the watermark text.');
  const doc = await loadPdf(bytes);
  const font = await doc.embedFont(StandardFonts.HelveticaBold);
  const rad = (angle * Math.PI) / 180;
  for (const p of doc.getPages()) {
    const { width, height } = p.getSize();
    const tw = font.widthOfTextAtSize(t, size);
    // Centre the rotated text on the page.
    const x = width / 2 - (Math.cos(rad) * tw) / 2 + (Math.sin(rad) * size) / 2;
    const y = height / 2 - (Math.sin(rad) * tw) / 2 - (Math.cos(rad) * size) / 2;
    p.drawText(t, { x, y, size, font, color: rgb(...color), opacity, rotate: degrees(angle) });
  }
  return doc.save(SAVE);
}

/** Lossless re-save. Removes unused objects and packs the file. Image quality is unchanged. */
export async function resavePdf(bytes) {
  const doc = await loadPdf(bytes);
  return doc.save({ useObjectStreams: true, addDefaultPage: false });
}

export async function getPdfInfo(bytes) {
  const doc = await loadPdf(bytes);
  return {
    pages: doc.getPageCount(),
    title: doc.getTitle() || '', author: doc.getAuthor() || '', subject: doc.getSubject() || '',
    keywords: doc.getKeywords() || '', creator: doc.getCreator() || '', producer: doc.getProducer() || '',
  };
}

export async function setPdfMetadata(bytes, meta) {
  const doc = await loadPdf(bytes);
  doc.setTitle(meta.title ?? '');
  doc.setAuthor(meta.author ?? '');
  doc.setSubject(meta.subject ?? '');
  doc.setKeywords(String(meta.keywords ?? '').split(',').map((k) => k.trim()).filter(Boolean));
  doc.setCreator(meta.creator ?? '');
  doc.setProducer(meta.producer ?? '');
  doc.setModificationDate(new Date());
  return doc.save(SAVE);
}

export function formatBytes(n) {
  if (!Number.isFinite(n)) return '—';
  if (n < 1024) return `${n} B`;
  if (n < 1024 * 1024) return `${(n / 1024).toFixed(1)} KB`;
  return `${(n / 1024 / 1024).toFixed(2)} MB`;
}
