// Introductions shown above the tool list on each category page. Keep every claim true to
// what the tools in that category do.
import type { CategoryId } from './tools';

export const categoryIntros: Record<CategoryId, string[]> = {
  pdf: [
    'These tools cover the everyday PDF jobs: joining files, pulling out pages, shrinking a file for an upload limit, turning photos into a PDF and back, fixing sideways scans, numbering pages, stamping a watermark and editing document properties.',
    'Every PDF tool works inside your browser. Your file is read and rebuilt on your own device and is never uploaded, which matters for contracts, bank statements, medical records and ID scans. Each file can be up to 100 MB.',
    'Not sure where to start? Use Merge PDF to combine files, Split PDF to keep only some pages, and Compress PDF when a form rejects a file as too large. Organize PDF Pages lets you see every page and remove the ones you do not need.',
  ],
  image: [
    'Use these tools to make photos smaller, change their size or shape, convert between JPG, PNG, WebP and iPhone HEIC files, and copy text out of a picture with OCR.',
    'Images are processed in your browser and never leave your device. Most tools take many images at once and give you a ZIP file, and they show the size before and after so you can see what changed.',
    'A quick guide: Compress Image for websites and email, Resize Image for an exact pixel size, Crop Image for a platform shape such as 1:1 or 9:16, HEIC to JPG for iPhone photos that will not open elsewhere, and Image to Text to copy words from a screenshot or scan.',
  ],
  color: [
    'These tools help you work with color for websites, documents and brand material: convert codes between HEX, RGB and HSL, check whether text is readable on its background, build a matching palette and pick colors from any image.',
    'The Color Contrast Checker tests a pair of colors against the WCAG 2 AA and AAA levels used in accessibility rules. The Palette Generator offers six color harmonies from one base color, and the Image Color Picker reads the exact color of any pixel and finds the main colors of a picture.',
    'Everything runs in your browser, and images you open in the picker are not uploaded.',
  ],
  seo: [
    'These tools cover the small technical jobs around a web page: writing title and meta tags, previewing how a page may look in Google results, building a robots.txt file, making clean URL slugs, tagging campaign links with UTM parameters and checking which words a page repeats most.',
    'Each tool explains the rule behind it, such as why Google cuts titles by width rather than characters, why robots.txt does not remove pages from search, and why UTM values should stay lowercase.',
    'Nothing you type is sent anywhere, so you can work on pages before they are published.',
  ],
  developer: [
    'Format and validate JSON, convert YAML and JSON, encode and decode Base64 and URL strings, generate UUIDs, hash text with SHA-256 and related algorithms, and read the header and payload of a JSON Web Token.',
    'These tools run entirely in your browser, using built-in features such as the JSON parser and the Web Crypto API. That makes them safe for configuration files and API responses, though it is still good practice to remove live secrets before pasting anything into any tool.',
    'Each page lists the exact behavior and limits, for example that the JWT Decoder reads a token but does not verify its signature.',
  ],
  text: [
    'Count words and characters with reading time, change text between upper, lower, title and sentence case or code styles such as camelCase and snake_case, and clean up text pasted from PDFs and emails.',
    'Use the Word Counter for essays, posts and meta descriptions with a length limit. Use the Case Converter to fix text typed with caps lock on. Use Remove Extra Spaces and Line Breaks when copied text breaks in the middle of sentences.',
    'Your text stays in your browser and is not saved.',
  ],
  generators: [
    'Create strong random passwords, QR codes for links, text, email, phone calls, SMS and Wi-Fi networks, and a handwritten-style signature image.',
    'Passwords use your browser\'s secure random generator, with options for length, character types and avoiding look-alike characters. QR codes are static, so they never expire and keep working without this site. Signatures download as a transparent PNG.',
    'Nothing you create is stored. It exists only on your screen until you copy or download it.',
  ],
  converters: [
    'Convert weight, length, distance, volume and temperature between metric and US units: kilograms and pounds, centimeters and inches, millimeters and inches, kilometers and miles, feet and meters, liters and US gallons, and Celsius and Fahrenheit. The time zone converter turns a date and time in one city into the matching time in others, with daylight saving worked out for that day.',
    'Each converter works in both directions, uses the exact defined factor, and shows a reference table of common values. Pages explain the formula and the cases that catch people out, such as the difference between US and UK gallons.',
  ],
  calculators: [
    'Work out percentages, profit margin and markup, tips and split bills, sale prices with stacked discounts and sales tax, loan payments with a yearly amortization table, exact age, the days between two dates, and pay converted between hourly and yearly figures.',
    'Every calculator shows the formula it uses and a worked example, so you can check the answer yourself. Results are estimates for general information and are not financial, tax or legal advice.',
  ],
};
