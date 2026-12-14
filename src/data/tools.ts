// Tool registry. One entry = one indexable page at /<slug>/.
// Only tools that work end to end are listed. No "coming soon" entries.

export type CategoryId =
  | 'developer' | 'text' | 'seo' | 'generators' | 'converters' | 'calculators' | 'pdf' | 'image' | 'color';

export interface Category { id: CategoryId; name: string; description: string; }

export interface Tool {
  slug: string;
  name: string;
  category: CategoryId;
  short: string;
  title: string;        // <title>, max ~60 chars
  description: string;  // meta description, max ~155 chars
  intro: string;
  steps: [string, string, string];
  faq: { q: string; a: string }[];
  related: string[];
  /** Date the page content last changed (YYYY-MM-DD), taken from git history. Update it in the same commit as any content change. */
  updated: string;
}

export const categories: Category[] = [
  { id: 'pdf', name: 'PDF', description: 'Merge, split, rotate and convert PDF files in your browser.' },
  { id: 'image', name: 'Image', description: 'Compress, resize and convert images without uploading them.' },
  { id: 'color', name: 'Color', description: 'Convert color codes, check contrast and build palettes.' },
  { id: 'seo', name: 'SEO', description: 'Meta tags, robots.txt, UTM links and on-page checks for your site.' },
  { id: 'developer', name: 'Developer', description: 'Format, encode, decode and convert data for code and APIs.' },
  { id: 'text', name: 'Text', description: 'Count, clean and convert text.' },
  { id: 'generators', name: 'Generators', description: 'Passwords, QR codes and other generated output.' },
  { id: 'converters', name: 'Converters', description: 'Convert units and values.' },
  { id: 'calculators', name: 'Calculators', description: 'Percentages, margins, pay and other everyday math.' },
];

export const tools: Tool[] = [

  // PDF
  {
    slug: 'merge-pdf', name: 'Merge PDF', category: 'pdf', short: 'PDF',
    updated: '2026-12-01',
    title: 'Merge PDF Files Online, Free and Private',
    description: 'Combine several PDF files into one in your browser. Reorder files before merging. No upload, no sign-up, no watermark. Works on phone and desktop.',
    intro: 'Join two or more PDFs into a single file. Your documents are combined on your device and never uploaded.',
    steps: ['Choose or drop your PDF files.', 'Use the arrows to set the order.', 'Click Merge PDFs and download the file.'],
    faq: [
      { q: 'Is there a limit on files or pages?', a: 'There is no fixed limit. Each file can be up to 100 MB. Very large jobs depend on your device memory.' },
      { q: 'Are bookmarks and links kept?', a: 'Page content, links on the page and annotations are kept. The outline (bookmark panel) of the original files is not carried over.' },
    ],
    related: ['split-pdf', 'organize-pdf', 'compress-pdf'],
  },
  {
    slug: 'split-pdf', name: 'Split PDF', category: 'pdf', short: 'PDF',
    updated: '2026-12-01',
    title: 'Split PDF: Extract Pages or Split by Range',
    description: 'Split a PDF by page ranges or into single pages. Extract the pages you need in your browser. Free, private, no sign-up. Works on phone and desktop.',
    intro: 'Pull out specific pages, split a document into several files, or save every page as its own PDF.',
    steps: ['Choose a PDF.', 'Enter page ranges, or choose every page.', 'Download one PDF or a ZIP of files.'],
    faq: [
      { q: 'How do I write page ranges?', a: 'Use 1-3 for a range and commas to join pages in one file. Separate files with semicolons, for example 1-3; 4-6; 7-end.' },
      { q: 'Does splitting reduce quality?', a: 'No. Pages are copied as they are, without re-compressing text or images.' },
    ],
    related: ['merge-pdf', 'organize-pdf', 'pdf-to-jpg'],
  },
  {
    slug: 'compress-pdf', name: 'Compress PDF', category: 'pdf', short: 'PDF',
    updated: '2026-11-30',
    title: 'Compress PDF: Reduce PDF File Size Online',
    description: 'Make a PDF smaller in your browser. Basic mode keeps text selectable; strong mode shrinks scanned and image-heavy PDFs. No upload.',
    intro: 'Reduce PDF size for email and upload limits. You see the before and after size, and you get your original back if it cannot be made smaller.',
    steps: ['Choose a PDF.', 'Pick Basic or Strong compression.', 'Download the smaller file.'],
    faq: [
      { q: 'Which level should I use?', a: 'Try Basic first. If the file is a scan or full of photos and is still too large, use Strong. Strong turns pages into images, so text can no longer be selected or searched.' },
      { q: 'Why did my file not get smaller?', a: 'Some PDFs are already well compressed. When the result is not smaller, the tool returns your original file instead of a larger one.' },
    ],
    related: ['merge-pdf', 'split-pdf', 'pdf-to-jpg'],
  },
  {
    slug: 'jpg-to-pdf', name: 'JPG to PDF', category: 'pdf', short: 'JPG',
    updated: '2026-12-01',
    title: 'JPG to PDF Converter: Images to PDF, Free',
    description: 'Convert JPG and PNG images to a PDF. Choose A4, Letter or image size, set margins and page order. Runs in your browser. Works on phone and desktop.',
    intro: 'Turn photos, scans and screenshots into one PDF document. Each image becomes a page.',
    steps: ['Choose or drop JPG or PNG images.', 'Set the order, page size and margin.', 'Click Convert to PDF and download.'],
    faq: [
      { q: 'Are my images compressed?', a: 'No. Images are placed in the PDF without re-compression, so quality matches your originals.' },
      { q: 'Can I mix portrait and landscape photos?', a: 'Yes. With orientation set to Automatic, each page turns to match its image.' },
    ],
    related: ['pdf-to-jpg', 'merge-pdf', 'compress-pdf'],
  },
  {
    slug: 'pdf-to-jpg', name: 'PDF to JPG', category: 'pdf', short: 'JPG',
    updated: '2026-12-01',
    title: 'PDF to JPG Converter: Save PDF Pages as Images',
    description: 'Convert PDF pages to JPG or PNG images at 108, 150 or 300 DPI. Pick pages or convert all. Free, in your browser. Works on phone and desktop.',
    intro: 'Save each PDF page as a high-quality image for slides, posts or previews.',
    steps: ['Choose a PDF.', 'Pick JPG or PNG, the resolution and the pages.', 'Download one image or a ZIP of images.'],
    faq: [
      { q: 'What resolution should I choose?', a: 'Use 150 DPI for screens and documents, and 300 DPI if you will print the images.' },
      { q: 'JPG or PNG?', a: 'JPG gives smaller files and suits photos. PNG keeps sharp text and lines without compression artifacts.' },
    ],
    related: ['jpg-to-pdf', 'split-pdf', 'compress-pdf'],
  },
  {
    slug: 'rotate-pdf', name: 'Rotate PDF', category: 'pdf', short: 'PDF',
    updated: '2026-12-14',
    title: 'Rotate PDF Pages Online and Save, Free',
    description: 'Rotate all pages or selected pages of a PDF by 90 or 180 degrees and save the file. Private, in your browser. Works on phone and desktop.',
    intro: 'Fix sideways or upside-down scans and save the PDF with the correct orientation.',
    steps: ['Choose a PDF.', 'Pick the angle and, if needed, the pages.', 'Download the rotated PDF.'],
    faq: [
      { q: 'Can I rotate only some pages?', a: 'Yes. Enter pages such as 2, 5-7. Leave the box empty to rotate every page.' },
      { q: 'Is the rotation permanent?', a: 'Yes. The new orientation is saved in the file and shows in every PDF reader.' },
    ],
    related: ['organize-pdf', 'split-pdf', 'merge-pdf'],
  },
  {
    slug: 'organize-pdf', name: 'Organize PDF Pages', category: 'pdf', short: 'PDF',
    updated: '2026-12-14',
    title: 'Organize PDF: Reorder and Delete PDF Pages',
    description: 'See page previews, move pages, delete pages you do not need and save a new PDF. Free, private, no sign-up. Works on phone and desktop.',
    intro: 'Rearrange pages and remove the ones you do not need, with a preview of every page.',
    steps: ['Choose a PDF and wait for the previews.', 'Move pages with the arrows or remove them.', 'Click Save new PDF.'],
    faq: [
      { q: 'How do I delete pages from a PDF?', a: 'Click the ✕ under each page you want to remove, then save. The original file is not changed.' },
      { q: 'Is there a page limit?', a: 'No fixed limit. Previews for very long documents take longer to load.' },
    ],
    related: ['split-pdf', 'rotate-pdf', 'merge-pdf'],
  },
  {
    slug: 'add-page-numbers-to-pdf', name: 'Add Page Numbers to PDF', category: 'pdf', short: '#1',
    updated: '2026-12-14',
    title: 'Add Page Numbers to PDF Online, Free',
    description: 'Number PDF pages with your choice of position, format (Page 1 of 10), start number and size. Skip the cover page. In your browser.',
    intro: 'Add page numbers to reports, contracts and course packs before you print or send them.',
    steps: ['Choose a PDF.', 'Set position, format and the starting number.', 'Download the numbered PDF.'],
    faq: [
      { q: 'Can I start from a number other than 1?', a: 'Yes. Set "Start at" to any number, which helps when a document continues another one.' },
      { q: 'Can I leave the cover page without a number?', a: 'Yes. Tick "Skip the first page" and numbering starts on page 2.' },
    ],
    related: ['watermark-pdf', 'merge-pdf', 'organize-pdf'],
  },
  {
    slug: 'watermark-pdf', name: 'Watermark PDF', category: 'pdf', short: 'WM',
    updated: '2026-12-14',
    title: 'Add a Watermark to PDF: Text Watermark, Free',
    description: 'Stamp text such as CONFIDENTIAL or DRAFT across every PDF page. Choose size, opacity, angle and color. Private and free.',
    intro: 'Mark documents as drafts, confidential or copies before sharing them.',
    steps: ['Choose a PDF.', 'Type the watermark text and adjust the look.', 'Download the watermarked PDF.'],
    faq: [
      { q: 'Can the watermark be removed?', a: 'The text is drawn onto each page. Someone with PDF editing software can still remove it, so it is a label, not protection.' },
      { q: 'Can I use an image as a watermark?', a: 'Not yet. This tool adds text watermarks.' },
    ],
    related: ['add-page-numbers-to-pdf', 'pdf-metadata-editor', 'compress-pdf'],
  },
  {
    slug: 'pdf-metadata-editor', name: 'PDF Metadata Editor', category: 'pdf', short: 'META',
    updated: '2026-12-14',
    title: 'PDF Metadata Editor: Change Title and Author',
    description: 'View and edit PDF metadata: title, author, subject, keywords, creator and producer. Remove personal details before sharing.',
    intro: 'Set a proper document title for search results and browser tabs, or remove author names before you share a file.',
    steps: ['Choose a PDF to load its current details.', 'Edit or clear the fields.', 'Save and download the PDF.'],
    faq: [
      { q: 'Why does the PDF title matter?', a: 'Browsers show it in the tab, and search engines may use it as the result title when they index the file.' },
      { q: 'Does this change the page content?', a: 'No. Only the document properties change. Pages stay exactly the same.' },
    ],
    related: ['watermark-pdf', 'compress-pdf', 'merge-pdf'],
  },

  // Image
  {
    slug: 'compress-image', name: 'Compress Image', category: 'image', short: 'IMG',
    updated: '2026-11-30',
    title: 'Compress Image: Reduce JPG, PNG and WebP Size',
    description: 'Shrink JPG, PNG and WebP images in your browser. Set quality and max size, compress many files at once. No upload, no sign-up.',
    intro: 'Make photos and graphics smaller for websites, email and forms. You see the size before and after for every batch.',
    steps: ['Choose or drop your images.', 'Set quality, format and maximum size.', 'Download the compressed image or a ZIP.'],
    faq: [
      { q: 'How much smaller will my images get?', a: 'Large phone photos often shrink by 60 to 90 percent at 75% quality and 1920 px. Images that are already optimized change less.' },
      { q: 'Why does PNG turn into WebP?', a: 'PNG is lossless, so re-saving it rarely saves space. WebP keeps transparency and is much smaller. Choose JPG if you need wider compatibility.' },
    ],
    related: ['resize-image', 'png-to-webp', 'jpg-to-pdf'],
  },
  {
    slug: 'resize-image', name: 'Resize Image', category: 'image', short: 'IMG',
    updated: '2026-11-30',
    title: 'Resize Image Online: Change Size in Pixels or %',
    description: 'Resize JPG, PNG, WebP and HEIC images to exact pixels or a percentage, keep proportions, and batch many files. Free and private.',
    intro: 'Change image dimensions for social posts, websites and upload forms that require an exact size.',
    steps: ['Choose or drop your images.', 'Enter a width, height or percentage.', 'Download the resized image or a ZIP.'],
    faq: [
      { q: 'Will resizing make my image blurry?', a: 'Making an image smaller keeps it sharp. Making it larger than the original cannot add detail, so it may look soft.' },
      { q: 'What if I enter both width and height?', a: 'With Keep proportions on, the image fits inside that box without stretching. Turn it off to force the exact size.' },
    ],
    related: ['crop-image', 'compress-image', 'heic-to-jpg'],
  },
  {
    slug: 'crop-image', name: 'Crop Image', category: 'image', short: 'CROP',
    updated: '2026-12-14',
    title: 'Crop Image to Square, 16:9, 4:5 or 9:16 Online',
    description: 'Crop photos to common aspect ratios for Instagram, Stories, YouTube and profile pictures, with a live preview. In your browser.',
    intro: 'Cut an image to the shape a platform expects, and choose which part of the photo to keep.',
    steps: ['Choose an image.', 'Pick the aspect ratio, the part to keep and the crop size.', 'Check the preview and download.'],
    faq: [
      { q: 'Which ratio should I use for Instagram?', a: 'Use 1:1 for square posts, 4:5 for portrait posts, and 9:16 for Stories and Reels.' },
      { q: 'Does cropping lower the quality?', a: 'No. Cropping removes the edges and keeps the remaining pixels at full resolution.' },
    ],
    related: ['resize-image', 'compress-image', 'jpg-to-png'],
  },
  {
    slug: 'heic-to-jpg', name: 'HEIC to JPG', category: 'image', short: 'HEIC',
    updated: '2026-12-01',
    title: 'HEIC to JPG Converter: iPhone Photos to JPG',
    description: 'Convert iPhone HEIC and HEIF photos to JPG or PNG in your browser. Batch convert many photos at once. No upload, no sign-up.',
    intro: 'iPhones save photos as HEIC, which many websites and Windows apps cannot open. Convert them to JPG in seconds.',
    steps: ['Choose or drop your HEIC photos.', 'Pick JPG or PNG and the quality.', 'Download the photo or a ZIP of all photos.'],
    faq: [
      { q: 'Why are my iPhone photos HEIC?', a: 'HEIC files are about half the size of JPG at similar quality, so iPhones use them by default. You can switch to JPG in Settings > Camera > Formats > Most Compatible.' },
      { q: 'Is photo quality kept?', a: 'At the default 92% quality the difference is hard to see. Choose PNG for a lossless result, which makes larger files.' },
    ],
    related: ['compress-image', 'resize-image', 'jpg-to-pdf'],
  },
  {
    slug: 'image-to-text', name: 'Image to Text (OCR)', category: 'image', short: 'OCR',
    updated: '2026-11-30',
    title: 'Image to Text Converter: Free OCR Online',
    description: 'Extract text from photos, scans and screenshots with OCR that runs in your browser. Copy or download the text. Free, no upload.',
    intro: 'Turn a picture of a document, receipt or screenshot into text you can copy and edit.',
    steps: ['Choose an image with text.', 'Click Extract text and wait a few seconds.', 'Copy the text or download it as a .txt file.'],
    faq: [
      { q: 'How accurate is it?', a: 'Clear, printed text in good light is usually read with high accuracy. Handwriting, low light and curved pages reduce accuracy.' },
      { q: 'Which languages are supported?', a: 'English for now. More languages are planned.' },
    ],
    related: ['pdf-to-jpg', 'word-counter', 'text-cleaner'],
  },
  {
    slug: 'png-to-jpg', name: 'PNG to JPG', category: 'image', short: 'JPG',
    updated: '2026-11-30',
    title: 'PNG to JPG Converter: Convert PNG to JPG, Free',
    description: 'Convert PNG images to JPG in your browser. Set quality, choose a background for transparent areas, and batch convert. No upload.',
    intro: 'Convert PNG screenshots and graphics to smaller JPG files that work everywhere.',
    steps: ['Choose or drop your PNG images.', 'Adjust the options if needed.', 'Click Convert and download the JPG files.'],
    faq: [
      { q: 'Are my images uploaded?', a: 'No. Conversion runs in your browser, so your photos stay on your device.' },
      { q: 'What happens to transparent areas?', a: 'JPG cannot store transparency, so transparent areas are filled with the color you choose, white by default.' },
    ],
    related: ['jpg-to-png', 'compress-image', 'png-to-webp'],
  },
  {
    slug: 'jpg-to-png', name: 'JPG to PNG', category: 'image', short: 'PNG',
    updated: '2026-12-14',
    title: 'JPG to PNG Converter: Convert JPG to PNG, Free',
    description: 'Convert JPG photos to lossless PNG in your browser. Batch convert many images. Free, private, no sign-up. Works on phone and desktop.',
    intro: 'Save JPG images as PNG for editing, design tools or upload forms that require PNG.',
    steps: ['Choose or drop your JPG images.', 'Adjust the options if needed.', 'Click Convert and download the PNG files.'],
    faq: [
      { q: 'Are my images uploaded?', a: 'No. Conversion runs in your browser, so your photos stay on your device.' },
      { q: 'Will PNG make my photo better?', a: 'No. Converting cannot restore detail lost in the JPG, but PNG stops further loss when you edit and save again. PNG files are larger.' },
    ],
    related: ['png-to-jpg', 'jpg-to-webp', 'compress-image'],
  },
  {
    slug: 'webp-to-jpg', name: 'WebP to JPG', category: 'image', short: 'JPG',
    updated: '2026-12-14',
    title: 'WebP to JPG Converter: Convert WebP to JPG, Free',
    description: 'Convert WebP images to JPG in your browser so they open in any app. Batch convert, set quality. No upload, no sign-up. Works on phone and desktop.',
    intro: 'Open WebP images saved from websites in any program by converting them to JPG.',
    steps: ['Choose or drop your WebP images.', 'Adjust the options if needed.', 'Click Convert and download the JPG files.'],
    faq: [
      { q: 'Are my images uploaded?', a: 'No. Conversion runs in your browser, so your photos stay on your device.' },
      { q: 'Why do some websites give me WebP files?', a: 'WebP is smaller than JPG at similar quality, so many sites use it. Some older apps and upload forms still do not accept it.' },
    ],
    related: ['webp-to-png', 'png-to-jpg', 'compress-image'],
  },
  {
    slug: 'webp-to-png', name: 'WebP to PNG', category: 'image', short: 'PNG',
    updated: '2026-12-14',
    title: 'WebP to PNG Converter: Convert WebP to PNG, Free',
    description: 'Convert WebP images to PNG in your browser and keep transparency. Batch convert many files. Free and private. Works on phone and desktop.',
    intro: 'Turn WebP images into PNG files with transparency kept, for editing and design tools.',
    steps: ['Choose or drop your WebP images.', 'Adjust the options if needed.', 'Click Convert and download the PNG files.'],
    faq: [
      { q: 'Are my images uploaded?', a: 'No. Conversion runs in your browser, so your photos stay on your device.' },
      { q: 'Is transparency kept?', a: 'Yes. Both WebP and PNG support transparency, so transparent areas stay transparent.' },
    ],
    related: ['webp-to-jpg', 'png-to-webp', 'resize-image'],
  },
  {
    slug: 'png-to-webp', name: 'PNG to WebP', category: 'image', short: 'WEBP',
    updated: '2026-12-14',
    title: 'PNG to WebP Converter: Smaller Web Images',
    description: 'Convert PNG to WebP in your browser. Keep transparency with much smaller files for faster websites. Batch convert, no upload.',
    intro: 'WebP files are often 25 to 35 percent smaller than PNG or JPG, which speeds up web pages.',
    steps: ['Choose or drop your PNG images.', 'Adjust the options if needed.', 'Click Convert and download the WebP files.'],
    faq: [
      { q: 'Are my images uploaded?', a: 'No. Conversion runs in your browser, so your photos stay on your device.' },
      { q: 'Do all browsers support WebP?', a: 'Yes. All current versions of Chrome, Edge, Firefox and Safari display WebP images.' },
    ],
    related: ['jpg-to-webp', 'compress-image', 'webp-to-png'],
  },
  {
    slug: 'jpg-to-webp', name: 'JPG to WebP', category: 'image', short: 'WEBP',
    updated: '2026-12-14',
    title: 'JPG to WebP Converter: Convert JPG to WebP, Free',
    description: 'Convert JPG photos to WebP in your browser for smaller, faster-loading images. Set quality and batch convert. No upload.',
    intro: 'Convert photos to WebP to cut page weight and improve Core Web Vitals on your website.',
    steps: ['Choose or drop your JPG images.', 'Adjust the options if needed.', 'Click Convert and download the WebP files.'],
    faq: [
      { q: 'Are my images uploaded?', a: 'No. Conversion runs in your browser, so your photos stay on your device.' },
      { q: 'How much smaller will the files be?', a: 'Usually 25 to 35 percent smaller than JPG at similar visual quality, depending on the photo.' },
    ],
    related: ['png-to-webp', 'compress-image', 'webp-to-jpg'],
  },


  // Converters (Phase 2)
  {
    slug: 'kg-to-lbs', name: 'Kg to Lbs Converter', category: 'converters', short: 'LB',
    updated: '2026-12-14',
    title: 'Kg to Lbs Converter: Kilograms to Pounds',
    description: 'Convert kilograms to pounds and pounds to kilograms instantly. Shows pounds and ounces, the exact formula and a quick conversion table.',
    intro: 'Type a weight in either box. The result also shows pounds and ounces, which is how body weight and parcels are often written in the US.',
    steps: ['Enter a value in kilograms or pounds.', 'Read the converted value and pounds-and-ounces.', 'Use the tables for common weights.'],
    faq: [
      { q: 'How do I convert kg to lbs?', a: 'Multiply kilograms by 2.20462. For a quick estimate, double the kilograms and add 10 percent: 70 kg is about 154 lbs.' },
      { q: 'How many pounds is 70 kg?', a: '70 kg is 154.32 lbs, or 154 pounds and 5.2 ounces.' },
    ],
    related: ['cm-to-inches', 'liters-to-gallons', 'celsius-to-fahrenheit'],
  },
  {
    slug: 'cm-to-inches', name: 'Cm to Inches Converter', category: 'converters', short: 'IN',
    updated: '2026-12-14',
    title: 'Cm to Inches Converter: Centimeters to Inches',
    description: 'Convert centimeters to inches and inches to centimeters. Shows feet and inches for heights, the exact formula and a conversion table.',
    intro: 'Convert lengths for clothing sizes, screens and height. Values of 12 inches or more also show feet and inches.',
    steps: ['Enter a value in centimeters or inches.', 'Read the result, including feet and inches.', 'Use the tables for common sizes.'],
    faq: [
      { q: 'How many inches is 1 cm?', a: '1 cm is 0.3937 inches. One inch is exactly 2.54 cm.' },
      { q: 'How tall is 170 cm in feet?', a: '170 cm is 66.93 inches, which is 5 feet 6.9 inches.' },
    ],
    related: ['mm-to-inches', 'feet-to-meters', 'kg-to-lbs'],
  },
  {
    slug: 'mm-to-inches', name: 'Mm to Inches Converter', category: 'converters', short: 'IN',
    updated: '2026-12-14',
    title: 'Mm to Inches Converter: Millimeters to Inches',
    description: 'Convert millimeters to inches and inches to millimeters for tools, screws, jewelry and print sizes. Exact formula and a quick table.',
    intro: 'Convert small measurements such as drill bits, bolts, ring sizes and paper margins between metric and imperial.',
    steps: ['Enter a value in millimeters or inches.', 'Read the converted value.', 'Use the tables for common sizes.'],
    faq: [
      { q: 'How many mm is an inch?', a: 'One inch is exactly 25.4 millimeters.' },
      { q: 'What is 10 mm in inches?', a: '10 mm is 0.3937 inches, a little over 3/8 inch.' },
    ],
    related: ['cm-to-inches', 'feet-to-meters', 'kg-to-lbs'],
  },
  {
    slug: 'km-to-miles', name: 'Km to Miles Converter', category: 'converters', short: 'MI',
    updated: '2026-12-14',
    title: 'Km to Miles Converter: Kilometers to Miles',
    description: 'Convert kilometers to miles and miles to kilometers for running, driving and travel distances. Exact formula and a conversion table.',
    intro: 'Convert race distances, speed limits and trip lengths. A 5K is 3.11 miles and a marathon is 42.195 km, or 26.2 miles.',
    steps: ['Enter a distance in kilometers or miles.', 'Read the converted distance.', 'Use the tables for common distances.'],
    faq: [
      { q: 'How many miles is 10 km?', a: '10 km is 6.21 miles.' },
      { q: 'Is a mile longer than a kilometer?', a: 'Yes. One mile is 1.609 kilometers.' },
    ],
    related: ['feet-to-meters', 'kg-to-lbs', 'liters-to-gallons'],
  },
  {
    slug: 'feet-to-meters', name: 'Feet to Meters Converter', category: 'converters', short: 'M',
    updated: '2026-12-14',
    title: 'Feet to Meters Converter: Ft to M and M to Ft',
    description: 'Convert feet to meters and meters to feet for height, rooms and construction. Shows centimeters too, with the exact formula and a table.',
    intro: 'Convert room sizes, ceiling heights and building plans between imperial and metric units.',
    steps: ['Enter a length in feet or meters.', 'Read the converted value.', 'Use the tables for common lengths.'],
    faq: [
      { q: 'How many meters is 1 foot?', a: 'One foot is exactly 0.3048 meters, or 30.48 cm.' },
      { q: 'How many feet is 1 meter?', a: 'One meter is 3.2808 feet.' },
    ],
    related: ['cm-to-inches', 'km-to-miles', 'mm-to-inches'],
  },
  {
    slug: 'liters-to-gallons', name: 'Liters to Gallons Converter', category: 'converters', short: 'GAL',
    updated: '2026-12-14',
    title: 'Liters to Gallons Converter (US Gallons)',
    description: 'Convert liters to US gallons and gallons to liters for fuel, water and cooking. Exact formula, a conversion table, and no sign-up needed.',
    intro: 'Convert fuel, tank and container volumes. This tool uses the US liquid gallon, which is smaller than the UK gallon.',
    steps: ['Enter a volume in liters or US gallons.', 'Read the converted value.', 'Use the tables for common volumes.'],
    faq: [
      { q: 'How many liters are in a gallon?', a: 'A US gallon is exactly 3.785411784 liters. A UK (imperial) gallon is 4.54609 liters.' },
      { q: 'How many gallons is 20 liters?', a: '20 liters is 5.28 US gallons.' },
    ],
    related: ['kg-to-lbs', 'km-to-miles', 'celsius-to-fahrenheit'],
  },
  {
    slug: 'time-zone-converter', name: 'Time Zone Converter', category: 'converters', short: 'TZ',
    updated: '2026-12-14',
    title: 'Time Zone Converter: Compare Times Worldwide',
    description: 'Convert a date and time between time zones, with daylight saving handled for the exact day. Compare several cities at once to plan a meeting or call.',
    intro: 'Pick a time in one place and see the matching time in other cities, with daylight saving worked out for that exact date.',
    steps: ['Choose the time zone you are converting from.', 'Set the date and time, or use the current time.', 'Add the cities you want to compare.'],
    faq: [
      { q: 'Does it handle daylight saving time?', a: 'Yes. It uses the time zone rules built into your browser for the date you pick, so a meeting in March or November shows the right offset.' },
      { q: 'Why does a time show as the next or previous day?', a: 'When the other city is far ahead or behind, the same moment falls on a different calendar day there. The result says Next day or Previous day.' },
    ],
    related: ['days-between-dates', 'age-calculator', 'celsius-to-fahrenheit'],
  },

  // Calculators (Phase 2)
  {
    slug: 'age-calculator', name: 'Age Calculator', category: 'calculators', short: 'AGE',
    updated: '2026-12-14',
    title: 'Age Calculator: Exact Age in Years, Months, Days',
    description: 'Calculate exact age from date of birth in years, months and days, plus total weeks and days and the countdown to the next birthday.',
    intro: 'Find your exact age on any date, or someone else\'s age on a past or future date.',
    steps: ['Enter the date of birth.', 'Change the "Age on" date if needed.', 'Read the age and totals.'],
    faq: [
      { q: 'How is age calculated?', a: 'Full years are counted first, then full months, then the remaining days, the same way people state age on forms.' },
      { q: 'What about birthdays on February 29?', a: 'In years without February 29, the next birthday is counted as March 1.' },
    ],
    related: ['days-between-dates', 'percentage-calculator', 'loan-calculator'],
  },
  {
    slug: 'days-between-dates', name: 'Days Between Dates Calculator', category: 'calculators', short: 'DAY',
    updated: '2026-12-14',
    title: 'Days Between Dates Calculator and Date Adder',
    description: 'Count the days, weeks and weekdays between two dates, or add and subtract days from a date to find a deadline. Free and instant.',
    intro: 'Count days until a deadline, the length of a project or a stay, or find the date 30, 60 or 90 days from today.',
    steps: ['Enter a start and end date.', 'Choose whether to count the end date.', 'Or add a number of days to a date.'],
    faq: [
      { q: 'Does it count weekends?', a: 'The day total counts every day. The weekdays figure counts Monday to Friday only. Public holidays are not removed.' },
      { q: 'Should I include the end date?', a: 'Include it when both days count, for example a hotel stay billed per day or an event running from the 1st to the 5th.' },
    ],
    related: ['age-calculator', 'loan-calculator', 'percentage-calculator'],
  },
  {
    slug: 'loan-calculator', name: 'Loan Calculator', category: 'calculators', short: '$',
    updated: '2026-12-14',
    title: 'Loan Calculator: Monthly Payment and Interest',
    description: 'Calculate the monthly payment, total interest and total cost of a fixed-rate loan, with a year-by-year amortization table. Free and private.',
    intro: 'Estimate payments for a car loan, personal loan or mortgage before you apply, and see how much goes to interest each year.',
    steps: ['Enter the loan amount and annual interest rate.', 'Enter the term in years or months.', 'Read the payment and the amortization table.'],
    faq: [
      { q: 'How is the monthly payment calculated?', a: 'It uses the standard amortization formula: payment = P × r ÷ (1 − (1 + r)^−n), where r is the monthly rate and n the number of payments.' },
      { q: 'Is this the payment my lender will quote?', a: 'It is a close estimate for a fixed-rate loan. Lender quotes can include fees, insurance or taxes that change the final payment.' },
    ],
    related: ['discount-calculator', 'margin-calculator', 'percentage-calculator'],
  },
  {
    slug: 'discount-calculator', name: 'Discount Calculator', category: 'calculators', short: '%OFF',
    updated: '2026-12-14',
    title: 'Discount Calculator: Sale Price and Savings',
    description: 'Work out the sale price and savings for a percent-off discount, stacked discounts like 25% plus 10% off, and the final price with sales tax.',
    intro: 'See what you really pay during a sale, including an extra coupon on top and sales tax.',
    steps: ['Enter the original price.', 'Enter the discount, and an extra discount if there is one.', 'Add sales tax to see the final price.'],
    faq: [
      { q: 'Is 25% off plus 10% off the same as 35% off?', a: 'No. The second discount applies to the already reduced price, so 25% then 10% is 32.5% off in total.' },
      { q: 'How do I calculate a discount by hand?', a: 'Multiply the price by the discount and divide by 100 to get the saving, then subtract it from the price.' },
    ],
    related: ['percentage-calculator', 'margin-calculator', 'loan-calculator'],
  },
  {
    slug: 'tip-calculator', name: 'Tip Calculator', category: 'calculators', short: 'TIP',
    updated: '2026-12-14',
    title: 'Tip Calculator: Split the Bill and Tip',
    description: 'Work out the tip and split the bill between friends. Tip on the amount before tax, pick 15, 18, 20 or 25 percent, and round each share up to the dollar.',
    intro: 'Find the tip and what each person pays, with the tip worked out before tax if you want and shares rounded up to the dollar.',
    steps: ['Enter the bill amount.', 'Pick a tip percentage and the number of people.', 'Add the tax to tip on the pre-tax amount, or round each share up.'],
    faq: [
      { q: 'Should I tip on the amount before or after tax?', a: 'Many people tip on the pre-tax amount. Enter the tax shown on the receipt and the calculator works the tip out on the bill before tax.' },
      { q: 'How do I split a bill evenly?', a: 'Enter the number of people. Each share is the bill plus tip divided by that number, rounded to the cent, or up to the next dollar if you tick the box.' },
    ],
    related: ['discount-calculator', 'percentage-calculator', 'salary-to-hourly-calculator'],
  },

  // Color (Phase 2)
  {
    slug: 'hex-to-rgb', name: 'HEX to RGB Color Converter', category: 'color', short: 'HEX',
    updated: '2026-12-14',
    title: 'HEX to RGB Converter: HEX, RGB and HSL Codes',
    description: 'Convert HEX color codes to RGB and HSL, or RGB and HSL back to HEX. Live preview, color picker and one-click copy for CSS.',
    intro: 'Paste any color code, or pick a color, and get the HEX, RGB and HSL values ready for CSS, Figma or Canva.',
    steps: ['Type a HEX, RGB or HSL value, or use the picker.', 'Check the preview.', 'Copy the format you need.'],
    faq: [
      { q: 'What is the difference between HEX and RGB?', a: 'They describe the same color. HEX writes the red, green and blue values in base 16, for example #2B4FE0. RGB writes them as numbers from 0 to 255, for example rgb(43, 79, 224).' },
      { q: 'Can I enter short HEX codes like #fff?', a: 'Yes. Three-digit codes are expanded, so #fff becomes #FFFFFF.' },
    ],
    related: ['contrast-checker', 'color-palette-generator', 'image-color-picker'],
  },
  {
    slug: 'contrast-checker', name: 'Color Contrast Checker', category: 'color', short: 'AA',
    updated: '2026-12-14',
    title: 'Color Contrast Checker: WCAG AA and AAA',
    description: 'Check the contrast ratio between text and background colors against WCAG 2 AA and AAA for normal text, large text and UI elements.',
    intro: 'Make sure text is readable for everyone. Enter two colors to get the contrast ratio and a pass or fail for each WCAG level.',
    steps: ['Enter or pick the text and background colors.', 'Read the ratio and the WCAG results.', 'Adjust colors until the levels you need pass.'],
    faq: [
      { q: 'What contrast ratio do I need?', a: 'WCAG AA needs 4.5:1 for normal text and 3:1 for large text (24 px, or 18.7 px bold) and for icons and form borders. AAA needs 7:1 for normal text.' },
      { q: 'How is the ratio calculated?', a: 'It uses the WCAG 2 formula: (lighter luminance + 0.05) ÷ (darker luminance + 0.05), from 1:1 to 21:1.' },
    ],
    related: ['hex-to-rgb', 'color-palette-generator', 'meta-tag-generator'],
  },
  {
    slug: 'color-palette-generator', name: 'Color Palette Generator', category: 'color', short: 'PAL',
    updated: '2026-12-14',
    title: 'Color Palette Generator: Color Schemes',
    description: 'Generate color palettes from a base color using analogous, complementary, triadic and monochrome rules. Copy hex codes or CSS variables.',
    intro: 'Start from your brand color and get five matching colors for a website, logo or social graphics.',
    steps: ['Enter or pick a base color.', 'Choose a color harmony.', 'Click a color to copy it, or copy all as CSS variables.'],
    faq: [
      { q: 'Which color harmony should I use?', a: 'Analogous and monochrome palettes look calm and consistent. Complementary and triadic palettes give strong contrast for buttons and highlights.' },
      { q: 'Can I get a palette from a photo?', a: 'Yes. Use the Image Color Picker to pull the main colors from any image.' },
    ],
    related: ['image-color-picker', 'hex-to-rgb', 'contrast-checker'],
  },
  {
    slug: 'image-color-picker', name: 'Image Color Picker', category: 'color', short: 'PICK',
    updated: '2026-12-14',
    title: 'Image Color Picker: Colors from an Image',
    description: 'Upload an image to find its main colors and click any pixel to get the HEX and RGB code. Download the palette as CSS. No upload to a server.',
    intro: 'Match a brand color from a logo, pick colors from a photo for a design, or extract a palette from artwork.',
    steps: ['Choose an image.', 'Click the image to read any color.', 'Click Get color palette to see the main colors.'],
    faq: [
      { q: 'How are the main colors chosen?', a: 'The tool groups similar pixels and shows the largest color groups, with the share of the image each one covers.' },
      { q: 'Is my image uploaded?', a: 'No. The image is read in your browser and never leaves your device.' },
    ],
    related: ['color-palette-generator', 'hex-to-rgb', 'compress-image'],
  },

  // Generators (Phase 2)
  {
    slug: 'signature-generator', name: 'Signature Generator', category: 'generators', short: 'SIGN',
    updated: '2026-12-14',
    title: 'Signature Generator: Type or Draw Your Signature',
    description: 'Create a handwritten-style signature by typing your name or drawing it. Pick a style and ink color, download a transparent PNG. Free, private.',
    intro: 'Make a signature image for email footers, documents and forms. Type your name in a script style or draw it with your finger or mouse.',
    steps: ['Type your name or switch to Draw.', 'Choose a style and ink color.', 'Download the transparent PNG.'],
    faq: [
      { q: 'Is a typed signature legally valid?', a: 'Many countries accept electronic signatures for most documents, but rules vary by country and document type. Check with the person or organization asking you to sign.' },
      { q: 'Is my signature stored?', a: 'No. It is created in your browser and only saved when you download it.' },
    ],
    related: ['jpg-to-pdf', 'watermark-pdf', 'qr-code-generator'],
  },

  // Developer
  {
    slug: 'json-formatter', name: 'JSON Formatter', category: 'developer', short: '{ }',
    updated: '2026-12-14',
    title: 'JSON Formatter & Validator, Free Online',
    description: 'Format, validate and minify JSON in your browser. Shows the line and column of syntax errors. Free, no sign-up, nothing uploaded.',
    intro: 'Paste JSON to pretty-print it with 2 or 4 spaces, minify it, or find the exact place a syntax error starts.',
    steps: ['Paste your JSON into the input box.', 'Choose Format or Minify.', 'Copy the result or fix the error shown under the box.'],
    faq: [
      { q: 'Is my JSON sent to a server?', a: 'No. Parsing and formatting run in your browser with the built-in JSON parser.' },
      { q: 'Why does it say my JSON is invalid?', a: 'Common causes are trailing commas, single quotes around keys or strings, and comments. Standard JSON allows none of these.' },
    ],
    related: ['yaml-to-json', 'base64-encode-decode', 'jwt-decoder'],
  },
  {
    slug: 'base64-encode-decode', name: 'Base64 Encode & Decode', category: 'developer', short: '64',
    updated: '2026-12-14',
    title: 'Base64 Encode and Decode Online, Free',
    description: 'Encode text to Base64 or decode Base64 back to text. Full UTF-8 support, including emoji and non-Latin scripts. Runs in your browser.',
    intro: 'Convert text to Base64 and back. Unicode text is encoded as UTF-8 first, so Urdu, Arabic and emoji decode correctly.',
    steps: ['Type or paste text or a Base64 string.', 'Click Encode or Decode.', 'Copy the output.'],
    faq: [
      { q: 'Is Base64 encryption?', a: 'No. Base64 is an encoding. Anyone can decode it, so do not use it to hide passwords or keys.' },
      { q: 'Does it support URL-safe Base64?', a: 'Yes. Decoding accepts both standard and URL-safe characters (- and _), with or without padding.' },
    ],
    related: ['url-encode-decode', 'jwt-decoder', 'hash-generator'],
  },
  {
    slug: 'url-encode-decode', name: 'URL Encode & Decode', category: 'developer', short: '%20',
    updated: '2026-12-14',
    title: 'URL Encode and Decode Online, Free',
    description: 'Percent-encode text for URLs and query strings, or decode encoded URLs back to readable text. Free and private. Works on phone and desktop.',
    intro: 'Encode special characters so they are safe in a URL or query parameter, or decode a percent-encoded link to read it.',
    steps: ['Paste text or an encoded URL.', 'Click Encode or Decode.', 'Copy the result.'],
    faq: [
      { q: 'Which encoding does this use?', a: 'It uses encodeURIComponent, which encodes everything except letters, digits and - _ . ! ~ * \' ( ).' },
      { q: 'Why does decoding fail?', a: 'Decoding fails when a % sign is not followed by two hex digits, for example "100%" in plain text.' },
    ],
    related: ['base64-encode-decode', 'utm-builder', 'slug-generator'],
  },
  {
    slug: 'yaml-to-json', name: 'YAML to JSON Converter', category: 'developer', short: 'YML',
    updated: '2026-12-14',
    title: 'YAML to JSON Converter (and JSON to YAML)',
    description: 'Convert YAML to JSON or JSON to YAML in your browser. Shows clear errors for bad indentation. Free, no sign-up. Works on phone and desktop.',
    intro: 'Convert config files between YAML and JSON. Useful for Kubernetes manifests, GitHub Actions and API specs.',
    steps: ['Paste YAML or JSON.', 'Choose the direction.', 'Copy or download the converted file.'],
    faq: [
      { q: 'Are comments kept?', a: 'No. JSON has no comments, so YAML comments are dropped when converting to JSON.' },
      { q: 'Does it support multiple YAML documents?', a: 'Files with several documents separated by --- are converted to a JSON array.' },
    ],
    related: ['json-formatter', 'base64-encode-decode', 'url-encode-decode'],
  },
  {
    slug: 'uuid-generator', name: 'UUID Generator', category: 'developer', short: 'ID',
    updated: '2026-12-14',
    title: 'UUID Generator (v4), Bulk and Free',
    description: 'Generate random version 4 UUIDs, one or up to 1,000 at a time, using your browser\'s secure random generator. Works on phone and desktop.',
    intro: 'Create random v4 UUIDs for database keys, test data and API requests.',
    steps: ['Choose how many UUIDs you need.', 'Pick lowercase or uppercase.', 'Click Generate and copy the list.'],
    faq: [
      { q: 'Are these UUIDs unique?', a: 'Version 4 UUIDs have 122 random bits. The chance of a duplicate is negligible for any practical number.' },
      { q: 'Which random source is used?', a: 'crypto.randomUUID from the Web Crypto API.' },
    ],
    related: ['password-generator', 'hash-generator', 'json-formatter'],
  },
  {
    slug: 'hash-generator', name: 'Hash Generator (SHA-256)', category: 'developer', short: '#',
    updated: '2026-12-14',
    title: 'SHA-256, SHA-1, SHA-384, SHA-512 Hash Generator',
    description: 'Create SHA-1, SHA-256, SHA-384 and SHA-512 hashes of any text with the Web Crypto API. Runs in your browser. Works on phone and desktop.',
    intro: 'Hash text to compare values or check integrity. All four SHA hashes are shown at once in hex.',
    steps: ['Type or paste text.', 'Hashes update as you type.', 'Copy the hash you need.'],
    faq: [
      { q: 'Why is MD5 not included?', a: 'The Web Crypto API does not offer MD5 because it is broken for security use. Use SHA-256 instead.' },
      { q: 'Should I hash passwords with this?', a: 'No. Passwords need a slow, salted algorithm such as Argon2 or bcrypt on the server.' },
    ],
    related: ['uuid-generator', 'base64-encode-decode', 'password-generator'],
  },
  {
    slug: 'jwt-decoder', name: 'JWT Decoder', category: 'developer', short: 'JWT',
    updated: '2026-12-14',
    title: 'JWT Decoder, Read Token Header and Payload',
    description: 'Decode a JSON Web Token to read its header, payload and expiry time. The token never leaves your browser. Works on phone and desktop.',
    intro: 'Paste a JWT to see its header and claims, plus the issued-at and expiry times in your local time.',
    steps: ['Paste the token.', 'Read the decoded header and payload.', 'Check the expiry status.'],
    faq: [
      { q: 'Does this verify the signature?', a: 'No. It only decodes. Verification needs the secret or public key and should be done on your server.' },
      { q: 'Is it safe to paste a real token?', a: 'Decoding runs locally and nothing is sent anywhere. Still, treat live tokens like passwords.' },
    ],
    related: ['base64-encode-decode', 'json-formatter', 'hash-generator'],
  },

  // Text
  {
    slug: 'word-counter', name: 'Word Counter', category: 'text', short: 'Aa',
    updated: '2026-12-14',
    title: 'Word Counter: Words, Characters, Reading Time',
    description: 'Count words, characters, sentences and paragraphs as you type, with reading and speaking time. Free and private. Works on phone and desktop.',
    intro: 'Check length for essays, posts and meta descriptions. Counts update live as you type.',
    steps: ['Type or paste your text.', 'Read the counts above the box.', 'Edit until you hit your target length.'],
    faq: [
      { q: 'How is reading time calculated?', a: 'Reading time uses 238 words per minute and speaking time uses 140 words per minute.' },
      { q: 'Are numbers counted as words?', a: 'Yes. Any run of letters or digits separated by spaces counts as one word.' },
    ],
    related: ['case-converter', 'text-cleaner', 'keyword-density-checker'],
  },
  {
    slug: 'case-converter', name: 'Case Converter', category: 'text', short: 'aA',
    updated: '2026-12-14',
    title: 'Case Converter: UPPER, lower, Title, Sentence',
    description: 'Change text to uppercase, lowercase, title case, sentence case, camelCase, snake_case or kebab-case in one click. Works on phone and desktop.',
    intro: 'Fix text typed with caps lock, format headings, or convert names for code.',
    steps: ['Paste your text.', 'Click the case you want.', 'Copy the result.'],
    faq: [
      { q: 'What is the difference between title case and sentence case?', a: 'Title case capitalizes each major word. Sentence case capitalizes only the first word of each sentence.' },
      { q: 'Which small words stay lowercase in title case?', a: 'Articles, short conjunctions and short prepositions such as a, an, the, and, of, in, to, unless they start the title.' },
    ],
    related: ['word-counter', 'text-cleaner', 'slug-generator'],
  },
  {
    slug: 'text-cleaner', name: 'Remove Extra Spaces & Line Breaks', category: 'text', short: '¶',
    updated: '2026-12-14',
    title: 'Remove Extra Spaces and Line Breaks from Text',
    description: 'Clean pasted text: remove extra spaces, line breaks, empty lines and tabs. Useful for PDF and email copy. Free. Works on phone and desktop.',
    intro: 'Text copied from PDFs and emails often has broken lines and double spaces. Pick what to remove and clean it in one step.',
    steps: ['Paste the text.', 'Tick the clean-up options.', 'Click Clean and copy the result.'],
    faq: [
      { q: 'Will it join lines broken in the middle of a sentence?', a: 'Yes, with "Join broken lines" on. Paragraph breaks (blank lines) are kept unless you also remove empty lines.' },
      { q: 'Is my text stored?', a: 'No. Everything runs in your browser.' },
    ],
    related: ['word-counter', 'case-converter', 'slug-generator'],
  },

  // Generators
  {
    slug: 'password-generator', name: 'Password Generator', category: 'generators', short: 'PW',
    updated: '2026-12-14',
    title: 'Strong Password Generator, Random and Free',
    description: 'Create strong random passwords with your choice of length, numbers and symbols. Uses secure browser randomness. Nothing is stored.',
    intro: 'Generate passwords from 8 to 128 characters. The strength estimate shows the entropy in bits.',
    steps: ['Set the length and character types.', 'Click Generate.', 'Copy the password into your password manager.'],
    faq: [
      { q: 'How random are these passwords?', a: 'They use crypto.getRandomValues with rejection sampling, so every character is equally likely.' },
      { q: 'How long should a password be?', a: 'Use at least 16 characters for accounts that matter, and a different password for every site.' },
    ],
    related: ['uuid-generator', 'hash-generator', 'qr-code-generator'],
  },
  {
    slug: 'qr-code-generator', name: 'QR Code Generator', category: 'generators', short: 'QR',
    updated: '2026-12-14',
    title: 'Free QR Code Generator, PNG and SVG Download',
    description: 'Make a QR code for a link, text, email, phone number or Wi-Fi network. Choose colors and download PNG or SVG. No sign-up, no expiry.',
    intro: 'Static QR codes that never expire. The code holds your data directly, so it keeps working even if this site goes offline.',
    steps: ['Choose the type and enter your details.', 'Adjust size and colors.', 'Download PNG or SVG and test it with your phone.'],
    faq: [
      { q: 'Do these QR codes expire?', a: 'No. They are static codes with your data inside, not a redirect link.' },
      { q: 'Can I use them commercially?', a: 'Yes. You can print them on menus, flyers and packaging at no cost.' },
    ],
    related: ['url-encode-decode', 'utm-builder', 'password-generator'],
  },

  // SEO
  {
    slug: 'meta-tag-generator', name: 'Meta Tag Generator', category: 'seo', short: 'META',
    updated: '2026-12-14',
    title: 'Meta Tag Generator: Title, Description, OG Tags',
    description: 'Generate title, meta description, canonical, Open Graph and Twitter card tags with length checks. Copy the HTML for your page head.',
    intro: 'Fill in your page details and copy ready-to-paste HTML for the <head> of your page.',
    steps: ['Enter the page title, description and URL.', 'Add an image URL for social previews.', 'Copy the generated tags into your page head.'],
    faq: [
      { q: 'How long should a title and description be?', a: 'Aim for about 50 to 60 characters for the title and 120 to 155 for the description. Google may still rewrite them.' },
      { q: 'Does Google use the keywords meta tag?', a: 'No. Google ignores it, so this tool does not generate it.' },
    ],
    related: ['serp-snippet-preview', 'robots-txt-generator', 'slug-generator'],
  },
  {
    slug: 'robots-txt-generator', name: 'Robots.txt Generator', category: 'seo', short: 'BOT',
    updated: '2026-12-14',
    title: 'Robots.txt Generator with AI Crawler Rules',
    description: 'Build a robots.txt file with allow and disallow rules, sitemap link and optional rules for AI crawlers like GPTBot and ClaudeBot.',
    intro: 'Create a valid robots.txt for your site root, including whether AI crawlers may read your pages.',
    steps: ['Set the default rule and the paths to block.', 'Choose how to treat AI crawlers.', 'Download robots.txt and place it at your domain root.'],
    faq: [
      { q: 'Does robots.txt remove pages from Google?', a: 'No. It controls crawling, not indexing. Use a noindex tag to keep a page out of search results.' },
      { q: 'Where do I put the file?', a: 'At the root of your domain, for example https://example.com/robots.txt.' },
    ],
    related: ['meta-tag-generator', 'slug-generator', 'utm-builder'],
  },
  {
    slug: 'slug-generator', name: 'URL Slug Generator', category: 'seo', short: '/a-b',
    updated: '2026-12-14',
    title: 'URL Slug Generator: SEO-Friendly Permalinks',
    description: 'Turn a title into a clean, lowercase URL slug. Removes accents, symbols and stop words. Free and instant. Works on phone and desktop.',
    intro: 'Create short, readable URLs from page titles and product names.',
    steps: ['Type or paste a title.', 'Choose the separator and stop-word option.', 'Copy the slug.'],
    faq: [
      { q: 'Should I remove stop words from slugs?', a: 'Shorter slugs are easier to read, so removing words like "the" and "and" usually helps. Keep them if the meaning changes.' },
      { q: 'Hyphens or underscores?', a: 'Use hyphens. Google treats hyphens as word separators.' },
    ],
    related: ['meta-tag-generator', 'case-converter', 'url-encode-decode'],
  },
  {
    slug: 'serp-snippet-preview', name: 'SERP Snippet Preview', category: 'seo', short: 'G',
    updated: '2026-12-14',
    title: 'Google SERP Snippet Preview Tool',
    description: 'Preview how your title and meta description may look in Google results on desktop and mobile, with pixel-width checks. Works on phone and desktop.',
    intro: 'See an approximate search result for your page and catch titles and descriptions that will be cut off.',
    steps: ['Enter the URL, title and description.', 'Check the preview and the width bars.', 'Shorten text that runs over the limit.'],
    faq: [
      { q: 'Is the preview exact?', a: 'It is an estimate. Google truncates by pixel width, not characters, and may rewrite your snippet.' },
      { q: 'What width limits are used?', a: 'About 580 px for titles and 920 px for descriptions on desktop, measured with a similar font.' },
    ],
    related: ['meta-tag-generator', 'word-counter', 'slug-generator'],
  },
  {
    slug: 'utm-builder', name: 'UTM Link Builder', category: 'seo', short: 'UTM',
    updated: '2026-12-14',
    title: 'UTM Builder: Campaign URL Generator for GA4',
    description: 'Add utm_source, utm_medium, utm_campaign, utm_term and utm_content to any URL for tracking in Google Analytics 4. Works on phone and desktop.',
    intro: 'Build tagged links for ads, emails and social posts so each visit shows its source in Analytics.',
    steps: ['Enter your page URL.', 'Fill in source, medium and campaign.', 'Copy the tagged link.'],
    faq: [
      { q: 'Which UTM fields are required?', a: 'Source, medium and campaign are the three you should always set. Term and content are optional.' },
      { q: 'Should I use capital letters?', a: 'Use lowercase. Analytics treats "Facebook" and "facebook" as different sources.' },
    ],
    related: ['url-encode-decode', 'qr-code-generator', 'meta-tag-generator'],
  },
  {
    slug: 'keyword-density-checker', name: 'Keyword Density Checker', category: 'seo', short: 'KW',
    updated: '2026-12-14',
    title: 'Keyword Density Checker: Top Words and Phrases',
    description: 'Find the most used words and two- and three-word phrases in your text, with counts and density percentages. Works on phone and desktop.',
    intro: 'Check whether a page repeats a phrase too often or barely mentions its main topic.',
    steps: ['Paste your page text.', 'Choose single words or phrases.', 'Review the top terms and their density.'],
    faq: [
      { q: 'What is a good keyword density?', a: 'There is no target number. Write for readers and make sure the main topic is clear. Repeating a phrase unnaturally can hurt.' },
      { q: 'Are stop words counted?', a: 'They are excluded from single-word results by default. You can include them.' },
    ],
    related: ['word-counter', 'serp-snippet-preview', 'meta-tag-generator'],
  },

  // Converters
  {
    slug: 'celsius-to-fahrenheit', name: 'Celsius to Fahrenheit Converter', category: 'converters', short: '°F',
    updated: '2026-12-14',
    title: 'Celsius to Fahrenheit (°C to °F) Converter',
    description: 'Convert Celsius to Fahrenheit and Fahrenheit to Celsius instantly, with the formula and a quick reference table. Works on phone and desktop.',
    intro: 'Type a temperature in either box and the other updates. Kelvin is shown too.',
    steps: ['Enter a value in °C or °F.', 'Read the converted value.', 'Use the table for common temperatures.'],
    faq: [
      { q: 'What is the formula?', a: '°F = °C × 9/5 + 32, and °C = (°F − 32) × 5/9.' },
      { q: 'What is normal body temperature in Fahrenheit?', a: 'About 37 °C, which is 98.6 °F.' },
    ],
    related: ['percentage-calculator', 'salary-to-hourly-calculator', 'margin-calculator'],
  },

  // Calculators
  {
    slug: 'percentage-calculator', name: 'Percentage Calculator', category: 'calculators', short: '%',
    updated: '2026-12-14',
    title: 'Percentage Calculator: % of, % Change, % Ratio',
    description: 'Work out X% of a number, what percent one number is of another, and percentage increase or decrease. Free. Works on phone and desktop.',
    intro: 'Three common percentage questions in one place, each with the formula shown.',
    steps: ['Pick the calculation.', 'Enter the two numbers.', 'Read the answer and the formula.'],
    faq: [
      { q: 'How do I calculate percentage change?', a: 'Subtract the old value from the new value, divide by the old value, then multiply by 100.' },
      { q: 'Why is a 50% drop not undone by a 50% rise?', a: 'The base changes. 100 down 50% is 50, and 50 up 50% is only 75.' },
    ],
    related: ['margin-calculator', 'salary-to-hourly-calculator', 'celsius-to-fahrenheit'],
  },
  {
    slug: 'margin-calculator', name: 'Margin Calculator', category: 'calculators', short: '$%',
    updated: '2026-12-14',
    title: 'Profit Margin Calculator: Margin, Markup, Price',
    description: 'Calculate profit margin, markup and selling price from cost and price, or find the price for a target margin. Works on phone and desktop.',
    intro: 'Enter your cost and selling price to see profit, margin and markup, or set a target margin to get the price.',
    steps: ['Enter the cost.', 'Enter the price or a target margin.', 'Read profit, margin and markup.'],
    faq: [
      { q: 'What is the difference between margin and markup?', a: 'Margin is profit divided by price. Markup is profit divided by cost. A $50 cost sold at $100 is a 50% margin and a 100% markup.' },
      { q: 'Can margin be over 100%?', a: 'No. Margin can approach 100% but not exceed it. Markup has no upper limit.' },
    ],
    related: ['percentage-calculator', 'salary-to-hourly-calculator', 'celsius-to-fahrenheit'],
  },
  {
    slug: 'salary-to-hourly-calculator', name: 'Salary to Hourly Calculator', category: 'calculators', short: '/hr',
    updated: '2026-12-14',
    title: 'Salary to Hourly Calculator and Hourly to Salary',
    description: 'Convert annual salary to hourly, daily, weekly and monthly pay, or hourly wage to yearly salary, using your own hours and weeks.',
    intro: 'Convert pay between yearly, monthly, weekly, daily and hourly figures. Results are before tax.',
    steps: ['Enter the pay amount and its period.', 'Set hours per week and weeks per year.', 'Read the converted pay table.'],
    faq: [
      { q: 'How many work hours are in a year?', a: 'A full-time schedule of 40 hours for 52 weeks is 2,080 hours.' },
      { q: 'Does this include taxes?', a: 'No. All figures are gross pay before taxes and deductions.' },
    ],
    related: ['percentage-calculator', 'margin-calculator', 'word-counter'],
  },
];

export const toolBySlug = new Map(tools.map((t) => [t.slug, t]));
export const categoryById = new Map(categories.map((c) => [c.id, c]));
export const toolsIn = (id: CategoryId) => tools.filter((t) => t.category === id);
export const activeCategories = () => categories.filter((c) => toolsIn(c.id).length > 0);
