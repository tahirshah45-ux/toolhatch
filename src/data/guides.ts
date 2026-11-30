// Extra page content for high-demand tools: short guides that answer the long-tail searches
// people make around each tool, plus extra FAQs. Rendered below the tool by ToolLayout and
// included in the FAQPage structured data. Keep every claim true to what the tool does.

export interface Guide {
  sections: { h: string; p: string[] }[];
  faq?: { q: string; a: string }[];
}

export const guides: Record<string, Guide> = {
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
};
