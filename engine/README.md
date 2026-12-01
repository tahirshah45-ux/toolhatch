# @toolhatch/engine

The processing code behind [ToolHatch](https://toolhatch.net) tools. Pure JavaScript functions with no DOM access and no network calls, so the same code runs in the browser and in Node 20+.

- `src/index.js`: text, encoding, SEO, generators and math. **No dependencies.**
- `src/pdf.js`: PDF functions. Depends on [pdf-lib](https://github.com/Hopding/pdf-lib) (MIT).
- `src/image.js`: image sizing, cropping and naming math. **No dependencies.**
- `src/units.js`, `src/color.js`, `src/dates.js`: unit conversion, color math (WCAG contrast, palettes, dominant colors), dates, loans and discounts. **No dependencies.**

Developed by Tahir Shah Bukhari at [911 Makers](https://911makers.com). MIT licensed.

## What is inside

| Area | Functions |
|---|---|
| Text | `countText`, `formatMinutes`, `convertCase`, `cleanText` |
| Encoding | `base64Encode`, `base64Decode`, `urlEncode`, `urlDecode`, `decodeJwt` |
| JSON | `formatJson` |
| SEO | `slugify`, `buildMetaTags`, `buildRobotsTxt`, `buildUtmUrl`, `keywordDensity`, `AI_CRAWLERS` |
| Generators | `generatePassword`, `strengthLabel`, `secureRandomInt`, `buildQrPayload` |
| PDF (`src/pdf.js`) | `mergePdfs`, `splitPdf`, `parsePageRanges`, `rotatePdf`, `reorderPdf`, `imagesToPdf`, `addPageNumbers`, `watermarkPdf`, `resavePdf`, `getPdfInfo`, `setPdfMetadata`, `formatBytes` |
| Image (`src/image.js`) | `targetSize`, `cropRect`, `formatFromFile`, `renameExt`, `clampQuality`, `savings`, `FORMATS`, `ASPECTS` |
| Units (`src/units.js`) | `convertUnit`, `UNITS`, `feetInches`, `poundsOunces` |
| Color (`src/color.js`) | `parseColor`, `parseHex`, `rgbToHex`, `rgbToHsl`, `hslToRgb`, `contrastRatio`, `wcagResults`, `harmony`, `dominantColors` |
| Dates and money (`src/dates.js`) | `parseDate`, `age`, `daysBetween`, `calendarDiff`, `weekdaysBetween`, `addDays`, `loanPayment`, `amortizationByYear`, `discount` |
| Math | `cToF`, `fToC`, `cToK`, `round`, `percentOf`, `whatPercent`, `percentChange`, `marginFromCostPrice`, `priceForMargin`, `convertPay` |

## Example

```js
import { slugify, buildUtmUrl } from '@toolhatch/engine';

slugify('Crème Brûlée & The Best Recipe!'); // "creme-brulee-and-the-best-recipe"
buildUtmUrl('https://example.com/', { utm_source: 'newsletter', utm_medium: 'email', utm_campaign: 'nov' });
```

## Tests

From the repository root: `npm run check:tools`.
