// PDF.js helpers (Apache-2.0). Renders PDF pages to images in the browser.
import * as pdfjs from 'pdfjs-dist';
import workerUrl from 'pdfjs-dist/build/pdf.worker.min.mjs?url';

pdfjs.GlobalWorkerOptions.workerSrc = workerUrl;

export async function openPdf(bytes) {
  try {
    return await pdfjs.getDocument({
      data: bytes.slice(0), // PDF.js takes ownership of the buffer, so pass a copy
      isEvalSupported: false,
      standardFontDataUrl: '/pdfjs/standard_fonts/',
      cMapUrl: '/pdfjs/cmaps/',
      cMapPacked: true,
      wasmUrl: '/pdfjs/wasm/',
    }).promise;
  } catch (e) {
    if (e?.name === 'PasswordException') throw new Error('This PDF is password-protected. Remove the password first, then try again.');
    throw new Error('This file could not be read as a PDF. It may be damaged or not a PDF.');
  }
}

/** Render one page (1-based) to a Blob. scale 1 = 72 DPI. Returns { blob, width, height } in points. */
export async function renderPage(doc, n, { scale = 2, type = 'image/jpeg', quality = 0.9 } = {}) {
  const page = await doc.getPage(n);
  const base = page.getViewport({ scale: 1 });
  const viewport = page.getViewport({ scale });
  const canvas = document.createElement('canvas');
  canvas.width = Math.ceil(viewport.width);
  canvas.height = Math.ceil(viewport.height);
  const ctx = canvas.getContext('2d');
  ctx.fillStyle = '#ffffff';
  ctx.fillRect(0, 0, canvas.width, canvas.height); // JPEG has no transparency
  await page.render({ canvas, canvasContext: ctx, viewport }).promise;
  const blob = await new Promise((resolve) => canvas.toBlob(resolve, type, quality));
  canvas.width = canvas.height = 1;
  page.cleanup();
  if (!blob) throw new Error(`Page ${n} could not be converted to an image.`);
  return { blob, width: base.width, height: base.height };
}

/** Free the worker and memory used by a document opened with openPdf. */
export async function closePdf(doc) {
  try { await doc.loadingTask.destroy(); } catch { /* already closed */ }
}
