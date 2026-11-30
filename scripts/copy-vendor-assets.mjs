// Copies browser-side library assets into public/ so they are served from our own origin
// (required by the Content Security Policy). Runs before dev and build. Output is git-ignored.
import { cpSync, mkdirSync, readdirSync } from 'node:fs';

// PDF.js: fonts, character maps, WASM image decoders
const pdfjs = 'node_modules/pdfjs-dist';
for (const dir of ['standard_fonts', 'cmaps', 'wasm']) cpSync(`${pdfjs}/${dir}`, `public/pdfjs/${dir}`, { recursive: true });

// Tesseract.js (OCR): worker, LSTM WASM cores, English language data
mkdirSync('public/tesseract/core', { recursive: true });
mkdirSync('public/tesseract/lang', { recursive: true });
cpSync('node_modules/tesseract.js/dist/worker.min.js', 'public/tesseract/worker.min.js');
const core = 'node_modules/tesseract.js-core';
for (const f of readdirSync(core).filter((f) => f.includes('lstm'))) cpSync(`${core}/${f}`, `public/tesseract/core/${f}`);
cpSync('node_modules/@tesseract.js-data/eng/4.0.0_best_int/eng.traineddata.gz', 'public/tesseract/lang/eng.traineddata.gz');

console.log('Vendor assets copied to public/pdfjs and public/tesseract');
