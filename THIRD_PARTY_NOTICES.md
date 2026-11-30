# Third-party notices

ToolHatch uses the following open-source software. Each keeps its own license.

| Package | Version | License | Used for |
|---|---|---|---|
| [Astro](https://github.com/withastro/astro) | 7.x | MIT | Static site framework |
| [@astrojs/sitemap](https://github.com/withastro/astro) | 3.x | MIT | sitemap.xml |
| [qrcode](https://github.com/soldair/node-qrcode) | 1.5.x | MIT | QR Code Generator |
| [pdf-lib](https://github.com/Hopding/pdf-lib) | 1.17.x | MIT | Merge, split, rotate, organize, number, watermark and edit PDFs |
| [PDF.js](https://github.com/mozilla/pdf.js) (pdfjs-dist) | 6.x | Apache-2.0 | Rendering PDF pages (previews, PDF to JPG, strong compression) |
| [fflate](https://github.com/101arrowz/fflate) | 0.8.x | MIT | ZIP downloads |
| [Tesseract.js](https://github.com/naptha/tesseract.js) and tesseract.js-core | 7.x | Apache-2.0 | Image to Text (OCR) |
| [@tesseract.js-data/eng](https://github.com/naptha/tessdata) | 1.x | MIT (Tesseract `eng` model, Apache-2.0) | English OCR language data |
| [heic-to](https://github.com/hoppergee/heic-to) (bundles [libheif](https://github.com/strukturag/libheif)) | 1.6.x | LGPL-3.0 | HEIC decoding. Loaded as a separate, unmodified file only on HEIC pages. Source: the linked repositories. You may replace this file with your own build. |
| [js-yaml](https://github.com/nodeca/js-yaml) | 5.x | MIT | YAML to JSON Converter |
| Dancing Script, Great Vibes, Sacramento, Allura via @fontsource | 5.x | SIL OFL 1.1 | Signature Generator styles |
| [Inter](https://github.com/rsms/inter) via @fontsource-variable/inter | 5.x | SIL OFL 1.1 | Body font |
| [Bricolage Grotesque](https://github.com/ateliertriay/bricolage) via @fontsource/bricolage-grotesque | 5.x | SIL OFL 1.1 | Display font |

Before adding a dependency, check its license. Do not add AGPL or GPL packages to the website, and use only LGPL builds where a library offers them (see `CLAUDE.md`).
