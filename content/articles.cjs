const clusters = [
  {
    category: 'Convert & save',
    items: [
      ['How to Convert a WhatsApp Chat to PDF (iPhone, Android & Photos)', 'convert-whatsapp-chat-to-pdf', 'Export the chat from WhatsApp, choose media if photos matter, open the TXT or ZIP in a converter, verify dates and attachments in the preview, then download the PDF. ChatToPaper processes the export in your browser and is free during launch.', 'whatsapp chat to pdf'],
      ['How to Convert a WhatsApp ZIP to PDF', 'convert-whatsapp-zip-to-pdf', 'A WhatsApp ZIP usually contains the conversation text plus exported media. A good converter should read the chat text, match image filenames, and preserve each photo near the message that referenced it.', 'whatsapp zip to pdf'],
      ['How to Save a WhatsApp Conversation as a PDF', 'save-whatsapp-conversation-as-pdf', 'Export the conversation first, then convert the exported TXT or ZIP into a paginated PDF. This is more complete than stitching screenshots when the chat is long.', 'save whatsapp conversation pdf'],
      ['How to Download a WhatsApp Chat as a Printable Document', 'download-whatsapp-chat-printable-document', 'WhatsApp exports chat history as text, not as a polished printable document. The practical route is to export the chat and format that export into a PDF with page breaks, sender labels, dates, and photos.', 'printable whatsapp chat'],
      ['How to Turn WhatsApp Messages Into a Document', 'turn-whatsapp-messages-into-document', 'For a readable document, keep the original message order, sender names, timestamps, multiline messages, and media references. PDF is usually the most convenient final format for printing and sharing.', 'whatsapp messages document'],
      ['WhatsApp TXT to PDF: Complete Guide', 'whatsapp-txt-to-pdf', 'A WhatsApp TXT file contains the message transcript. It can be converted into PDF directly, but photos only appear when the matching exported image files are available too.', 'whatsapp txt to pdf'],
      ['WhatsApp Export to PDF: What Gets Preserved?', 'whatsapp-export-to-pdf-what-is-preserved', 'A careful conversion can preserve readable message order, sender names, timestamps, multiline text, and supported exported photos. It cannot restore messages or media that are absent from the export.', 'whatsapp export pdf'],
      ['How to Make a PDF From One WhatsApp Chat', 'make-pdf-from-one-whatsapp-chat', 'Export only the conversation you want, choose Include Media if photos matter, then convert and preview that single export. Working one chat at a time reduces mix-ups and makes media matching more dependable.', 'one whatsapp chat pdf'],
      ['How to Create a PDF of WhatsApp Messages With Dates and Times', 'whatsapp-messages-pdf-dates-times', 'Use the timestamps contained in the export rather than adding new times manually. A converter should retain the exported date and clock value while letting you filter the final PDF by date range.', 'whatsapp pdf dates times'],
      ['Best Way to Archive a WhatsApp Conversation', 'best-way-archive-whatsapp-conversation', 'For a human-readable archive, keep the original export plus a PDF copy. The export preserves source text and media files; the PDF provides a convenient version for reading, printing, and sharing.', 'archive whatsapp conversation']
    ]
  },
  {
    category: 'iPhone',
    items: [
      ['How to Export a WhatsApp Chat on iPhone', 'export-whatsapp-chat-iphone', 'Open the conversation, use WhatsApp’s Export Chat option, decide whether to include media, and save or share the export somewhere you can access it. The export can then be formatted into a PDF.', 'export whatsapp chat iphone'],
      ['How to Print a WhatsApp Conversation From iPhone', 'print-whatsapp-conversation-iphone', 'The cleanest approach is to export the chat, convert it to PDF, then print the finished PDF from iPhone, iPad, Mac, or another computer.', 'print whatsapp chat iphone'],
      ['How to Save WhatsApp Messages as PDF on iPhone', 'save-whatsapp-messages-pdf-iphone', 'WhatsApp does not export a styled PDF directly. Export the chat first, then use the TXT or ZIP to produce a PDF that keeps names, times, and supported photos together.', 'save whatsapp messages pdf iphone'],
      ['WhatsApp iPhone Export With Media: What to Expect', 'whatsapp-iphone-export-with-media', 'When you choose Include Media, WhatsApp attaches available media to the export. The exact amount included can vary, so always compare the converter’s message and photo counts with what you expected.', 'whatsapp iphone export media'],
      ['How to Find a WhatsApp Export in the iPhone Files App', 'find-whatsapp-export-iphone-files', 'If you save the export to Files, note the folder you chose during the share step. Searching for .zip or .txt in Files can help you locate the export before conversion.', 'find whatsapp export iphone'],
      ['Why an iPhone WhatsApp Export Has No Photos', 'iphone-whatsapp-export-no-photos', 'The most common reason is that the chat was exported Without Media, or that WhatsApp only included part of the media set. Re-export with Include Media and check the ZIP before converting.', 'iphone whatsapp export photos missing'],
      ['How to Print Only Part of a WhatsApp Chat on iPhone', 'print-part-whatsapp-chat-iphone', 'Export the full available chat, then set a start and end date in the converter before creating the PDF. This avoids manually deleting messages from screenshots or text files.', 'print part whatsapp chat iphone'],
      ['How to Make a WhatsApp Chat Book From iPhone', 'make-whatsapp-chat-book-iphone', 'Create a paginated PDF first, choose a consistent paper size and readable text size, then print or send the PDF to a book-printing service. Review photo quality before ordering a physical copy.', 'whatsapp chat book iphone'],
      ['How to Export a Long WhatsApp Chat on iPhone', 'export-long-whatsapp-chat-iphone', 'Long exports can be limited by WhatsApp and the sharing method. If one export is too large, consider exporting without media or working with a narrower date range for the printable PDF.', 'long whatsapp export iphone'],
      ['iPhone WhatsApp Chat to PDF With Photos', 'iphone-whatsapp-chat-to-pdf-with-photos', 'Use Include Media when exporting, keep the TXT and image files together, and convert them as one set. A reliable preview should show how many photos were matched before you pay or download.', 'iphone whatsapp pdf photos']
    ]
  },
  {
    category: 'Android',
    items: [
      ['How to Export a WhatsApp Chat on Android & Save as PDF', 'export-whatsapp-chat-android', 'Export a WhatsApp conversation on Android, include media when photos matter, then turn the TXT or ZIP into a clean PDF. ChatToPaper works in the browser, requires no account, and does not upload your chat files.', 'export whatsapp chat android pdf'],
      ['How to Print a WhatsApp Conversation From Android', 'print-whatsapp-conversation-android', 'Export the conversation, convert it to PDF, and print the PDF from Android or a computer. This gives you proper page breaks instead of dozens of individual screenshots.', 'print whatsapp chat android'],
      ['How to Save WhatsApp Messages as PDF on Android', 'save-whatsapp-messages-pdf-android', 'Exporting and converting is more dependable than printing from the chat screen. The exported transcript carries the message sequence and timestamps used to build the PDF.', 'save whatsapp messages pdf android'],
      ['WhatsApp Android Export With Media: Step by Step', 'whatsapp-android-export-with-media', 'Choose Include media during export, save the generated ZIP or shared files, then convert that export as a single conversation. Check the photo count before creating the final PDF.', 'whatsapp android export media'],
      ['Why an Android WhatsApp Export Is Missing Images', 'android-whatsapp-export-missing-images', 'Missing images usually mean they were not included in the export, were deleted from the device, or were omitted because of export limits. A converter cannot recreate media that is not present.', 'android whatsapp export missing images'],
      ['How to Print a Date Range From WhatsApp on Android', 'print-date-range-whatsapp-android', 'Export the conversation and use date filters during PDF creation. This lets you keep the source export intact while producing a shorter document for a specific week, month, trip, or project.', 'whatsapp date range android'],
      ['How to Convert an Android WhatsApp TXT File to PDF', 'android-whatsapp-txt-to-pdf', 'Select the exported TXT file for a text-only PDF, or select the TXT plus exported photos when you want media included. The filenames in the transcript are what connect photos to messages.', 'android whatsapp txt pdf'],
      ['How to Save a WhatsApp Group Chat as PDF on Android', 'android-whatsapp-group-chat-pdf', 'Export the group chat, keep participant names visible, then convert the transcript without merging different senders. Group PDFs are most readable when names and timestamps are retained.', 'android whatsapp group chat pdf'],
      ['How to Create a WhatsApp Chat Archive on Android', 'android-whatsapp-chat-archive', 'Keep both the original export and a printable PDF. The export is useful as source material; the PDF is easier to browse, print, and share with someone who does not use WhatsApp.', 'android whatsapp archive'],
      ['Android WhatsApp Chat to PDF With Photos', 'android-whatsapp-chat-to-pdf-with-photos', 'Export with media, preserve the ZIP or accompanying image files, and use a converter that reports matched and missing photos before download.', 'android whatsapp pdf photos']
    ]
  },
  {
    category: 'Photos & media',
    items: [
      ['How to Print a WhatsApp Chat With Photos (iPhone & Android)', 'print-whatsapp-chat-with-photos', 'Print a WhatsApp chat with photos by exporting with media, converting the export to a paginated PDF, checking the photo matches, then printing from iPhone, Android, Windows or Mac.', 'print whatsapp chat with photos'],
      ['How to Convert WhatsApp ZIP to PDF With Photos', 'whatsapp-zip-to-pdf-with-photos', 'A ZIP-to-PDF workflow should inspect the chat text, locate photo references, match them to image files inside the ZIP, and show missing-photo warnings before creating the document.', 'whatsapp zip pdf photos'],
      ['WhatsApp Photos Missing From Export or PDF? 7 Fixes to Try', 'whatsapp-photos-missing-from-pdf', 'Missing WhatsApp photos usually come from exporting without media, absent files, renamed attachments, date filters or unsupported formats. Use these seven checks before recreating the PDF.', 'whatsapp photos missing export pdf'],
      ['“Media Omitted” on WhatsApp: What It Means & What to Do', 'whatsapp-export-media-omitted', 'Seeing <Media omitted>, image omitted, video omitted or a similar marker in a WhatsApp export means the attachment itself is not in that export. Learn when re-exporting with media can restore it and when recovery is impossible.', 'media omitted whatsapp meaning'],
      ['How WhatsApp Photo Filenames Match Messages', 'whatsapp-photo-filenames-match-messages', 'WhatsApp exports often reference an attachment filename in the transcript. Matching that normalized filename to an exported image lets a converter restore the photo to the right point in the conversation.', 'whatsapp photo filename'],
      ['Can WhatsApp Voice Notes Be Put in a PDF?', 'whatsapp-voice-notes-pdf', 'A PDF can list that a voice note existed, but the audio itself is not naturally represented on paper. A simple chat-to-PDF tool should use a labeled placeholder unless it explicitly supports transcription or QR links.', 'whatsapp voice notes pdf'],
      ['Can WhatsApp Videos Be Included in a Printable PDF?', 'whatsapp-videos-printable-pdf', 'Video cannot play inside a normal printed page. A practical PDF can preserve the video filename or placeholder, while photos and text remain directly printable.', 'whatsapp video pdf'],
      ['How to Save WhatsApp Stickers in a PDF Export', 'whatsapp-stickers-pdf', 'WhatsApp stickers are usually WebP image files. If the sticker file is included in the chat export and supported by the converter, it can be preserved in context; otherwise the PDF should show a clear placeholder instead of silently dropping it.', 'whatsapp stickers pdf export'],
      ['How to Keep WhatsApp Photos in the Correct Order', 'whatsapp-photos-correct-order', 'Do not sort photos by the file system date alone. Use the message sequence in the exported transcript and place each matched image where its attachment reference appears.', 'whatsapp photos order'],
      ['How to Check Whether a WhatsApp Export Includes Media', 'check-whatsapp-export-includes-media', 'Before conversion, inspect the ZIP or selected files for image files and compare them with attachment references in the transcript. After import, use the converter’s matched-photo count as a second check.', 'check whatsapp export media']
    ]
  },
  {
    category: 'Printing & formatting',
    items: [
      ['Best Page Size for Printing WhatsApp Chats: A4 vs Letter', 'whatsapp-pdf-a4-vs-letter', 'Choose A4 for most countries and US Letter for standard North American printers. The most important thing is to preview page breaks and photo sizing before printing.', 'whatsapp pdf a4 letter'],
      ['Best Font Size for a Printed WhatsApp Conversation', 'best-font-size-printed-whatsapp-chat', 'Use a size that remains comfortable on paper rather than matching the tiny phone interface. A moderate text size with generous spacing is usually easier to read over dozens of pages.', 'whatsapp print font size'],
      ['Chat Bubbles vs Transcript Layout for WhatsApp PDFs', 'whatsapp-pdf-chat-bubbles-vs-transcript', 'Chat bubbles feel familiar and personal; transcript layouts are denser and more formal. Pick based on whether the PDF is primarily a keepsake, a record, or a document someone needs to scan quickly.', 'whatsapp pdf layout'],
      ['How to Make a Long WhatsApp PDF Easier to Read', 'make-long-whatsapp-pdf-readable', 'Use date headings, sender labels, consistent timestamps, sensible margins, and restrained photo sizes. Filtering to the dates you actually need can reduce page count dramatically.', 'long whatsapp pdf readable'],
      ['How to Print WhatsApp Messages Without Screenshots', 'print-whatsapp-messages-without-screenshots', 'For a long WhatsApp conversation, export the chat and turn the TXT or ZIP into a paginated PDF instead of capturing dozens of screenshots. Keep names, timestamps and supported photos in order.', 'print whatsapp messages without screenshots'],
      ['How to Print a WhatsApp Conversation Double-Sided', 'print-whatsapp-conversation-double-sided', 'Create a normal paginated PDF first, then enable duplex or two-sided printing in your printer dialog. Review whether your printer flips on the long edge or short edge before a large print run.', 'double sided whatsapp print'],
      ['How to Print Only WhatsApp Messages From One Month', 'print-whatsapp-one-month', 'Use a date filter after importing the exported conversation. Keeping the source export unchanged gives you flexibility to create several month-specific PDFs later.', 'whatsapp one month pdf'],
      ['How to Make a WhatsApp Conversation Into a Keepsake Book', 'whatsapp-conversation-keepsake-book', 'Create a clean PDF, choose the date range and layout, inspect image quality, then print it yourself or upload the PDF to a book-printing provider. Keep the original export as a backup.', 'whatsapp keepsake book'],
      ['How to Reduce the Page Count of a WhatsApp PDF', 'reduce-whatsapp-pdf-page-count', 'Narrow the date range, use a compact transcript layout, slightly reduce text size, and limit photo size. Avoid making the text so small that the document becomes unpleasant to read.', 'reduce whatsapp pdf pages'],
      ['How to Preview a WhatsApp PDF Before Downloading', 'preview-whatsapp-pdf-before-download', 'A useful converter should show page count, message count, photo count, date interpretation, and missing-media warnings before payment or download.', 'whatsapp pdf preview']
    ]
  },
  {
    category: 'Troubleshooting',
    items: [
      ['WhatsApp Export ZIP Won’t Open: What to Check', 'whatsapp-export-zip-wont-open', 'Try a fresh export first. Damaged, partial, encrypted, split, or unusually large ZIP archives may fail integrity checks and should not be silently processed.', 'whatsapp zip wont open'],
      ['WhatsApp Chat Export Has the Wrong Dates', 'whatsapp-export-wrong-dates', 'Ambiguous dates such as 04/05 can mean different things in different regions. A converter should detect the ambiguity, let you choose day/month or month/day, and require a preview check.', 'whatsapp wrong date format'],
      ['Why WhatsApp Messages Are Out of Order in a PDF', 'whatsapp-messages-out-of-order-pdf', 'The PDF should follow transcript order rather than re-sorting by sender or file modification time. If timestamps cannot be parsed, those entries should stay in source order and be flagged.', 'whatsapp messages order pdf'],
      ['WhatsApp PDF Shows Missing Photo Placeholders', 'whatsapp-pdf-missing-photo-placeholders', 'A placeholder means the transcript referenced an image but the matching file was unavailable or ambiguous. Re-export with media or select the missing image file together with the TXT.', 'whatsapp missing photo placeholder'],
      ['WhatsApp Export Is Too Large to Convert', 'whatsapp-export-too-large-convert', 'Reduce the scope: export without media, select a shorter period for the final PDF, or divide the job into smaller conversation segments. Very large media archives can exceed browser memory limits.', 'whatsapp export too large'],
      ['Why a WhatsApp TXT File Has Strange Characters', 'whatsapp-txt-strange-characters', 'Character issues usually come from text encoding or damaged exports. Modern WhatsApp exports are Unicode; a converter should reject unreadable encoding rather than replacing lots of characters silently.', 'whatsapp txt encoding'],
      ['Why a WhatsApp Export Has Multiple TXT Files', 'whatsapp-export-multiple-txt-files', 'A ZIP can contain attached text documents as well as the chat transcript. If several files look like conversations, unzip the archive and choose the correct chat TXT with its media rather than guessing.', 'whatsapp multiple txt files'],
      ['Why a WhatsApp PDF Is Blank', 'whatsapp-pdf-blank', 'A blank result usually means no messages were parsed, the selected date range excludes everything, or the browser could not render the document. Recheck the source file and preview counts before download.', 'whatsapp pdf blank'],
      ['Why WhatsApp File Upload Does Not Work in a Preview Viewer', 'whatsapp-upload-file-preview-viewer', 'Embedded document viewers may block file pickers, JavaScript, downloads, or browser APIs. Open the actual website in Safari, Chrome, Edge, or Firefox rather than an attachment preview.', 'whatsapp upload not working browser'],
      ['How to Fix a WhatsApp PDF With the Wrong Time Format', 'whatsapp-pdf-wrong-time-format', 'Keep the clock value from the export and avoid timezone conversion unless the tool clearly explains it. If the source contains 12-hour or 24-hour times, the PDF should display them consistently.', 'whatsapp pdf time format']
    ]
  },
  {
    category: 'Privacy & records',
    items: [
      ['Is It Safe to Upload a WhatsApp Chat to a PDF Converter?', 'is-whatsapp-pdf-converter-safe', 'Prefer tools that process the chat locally in your browser, explain exactly what leaves the device, and do not require an account for a one-off conversion. Always review the privacy policy before using sensitive conversations.', 'safe whatsapp pdf converter'],
      ['How Local Browser Processing Protects WhatsApp Exports', 'local-browser-processing-whatsapp', 'Local processing means the browser reads and formats the selected files on your device instead of sending the conversation to an application server. Payment can still be handled separately without transmitting chat contents.', 'local whatsapp processing'],
      ['Can a WhatsApp PDF Be Used as Legal Evidence?', 'whatsapp-pdf-legal-evidence', 'A formatted PDF can make a conversation easier to read, but formatting software does not authenticate the messages or certify legal admissibility. Preserve original source material and seek qualified legal advice for evidentiary use.', 'whatsapp pdf legal evidence'],
      ['How to Preserve a WhatsApp Conversation for Your Records', 'preserve-whatsapp-conversation-records', 'Keep the original export, any included media files, and a readable PDF copy. Record when you made the export and avoid altering the source files if provenance may matter later.', 'preserve whatsapp records'],
      ['How to Share a WhatsApp Conversation PDF Carefully', 'share-whatsapp-pdf-privacy', 'Review names, phone numbers, photos, and private details before sharing. Create the narrowest date range necessary and send the PDF only to people who should receive it.', 'share whatsapp pdf privacy'],
      ['WhatsApp Advanced Chat Privacy and Chat Exports', 'whatsapp-advanced-chat-privacy-export', 'WhatsApp’s Advanced Chat Privacy can prevent chat exporting. If export is disabled for a conversation, a PDF converter cannot bypass that restriction and should not claim that it can.', 'advanced chat privacy export'],
      ['What a WhatsApp PDF Converter Should Never Promise', 'whatsapp-pdf-converter-red-flags', 'Be cautious of claims about recovering deleted messages, bypassing export restrictions, proving authenticity, or certifying legal evidence. A formatting tool should describe its limits clearly.', 'whatsapp pdf converter red flags'],
      ['How to Remove Sensitive Messages From a Printable Chat', 'remove-sensitive-messages-printable-chat', 'The safest approach is to limit the date range or use a purpose-built redaction workflow after creating the PDF. Do not assume deleting visible text also removes hidden document data unless the redaction tool guarantees it.', 'remove sensitive whatsapp messages'],
      ['Do WhatsApp PDF Converters Store Your Photos?', 'do-whatsapp-pdf-converters-store-photos', 'It depends on the tool. A browser-local converter can process photos without uploading them, while server-based converters may transmit files. Check the implementation and privacy statement rather than assuming.', 'whatsapp converter stores photos'],
      ['How to Keep a Private WhatsApp Archive Offline', 'private-whatsapp-archive-offline', 'Save the original export and PDF to encrypted local storage or another storage method you control. If you use cloud backup, understand who can access the account and whether additional encryption is available.', 'offline whatsapp archive']
    ]
  },
  {
    category: 'Use cases',
    items: [
      ['How to Save a WhatsApp Conversation With a Loved One', 'save-whatsapp-conversation-loved-one', 'Export the conversation, include the photos that matter, choose a meaningful date range, and create a readable PDF. Keep both the original export and the finished keepsake.', 'save chat loved one'],
      ['How to Print a Family WhatsApp Group Chat', 'print-family-whatsapp-group-chat', 'Preserve participant names, keep timestamps visible, and consider a transcript layout if many family members are involved. Filter to a trip, holiday, or year to keep the document manageable.', 'family whatsapp group print'],
      ['How to Make a Wedding WhatsApp Chat Keepsake', 'wedding-whatsapp-chat-keepsake', 'Choose the period around planning, the wedding, and the first days afterward; include meaningful photos; then preview the document as a keepsake rather than printing an entire multi-year conversation.', 'wedding whatsapp keepsake'],
      ['How to Save Travel WhatsApp Messages and Photos Together', 'travel-whatsapp-messages-photos-pdf', 'Use the trip dates as your range and include media so photos appear alongside the planning and reactions around them. The result becomes a compact travel diary built from the original chat.', 'travel whatsapp pdf'],
      ['How to Turn a Long-Distance Relationship Chat Into a Book', 'long-distance-whatsapp-chat-book', 'Select meaningful periods rather than every message, keep dates and photos, and use a warm chat-bubble layout. A shorter edited volume is usually more readable than an exhaustive archive.', 'relationship whatsapp book'],
      ['How to Print Customer WhatsApp Conversations for Records', 'customer-whatsapp-conversation-records', 'Use a transcript-style PDF with sender names and timestamps, keep the date range relevant to the transaction, and preserve the original export separately. Do not present a formatted PDF as independently authenticated evidence.', 'customer whatsapp records'],
      ['How to Save WhatsApp Project Discussions as PDF', 'whatsapp-project-discussion-pdf', 'Filter to the project period, keep timestamps, and use a dense transcript layout for easier scanning. Store the PDF with the project files while retaining the original export when appropriate.', 'whatsapp project pdf'],
      ['How to Print a WhatsApp Conversation for a Gift', 'whatsapp-chat-pdf-gift', 'Choose a meaningful excerpt, include photos, add a simple title, and preview the page count before printing. A focused conversation often makes a better gift than an unedited full history.', 'whatsapp conversation gift'],
      ['How to Save Parenting WhatsApp Messages as a Memory Book', 'parenting-whatsapp-memory-book', 'Use milestones or yearly date ranges, keep photos with the surrounding messages, and create separate PDFs if the archive becomes very long. Review private details before sharing copies.', 'parenting whatsapp memory book'],
      ['How to Archive Important WhatsApp Business Messages', 'archive-important-whatsapp-business-messages', 'Export the relevant conversation, preserve the source files, and create a dated PDF for easier review. Follow your organization’s retention, privacy, and legal policies for customer communications.', 'business whatsapp archive']
    ]
  },
  {
    category: 'Comparisons & decisions',
    items: [
      ['WhatsApp Chat PDF vs Screenshots: Which Is Better?', 'whatsapp-pdf-vs-screenshots', 'PDF conversion is usually better for long conversations because it preserves continuous text, page breaks, and search-friendly organization. Screenshots are useful for a few isolated messages or when exact visual appearance matters.', 'whatsapp pdf vs screenshots'],
      ['WhatsApp Export TXT vs PDF: What Is the Difference?', 'whatsapp-txt-vs-pdf', 'TXT is closer to the raw exported transcript and is easy for software to parse; PDF is designed for human reading, printing, and sharing. Keeping both gives you flexibility.', 'whatsapp txt vs pdf'],
      ['WhatsApp PDF With Photos vs Text Only', 'whatsapp-pdf-photos-vs-text-only', 'Text-only exports are smaller and faster. Photo-inclusive PDFs preserve more context but create larger files and depend on the export actually containing the images.', 'whatsapp pdf photos vs text'],
      ['Free WhatsApp to PDF Tools vs Paid Converters', 'free-vs-paid-whatsapp-pdf-converter', 'Compare privacy, media support, page limits, watermarks, preview quality, and whether the tool processes locally. Price matters, but a cheap result is not useful if photos are missing or the formatting is unreliable.', 'free paid whatsapp pdf'],
      ['WhatsApp Chat Book vs Printable PDF', 'whatsapp-chat-book-vs-pdf', 'A PDF is flexible, immediate, and easy to reprint. A physical book feels more permanent but costs more and is harder to revise after you notice a missing photo or incorrect date range.', 'whatsapp chat book vs pdf'],
      ['A4 vs US Letter for WhatsApp Conversation PDFs', 'a4-vs-us-letter-whatsapp-pdf', 'Use the paper standard that matches the printer or print service you plan to use. A4 is common globally; US Letter is standard in the United States and Canada.', 'a4 vs letter whatsapp'],
      ['Chat Bubble Layout vs Plain Transcript for Records', 'chat-bubble-vs-transcript-records', 'Bubbles are easier to recognize visually; transcripts fit more text per page and can feel more neutral. For business or documentation purposes, a transcript layout is usually easier to scan.', 'chat bubbles vs transcript'],
      ['Local WhatsApp PDF Converter vs Cloud Upload Converter', 'local-vs-cloud-whatsapp-pdf-converter', 'Local conversion reduces exposure because chat files stay in the browser. Cloud conversion may offer more server-side features, but it requires trusting the service with uploaded conversation data.', 'local vs cloud whatsapp converter'],
      ['One-Time WhatsApp PDF Tool vs Subscription Service', 'one-time-vs-subscription-whatsapp-pdf', 'If you only need occasional exports, a small one-time fee is easier to justify. Subscriptions make more sense when you convert chats frequently or need broader document-management features.', 'one time whatsapp pdf'],
      ['Printable WhatsApp PDF vs Word Document', 'whatsapp-pdf-vs-word-document', 'PDF keeps page layout stable across devices and printers. Word documents are easier to edit but can reflow, change fonts, or move images when opened in different software.', 'whatsapp pdf vs word']
    ]
  },
  {
    category: 'Business records',
    items: [
      ['How to Keep WhatsApp Customer Orders as Business Records', 'whatsapp-customer-orders-business-records', 'If customers place or confirm orders in WhatsApp, export the completed conversation and keep a readable PDF alongside your normal order, payment and accounting records. The PDF creates a convenient paper trail of what was requested, changed and confirmed.', 'whatsapp orders business records'],
      ['How to Save WhatsApp Quotes and Customer Approvals as a PDF', 'whatsapp-quotes-customer-approvals-pdf', 'When a customer approves a quote, scope, price or change in WhatsApp, a dated PDF of the relevant conversation can make the decision easier to review later. Keep it with the formal quote, invoice or job record rather than treating chat alone as your accounting system.', 'whatsapp quote approval record'],
      ['How to Keep WhatsApp Supplier Orders and Purchase Discussions', 'whatsapp-supplier-orders-purchase-records', 'Small businesses often confirm quantities, substitutions, delivery dates and prices with suppliers in WhatsApp. Exporting the conversation to PDF gives you a readable reference to store with purchase orders, receipts and inventory records.', 'whatsapp supplier order records'],
      ['How Contractors Can Save WhatsApp Job Instructions and Change Approvals', 'whatsapp-contractor-job-records', 'Contractors can preserve customer instructions, photos, scheduling details and approved changes from a WhatsApp job thread in one readable PDF. Keep the PDF with estimates, invoices and signed agreements for a clearer project history.', 'whatsapp contractor job records'],
      ['How Property Managers Can Save WhatsApp Tenant and Vendor Conversations', 'whatsapp-property-management-records', 'Property managers often receive repair requests, access instructions, photos and vendor updates through WhatsApp. A PDF export can create a readable record for the property file while the original source export is retained separately.', 'whatsapp property management records'],
      ['How Freelancers and Service Businesses Can Save WhatsApp Client Records', 'whatsapp-freelancer-client-records', 'Freelancers and service businesses can preserve project requirements, revisions, delivery confirmations and client approvals from WhatsApp as a PDF. Store it with the proposal, invoice and project files so important decisions are not buried in a chat thread.', 'whatsapp client records freelancer']
    ]
  },
  {
    category: 'Search questions',
    items: [
      ['Can You Export WhatsApp Chats to PDF?', 'can-you-export-whatsapp-chats-to-pdf', 'Yes, but WhatsApp itself generally exports chat history as text with optional media rather than a styled PDF. A separate formatting step turns that export into a printable PDF.', 'export whatsapp to pdf'],
      ['Can You Print an Entire WhatsApp Conversation?', 'can-you-print-entire-whatsapp-conversation', 'You can print a conversation after exporting and formatting it, but very long chats may exceed practical file, page, or browser limits. Splitting by date range often produces a better result.', 'print entire whatsapp conversation'],
      ['Can You Export WhatsApp Chats With Photos?', 'can-you-export-whatsapp-chats-with-photos', 'Yes, when WhatsApp offers Include Media for the chat and the media is available. Export limits can still omit some files, so verify the photo count after import.', 'export whatsapp with photos'],
      ['Can You Save a WhatsApp Chat Without Screenshots?', 'save-whatsapp-chat-without-screenshots', 'Yes. Export the conversation and convert the transcript to PDF. This scales much better than capturing a long sequence of screenshots.', 'save whatsapp without screenshots'],
      ['Can You Select a Date Range When Exporting WhatsApp?', 'whatsapp-export-date-range', 'WhatsApp export itself may not provide a custom date-range selector. A converter can filter the exported messages afterward so your final PDF covers only the dates you need.', 'whatsapp export date range'],
      ['Does WhatsApp Export Include Deleted Messages?', 'does-whatsapp-export-include-deleted-messages', 'A chat export contains what WhatsApp makes available at export time. A PDF converter cannot recover deleted messages that are missing from the export.', 'whatsapp deleted messages export'],
      ['Does WhatsApp Export Include Timestamps?', 'does-whatsapp-export-include-timestamps', 'WhatsApp chat exports normally include date and time information in the transcript. A converter should preserve those values and clearly flag dates it cannot interpret.', 'whatsapp export timestamps'],
      ['Can You Print WhatsApp Group Chats?', 'can-you-print-whatsapp-group-chats', 'Yes. Keep participant names and timestamps visible so the printed conversation remains understandable when many people are speaking.', 'print whatsapp group'],
      ['Can You Convert WhatsApp Chats Offline?', 'can-you-convert-whatsapp-chats-offline', 'A browser-based converter can perform the formatting locally after the page is loaded, provided its required code is already available. Payment or analytics features may still require an internet connection.', 'offline whatsapp converter'],
      ['What Is the Easiest Way to Print WhatsApp Messages?', 'easiest-way-print-whatsapp-messages', 'For more than a handful of messages, export the chat and convert it to a PDF with page breaks. Screenshots are faster only for very short excerpts.', 'easiest way print whatsapp']
    ]
  }
];

const published = '2026-10-22';
const updated = '2026-10-23';

// Consolidated search library: keep one strong page per distinct user intent.
// Retired overlapping URLs are permanently redirected in vercel.json so any
// existing links/signals flow into the closest surviving guide.
const KEEP = new Set([
  'convert-whatsapp-chat-to-pdf',
  'convert-whatsapp-zip-to-pdf',
  'whatsapp-txt-to-pdf',
  'whatsapp-export-to-pdf-what-is-preserved',
  'best-way-archive-whatsapp-conversation',
  'export-whatsapp-chat-iphone',
  'export-whatsapp-chat-android',
  'print-whatsapp-chat-with-photos',
  'whatsapp-photos-missing-from-pdf',
  'whatsapp-export-media-omitted',
  'whatsapp-voice-notes-pdf',
  'whatsapp-pdf-a4-vs-letter',
  'whatsapp-pdf-chat-bubbles-vs-transcript',
  'print-whatsapp-messages-without-screenshots',
  'whatsapp-conversation-keepsake-book',
  'whatsapp-export-zip-wont-open',
  'whatsapp-export-wrong-dates',
  'whatsapp-export-too-large-convert',
  'whatsapp-txt-strange-characters',
  'is-whatsapp-pdf-converter-safe',
  'whatsapp-pdf-legal-evidence',
  'preserve-whatsapp-conversation-records',
  'whatsapp-advanced-chat-privacy-export',
  'whatsapp-pdf-vs-screenshots',
  'whatsapp-txt-vs-pdf',
  'local-vs-cloud-whatsapp-pdf-converter',
  'whatsapp-export-date-range',
  'does-whatsapp-export-include-deleted-messages',
  'can-you-print-whatsapp-group-chats',
  'easiest-way-print-whatsapp-messages',
  'whatsapp-stickers-pdf',
  'whatsapp-customer-orders-business-records',
  'whatsapp-quotes-customer-approvals-pdf',
  'whatsapp-supplier-orders-purchase-records',
  'whatsapp-contractor-job-records',
  'whatsapp-property-management-records',
  'whatsapp-freelancer-client-records',
  'save-whatsapp-conversation-loved-one',
  'print-whatsapp-one-month',
  'whatsapp-export-multiple-txt-files',
  'print-whatsapp-conversation-double-sided',
  'save-whatsapp-chat-without-screenshots',
  'whatsapp-android-export-with-media',
  'print-part-whatsapp-chat-iphone',
  'chat-bubble-vs-transcript-records',
  'does-whatsapp-export-include-timestamps'
]);

const articles = clusters
  .flatMap(cluster => cluster.items.map(([title, slug, answer, keyword], index) => ({
    title, slug, category: cluster.category, answer, keyword,
    description: answer,
    published, updated,
    order: index
  })))
  .filter(article => KEEP.has(article.slug));

if (articles.length !== 46) throw new Error(`Expected 46 focused articles, got ${articles.length}`);

const detailed = require('./detailed-guides.cjs');
const materiallyUpdated = new Set([
  'convert-whatsapp-chat-to-pdf',
  'export-whatsapp-chat-android',
  'whatsapp-export-media-omitted',
  'whatsapp-photos-missing-from-pdf',
  'whatsapp-stickers-pdf',
  'print-whatsapp-chat-with-photos',
  'print-whatsapp-messages-without-screenshots',
  'save-whatsapp-conversation-loved-one',
  'print-whatsapp-one-month',
  'whatsapp-export-multiple-txt-files',
  'print-whatsapp-conversation-double-sided',
  'save-whatsapp-chat-without-screenshots',
  'whatsapp-android-export-with-media',
  'print-part-whatsapp-chat-iphone',
  'chat-bubble-vs-transcript-records',
  'does-whatsapp-export-include-timestamps'
]);
for (const article of articles) {
  if (detailed[article.slug]) Object.assign(article, detailed[article.slug]);
  if (materiallyUpdated.has(article.slug)) article.updated = ['whatsapp-export-media-omitted','whatsapp-photos-missing-from-pdf','print-whatsapp-chat-with-photos','print-whatsapp-messages-without-screenshots','save-whatsapp-conversation-loved-one','print-whatsapp-one-month','whatsapp-export-multiple-txt-files','print-whatsapp-conversation-double-sided','save-whatsapp-chat-without-screenshots','whatsapp-android-export-with-media','print-part-whatsapp-chat-iphone','chat-bubble-vs-transcript-records','does-whatsapp-export-include-timestamps'].includes(article.slug) ? '2026-11-01' : (article.slug==='export-whatsapp-chat-android' ? '2026-10-30' : '2026-10-28');
  if (article.slug === 'whatsapp-export-media-omitted') article.updated = '2026-11-30';
  if (article.slug === 'whatsapp-export-date-range') {
    article.updated = '2026-12-26';
    article.answer = 'Yes. WhatsApp Web documents a Custom date range option for chat exports. Its ZIP contains text, not media. On mobile, export the available chat with media if you need photos, then filter the imported messages by date before creating a PDF.';
    article.description = 'Export WhatsApp messages from a selected date range on WhatsApp Web, or filter a supported mobile chat export before creating a PDF with photos.';
    article.sections = [
      ['Choose the date range on WhatsApp Web', '<p>According to the <a href="https://faq.whatsapp.com/1180414079177245?cms_platform=web" rel="noopener noreferrer">official WhatsApp Web export instructions</a>, you can select a date range before downloading the chat:</p><ol class="steps"><li>Open the individual or group conversation on WhatsApp Web.</li><li>Open the three-dot menu and choose Export chat.</li><li>Choose Custom date range instead of All messages and select the period you need.</li><li>Export and keep the downloaded ZIP unchanged.</li></ol><p>If the option is not visible in your interface, use the mobile export workflow below. WhatsApp says the Web export does not contain media, view-once messages or disappearing messages. The ZIP is a text export, not a restorable backup.</p>'],
      ['If you need photos, export from your phone', '<p>The <a href="https://faq.whatsapp.com/1180414079177245?cms_platform=android" rel="noopener noreferrer">Android</a> and <a href="https://faq.whatsapp.com/1180414079177245/?cms_platform=iphone" rel="noopener noreferrer">iPhone</a> instructions offer media options. Export the available conversation with media and retain the source files together. Open the supported TXT or ZIP in the <a href="/whatsapp-to-pdf/">converter</a>, set the start and end dates, review matching photos and preview the PDF. The date filter cannot restore messages or photos absent from the export.</p>'],
      ['Check the exported dates before conversion', '<p>For example, to preserve December 2026 messages, select December 1 through December 31, 2026, or the latest available date if the month is not finished. Verify the first and last messages and the sender names against the original conversation. For a Web ZIP, check whether it contains a readable TXT with the <a href="/blog/whatsapp-chat-export-format/">supported message header patterns</a>. Web-specific export compatibility has not been independently tested; a ZIP extension alone does not establish support. If it does not parse correctly, use a supported mobile TXT or ZIP instead.</p>'],
      ['Keep the original and the filtered copy', '<p>Save the original export separately from the PDF so you can revisit the full available date range. A year-in-review card from a supported export can summarize the selected year, but it cannot account for messages missing from the source. Review any <a href="/whatsapp-wrapped/">WhatsApp Wrapped</a> card before sharing it.</p>']
    ];
    article.faq = [
      ['Can I export just one month of WhatsApp messages?', 'WhatsApp Web documents a custom date range option. Choose the first and last date of the month. If you use a mobile export instead, filter the available messages in the converter before downloading the PDF.'],
      ['Does a WhatsApp Web chat export include photos?', 'No. WhatsApp states that its Web export excludes media. Export with media from your phone if you need supported photos in the PDF, then check that those files were included.'],
      ['Can I restore a WhatsApp chat from the exported ZIP?', 'No. WhatsApp describes the exported text as a transcript rather than a backup that can be restored.'],
      ['Can a date filter recover missing messages?', 'No. It only selects messages that are present in the imported export.']
    ];
  }
  if (article.slug === 'whatsapp-photos-missing-from-pdf') {
    article.updated = '2026-12-04';
    article.answer = 'If photos are missing from a WhatsApp PDF, first check whether the original export contains the image files. If it does, check the exact attachment filename (including capital letters), duplicate filenames, the selected date range and Include photos before generating a new PDF.';
    article.sections = article.sections.map(([heading, body]) => heading === 'Preserve the connection between text and pictures' ? [heading, '<p>ChatToPaper matches the attachment name in the transcript to an image file by its filename, including capitalization. It does not choose a similar name or guess from the photo date. If two selected files have the same filename, the importer warns about the ambiguity and leaves a placeholder rather than choosing one.</p><p>Here is a synthetic example, not a real conversation:</p><div class="table-scroll"><table><thead><tr><th>Transcript reference</th><th>Selected file(s)</th><th>Result at import</th></tr></thead><tbody><tr><td><code>IMG-20261020-WA0001.jpg</code></td><td><code>IMG-20261020-WA0001.jpg</code></td><td>Matched, if readable</td></tr><tr><td><code>IMG-20261020-WA0001.jpg</code></td><td><code>img-20261020-WA0001.jpg</code></td><td>Missing: capitalization differs</td></tr><tr><td><code>IMG-20261020-WA0001.jpg</code></td><td>Two files with that exact name</td><td>Ambiguous: neither is attached automatically</td></tr><tr><td>&lt;Media omitted&gt;</td><td>No referenced image filename</td><td>Omitted: the importer cannot reconstruct a photo</td></tr></tbody></table></div><p>Use the original ZIP or one original TXT and its corresponding media. Avoid renaming files to force a match: that could attach the wrong photograph. If the importer reports a match but the PDF still does not show the picture, check the selected dates, Include photos setting and preview before downloading again.</p>'] : [heading, body]);
    article.faq = [...article.faq, ['Does capitalization matter when matching WhatsApp image filenames?', 'Yes. ChatToPaper matches filenames case-sensitively, so IMG.jpg and img.jpg are different names. If two selected files have the same normalized filename, it warns and does not attach either automatically. Use the untouched export rather than guessing which photo belongs to a message.']];
  }
  if (article.slug === 'whatsapp-txt-strange-characters') {
    Object.assign(article, {
      updated: '2026-12-04',
      seoTitle: 'WhatsApp TXT Strange Characters: Encoding, Emoji & Fixes | ChatToPaper',
      description: 'Fix garbled WhatsApp export text, replacement characters, invisible Unicode marks and missing emoji. Check the original TXT before converting it to PDF.',
      answer: 'Open the original exported TXT in a local text editor using UTF-8. Garbled letters may mean the file was opened with the wrong encoding; square boxes can mean the viewer lacks a font. Invisible direction marks are not necessarily corruption. If the original is damaged, re-export the chat rather than editing or guessing missing text.',
      sections: [
        ['Identify the symptom before changing the file', '<div class="table-scroll"><table><thead><tr><th>What you see</th><th>Likely cause</th><th>First check</th></tr></thead><tbody><tr><td>Caf&eacute; appears as Caf&Atilde;&copy;</td><td>UTF-8 bytes interpreted as a legacy encoding</td><td>Reopen the unchanged TXT as UTF-8</td></tr><tr><td>Repeated &#xfffd; symbols</td><td>Invalid bytes or replacement during decoding</td><td>Compare with a fresh export</td></tr><tr><td>Empty squares instead of letters or emoji</td><td>Missing glyphs in the viewer or PDF font</td><td>Compare the TXT in a different local editor and the PDF preview</td></tr><tr><td>Unexpected spacing or invisible marks near dates and names</td><td>Unicode direction or formatting marks</td><td>Keep the source unchanged</td></tr></tbody></table></div><p>The examples above are synthetic. More than one cause can produce a similar symptom; check the original file before concluding the export is damaged.</p>'],
        ['Reopen the original export safely', '<ol class="steps"><li>Keep the original ZIP or TXT unchanged; if it is a ZIP, extract a working copy and find the chat transcript.</li><li>Open the TXT in a local editor that supports UTF-8. If it looks wrong, use the editor\'s reopen-with-encoding option rather than saving over the source.</li><li>Compare several accented names, emoji and messages with the conversation in WhatsApp.</li><li>If the text remains damaged or is missing, create a fresh export from WhatsApp if the messages are still available.</li></ol><p>Do not paste private conversations into online encoding tools. See the <a href="https://www.unicode.org/help/display_problems.html" rel="noopener">Unicode Consortium guide to display problems</a> for the distinction between encoding and font issues.</p>'],
        ['What the converter can and cannot repair', '<p>The current WhatsApp text importer checks UTF-8 strictly and recognizes UTF-16 files with a byte order mark. It also recognizes certain invisible direction marks and normalizes line endings when parsing the transcript. Unreadable input can be rejected rather than silently decoded into replacement characters.</p><p>A correctly decoded TXT does not guarantee that every script or emoji will appear identically in a PDF. Review the generated preview and compare it with the original. A PDF converter cannot restore text that was already lost before the file was imported.</p><p>For the supported header and attachment patterns, see the <a href="/blog/whatsapp-chat-export-format/">WhatsApp export format reference</a>.</p>'],
        ['Check whether the strange line is actually a media marker', '<p>Text such as Media omitted or an attachment filename is different from a character encoding error. It describes a file or missing media in the transcript. If photos matter, keep the corresponding exported image files with the TXT, or make a new export including media. See <a href="/blog/whatsapp-export-media-omitted/">Media omitted explained</a> for the relevant checks.</p>']
      ],
      faq: [
        ['Why do WhatsApp export accents appear as strange letters?', 'The file may be opened with the wrong character encoding. Reopen the unchanged TXT as UTF-8 in a local editor and compare it with the original chat.'],
        ['Does a square box mean the WhatsApp text is corrupted?', 'Not necessarily. A font may lack the required glyph. If the text is readable in another editor but not the PDF, check the PDF rendering rather than changing the source.'],
        ['Can I delete all invisible characters from my export?', 'Avoid blanket removal. Direction marks and other formatting characters can carry meaning. Preserve the original file and let a compatible parser handle recognized formatting marks.'],
        ['Can ChatToPaper recover missing or corrupted characters?', 'It can parse supported readable Unicode exports, but cannot reconstruct text that was already lost or overwritten. Re-export from WhatsApp if the original messages are still available.']
      ]
    });
  }
  if (article.slug === 'whatsapp-conversation-keepsake-book') {
    article.updated = '2026-12-16';
    article.description = 'Make a printed WhatsApp memory book from your exported conversation: choose meaningful dates, match photos, preview pages and prepare a PDF for binding or home printing.';
    article.answer = 'Export your WhatsApp chat with media, keep the original ZIP, then create a free printable PDF from a meaningful date range. Choose a readable layout and paper size, check photo matches and print a sample page before sending a copy to a book printer.';
    article.sections = [
      ['Choose a story, not just a page count', '<p>For a Christmas gift, anniversary or family memory book, start with a specific trip, milestone or year. Export the conversation with media if photos matter; preserve the original ZIP unchanged. Use the date filter rather than editing the transcript. For example, in a fictional family chat, select December 20–31 to keep holiday plans, a dinner photo and the New Year messages. This is an illustrative workflow, not a measured output or real conversation.</p>'],
      ['Prepare the pages for printing', '<ol class="steps"><li>Open the supported export in the free <a href="/whatsapp-to-pdf/">WhatsApp to PDF converter</a> and review dates, names and supported photo matches.</li><li>Choose chat bubbles for a personal feel or transcript layout for a denser book. Select A4 or US Letter based on the printer’s accepted page size.</li><li>Preview the first, last and several image-heavy pages. Check text size, line wrapping, cropped or missing pictures and page breaks.</li><li>Download the PDF, print one or two test pages at actual size and check readability. For two-sided printing, confirm the flip direction on a short test.</li></ol><p>If the printer requires a different trim size, bleed, binding gutter or a separate cover file, ask for its specifications first. The converter creates a paginated conversation PDF, not a custom book-production package.</p>'],
      ['Check photos and privacy before sharing', '<p>If a photo was not included in the original export, the converter cannot reconstruct it. Review the <a href="/blog/whatsapp-photos-missing-from-pdf/">missing-photo guide</a> and keep exported filenames intact. The source conversation is processed locally, but sending your finished PDF to a printing service is a separate disclosure. Review names, phone numbers, private messages and photos; obtain permission where appropriate. Keep an unshared original and only share a copy you are comfortable disclosing.</p>'],
      ['Add a year-in-review card if you want one', '<p>For a shorter visual companion, create a <a href="/whatsapp-wrapped/">WhatsApp Wrapped 2026 recap</a> from the same supported export and save its shareable image separately. The recap reflects only the messages available for the selected year. It is not a complete transcript or an automatically inserted book cover. Review the card and use anonymous labels before sharing.</p>']
    ];
    article.faq = [
      ['Can I make a WhatsApp chat into a physical book?', 'Yes. Create a printable PDF from a supported chat export, then print it yourself or use a printing service that accepts the PDF’s page size. Confirm binding and cover requirements separately.'],
      ['Can I include photos in my WhatsApp memory book?', 'Supported exported photos can appear when their matching files are present. Export with media, preserve filenames and check the preview before printing.'],
      ['Can I print just a holiday or anniversary conversation?', 'Yes. Choose a date range from the available exported messages, preview the result and save the PDF. Keep the original archive separately.'],
      ['Is a WhatsApp Wrapped card the same as a chat book?', 'No. A Wrapped card summarizes available messages as a visual recap. The PDF is a readable transcript for printing and archiving.'],
      ['Does creating a PDF include professional book printing?', 'No. PDF conversion is free; a third-party printing or binding service is separate and may charge its own fees.']
    ];
  }
  if (article.slug === 'save-whatsapp-conversation-loved-one') {
    article.updated = '2026-12-01';
    article.sections = [...article.sections, ['A year-end recap to go with your keepsake', '<p>If you want a short visual summary rather than the full transcript, create a free <a href="/whatsapp-wrapped/">WhatsApp Wrapped 2026 card</a> from the same supported chat export. Choose the year, review message totals and favorite emoji, and download a shareable image. A recap reflects only the messages present in your export, not necessarily the entire year. It is not a replacement for your PDF or original archive. Keep anonymous labels on and get permission before sharing personal details.</p>']];
  }
}
module.exports = articles;