# @toolhatch/engine

The processing code behind [ToolHatch](https://toolhatch.app) tools. Pure JavaScript functions with no DOM access and no network calls, so the same code runs in the browser and in Node 20+.

Developed by Tahir Shah Bukhari at [911 Makers](https://911makers.com). MIT licensed.

## What is inside

| Area | Functions |
|---|---|
| Text | `countText`, `formatMinutes`, `convertCase`, `cleanText` |
| Encoding | `base64Encode`, `base64Decode`, `urlEncode`, `urlDecode`, `decodeJwt` |
| JSON | `formatJson` |
| SEO | `slugify`, `buildMetaTags`, `buildRobotsTxt`, `buildUtmUrl`, `keywordDensity`, `AI_CRAWLERS` |
| Generators | `generatePassword`, `strengthLabel`, `secureRandomInt`, `buildQrPayload` |
| Math | `cToF`, `fToC`, `cToK`, `round`, `percentOf`, `whatPercent`, `percentChange`, `marginFromCostPrice`, `priceForMargin`, `convertPay` |

## Example

```js
import { slugify, buildUtmUrl } from '@toolhatch/engine';

slugify('Crème Brûlée & The Best Recipe!'); // "creme-brulee-and-the-best-recipe"
buildUtmUrl('https://example.com/', { utm_source: 'newsletter', utm_medium: 'email', utm_campaign: 'nov' });
```

## Tests

From the repository root: `npm run check:tools`.
