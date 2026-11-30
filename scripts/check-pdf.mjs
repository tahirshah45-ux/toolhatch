// PDF engine checks. Run with: npm run check:tools
import assert from 'node:assert/strict';
import { PDFDocument } from 'pdf-lib';
import * as P from '../engine/src/pdf.js';

const PNG = Buffer.from('iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNk+M9QDwADhgGAWjR9awAAAABJRU5ErkJggg==', 'base64');
const JPG = Buffer.from('/9j/4AAQSkZJRgABAQAAAQABAAD/2wBDAAYEBQYFBAYGBQYHBwYIChAKCgkJChQODwwQFxQYGBcUFhYaHSUfGhsjHBYWICwgIyYnKSopGR8tMC0oMCUoKSj/2wBDAQcHBwoIChMKChMoGhYaKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCj/wAARCAAUACgDASIAAhEBAxEB/8QAHwAAAQUBAQEBAQEAAAAAAAAAAAECAwQFBgcICQoL/8QAtRAAAgEDAwIEAwUFBAQAAAF9AQIDAAQRBRIhMUEGE1FhByJxFDKBkaEII0KxwRVS0fAkM2JyggkKFhcYGRolJicoKSo0NTY3ODk6Q0RFRkdISUpTVFVWV1hZWmNkZWZnaGlqc3R1dnd4eXqDhIWGh4iJipKTlJWWl5iZmqKjpKWmp6ipqrKztLW2t7i5usLDxMXGx8jJytLT1NXW19jZ2uHi4+Tl5ufo6erx8vP09fb3+Pn6/8QAHwEAAwEBAQEBAQEBAQAAAAAAAAECAwQFBgcICQoL/8QAtREAAgECBAQDBAcFBAQAAQJ3AAECAxEEBSExBhJBUQdhcRMiMoEIFEKRobHBCSMzUvAVYnLRChYkNOEl8RcYGRomJygpKjU2Nzg5OkNERUZHSElKU1RVVldYWVpjZGVmZ2hpanN0dXZ3eHl6goOEhYaHiImKkpOUlZaXmJmaoqOkpaanqKmqsrO0tba3uLm6wsPExcbHyMnK0tPU1dbX2Nna4uPk5ebn6Onq8vP09fb3+Pn6/9oADAMBAAIRAxEAPwD1yiiivyc+vCiiigAooooAKKKKACiiigAooooA/9k=', 'base64');

async function makePdf(n, size = [300, 400]) {
  const d = await PDFDocument.create();
  for (let i = 0; i < n; i++) d.addPage(size);
  return d.save();
}
const pages = async (bytes) => (await PDFDocument.load(bytes)).getPageCount();
const results = [];
const t = async (name, fn) => {
  try { await fn(); console.log('ok  ', name); } catch (e) { console.error('FAIL', name, '\n', e.message); process.exitCode = 1; }
};

await t('parsePageRanges', async () => {
  assert.deepEqual(P.parsePageRanges('1-3, 5', 6), [[0, 1, 2, 4]]);
  assert.deepEqual(P.parsePageRanges('1-2; 4-end', 5), [[0, 1], [3, 4]]);
  assert.throws(() => P.parsePageRanges('0-2', 5), /between 1 and 5/);
  assert.throws(() => P.parsePageRanges('abc', 5), /not a page/);
  assert.throws(() => P.parsePageRanges('', 5));
});
await t('merge', async () => {
  const out = await P.mergePdfs([await makePdf(2), await makePdf(3)]);
  assert.equal(await pages(out), 5);
  await assert.rejects(P.mergePdfs([await makePdf(1)]), /at least two/);
});
await t('bad pdf message', async () => {
  await assert.rejects(P.mergePdfs([Buffer.from('hello'), await makePdf(1)]), /File 1 could not be read/);
});
await t('split ranges and every page', async () => {
  const src = await makePdf(5);
  const a = await P.splitPdf(src, { ranges: '1-2; 3-5' });
  assert.equal(a.length, 2); assert.equal(await pages(a[1].bytes), 3); assert.equal(a[1].name, '02-pages-3-5.pdf');
  const b = await P.splitPdf(src, { mode: 'every' });
  assert.equal(b.length, 5); assert.equal(b[4].name, '05-page-5.pdf');
});
await t('rotate all and selected', async () => {
  const r = await PDFDocument.load(await P.rotatePdf(await makePdf(3), { angle: 90, pages: '2' }));
  assert.deepEqual(r.getPages().map((p) => p.getRotation().angle), [0, 90, 0]);
  const all = await PDFDocument.load(await P.rotatePdf(await makePdf(2), { angle: 270 }));
  assert.deepEqual(all.getPages().map((p) => p.getRotation().angle), [270, 270]);
});
await t('reorder and delete', async () => {
  const d = await PDFDocument.create(); [100, 200, 300].forEach((w) => d.addPage([w, 500]));
  const out = await PDFDocument.load(await P.reorderPdf(await d.save(), [2, 0]));
  assert.deepEqual(out.getPages().map((p) => p.getWidth()), [300, 100]);
  await assert.rejects(P.reorderPdf(await d.save(), [5]), /between 1 and 3/);
});
await t('images to pdf', async () => {
  const fit = await PDFDocument.load(await P.imagesToPdf([{ bytes: JPG, type: 'image/jpeg' }, { bytes: PNG, type: 'image/png' }]));
  assert.equal(fit.getPageCount(), 2); assert.equal(fit.getPage(0).getWidth(), 40);
  const a4 = await PDFDocument.load(await P.imagesToPdf([{ bytes: JPG, type: 'image/jpeg' }], { pageSize: 'a4', margin: 36 }));
  assert.equal(Math.round(a4.getPage(0).getWidth()), 842); // landscape image -> landscape page
  await assert.rejects(P.imagesToPdf([{ bytes: Buffer.from('x'), type: 'image/png' }]), /could not be read/);
});
await t('page numbers', async () => {
  assert.equal(P.pageNumberLabel('page-n-of-total', 2, 9), 'Page 2 of 9');
  const out = await P.addPageNumbers(await makePdf(3), { format: 'n-of-total', position: 'top-right' });
  assert.equal(await pages(out), 3);
});
await t('watermark', async () => {
  const src = await makePdf(2);
  const out = await P.watermarkPdf(src, { text: 'DRAFT' });
  assert.ok(out.length > src.length);
  await assert.rejects(P.watermarkPdf(src, { text: '  ' }), /watermark text/);
});
await t('metadata round trip', async () => {
  const out = await P.setPdfMetadata(await makePdf(1), { title: 'Q4 Report', author: '911 Makers', keywords: 'tax, report' });
  const info = await P.getPdfInfo(out);
  assert.equal(info.title, 'Q4 Report'); assert.equal(info.author, '911 Makers'); assert.equal(info.pages, 1);
});
await t('resave', async () => { assert.equal(await pages(await P.resavePdf(await makePdf(4))), 4); });
await t('formatBytes', async () => { assert.equal(P.formatBytes(2048), '2.0 KB'); });
