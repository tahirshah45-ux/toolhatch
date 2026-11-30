// Copies PDF.js font, character-map and WASM files into public/pdfjs so they are served
// from our own origin (required by the Content Security Policy). Runs before dev and build.
import { cpSync, mkdirSync } from 'node:fs';
const base = 'node_modules/pdfjs-dist';
mkdirSync('public/pdfjs', { recursive: true });
for (const dir of ['standard_fonts', 'cmaps', 'wasm']) cpSync(`${base}/${dir}`, `public/pdfjs/${dir}`, { recursive: true });
console.log('PDF.js assets copied to public/pdfjs');
