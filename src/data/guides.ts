// Extra page content for every tool: short guides that answer the long-tail searches
// people make around each tool, plus extra FAQs. Rendered below the tool by ToolLayout and
// included in the FAQPage structured data. Keep every claim true to what the tool does.

export interface Guide {
  sections: { h: string; p: string[] }[];
  faq?: { q: string; a: string }[];
}

export const guides: Record<string, Guide> = {
  'tip-calculator': {
    sections: [
      { h: "A worked example", p: [
        "Three friends share a bill of $84.50 and leave a 20% tip. The tip is $16.90, the total is $101.40, and each person pays $33.80. Tick Round each share up and everyone pays $34.00 instead. The total becomes $102.00, so the tip grows to $17.50, which is about 20.7% of the bill.",
      ] },
      { h: "Tipping on the amount before tax", p: [
        "A receipt usually shows the food and drink, then the sales tax, then the total. Some people prefer to tip only on the food and drink. Enter the tax from the receipt in the Tax box and the tip is worked out on the bill minus that tax. For a $108.00 bill that includes $8.00 of tax, an 18% tip is $18.00 instead of $19.44, and the total comes to $126.00.",
      ] },
      { h: "Splitting the bill fairly", p: [
        "Each share is the bill plus the tip, divided by the number of people and rounded to the cent. Because of that rounding, the shares can add up to a cent more or less than the total, and the page tells you when that happens. Rounding every share up to the next dollar removes the loose change and gives the server a little more.",
        "If people ordered very different amounts, split the items first and run the calculator once for each person with their own subtotal.",
      ] },
      { h: "How much to tip", p: [
        "Tipping customs depend on the country, the city and the kind of service, and some bills already include a service charge. Check the receipt for a line such as service charge or gratuity before adding a tip, so you do not tip twice. The 15, 18, 20 and 25 percent buttons are shortcuts, not a recommendation.",
      ] },
    ],
    faq: [
      { q: "How do I work out a 20% tip in my head?", a: "Move the decimal point one place left to get 10%, then double it. On $84.50, 10% is $8.45, so 20% is $16.90." },
      { q: "Is my bill sent anywhere?", a: "No. The math runs in your browser and nothing you type is stored or sent." },
    ],
  },
  'time-zone-converter': {
    sections: [
      { h: "Daylight saving is worked out for the exact day", p: [
        "Offsets between cities change during the year, and not on the same days. In 2026 the United States moves its clocks forward on March 8 and the United Kingdom on March 29. So 9:00 AM in New York on March 20 is 1:00 PM in London, but on July 1 it is 2:00 PM. The converter uses the date you enter, so the answer is right for that day, not just for today.",
      ] },
      { h: "Times that do not exist or happen twice", p: [
        "On the morning the clocks move forward, one hour is skipped. In New York on March 8, 2026, the clocks go from 2:00 AM straight to 3:00 AM, so 2:30 AM never happens there. If you enter it, the page tells you and shows the time it lands on, 3:30 AM.",
        "When the clocks go back, one hour happens twice. In New York, 1:30 AM on November 1, 2026 occurs first on daylight time and again an hour later on standard time. The page shows the first one and says so.",
      ] },
      { h: "Half-hour and quarter-hour offsets", p: [
        "Not every zone is a whole number of hours from UTC. When it is 9:00 AM in New York on July 1, 2026, it is 6:00 PM in Karachi, 6:30 PM in Kolkata and 6:45 PM in Kathmandu. Each result shows its offset from UTC and how far it is ahead of or behind the time you started from.",
      ] },
      { h: "Planning a meeting across cities", p: [
        "Set the date and the time you have in mind, then add every city that will join. A result marked Next day or Previous day falls on another calendar date for that person, which is easy to miss when the zones are far apart.",
      ] },
    ],
    faq: [
      { q: "Where do the time zone rules come from?", a: "From the time zone database built into your browser, the same rules your device uses for its own clock. They are updated when your browser or system updates." },
      { q: "What is UTC?", a: "Coordinated Universal Time, the reference every zone is measured from. It does not change for daylight saving, so it is a safe zone to agree on for logs and deadlines." },
    ],
  },
  'compress-pdf': {
    sections: [
      { h: 'Compress a PDF without uploading it', p: [
        'Most online compressors send your file to their server first. ToolHatch compresses the PDF inside your browser, so contracts, tax forms and ID scans never leave your device. You can even disconnect from the internet after the page loads and the tool still works.',
      ] },
      { h: 'Basic or Strong: which one to pick', p: [
        'Basic rebuilds the file structure and removes unused objects. Text stays sharp and searchable, so use it for reports, invoices and other documents made on a computer. Savings are usually small because these files are already compact.',
        'Strong turns each page into a compressed image at 100 to 150 DPI. It works best on scanned pages and photo-heavy PDFs, where it often cuts the size by 60 to 90 percent. The trade-off: text can no longer be selected or searched.',
      ] },
      { h: 'Getting under an upload limit (for example 100 KB or 1 MB)', p: [
        'Many portals cap uploads at 100 KB, 500 KB or 1 MB. Start with Strong at Balanced. If the file is still too large, choose Smallest, or split the PDF and upload only the pages you need. The result shows the exact size before you download.',
      ] },
    ],
    faq: [
      { q: 'Can I compress a PDF to a specific size like 100 KB?', a: 'You cannot type a target size, but the result shows the new size right away. For scans, Strong with Smallest quality usually brings a few pages under 100 KB to 300 KB.' },
      { q: 'Is it safe to compress confidential PDFs here?', a: 'Yes. The file is processed in your browser and is not uploaded, stored or seen by anyone else.' },
    ],
  },

  'merge-pdf': {
    sections: [
      { h: 'Merge PDFs without uploading them', p: [
        'The files are joined on your own device, so you can combine bank statements, contracts and medical records without sending them to a server. There is no watermark, no sign-up and no daily limit.',
      ] },
      { h: 'Put the pages in the right order', p: [
        'Files are merged top to bottom in the order shown. Use the arrows to move a file up or down before you merge. To reorder individual pages or remove blank ones afterwards, open the merged file in Organize PDF Pages.',
      ] },
      { h: 'Merging on a phone', p: [
        'The tool works in Safari on iPhone and Chrome on Android. Tap Choose files, pick the PDFs from Files or Downloads, and the merged PDF downloads to the same place.',
      ] },
    ],
    faq: [
      { q: 'How many PDFs can I merge at once?', a: 'There is no fixed number. Each file can be up to 100 MB. On phones, very large batches can run out of memory, so merge in groups if that happens.' },
      { q: 'Can I merge PDFs with JPG images?', a: 'Convert the images first with JPG to PDF, then merge that PDF with your other files.' },
    ],
  },

  'pdf-to-jpg': {
    sections: [
      { h: 'Choose the right resolution', p: [
        '150 DPI gives clear images for screens, slides and social posts at a moderate file size. Choose 300 DPI when you will print the images or need to zoom into small text. 108 DPI is enough for quick previews and email.',
      ] },
      { h: 'Convert one page or the whole PDF', p: [
        'Leave the Pages box empty to convert every page. Enter numbers such as 1, 4-6 to convert only those pages. One page downloads as a single image; several pages download as a ZIP file with the pages numbered in order.',
      ] },
      { h: 'JPG or PNG', p: [
        'JPG makes smaller files and suits pages with photos. PNG keeps text and line drawings crisp with no compression artifacts, which is better for diagrams, charts and screenshots of documents.',
      ] },
    ],
    faq: [
      { q: 'Will the images look exactly like the PDF?', a: 'Pages are rendered with PDF.js, the same engine Firefox uses to show PDFs, so text, images and fonts appear as they do in a browser.' },
      { q: 'Can I convert a password-protected PDF?', a: 'Not yet. Remove the password in your PDF reader first, then convert the unlocked file.' },
    ],
  },

  'jpg-to-pdf': {
    sections: [
      { h: 'Turn phone photos and scans into one PDF', p: [
        'Add receipts, ID card photos or handwritten notes, put them in order, and save them as a single PDF for email or an upload form. Each image becomes one page.',
      ] },
      { h: 'Page size and margins', p: [
        'Same as image keeps each page exactly the size of its photo, with no white border. A4 and US Letter place each image on a standard page, centered and scaled to fit inside the margin, which is better for printing and for forms that expect standard pages.',
      ] },
    ],
    faq: [
      { q: 'Can I add PNG screenshots as well?', a: 'Yes. JPG and PNG images can be mixed in one PDF.' },
      { q: 'My iPhone photos are HEIC. What should I do?', a: 'Convert them with HEIC to JPG first, then add the JPG files here.' },
    ],
  },

  'split-pdf': {
    sections: [
      { h: 'Extract only the pages you need', p: [
        'Type the page numbers you want, such as 3-5, and you get a new PDF with just those pages. Your original file is not changed.',
      ] },
      { h: 'Split one PDF into several files', p: [
        'Separate each output file with a semicolon. For example 1-2; 3-10; 11-end creates three PDFs, downloaded together as a ZIP. Choose "Every page into its own PDF" to split a 20-page file into 20 single-page files.',
      ] },
    ],
    faq: [
      { q: 'What does "end" mean in a range?', a: 'It stands for the last page, so 5-end means page 5 to the final page, whatever the page count is.' },
    ],
  },

  'heic-to-jpg': {
    sections: [
      { h: 'Open iPhone photos on Windows and Android', p: [
        'iPhones save photos as HEIC by default. Windows may need an extra codec from the Microsoft Store to open them, and many upload forms reject them. Converting to JPG makes the photo open everywhere.',
      ] },
      { h: 'Convert many photos at once', p: [
        'Select or drop a whole batch. A single photo downloads as a JPG; several photos download together in a ZIP file with their original names.',
      ] },
      { h: 'Private by design', p: [
        'Your photos are decoded inside the browser. They are not uploaded, which matters for personal photos and pictures of documents.',
      ] },
    ],
    faq: [
      { q: 'Is the photo date or location kept?', a: 'No. The converted JPG does not include the original EXIF data such as date, camera or GPS location. This also protects your privacy when you share the photo.' },
      { q: 'Does it work on iPhone?', a: 'Yes. Open the page in Safari, tap Choose files, and pick photos from your library or the Files app.' },
    ],
  },

  'compress-image': {
    sections: [
      { h: 'Smaller images for websites and forms', p: [
        'Phone photos are often 3 to 8 MB. At 75% quality and a 1920 px maximum, they usually drop below 1 MB with no visible difference on screen. That speeds up web pages and keeps you under upload limits.',
      ] },
      { h: 'Pick the format', p: [
        'WebP gives the smallest files and keeps transparency, and every current browser supports it. Choose JPG if the image must work in older software or email clients. PNG files are saved as WebP by default because re-saving a PNG rarely makes it smaller.',
      ] },
    ],
    faq: [
      { q: 'Can I compress images in bulk?', a: 'Yes. Add as many images as you need. They download together in a ZIP, and the result shows the total size before and after.' },
      { q: 'Will compression remove transparency?', a: 'Not with WebP or PNG output. JPG has no transparency, so transparent areas become white.' },
    ],
  },

  'resize-image': {
    sections: [
      { h: 'Common sizes', p: [
        'Instagram post: 1080 × 1080 or 1080 × 1350. Story or Reel: 1080 × 1920. YouTube thumbnail: 1280 × 720. Website hero image: 1920 px wide. Passport and ID photo portals list their own pixel sizes, so check the form first.',
      ] },
      { h: 'Exact size without stretching', p: [
        'With Keep proportions on, enter the width or the height and the other side is calculated. If you enter both, the image fits inside that box. To fill an exact shape such as a square, crop it first with Crop Image, then resize.',
      ] },
    ],
    faq: [
      { q: 'Can I resize several images to the same size?', a: 'Yes. Add multiple images and they are all resized with the same settings and downloaded as a ZIP.' },
    ],
  },

  'image-to-text': {
    sections: [
      { h: 'Copy text from screenshots, scans and photos', p: [
        'Use it to grab text from a screenshot of a chat or web page, a scanned letter, or a photo of a printed page. The text appears in an editable box, ready to copy or download as a .txt file.',
      ] },
      { h: 'Get better results', p: [
        'Use a sharp, well-lit image with dark text on a light background. Crop out everything except the text and keep the page straight. Very small or decorative fonts and handwriting are read less reliably.',
      ] },
    ],
    faq: [
      { q: 'Can it read text from a PDF?', a: 'Convert the PDF pages to images with PDF to JPG, then run the image you need through this tool.' },
      { q: 'Is my image uploaded for OCR?', a: 'No. The OCR engine downloads to your browser once and reads the image on your device.' },
    ],
  },

  'png-to-jpg': {
    sections: [
      { h: 'When to convert PNG to JPG', p: [
        'Screenshots and exported graphics are often saved as PNG, which can be several megabytes for a photo-like image. JPG makes the same picture much smaller and is accepted by every website and app.',
      ] },
      { h: 'Transparent backgrounds', p: [
        'JPG cannot store transparency. Pick the fill color before converting: white suits documents and most websites, while a brand color can work for social posts.',
      ] },
    ],
  },

  'rotate-pdf': {
    sections: [
      { h: "Fix a sideways or upside-down scan", p: [
        "Scanners and phone scanning apps often save a page turned 90 degrees, especially when a landscape page sits among portrait ones. Pick 90° clockwise or 90° counter-clockwise for a sideways page and 180° for a page that is upside down. The download keeps every other page as it was.",
      ] },
      { h: "Rotate only the pages that need it", p: [
        "Type the page numbers into the Pages box, for example 3 for one page, 2, 5-7 for a mix, or leave it empty to turn the whole document. Rotation is added to the page's current angle, so a page that already shows at 90° and gets another 90° ends up at 180°.",
        "Need a different order or want to drop a blank page at the same time? Rotate first, then open the result in Organize PDF Pages.",
      ] },
      { h: "What changes in the file", p: [
        "The tool changes the rotation value stored for each page. Text, images and links are not redrawn or compressed, so quality and file size stay the same, and selectable text stays selectable.",
      ] },
    ],
    faq: [
      { q: "Why does my PDF look rotated in one app but not another?", a: "Some viewers remember the view you turned on screen without saving it. This tool saves the rotation inside the file, so every PDF reader shows the same orientation." },
    ],
  },

  'organize-pdf': {
    sections: [
      { h: "See every page before you change it", p: [
        "After you choose a file, the tool draws a small preview of each page in your browser. Use the left and right arrows under a preview to move that page one place earlier or later, and the ✕ button to drop it. The counter above the previews shows how many pages you are keeping.",
      ] },
      { h: "Common clean-ups", p: [
        "Remove the blank backs of a double-sided scan, take out a cover sheet or an old signature page, or put an appendix back in the right place after a merge. When you click Save new PDF, the pages are copied in your new order into a fresh file and your original stays untouched.",
      ] },
      { h: "Organize, rotate or split?", p: [
        "Organize is for order and deletion. If a page is sideways, use Rotate PDF. If you want to keep only a range, or break one file into several, Split PDF is faster than removing pages one by one.",
      ] },
    ],
    faq: [
      { q: "Can I undo a removed page?", a: "Not inside the tool. Choose the file again to start over. Your original PDF is never changed." },
    ],
  },

  'add-page-numbers-to-pdf': {
    sections: [
      { h: "Pick a format that matches the document", p: [
        "Four formats are available: 1, Page 1, 1 of 10 and Page 1 of 10. Plain numbers suit books and reports. The of format helps readers spot a missing page in contracts and handouts. You can place the number at the top or bottom, on the left, center or right, at a size from 6 to 36 points.",
      ] },
      { h: "Cover pages and continued documents", p: [
        "Tick Skip the first page to leave a cover or title page without a number. Numbering then begins on page 2 of the file. Use Start at when a file continues another one, for example chapter two of a course pack that starts at page 41. The total in the of formats follows the same count.",
      ] },
      { h: "Order before numbering", p: [
        "Numbers are drawn onto the pages as text, so merge, reorder and delete pages first, then add numbers as the last step.",
      ] },
    ],
    faq: [
      { q: "Can I remove page numbers later?", a: "Not with this tool. Keep a copy of the PDF without numbers if you may need to change them." },
    ],
  },

  'watermark-pdf': {
    sections: [
      { h: "Label a document before you share it", p: [
        "Typical labels are DRAFT on a contract under review, CONFIDENTIAL on salary or legal papers, COPY on a scanned certificate, or the name of the company you are sending it to. The text is stamped on every page.",
      ] },
      { h: "Adjust how strong it looks", p: [
        "Set the text size from 12 to 160, choose Light, Medium or Strong opacity, and place it diagonally or horizontally across the page in any color. Light opacity keeps the page easy to read. A diagonal mark covers more of the page, which makes it harder to crop out of a screenshot.",
      ] },
      { h: "A label, not a lock", p: [
        "A text watermark shows clearly who a document is for, but it does not stop copying. Someone with a PDF editor can still remove it. For documents with personal details, also check the file's author and title with the PDF Metadata Editor before you send it.",
      ] },
    ],
    faq: [
      { q: "Does the watermark cover the text underneath?", a: "It is drawn over the page with the opacity you choose, so the content stays readable at Light and Medium." },
    ],
  },

  'pdf-metadata-editor': {
    sections: [
      { h: "What PDF metadata is", p: [
        "Every PDF can carry document properties: Title, Author, Subject, Keywords, Creator (the app that made it) and Producer (the library that wrote the file). They are hidden from the page, but any reader can see them in the file's properties, and browsers show the title in the tab.",
      ] },
      { h: "Remove names before you share a file", p: [
        "Office apps often fill Author with your full name or your company account. Before you send a CV, a quote or a file to a client, load it here, clear the fields you do not want to share, and save. Clearing a field removes that value from the file.",
      ] },
      { h: "Set a proper title for PDFs on your website", p: [
        "A PDF published on a website may appear in search results, and a missing title can show as a file name like final_v3. Give it a clear title and subject that describe the document.",
      ] },
    ],
    faq: [
      { q: "Does editing metadata change the pages?", a: "No. Only the document properties are rewritten. The pages are not changed." },
    ],
  },

  'crop-image': {
    sections: [
      { h: "Ratios for each platform", p: [
        "1:1 fits profile pictures and square posts. 4:5 is the tallest portrait shape for an Instagram feed post. 9:16 fills a phone screen for Stories, Reels and TikTok. 16:9 matches YouTube thumbnails and slides. 3:2 and 4:3 are classic photo shapes, and 2:1 suits wide banners.",
      ] },
      { h: "Choose what to keep", p: [
        "Keep this part decides where the crop sits: center, top, bottom, left or right. A portrait cut from a landscape photo usually works best from the center, while a banner from a group photo may need Top to keep faces. The Crop size slider, from 20 to 100 percent, zooms in further while keeping the same shape. The preview and the final pixel size update as you change the settings.",
      ] },
      { h: "Crop first, then resize", p: [
        "Cropping keeps the original pixels. If a form asks for an exact size such as 600 × 600, crop to 1:1 here and then set the size in Resize Image.",
      ] },
    ],
    faq: [
      { q: "Can I save the cropped image in another format?", a: "Yes. Save as offers the same format, JPG, PNG or WebP." },
    ],
  },

  'jpg-to-png': {
    sections: [
      { h: "When PNG is the better choice", p: [
        "PNG is lossless, so saving it again never adds blur or blocky artifacts. That makes it a good working format when you will edit an image several times, add text to it, or place it in design software. Some upload forms and print services also ask for PNG.",
      ] },
      { h: "Expect a larger file", p: [
        "A photo saved as PNG is often several times larger than the JPG it came from, because PNG stores every pixel exactly. Keep the PNG for editing and use JPG or WebP when you publish the final image on a website.",
      ] },
      { h: "Transparency", p: [
        "A JPG has no transparent areas, so the PNG has none either. To cut out a background you need an image editor. This tool keeps the picture exactly as it looks.",
      ] },
    ],
    faq: [
      { q: "Are the photo details (EXIF) kept?", a: "No. The image is redrawn in your browser, so the new file does not carry the camera, date or location data." },
    ],
  },

  'jpg-to-webp': {
    sections: [
      { h: "Faster pages without a visible change", p: [
        "Images are usually the heaviest part of a web page. Converting JPG photos to WebP at the default quality of 90 typically makes each file smaller while looking the same on screen, which helps the page load faster on phones.",
      ] },
      { h: "Choosing the quality", p: [
        "The quality slider runs from 40 to 100. Around 75 to 85 suits most website photos. Stay at 90 or above for product images that people will zoom into. Compare the before and after sizes shown for each batch and pick the lowest setting that still looks right.",
      ] },
      { h: "Keep the original", p: [
        "WebP works in every current browser, but some email clients, older desktop apps and print services still expect JPG. Keep your original JPG files and publish the WebP copies on your site.",
      ] },
    ],
    faq: [
      { q: "Should I resize as well as convert?", a: "If your photo is wider than it will ever show on the page, resize it first with Resize Image. A smaller size saves more than a format change alone." },
    ],
  },

  'png-to-webp': {
    sections: [
      { h: "Smaller files that keep transparency", p: [
        "Logos, icons and screenshots are often saved as PNG. WebP supports transparency too, so a logo on a transparent background stays transparent after conversion while the file usually gets smaller. That makes WebP a good fit for website graphics.",
      ] },
      { h: "Screenshots and graphics with text", p: [
        "Text and sharp lines can show soft edges at low quality settings. For screenshots and diagrams, keep the quality at 90 or above. For photo-like PNG files, a lower setting usually saves much more space.",
      ] },
      { h: "Where WebP may not work", p: [
        "Every current browser displays WebP. Some email clients, older image editors and print services may not accept it, so keep the PNG for those uses.",
      ] },
    ],
    faq: [
      { q: "Can I convert many PNG files at once?", a: "Yes. Add several files and they download together in a ZIP file." },
    ],
  },

  'webp-to-jpg': {
    sections: [
      { h: "Why you end up with WebP files", p: [
        "When you save an image from a website, you often get a .webp file because sites serve WebP to load faster. Some photo apps, older versions of Office and many upload forms still reject WebP. Converting to JPG makes the image open almost everywhere.",
      ] },
      { h: "Transparent WebP images", p: [
        "WebP can be transparent but JPG cannot. Transparent areas are filled with the color you pick, white by default. If you need to keep transparency, use WebP to PNG instead.",
      ] },
      { h: "Quality setting", p: [
        "The default quality of 90 keeps the picture close to the original. Lower it if you need a smaller file for email or a form with a size limit.",
      ] },
    ],
    faq: [
      { q: "Can I use images I saved from other websites?", a: "Converting changes the file format, not the rights. Check that you may use an image before you reuse it." },
    ],
  },

  'webp-to-png': {
    sections: [
      { h: "Edit WebP images in any program", p: [
        "Design and editing apps that do not open WebP almost always open PNG. Converting keeps the picture exactly as it is, including transparent areas, so logos and stickers still sit cleanly on any background.",
      ] },
      { h: "PNG or JPG?", p: [
        "Choose PNG for graphics, logos, screenshots and anything with transparency, or when you will edit and save the image several times. Choose WebP to JPG for photos you only need to view or upload, since JPG files are much smaller.",
      ] },
      { h: "File size", p: [
        "PNG is lossless, so the PNG is usually larger than the WebP it came from. That is expected and does not mean the image was enlarged.",
      ] },
    ],
    faq: [
      { q: "Is an animated WebP kept animated?", a: "No. The tool saves a still image." },
    ],
  },

  'kg-to-lbs': {
    sections: [
      { h: "The exact factor", p: [
        "One pound is defined as exactly 0.45359237 kilograms, so 1 kg is about 2.20462 lbs. Multiply kilograms by 2.20462 to get pounds, or multiply pounds by 0.45359237 to get kilograms. The converter shows the result to two decimals and also as pounds and ounces.",
      ] },
      { h: "Everyday examples", p: [
        "Airline bags: a 23 kg checked bag limit is 50.71 lbs, and a 50 lb limit is 22.68 kg, which is why the two are often treated as the same rule. Groceries: a 5 kg bag of rice is 11.02 lbs. Body weight: 70 kg is 154.32 lbs, or 154 pounds 5.2 ounces.",
      ] },
      { h: "Rounding for forms", p: [
        "Medical and shipping forms usually want whole pounds or one decimal. Round at the end, not in the middle of a calculation, so small errors do not add up across several items.",
      ] },
    ],
    faq: [
      { q: "Is a pound the same in the US and the UK?", a: "Yes. Both use the same avoirdupois pound of 0.45359237 kg. The UK also uses stones, where 1 stone is 14 pounds." },
    ],
  },

  'cm-to-inches': {
    sections: [
      { h: "The exact factor", p: [
        "One inch is exactly 2.54 centimeters. Divide centimeters by 2.54 to get inches, or multiply inches by 2.54 to get centimeters. Results of 12 inches or more also show feet and inches.",
      ] },
      { h: "Height, clothing and screens", p: [
        "Height: 180 cm is 70.87 inches, which is 5 feet 10.9 inches. Clothing: a 32 inch waist is 81.28 cm. Screens: a 15.6 inch laptop measures 39.62 cm across the diagonal, not across the width.",
      ] },
      { h: "Small sizes", p: [
        "For screws, drill bits and jewelry, millimeters are usually clearer than centimeters. Use the Mm to Inches Converter for those.",
      ] },
    ],
    faq: [
      { q: "How do I convert feet and inches to cm?", a: "Multiply the feet by 12, add the inches, then multiply the total by 2.54. For 5 ft 9 in: 69 × 2.54 = 175.26 cm." },
    ],
  },

  'mm-to-inches': {
    sections: [
      { h: "The exact factor", p: [
        "One inch is exactly 25.4 millimeters. Divide millimeters by 25.4 to get decimal inches, or multiply inches by 25.4 for millimeters.",
      ] },
      { h: "Fractions of an inch", p: [
        "US tools and hardware use fractions. 1/4 inch is 6.35 mm and 3/8 inch is 9.525 mm. Going the other way, a 6 mm bit is 0.2362 inches and a 12 mm bolt is 0.4724 inches. Because metric and fractional sizes rarely match exactly, check the fit when you swap one for the other.",
      ] },
      { h: "Print and paper", p: [
        "Print margins and bleed are often given in millimeters in Europe and inches in the US. A 3 mm bleed is about 0.118 inches, close to the 1/8 inch (0.125) bleed many US printers ask for.",
      ] },
    ],
    faq: [
      { q: "How many mm is 1/2 inch?", a: "Half an inch is exactly 12.7 mm." },
    ],
  },

  'km-to-miles': {
    sections: [
      { h: "The exact factor", p: [
        "One mile is exactly 1.609344 kilometers, so 1 km is about 0.621371 miles. Divide kilometers by 1.609344 to get miles, or multiply miles by 1.609344 for kilometers.",
      ] },
      { h: "Running distances", p: [
        "5K is 3.11 miles, 10K is 6.21 miles, a half marathon of 21.0975 km is 13.11 miles, and a marathon of 42.195 km is 26.2 miles.",
      ] },
      { h: "Speed limits", p: [
        "The same factor works for speed. 100 km/h is 62.14 mph and 65 mph is 104.6 km/h. When you drive abroad, a quick check is that km/h is roughly mph times 1.6.",
      ] },
    ],
    faq: [
      { q: "Is a nautical mile the same as a mile?", a: "No. A nautical mile is 1.852 km. This tool converts the standard statute mile." },
    ],
  },

  'feet-to-meters': {
    sections: [
      { h: "The exact factor", p: [
        "One foot is exactly 0.3048 meters. Multiply feet by 0.3048 to get meters, or divide meters by 0.3048 to get feet.",
      ] },
      { h: "Rooms and ceilings", p: [
        "An 8 foot ceiling is 2.44 m. A room of 12 by 15 feet is 3.66 by 4.57 meters. To get the floor area, convert each side first, then multiply: about 16.72 square meters. Do not multiply square feet by 0.3048, because area needs the factor squared.",
      ] },
      { h: "Height", p: [
        "6 feet is 1.83 m. For heights given in feet and inches, the Cm to Inches Converter shows feet and inches directly.",
      ] },
    ],
    faq: [
      { q: "How do I convert square feet to square meters?", a: "Multiply square feet by 0.092903, which is 0.3048 squared." },
    ],
  },

  'liters-to-gallons': {
    sections: [
      { h: "US and UK gallons are different", p: [
        "This converter uses the US liquid gallon of exactly 3.785411784 liters. The UK imperial gallon is 4.54609 liters, about 20 percent larger. Fuel economy figures and recipes from the UK use the imperial gallon, so check which one a source means.",
      ] },
      { h: "Everyday examples", p: [
        "A 50 liter car tank holds 13.21 US gallons. A 5 gallon water jug holds 18.93 liters. A 2 liter soda bottle is 0.528 US gallons, a little over half a gallon.",
      ] },
      { h: "Smaller volumes", p: [
        "For cooking amounts, a US gallon is 4 quarts, 8 pints or 128 US fluid ounces.",
      ] },
    ],
    faq: [
      { q: "How do I convert liters to UK gallons?", a: "Divide liters by 4.54609. This tool shows US gallons only." },
    ],
  },

  'celsius-to-fahrenheit': {
    sections: [
      { h: "Cooking temperatures", p: [
        "Oven recipes switch between scales often. 180 °C is 356 °F, usually set as 350 °F on a US oven, and 350 °F is 176.67 °C. 200 °C is 392 °F, close to the common 400 °F setting.",
      ] },
      { h: "Weather and quick estimates", p: [
        "For a rough mental check, double the Celsius value and add 30. It is close for everyday weather: 20 °C gives 70 by the estimate and 68 °F exactly. The estimate drifts at high temperatures, so use the exact formula for cooking and science.",
      ] },
      { h: "Kelvin", p: [
        "The result line also shows Kelvin, used in science: add 273.15 to Celsius. Water freezes at 0 °C, 32 °F or 273.15 K.",
      ] },
    ],
    faq: [
      { q: "At what temperature are Celsius and Fahrenheit equal?", a: "At −40. −40 °C is exactly −40 °F." },
    ],
  },

  'age-calculator': {
    sections: [
      { h: "Age on a specific date", p: [
        "Forms often ask for age on a set date, such as the first day of a school year, a sports season cut-off or a visa application. Change the Age on date and the result shows the age in years, months and days on that day, not today.",
      ] },
      { h: "How the count works", p: [
        "Full years come first, then full months, then the remaining days, which is how age is written on most forms. The tool also shows the total number of weeks and days lived and how long until the next birthday.",
      ] },
      { h: "Leap-day birthdays", p: [
        "For someone born on February 29, the next birthday in a non-leap year is counted as March 1.",
      ] },
    ],
    faq: [
      { q: "Can I find the age of a document or an anniversary?", a: "Yes. Enter any start date as the date of birth, for example a wedding or company founding date." },
    ],
  },

  'days-between-dates': {
    sections: [
      { h: "Count days, weeks and weekdays", p: [
        "Enter a start and an end date to get the number of days, the same span in weeks, and the number of weekdays (Monday to Friday). Public holidays are not removed, so subtract them yourself for business-day deadlines.",
      ] },
      { h: "Include the end date or not", p: [
        "Leave the end date out when you count nights, such as a hotel stay from the 1st to the 5th (4 nights). Include it when every day counts, such as an event running from the 1st to the 5th (5 days) or a leave request.",
      ] },
      { h: "Find a deadline", p: [
        "Use Add or subtract days to find the date 30, 60 or 90 days from a start date, for example a return window or a notice period. Enter a negative number to go back in time.",
      ] },
    ],
    faq: [
      { q: "Does it handle leap years?", a: "Yes. Dates are counted on the real calendar, so February 29 is included in leap years." },
    ],
  },

  'loan-calculator': {
    sections: [
      { h: "A worked example", p: [
        "A $25,000 loan at 7.5% a year over 5 years (60 payments) costs about $500.95 a month. Over the full term you pay about $30,056.92, so about $5,056.92 is interest. The same loan over 3 years costs about $777.66 a month but only about $2,995.60 in interest.",
      ] },
      { h: "Read the amortization table", p: [
        "The yearly table shows how much of your payments went to principal and to interest, and the balance left at the end of each year. Early payments are mostly interest, which is why paying extra in the first years saves the most.",
      ] },
      { h: "What the estimate leaves out", p: [
        "The calculation assumes a fixed rate and equal monthly payments. Origination fees, insurance, property tax in a mortgage payment, and variable rates change the real figure, so compare it with the lender's official quote.",
      ] },
    ],
    faq: [
      { q: "Can I enter the term in months?", a: "Yes. Switch the unit to Months for terms like 36, 48 or 72 months." },
    ],
  },

  'discount-calculator': {
    sections: [
      { h: "Stacked discounts", p: [
        "An $80 item at 25% off costs $60. An extra 10% coupon then applies to the $60, not the $80, so the price drops to $54. That is 32.5% off in total, not 35%. Enter the second discount in the Extra discount box to see this automatically.",
      ] },
      { h: "Add sales tax", p: [
        "In most US states, sales tax is charged on the discounted price. With 8% tax, the $54 item costs $58.32 at the register. Enter your local rate to see the final amount.",
      ] },
      { h: "Compare deals", p: [
        "To compare two sales, run each one and compare the final price, not the percentage. A smaller discount on a lower list price can still be the better deal.",
      ] },
    ],
    faq: [
      { q: "How do I find the original price from a sale price?", a: "Divide the sale price by (1 − discount). A $60 price after 25% off came from $60 ÷ 0.75 = $80." },
    ],
  },

  'percentage-calculator': {
    sections: [
      { h: "Three questions, three formulas", p: [
        "What is X% of Y: multiply Y by X and divide by 100. 20% of 150 is 30. X is what percent of Y: divide X by Y and multiply by 100. 30 is 20% of 150. Percent change from A to B: (B − A) ÷ A × 100. From 50 to 75 is a 50% increase.",
      ] },
      { h: "Percent versus percentage points", p: [
        "If an interest rate rises from 4% to 5%, it went up 1 percentage point, but that is a 25% increase in the rate itself. Use percentage points when you compare two percentages directly.",
      ] },
      { h: "Tips and quick checks", p: [
        "10% of any number moves the decimal one place left, so 15% is 10% plus half of that. A 15% tip on $48 is $4.80 plus $2.40, or $7.20.",
      ] },
    ],
    faq: [
      { q: "Can a percent change be more than 100%?", a: "Yes. Going from 50 to 150 is a 200% increase. A decrease can never be more than 100%." },
    ],
  },

  'margin-calculator': {
    sections: [
      { h: "Margin and markup with the same numbers", p: [
        "A product that costs $50 and sells for $80 makes $30 profit. The margin is $30 ÷ $80 = 37.5%. The markup is $30 ÷ $50 = 60%. Both describe the same sale, so always say which one you mean when you quote a price.",
      ] },
      { h: "Price for a target margin", p: [
        "Switch to Target margin to find the price you need. The formula is price = cost ÷ (1 − margin). For a 40% margin on a $50 cost, the price is $50 ÷ 0.6 = $83.33, which is a 66.7% markup. Adding 40% to the cost would give only $70 and a 28.6% margin.",
      ] },
      { h: "Include every cost", p: [
        "Use your full cost per unit: product cost plus shipping in, packaging and payment fees. Leaving costs out makes the margin look better than it is.",
      ] },
    ],
    faq: [
      { q: "Is margin the same as profit?", a: "No. Profit is an amount in dollars. Margin is that profit as a share of the selling price." },
    ],
  },

  'salary-to-hourly-calculator': {
    sections: [
      { h: "Full-time pay at a glance", p: [
        "A full-time year is usually 40 hours a week for 52 weeks, which is 2,080 hours. On that basis, a $60,000 salary is about $28.85 an hour, and $25 an hour is $52,000 a year. Pay every 2 weeks on $60,000 is about $2,307.69 before tax.",
      ] },
      { h: "Use your real schedule", p: [
        "Change Hours per week, Weeks per year and Days per week to match your job. If you take 2 weeks of unpaid leave, use 50 weeks. If you work 37.5 hours, enter that. Comparing a salaried offer with an hourly one only works when both use the same hours.",
      ] },
      { h: "Before tax only", p: [
        "All figures are gross pay. Taxes, retirement contributions and health insurance come out afterwards, and they depend on where you live and your plan.",
      ] },
    ],
    faq: [
      { q: "How do I turn an hourly wage into a monthly figure?", a: "Multiply the hourly rate by hours per week and weeks per year, then divide by 12. The tool does this for you in the Monthly row." },
    ],
  },

  'json-formatter': {
    sections: [
      { h: "Read API responses and config files", p: [
        "API responses and log entries often arrive as one long line of JSON. Paste it in and choose Format to indent it with 2 spaces, 4 spaces or tabs so the structure is easy to read. Choose Minify to strip every space and line break before you send JSON in a request or store it.",
      ] },
      { h: "Find the error fast", p: [
        "If the JSON is invalid, the message under the box says what the parser could not read and where. The most common causes are a comma after the last item, single quotes instead of double quotes, comments, and keys without quotes. JSON allows none of these, even though JavaScript does.",
      ] },
      { h: "Keep secrets private", p: [
        "Formatting runs in your browser with the built-in JSON parser, so the data is not sent to a server. It is still good practice to remove tokens and personal data before you share formatted JSON with anyone else.",
      ] },
    ],
    faq: [
      { q: "Does formatting change my data?", a: "No. Keys and values stay the same. Only spaces and line breaks change." },
    ],
  },

  'base64-encode-decode': {
    sections: [
      { h: "Where you meet Base64", p: [
        "Base64 turns any data into plain letters, digits and a few symbols, so it can travel through systems that only accept text. You see it in email attachments, data URLs for small images, HTTP Basic authentication headers and the parts of a JSON Web Token.",
      ] },
      { h: "A worked example", p: [
        "The word hi encodes to aGk=. Base64 output is about one third longer than the input, and the = signs at the end are padding. This tool decodes text with or without padding, and accepts the URL-safe variant that uses - and _ instead of + and /.",
      ] },
      { h: "Unicode text", p: [
        "Text is turned into UTF-8 bytes before encoding, so Urdu, Arabic, accented letters and emoji come back exactly as they went in. Some older tools skip this step and break non-English text.",
      ] },
    ],
    faq: [
      { q: "Why does decoding fail?", a: "The input contains characters that are not part of Base64, or it was cut short. Check that you copied the whole string." },
    ],
  },

  'url-encode-decode': {
    sections: [
      { h: "Why URLs need encoding", p: [
        "A URL can only carry a limited set of characters. Spaces, &, ?, # and non-English letters inside a value have to be written as % codes, or the browser and server read them as part of the address. A space becomes %20 and & becomes %26.",
      ] },
      { h: "Encode values, not whole links", p: [
        "This tool encodes everything except letters, digits and a few safe symbols, the same as JavaScript's encodeURIComponent. That is right for a single query value such as a search term or a redirect address. If you encode a full link, its own slashes and colons are encoded too.",
      ] },
      { h: "Reading tracking links", p: [
        "Decode a long link from an email or ad to see where it really goes and which parameters it carries before you click or share it.",
      ] },
    ],
    faq: [
      { q: "Why do I see %2520 in a link?", a: "The text was encoded twice. %25 is the code for %, so decoding twice gives back the original space." },
    ],
  },

  'yaml-to-json': {
    sections: [
      { h: "Same data, two formats", p: [
        "YAML is easier for people to write, so it is used for Kubernetes manifests, GitHub Actions workflows, Docker Compose files and OpenAPI specs. JSON is what most programs and APIs read. Converting lets you check a YAML file's real structure or feed it to a JSON tool.",
      ] },
      { h: "Common YAML mistakes", p: [
        "Indentation decides nesting in YAML, and tabs are not allowed for indentation. Values like yes, no and on can be read as true or false by some parsers, and leading zeros or version numbers like 1.10 can turn into numbers. Put such values in quotes when they must stay text, then convert to check the result.",
      ] },
      { h: "Going the other way", p: [
        "JSON to YAML gives you a clean starting point for a config file. Comments are not part of JSON, so add them after converting.",
      ] },
    ],
    faq: [
      { q: "Can I download the result?", a: "Yes. Use Download to save the converted file, or Copy result to paste it." },
    ],
  },

  'uuid-generator': {
    sections: [
      { h: "What a v4 UUID looks like", p: [
        "A UUID is a 128-bit identifier written as 32 hexadecimal digits in five groups, for example 3f2b8c1e-9d4a-4b6e-8f21-7c5d0a9e1b34. In version 4, the 4 at the start of the third group marks the version, and 122 of the bits are random.",
      ] },
      { h: "When to use them", p: [
        "Use UUIDs as database keys when records are created in many places, as request or job IDs in logs, and as test data. Because they are random, nobody can guess the next one, unlike a counter.",
      ] },
      { h: "Bulk lists", p: [
        "Generate from 1 to 1,000 at a time, in lowercase or uppercase, and copy the whole list. Each value comes from your browser's secure random generator.",
      ] },
    ],
    faq: [
      { q: "Can I use a UUID as a secret token?", a: "It is random but not designed as a secret. Use a dedicated token or password generator for anything that grants access." },
    ],
  },

  'hash-generator': {
    sections: [
      { h: "What a hash is for", p: [
        "A hash turns any text into a fixed-length fingerprint. The same input always gives the same hash, and changing a single character changes it completely. That makes hashes useful for checking that two values match without comparing them by eye, and for spotting accidental changes.",
      ] },
      { h: "Which algorithm to pick", p: [
        "SHA-256 is the usual choice today. SHA-384 and SHA-512 give longer outputs. SHA-1 is shown for older systems that still expect it, but it should not be used for new security work.",
      ] },
      { h: "Text, not files", p: [
        "This tool hashes the text you type, encoded as UTF-8. A trailing space or line break changes the result, so trim the input if a hash does not match the one you expect.",
      ] },
    ],
    faq: [
      { q: "Can a hash be reversed?", a: "No, not directly. But short or common inputs can be found by guessing, which is why passwords need slow, salted hashing on a server." },
    ],
  },

  'jwt-decoder': {
    sections: [
      { h: "The three parts of a token", p: [
        "A JSON Web Token has three parts separated by dots: a header that names the signing algorithm, a payload with the claims, and a signature. The first two are Base64URL-encoded JSON, so anyone can read them. This tool decodes them and shows them as formatted JSON.",
      ] },
      { h: "Check the times", p: [
        "The tool reads the iat (issued at), nbf (not before) and exp (expires) claims and shows them as dates, so you can see at a glance whether a token has expired. That is often the cause when an API suddenly answers 401 Unauthorized.",
      ] },
      { h: "Decode is not verify", p: [
        "Anyone can create a token with any payload. Only checking the signature with the right key on your server proves that a token is genuine. Never trust a payload in your app just because it decodes.",
      ] },
    ],
    faq: [
      { q: "Should I put personal data in a JWT?", a: "Avoid it. The payload is readable by anyone who has the token." },
    ],
  },

  'meta-tag-generator': {
    sections: [
      { h: "The tags that matter", p: [
        "The title tag and meta description shape how a page can look in search results. The canonical tag tells search engines which address is the main one when the same page can be reached in several ways. Open Graph and Twitter card tags control the title, text and image shown when someone shares the link.",
      ] },
      { h: "Write for the result, not for keywords", p: [
        "Put the main topic near the start of the title and keep each title unique across your site. Write the description as a short summary that makes someone want to click. Google may still rewrite either one to match a search.",
      ] },
      { h: "Social images", p: [
        "Use an image of 1200 × 630 pixels and an absolute URL that starts with https. Test the shared link in the platform's own preview tool after publishing, because platforms cache images.",
      ] },
    ],
    faq: [
      { q: "Where do I paste the tags?", a: "Inside the head section of the page's HTML, or in the SEO fields of your site builder." },
    ],
  },

  'robots-txt-generator': {
    sections: [
      { h: "What robots.txt can and cannot do", p: [
        "robots.txt asks crawlers not to fetch certain paths. Well-behaved crawlers follow it, but it is public and it is not a security tool. To keep a page out of Google, use a noindex tag and let Google crawl the page so it can see that tag.",
      ] },
      { h: "Typical rules", p: [
        "Most sites allow everything and only block private or duplicate areas, such as an admin area, cart pages or internal search results. List one path per line. Add the full sitemap URL so crawlers can find all your pages.",
      ] },
      { h: "AI crawlers and crawl delay", p: [
        "You can let AI crawlers such as GPTBot, ClaudeBot and Google-Extended follow your default rule or block them. Google-Extended controls use in Google's AI models and does not affect ranking in Google Search. Google ignores Crawl-delay, but some other crawlers respect it.",
      ] },
    ],
    faq: [
      { q: "Can a wrong robots.txt hurt my site?", a: "Yes. Blocking the whole site stops search engines from crawling it. Check the file before you upload it." },
    ],
  },

  'slug-generator': {
    sections: [
      { h: "What makes a good slug", p: [
        "A slug is the part of the URL after the domain. Short, lowercase words separated by hyphens are easy to read, share and remember. 10 Easy Ways to Save Money in 2026! becomes 10-easy-ways-to-save-money-in-2026, or 10-easy-ways-save-money-2026 with Remove stop words ticked.",
      ] },
      { h: "Options", p: [
        "Choose hyphens or underscores, tick Remove stop words to drop small words like the and and, and set a maximum length if your system has one. Accents are turned into plain letters, so café becomes cafe.",
      ] },
      { h: "Think before you change a live URL", p: [
        "Changing the slug of a page that is already published breaks old links and bookmarks. If you must change it, set up a 301 redirect from the old address.",
      ] },
    ],
    faq: [
      { q: "Should the year be in the slug?", a: "Only if the page is about that year. A slug without a date can stay the same when you update the content." },
    ],
  },

  'serp-snippet-preview': {
    sections: [
      { h: "Why width matters more than characters", p: [
        "Google cuts titles and descriptions by how wide they are on screen, not by the number of characters. A title full of wide letters like W and M is cut sooner than one with narrow letters like i and l. The width bars show how close your text is to the limit.",
      ] },
      { h: "Check desktop and mobile", p: [
        "Results look different on phones and computers. Put the most important words at the start of the title and description so they show even when the end is cut.",
      ] },
      { h: "Google may rewrite it", p: [
        "Google often writes its own snippet from the page text when that matches a search better. A clear, accurate description still makes it more likely that your own text is shown.",
      ] },
    ],
    faq: [
      { q: "Does a cut-off title hurt rankings?", a: "Not directly, but a title that ends mid-word can get fewer clicks." },
    ],
  },

  'utm-builder': {
    sections: [
      { h: "The five UTM fields", p: [
        "utm_source is where the visit comes from, such as newsletter or facebook. utm_medium is the type of channel, such as email, social or cpc. utm_campaign names the campaign, such as winter_sale. utm_term and utm_content are optional and separate keywords or different links in the same email or ad.",
      ] },
      { h: "Keep names consistent", p: [
        "Analytics reports group visits by these exact values, so Facebook, facebook and fb become three different sources. Agree on lowercase names and write them down so everyone on the team tags links the same way.",
      ] },
      { h: "Where not to use them", p: [
        "Do not add UTM tags to links between pages of your own site. They restart the visit's source in Analytics and hide where people really came from.",
      ] },
    ],
    faq: [
      { q: "Can I shorten or QR-code a tagged link?", a: "Yes. The tags stay in the address. Use the QR Code Generator to make a code for printed material." },
    ],
  },

  'keyword-density-checker': {
    sections: [
      { h: "Use it to check focus", p: [
        "Paste the text of a page to see its most used words and two- and three-word phrases. If the main topic does not appear near the top, the page may not say clearly what it is about. If one phrase is far ahead of everything else, the text may read as repetitive.",
      ] },
      { h: "No magic number", p: [
        "Search engines do not reward a set density. Write naturally for the reader, use related words and synonyms, and make sure the headings and first paragraph state the topic.",
      ] },
      { h: "Stop words", p: [
        "Common words such as the, and and of are left out of the single-word list by default so the real topics stand out. Tick Include stop words to count them too.",
      ] },
    ],
    faq: [
      { q: "Should I paste the whole HTML?", a: "No. Paste the visible text only. Code and menu text would change the counts." },
    ],
  },

  'hex-to-rgb': {
    sections: [
      { h: "Three ways to write one color", p: [
        "#2B4FE0, rgb(43, 79, 224) and its HSL form all describe the same blue. HEX is common in CSS and brand guides, RGB in design apps and code, and HSL (hue, saturation, lightness) is easiest to adjust by hand, for example to make a lighter shade by raising the lightness.",
      ] },
      { h: "Paste in any format", p: [
        "Type a HEX, RGB or HSL value, or use the color picker. Three-digit HEX codes like #fff are expanded to #FFFFFF. The preview updates so you can check the color before you copy it.",
      ] },
      { h: "Match colors across tools", p: [
        "Different apps ask for different formats. Convert your brand colors once and keep all three versions in your style guide.",
      ] },
    ],
    faq: [
      { q: "Can I check if two colors have enough contrast?", a: "Yes. Use the Color Contrast Checker with the HEX values from this tool." },
    ],
  },

  'contrast-checker': {
    sections: [
      { h: "Which level you need", p: [
        "WCAG 2 level AA asks for 4.5:1 for normal text and 3:1 for large text, icons and form borders. Level AAA asks for 7:1 for normal text and 4.5:1 for large text. Most laws and public-sector rules point to AA.",
      ] },
      { h: "Fix a failing pair", p: [
        "Keep the hue and change the lightness: darken the text or lighten the background until the ratio passes. Swap colors lets you test light text on a dark background. Placeholder text and disabled buttons are where low contrast hides most often.",
      ] },
      { h: "Ratio, not taste", p: [
        "Two colors can look different and still fail, for example mid-gray on light blue. The ratio comes from the relative brightness of each color, so check every text and background pair you use.",
      ] },
    ],
    faq: [
      { q: "Does contrast matter for logos?", a: "WCAG does not require contrast for logos and brand names, but readable logos still help users." },
    ],
  },

  'color-palette-generator': {
    sections: [
      { h: "The harmonies", p: [
        "Analogous uses neighbors on the color wheel for a calm look. Complementary pairs opposites for strong contrast. Split complementary softens that by using the two neighbors of the opposite color. Triadic and tetradic spread three or four colors evenly. Monochrome uses shades of one hue.",
      ] },
      { h: "Use a palette on a website", p: [
        "Let one color lead, such as your brand color for buttons and links, and use the others for backgrounds and accents. Check each text and background pair with the Color Contrast Checker before you use it.",
      ] },
      { h: "Copy into code", p: [
        "Click a swatch to copy its HEX code, or copy all colors as CSS variables to paste into a stylesheet. Random base color gives you a new starting point.",
      ] },
    ],
    faq: [
      { q: "Can I start from a logo?", a: "Yes. Read the logo's color with the Image Color Picker, then paste it here as the base color." },
    ],
  },

  'image-color-picker': {
    sections: [
      { h: "Read any pixel", p: [
        "Click anywhere on the image to read the exact color under the pointer as HEX and RGB. This is the quickest way to match a brand color from a logo or a screenshot when nobody can find the style guide.",
      ] },
      { h: "Main colors of an image", p: [
        "Get color palette groups similar pixels and lists the largest groups with the share of the image each one covers. Download the result as a CSS file of variables to start a design from a photo or an illustration.",
      ] },
      { h: "Accuracy", p: [
        "Compressed JPG images and photos have small color changes from pixel to pixel. Click a few nearby points and pick the value that appears most often, or use a PNG export of a logo for an exact match.",
      ] },
    ],
    faq: [
      { q: "Is the color the same as in the print file?", a: "Screen colors are RGB. Printed colors use CMYK or spot colors, so ask the designer for print values." },
    ],
  },

  'word-counter': {
    sections: [
      { h: "Common length limits", p: [
        "Many places cap length by characters, not words. Google titles are about 50 to 60 characters, meta descriptions about 120 to 155, and posts on X 280 characters. Essays and applications usually set a word count instead. The counter shows words, characters with and without spaces, sentences and paragraphs at once.",
      ] },
      { h: "Reading and speaking time", p: [
        "Reading time uses 238 words per minute and speaking time 140. A 1,000 word article takes about 4 minutes to read, and a 5 minute talk is about 700 words.",
      ] },
      { h: "Private drafts", p: [
        "The text stays in your browser and is not saved, so you can check cover letters and private drafts safely.",
      ] },
    ],
    faq: [
      { q: "Why does my word processor show a different count?", a: "Tools treat hyphenated words, numbers and symbols differently. The difference is usually small." },
    ],
  },

  'case-converter': {
    sections: [
      { h: "Ten cases in one place", p: [
        "Sentence case, Title Case, UPPERCASE and lowercase cover writing. camelCase, PascalCase, snake_case, kebab-case and CONSTANT_CASE cover code: user first name becomes userFirstName, UserFirstName, user_first_name, user-first-name or USER_FIRST_NAME.",
      ] },
      { h: "Fix caps lock and pasted headings", p: [
        "Paste text typed with caps lock on and choose Sentence case to restore normal capitals. Check names and brand names afterwards, since the tool cannot know that iPhone or McDonald should keep their special capitals.",
      ] },
      { h: "Title case rules", p: [
        "Small words such as a, an, the, and, of, in and to stay lowercase unless they start the title, which matches common style guides for headlines.",
      ] },
    ],
    faq: [
      { q: "Which case should I use for URLs?", a: "Lowercase with hyphens, which kebab-case gives you. The URL Slug Generator also removes symbols and accents." },
    ],
  },

  'text-cleaner': {
    sections: [
      { h: "Text copied from a PDF", p: [
        "PDFs store lines, not paragraphs, so pasted text often breaks in the middle of sentences. Join broken lines puts each paragraph back together while keeping blank lines between paragraphs. Tick Empty lines as well to remove those gaps, or All line breaks to get one continuous block.",
      ] },
      { h: "The other options", p: [
        "Extra spaces turns double spaces into one. Tabs replaces tab characters with spaces. Spaces at line start and end removes the indents and trailing spaces that cause odd alignment in forms and code.",
      ] },
      { h: "Check lists and tables", p: [
        "Bulleted lists and tables can lose their structure when lines are joined. Clean those parts with fewer options, or keep line breaks on for them.",
      ] },
    ],
    faq: [
      { q: "Will it change my words?", a: "No. It only removes or replaces spaces, tabs and line breaks." },
    ],
  },

  'signature-generator': {
    sections: [
      { h: "Type or draw", p: [
        "Type your name and pick one of the handwriting styles, or switch to Draw and sign with your finger, mouse or stylus. Choose an ink color, then download a PNG with a transparent background that sits cleanly on any document.",
      ] },
      { h: "Where to use it", p: [
        "Add the image to an email footer, a letter template, or a PDF form in a reader that lets you place images. Keep the image size modest so it does not look stretched.",
      ] },
      { h: "Legal use", p: [
        "Whether an image of a signature counts as a valid signature depends on the country and the document. For contracts and official forms, follow what the receiving organization asks for. The tool only makes the image and does not store it.",
      ] },
    ],
    faq: [
      { q: "Can I sign a PDF with it?", a: "Download the PNG, then place it in the PDF with your PDF reader's signature or image option." },
    ],
  },

  'password-generator': {
    sections: [
      { h: "Length matters most", p: [
        "Each extra character multiplies the number of possible passwords. Set the length from 8 to 128 characters. 16 or more with all four character types is a strong default for any account you care about, and the strength estimate shows the entropy in bits.",
      ] },
      { h: "Character options", p: [
        "Lowercase, uppercase, numbers and symbols can each be turned on or off for sites with strict rules. Avoid look-alike characters removes I, l, 1, O, 0 and o, which helps when a password must be read aloud or typed from paper.",
      ] },
      { h: "Store it, do not reuse it", p: [
        "Use a different password for every site and keep them in a password manager. The tool creates each password in your browser with secure randomness and does not keep a copy.",
      ] },
    ],
    faq: [
      { q: "Is a long passphrase better?", a: "A long passphrase of random words is also strong and easier to type. Length and randomness are what count." },
    ],
  },

  'qr-code-generator': {
    sections: [
      { h: "Six types of code", p: [
        "Make a code for a website link, plain text, an email with an optional subject, a phone call, an SMS with a message, or a Wi-Fi network with its name, password and security type. Scanning a Wi-Fi code lets guests join without typing the password.",
      ] },
      { h: "Print it so it scans", p: [
        "Keep strong contrast, such as a dark code on a light background, and leave a clear margin around it. Download SVG for print, since it stays sharp at any size, or PNG at 512, 1024 or 2048 pixels for screens. Always test the printed code with two different phones.",
      ] },
      { h: "Static codes", p: [
        "The data is stored in the code itself, so it never expires and needs no account. To change where a link goes later, point the code at a page you control and update that page.",
      ] },
    ],
    faq: [
      { q: "Can I track scans?", a: "Not directly. Add UTM tags with the UTM Link Builder to the link before you make the code, and visits show in your analytics." },
    ],
  },
};
