'use strict';

const UPDATED='2026-10-30';

const platforms=[
  {
    key:'telegram', name:'Telegram', hub:'telegram',
    format:'Telegram Desktop JSON export',
    upload:'JSON or ZIP containing result.json',
    export:'Use Telegram Desktop → Settings → Advanced → Export Telegram data, or export an individual chat, and choose JSON.',
    media:'Supported exported photos can be matched when their files are included in the export.',
    limitation:'HTML exports are for viewing and are not the structured format ChatToPaper currently parses.',
    core:'telegram-chat-to-pdf',
    official:'https://telegram.org/blog/export-and-more',
    hubTitle:'Telegram PDF, Print & Archive Guides',
    hubDescription:'Export Telegram chats with Telegram Desktop, print or convert them to PDF, preserve timestamps and archive conversations from the supported JSON source.'
  },
  {
    key:'instagram', name:'Instagram', hub:'instagram',
    format:'Instagram message JSON from Meta Accounts Center',
    upload:'downloaded ZIP containing message JSON',
    export:'Use Meta Accounts Center → Download your information, select Instagram messages, and choose JSON.',
    media:'Supported Instagram photos can be preserved when the downloaded archive includes the image files referenced by the message data.',
    limitation:'Choose JSON rather than HTML. Some disappearing or unavailable content may not be present in the downloaded archive.',
    core:'instagram-dm-to-pdf',
    official:'https://www.facebook.com/help/accountscenter/',
    hubTitle:'Instagram DM Archive & PDF Guides',
    hubDescription:'Download Instagram message data, save or archive DM conversations, print chats and convert supported JSON exports to PDF.'
  },
  {
    key:'messenger', name:'Messenger', hub:'messenger',
    format:'Messenger message JSON from Meta Accounts Center',
    upload:'downloaded ZIP containing message JSON',
    export:'Use Meta Accounts Center or Facebook Download Your Information, select Messages, and choose JSON.',
    media:'Supported photos can be matched when they are included in the Meta download and referenced by the message JSON.',
    limitation:'A Meta download can contain several conversations and multiple message_N.json parts; ChatToPaper groups supported parts by thread.',
    core:'messenger-chat-to-pdf',
    official:'https://www.facebook.com/help/accountscenter/',
    hubTitle:'Messenger Print, Archive & PDF Guides',
    hubDescription:'Download Messenger conversations from Meta, print or archive a chat and convert supported message JSON to a readable PDF.'
  },
  {
    key:'imessage', name:'iMessage', hub:'imessage',
    format:'Apple Messages chat.db or sms.db',
    upload:'chat.db or sms.db',
    export:'On a Mac, copy the Messages database from your user Library (commonly ~/Library/Messages/chat.db) to a location you can select in the browser.',
    media:'This version focuses on text stored in the Apple Messages database.',
    limitation:'Apple Messages attachments are not imported from chat.db in the current version. Preserve the original Messages library or backup when attachments matter.',
    core:'imessage-to-pdf',
    official:'https://support.apple.com/guide/messages/welcome/mac',
    hubTitle:'iMessage Archive & PDF Guides',
    hubDescription:'Learn how to archive iMessage conversations, save iPhone messages without screenshots, print a chat and create a PDF from a supported Apple Messages database.'
  },
  {
    key:'sms', name:'SMS', hub:'sms',
    format:'SMS Backup & Restore XML or Apple Messages database',
    upload:'SMS XML, chat.db or sms.db',
    export:'On Android, create an SMS Backup & Restore compatible XML backup. On Apple devices, use an available Messages database copy.',
    media:'The current SMS workflow focuses on text-message content and timestamps.',
    limitation:'MMS attachments are not imported from SMS XML in the current version.',
    core:'sms-to-pdf',
    official:'',
    hubTitle:'SMS Archive & PDF Guides',
    hubDescription:'Archive SMS and text-message conversations, print message threads and create a PDF from supported Android XML or Apple Messages database sources.'
  }
];

const archiveSeo={
  telegram:{
    title:'How to Archive a Telegram Chat (Export + PDF)',
    seoTitle:'How to Archive a Telegram Chat — Export, Save & PDF | ChatToPaper',
    keyword:'telegram archiver, archive telegram chat, telegram archive conversation, telegram pdf',
    description:'Archive a Telegram chat by exporting it from Telegram Desktop, keeping the original JSON/HTML copy and creating a readable PDF for printing or long-term reference.',
    answer:'Telegram Desktop has an official Export chat history feature. For a durable archive, keep that original export and create a separate PDF copy for easier reading, printing and sharing.',
    faq:[
      ['How do I archive a Telegram chat?','Use Telegram Desktop → Export chat history for one chat, or Settings → Advanced → Export Telegram data. Keep the original export and optionally create a PDF copy for convenient reading.'],
      ['Can Telegram export a chat as JSON?','Yes. Telegram Desktop can export chat data in machine-readable JSON as well as human-readable HTML. ChatToPaper uses the supported JSON export.'],
      ['Can I archive Telegram messages with photos?','Telegram exports can include photos and other media. ChatToPaper can place supported exported photos when the files are present in the export.']
    ]
  },
  instagram:{
    title:'How to Archive an Instagram DM Conversation',
    seoTitle:'How to Archive Instagram DMs — Download & Save a Conversation | ChatToPaper',
    keyword:'archive instagram conversation, archive instagram dm, save instagram chat, download instagram conversation',
    description:'Archive an Instagram DM conversation by downloading message data from Meta Accounts Center, keeping the original export and creating a readable PDF copy when needed.',
    answer:'To keep a copy of an Instagram DM without deleting it, request your Instagram messages from Meta Accounts Center in JSON format, keep the original ZIP, then select the conversation in ChatToPaper and save a separate PDF. This creates an archive outside Instagram; it does not move or hide a chat in the Instagram inbox.',
    faq:[
      ['How do I archive an Instagram DM conversation?','Download your Instagram message data from Meta Accounts Center, keep the original archive as the source copy, and make a PDF derivative for reading or printing.'],
      ['How do I download an Instagram conversation?','Use Meta Accounts Center → Download your information, select Instagram messages and choose JSON when you want ChatToPaper to parse the export.'],
      ['Can I save an Instagram chat as PDF?','Yes, when you have a supported Instagram message export. ChatToPaper can read supported message JSON locally in your browser and create a PDF.'],
      ['Does archiving an Instagram chat as a PDF hide it in my inbox?','No. An exported archive is a separate copy. Creating a PDF does not change your Instagram inbox or delete the original conversation. Keep the chat until you have checked the saved copy.'],
      ['Can I save just one Instagram conversation from a larger download?','Yes. For example, if your downloaded ZIP contains a group chat and a one-to-one chat, select the thread you want in ChatToPaper, review its participants and date range, then save that thread as a PDF. Keep the original ZIP separately.'],
      ['Should I choose HTML or JSON for an Instagram DM export?','Choose JSON for ChatToPaper. HTML may be useful for reading an export in a browser, but this converter expects supported message JSON. Photos can only be included when the referenced image files are present.']
    ]
  },
  messenger:{
    title:'How to Archive a Facebook Messenger Conversation',
    seoTitle:'How to Archive Messenger Chats — Download & Save Conversations | ChatToPaper',
    keyword:'archive messenger conversation, save facebook messenger chat, print messenger messages',
    description:'Archive a Facebook Messenger conversation by downloading message data from Meta, preserving the original JSON and creating a readable PDF copy for reference.',
    answer:'Download your Messenger message data from Meta, keep the original archive intact, and create a separate PDF copy when you want a readable or printable record.',
    faq:[
      ['How do I archive a Messenger conversation outside Facebook?','Download your message data from Meta, preserve the original archive and create a PDF copy for reading or printing.'],
      ['Can I print a Facebook Messenger conversation?','Yes. After downloading a supported message export, ChatToPaper can format one selected conversation into a printable PDF.'],
      ['Can ChatToPaper combine long Messenger exports?','Supported numbered message JSON parts from the same conversation folder are grouped before the preview is created.']
    ]
  },
  imessage:{
    title:'How to Archive iMessage Conversations on iPhone or Mac (What Actually Works)',
    seoTitle:'Can You Archive iMessages on iPhone? How to Save Chats | ChatToPaper',
    keyword:'archive imessage, how to archive imessage, imessage archive chat, archive iphone messages, archive imessage conversation',
    description:'iMessage has no separate chat archive folder. Learn what to do instead on iPhone, how to keep messages, and how to save a private PDF from a supported Mac Messages database.',
    answer:'No, Apple Messages does not have a dedicated Archive button that moves an existing conversation out of the inbox without deleting it. To preserve a chat, keep an independent backup or a supported copy of the Messages database and save a separate PDF. Muting notifications is not archiving, and deleting a conversation can also remove it from synced devices.',
    faq:[
      ['Can you archive iMessage conversations without deleting them?','There is no dedicated archive folder for individual conversations in Apple Messages. Hide Alerts can silence notifications, but it does not move the thread out of the conversation list. If your goal is preservation, keep the original data and create a separate readable copy instead.'],
      ['How do I keep old messages on my iPhone?','In Settings, open Apps, then Messages, and check Keep Messages under Message History. Select Forever if you want to prevent automatic age-based deletion. This setting is not an independent backup, and manual deletion can still sync to other devices using Messages in iCloud. See Apple Support for details.'],
      ['How do I save an iMessage conversation as a PDF?','If your messages are available on a Mac, verify the conversation and its date range in Messages before making a copy of the local Messages database. In Finder, Go to Folder can open ~/Library/Messages. ChatToPaper reads a supported chat.db or sms.db copy locally, lets you select one thread, and generates a PDF. An iPhone alone does not normally expose that database as a selectable file.'],
      ['Can I archive iMessages with timestamps and attachments?','For supported message data, ChatToPaper preserves available sender labels, message order and timestamps. Apple Messages attachments are not imported from chat.db in this version; keep the original library or backup and attachment files separately.'],
      ['Does Recently Deleted work as an archive?','No. Apple says deleted messages and attachments are retained there for up to 30 days, unless removed permanently sooner. Do not delete a conversation just to archive it.']
    ]
  },
  sms:{
    title:'How to Archive SMS & Text Messages',
    seoTitle:'How to Archive SMS & Text Messages on Android or iPhone | ChatToPaper',
    keyword:'sms archive, archive sms, archive text messages, archive iphone text messages, sms transcript',
    description:'Archive SMS and text messages from Android or iPhone by keeping the original backup source and creating a readable PDF copy with dates and sender labels.',
    answer:'For a durable SMS archive, keep the original phone backup or message export and create a PDF derivative for reading, printing and sharing. ChatToPaper supports common Android SMS XML and Apple Messages database sources.',
    faq:[
      ['How do I archive SMS messages?','Keep the original SMS backup or Messages database as the source copy, then create a PDF version for convenient reading and printing.'],
      ['Can I archive text messages from Android?','Yes. ChatToPaper supports the common SMS Backup & Restore XML layout and can turn a selected conversation into a PDF.'],
      ['Can I archive iPhone text messages?','For messages stored in Apple Messages, ChatToPaper can read a supported chat.db or sms.db database copy and create a PDF of one conversation.']
    ]
  }
};


const intents=[
  {
    id:'export',
    title:p=>`How to Export ${p.name} Messages for PDF`,
    slug:p=>`export-${p.key}-messages-for-pdf`,
    keyword:p=>`export ${p.name.toLowerCase()} messages pdf`,
    answer:p=>`${p.export} Then upload the supported export to ChatToPaper, choose the conversation if prompted, preview it, and save the PDF.`
  },
  {
    id:'print',
    title:p=>`How to Print a ${p.name} Conversation`,
    slug:p=>`print-${p.key}-conversation`,
    keyword:p=>`print ${p.name.toLowerCase()} conversation`,
    answer:p=>`Export the conversation in ${p.format}, open it in ChatToPaper, verify names and dates, then create a PDF and print that file. This is cleaner than stitching screenshots for long conversations.`
  },
  {
    id:'dates',
    title:p=>`How to Save ${p.name} Messages as PDF With Dates and Times`,
    slug:p=>`${p.key}-messages-pdf-dates-times`,
    keyword:p=>`${p.name.toLowerCase()} messages pdf dates times`,
    answer:p=>`Use the timestamps already stored in the ${p.format}. ChatToPaper keeps supported exported timestamps visible and lets you narrow the final document by date range without editing the source export.`
  },
  {
    id:'archive',
    title:p=>archiveSeo[p.key]?.title || `Best Way to Archive a ${p.name} Conversation`,
    slug:p=>`archive-${p.key}-conversation`,
    keyword:p=>archiveSeo[p.key]?.keyword || `archive ${p.name.toLowerCase()} conversation`,
    description:p=>archiveSeo[p.key]?.description || `Keep the original ${p.name} export and a readable PDF copy for long-term reference.`,
    answer:p=>archiveSeo[p.key]?.answer || `Keep both the original ${p.format} and a readable PDF. The source export is your preservation copy; the PDF is the convenient version for reading, printing and sharing.`,
    seoTitle:p=>archiveSeo[p.key]?.seoTitle,
    faq:p=>archiveSeo[p.key]?.faq || null
  },
  {
    id:'privacy',
    title:p=>`Is It Safe to Convert ${p.name} Messages to PDF?`,
    slug:p=>`safe-${p.key}-to-pdf`,
    keyword:p=>`safe ${p.name.toLowerCase()} pdf converter`,
    answer:p=>`Prefer a workflow that explains what leaves the device. ChatToPaper parses supported ${p.name} files locally in the browser; chat contents are not uploaded to the ChatToPaper application server.`
  },
  {
    id:'troubleshooting',
    title:p=>`Why a ${p.name} Export Will Not Convert to PDF`,
    slug:p=>`${p.key}-export-wont-convert-pdf`,
    keyword:p=>`${p.name.toLowerCase()} export wont convert pdf`,
    answer:p=>`Start with the original export and confirm it is in the supported format: ${p.upload}. ${p.limitation} If the preview shows zero messages, create a fresh export before changing the file.`
  }
];

function buildGuide(p,intent){
  return {
    platform:p.key,
    platformName:p.name,
    hub:p.hub,
    slug:intent.slug(p),
    title:intent.title(p),
    keyword:intent.keyword(p),
    answer:intent.answer(p),
    description:intent.description ? intent.description(p) : intent.answer(p),
    seoTitle:intent.seoTitle ? intent.seoTitle(p) : null,
    faq:intent.faq ? intent.faq(p) : null,
    intent:intent.id,
    published:intent.id==='archive'?'2026-11-17':UPDATED,
    updated:intent.id==='archive'&&p.key==='instagram'?'2026-12-03':intent.id==='archive'&&p.key==='imessage'?'2026-11-30':intent.id==='archive'?'2026-11-17':UPDATED,
    format:p.format,
    upload:p.upload,
    export:p.export,
    media:p.media,
    limitation:p.limitation,
    core:p.core,
    official:p.official,
    hubTitle:p.hubTitle,
    hubDescription:p.hubDescription
  };
}

const guides=platforms.flatMap(p=>intents.map(i=>buildGuide(p,i)));

const telegramExportGuide=guides.find(g=>g.slug==='export-telegram-messages-for-pdf');
Object.assign(telegramExportGuide,{
  updated:'2026-12-07',
  description:'Find Telegram Desktop result.json, choose JSON instead of HTML, and keep referenced photos when exporting a single chat or several conversations for a PDF.',
  answer:'To export Telegram messages for a PDF, open the conversation in Telegram Desktop, choose its three-dot menu and Export chat history, then select machine-readable JSON. Select result.json in the converter for text, or a ZIP containing result.json and the exported photos for supported images. Check the preview before saving.',
  export:'For one conversation, use its three-dot menu in Telegram Desktop and choose Export chat history. For several conversations, use Settings → Advanced → Export Telegram data. Select JSON, choose only the chats and date range you need, and include photos if desired. Save the complete export folder separately. Telegram uses result.json for both an individual chat and a full JSON export.',
  media:'The JSON references exported media files by relative paths; it does not contain the photo pixels. Keep result.json together with its media folders and ZIP the export folder if you want supported photos included. Missing, ambiguous or oversized files may be left as placeholders; audio and video are not playable in the PDF.',
  limitation:'If the export contains messages.html or export_results.html instead of result.json, it is an HTML export. You can read it in a browser, but this converter does not currently parse Telegram HTML. Export again as JSON. The importer limits a JSON file to 20 MB, a ZIP to 300 MB and a selected conversation to 20,000 messages; for larger exports, choose a smaller date range in Telegram Desktop.',
  faq:[
    ['Where is result.json in a Telegram export?','Look in the folder saved by Telegram Desktop. Both individual-chat and full-account JSON exports use result.json. A full export can contain several chat objects; select the conversation you need in the preview.'],
    ['Should I export Telegram as JSON or HTML?','Use JSON for this converter. An HTML export normally contains messages.html for one chat or export_results.html for a full export; those files are for viewing in a browser, not structured import.'],
    ['How do I include Telegram photos in a PDF?','Keep the original result.json and the referenced exported media folders together in a ZIP. Select that ZIP, review the photo matches and warnings, and check the resulting PDF. A bare JSON file does not include the actual image data.'],
    ['Why will my large Telegram export not open?','The current importer accepts JSON files up to 20 MB, ZIP files up to 300 MB and a selected conversation of up to 20,000 messages. Export just the needed chat or a shorter date range, and omit unnecessary media.'],
    ['Are my Telegram messages uploaded?','No. Supported chat files are parsed in your browser, not uploaded to the application server. Keep your original export private.'],
    ['Can this converter recover deleted Telegram messages?','No. The PDF reflects the supported data present in the export, not messages that are absent from it.']
  ]
});

const messengerDatesGuide=guides.find(g=>g.slug==='messenger-messages-pdf-dates-times');
Object.assign(messengerDatesGuide,{
  updated:'2026-12-08',
  description:'Save Messenger messages as PDF with sender names and dates. Understand UTC timestamps, date differences, and numbered JSON parts before printing.',
  answer:'Download Messenger messages as JSON from Meta, open the ZIP in the converter, and choose the conversation. The importer reads the exported timestamp_ms values and displays dates and times in UTC. Review the preview before filtering dates or downloading your PDF.',
  export:'Use Meta Accounts Center or Facebook Download Your Information, select Messages, and choose JSON. Keep the complete original ZIP, including numbered message_N.json files for the same conversation and any exported media. Select the thread in the preview rather than editing or combining JSON manually.',
  limitation:'Meta exports store absolute timestamps, not the original device time zone. For example, a fictional message sent on December 7 at 8:00 PM in New York (EST, UTC-5) appears as December 8 at 01:00 UTC. This is the same instant, not a missing or reordered message. Check both neighboring dates when filtering messages near midnight. The importer sorts supported numbered JSON parts in one conversation by the exported timestamps.',
  faq:[
    ['Why are my Messenger PDF times different from my phone?','The importer displays Meta timestamp_ms values in UTC rather than guessing your original device time zone. Compare the UTC time with the local offset that applied when the message was sent.'],
    ['Why does a message appear under the next date?','A message near midnight in one time zone can belong to a different calendar date in UTC. For example, December 7 at 8:00 PM EST is December 8 at 01:00 UTC. Review the neighboring UTC date before filtering your PDF.'],
    ['Do I need to merge message_1.json and message_2.json myself?','No. Keep the numbered files in their original conversation folder inside the ZIP. Supported parts of the same thread are grouped and sorted by the exported timestamp.'],
    ['Can I save just one Messenger conversation with dates?','Yes. Open the supported ZIP, select the conversation and review the sender names, dates and times before selecting a date range and downloading the PDF.'],
    ['Does a Messenger PDF prove when a message was actually sent?','The PDF presents the timestamps in your source export. It does not independently authenticate them or certify a legal record. Keep the original ZIP and note the time-zone convention separately.'],
    ['Are my Messenger messages uploaded?','No. Supported conversation files are processed locally in your browser rather than uploading message contents to the application server.']
  ]
});

const instagramPrintGuide=guides.find(g=>g.slug==='print-instagram-conversation');
Object.assign(instagramPrintGuide,{
  updated:'2026-12-08',
  title:'How to Print an Instagram DM Conversation Without Screenshots',
  description:'Print Instagram DMs from a JSON export as a readable PDF. Select one chat, check dates and photos, and review paper size and page scaling before printing.',
  answer:'Request Instagram messages in JSON format from Meta Accounts Center, open the downloaded ZIP, select the conversation and download a PDF. Open the saved PDF in your device’s PDF viewer and print it, rather than printing the Instagram inbox or taking screenshots of every message.',
  media:'For photos, keep the original ZIP with its referenced images. Preview the conversation and inspect the saved PDF before printing; a JSON file by itself does not contain the actual image data.',
  limitation:'An export contains only available message history. A PDF cannot restore missing, deleted or unsent messages. For example, if a fictional travel-planning thread has 300 messages across several months but you only need the booking discussion, select that thread and the relevant date range, then verify the first and last messages before printing.',
  faq:[
    ['How can I print an Instagram DM conversation without screenshots?','Download your Instagram message data as JSON in Meta Accounts Center, open the supported ZIP, choose the conversation and download a PDF. Open the PDF and use its print dialog.'],
    ['Can I print just one conversation or a few days?','Yes. Select the conversation and date range in the converter, then inspect the resulting PDF. A separate print page range can limit which PDF pages you send to the printer.'],
    ['Which print settings should I use for an Instagram chat PDF?','In your PDF viewer, choose the paper size loaded in your printer, such as A4 or US Letter. Check the print preview for clipped text or images. Use Fit if the edges are cut off, and print a test page before a long conversation.'],
    ['Can I print Instagram DMs with photos?','Supported photos can appear when the archive includes the files referenced by the message data. Check the PDF for missing images before printing.'],
    ['Does printing a conversation change my Instagram inbox?','No. A downloaded PDF is a separate copy of available exported messages and does not move, delete or change the conversation in Instagram.'],
    ['Are my Instagram messages uploaded to the converter?','No. Supported conversation files are processed locally in your browser. Keep the original ZIP and the resulting PDF private.']
  ]
});

const messengerPrintGuide=guides.find(g=>g.slug==='print-messenger-conversation');
Object.assign(messengerPrintGuide,{
  updated:'2026-12-10',
  title:'How to Print a Facebook Messenger Conversation Without Screenshots',
  description:'Print one Facebook Messenger chat from a JSON export. Keep numbered message files together, check dates and photos, and print the downloaded PDF.',
  answer:'Request Messages in JSON format from Meta Accounts Center, keep the original ZIP, and select one conversation in the converter. Review sender names and dates, download the PDF, then open it in a PDF viewer and choose Print. You do not need to screenshot or print the live Messenger inbox.',
  limitation:'Keep numbered message JSON parts in the same conversation folder. The importer groups supported parts and shows exported timestamps in UTC. For a fictional example, if a conversation has messages on December 7 and 8, including a late-evening message in New York that appears on December 8 in UTC, check both dates in the preview before choosing a date range. The PDF is a copy of available export data, not a recovery tool or an authenticated record.',
  faq:[
    ['How do I print a Facebook Messenger conversation without screenshots?','Download Messages in JSON format from Meta Accounts Center, open the supported ZIP, select one thread, review the preview and download the PDF. Open the downloaded PDF in a PDF viewer and use its Print command.'],
    ['Can I print only part of a long Messenger conversation?','Yes. Choose the conversation and desired date range before generating the PDF. If you want only a few pages of the saved file, use the PDF viewer’s print page-range setting instead. Check the first and last messages before printing.'],
    ['Do I need to combine numbered Messenger JSON files?','No. Keep message_1.json, message_2.json and any other supported parts in their original conversation folder inside the ZIP so they can be grouped.'],
    ['What if Messenger dates in the PDF look different from my phone?','The importer displays exported Meta timestamps in UTC. Check the local offset and neighboring dates before filtering, especially for messages sent around midnight.'],
    ['How do I avoid cutting off messages or photos on paper?','Open the PDF print preview, select the paper size your printer uses, and choose Fit if content is clipped. Print one test page before printing the whole thread. Supported photos must be present in the original export.'],
    ['Are my Messenger messages uploaded or changed when I print them?','No. Supported files are processed locally in your browser, and printing the downloaded PDF does not change your Messenger inbox. Keep your original export and PDF private.']
  ]
});

const telegramPrintGuide=guides.find(g=>g.slug==='print-telegram-conversation');
Object.assign(telegramPrintGuide,{
  updated:'2026-12-11',
  title:'How to Print a Telegram Conversation Without Screenshots',
  description:'Print a Telegram chat from a Desktop JSON export. Keep photos with result.json, select the conversation and dates, then print the downloaded PDF.',
  answer:'In Telegram Desktop, open the conversation, choose Export chat history from its three-dot menu, and select JSON. Open result.json or a ZIP containing it and the exported photos in the converter. Select the conversation and dates, download the PDF, then print it from a PDF viewer instead of taking screenshots.',
  export:'Export an individual chat from its three-dot menu in Telegram Desktop, or use Settings → Advanced → Export Telegram data for multiple conversations. Select JSON, not HTML. Keep the original export folder and use a ZIP containing result.json and its media folders if you want photos.',
  limitation:'A PDF is limited to available messages in the export. For a fictional trip-planning chat with months of messages, select only the travel dates in the converter, verify the first and last messages, then choose A4 or US Letter under Finishing touches before downloading. Print a test page before printing the whole file.',
  faq:[
    ['How can I print a Telegram chat without screenshots?','Export the conversation as JSON in Telegram Desktop, open the supported export in the converter, review the preview, download a PDF and open it in a PDF viewer to print.'],
    ['Can I print a Telegram export that contains messages.html?','HTML is useful for viewing or printing directly from your browser, but this converter requires Telegram JSON. Export the chat again as JSON to create its formatted PDF.'],
    ['How do I print Telegram messages with photos?','Include photos when exporting and keep result.json with the referenced image folders in a ZIP. Check the matched photos and warnings before printing. A JSON file alone does not contain the image pixels.'],
    ['Can I print a single Telegram conversation or only part of it?','Yes. Select the conversation from a supported multi-chat export and choose your dates before creating the PDF. To print only some pages of the saved PDF, use the PDF viewer’s page-range setting.'],
    ['How can I avoid clipped text or photos when printing?','Choose the paper size your printer uses in Finishing touches before generating the PDF. Check the PDF print preview, use Fit if content is clipped, and print one test page.'],
    ['Does printing a Telegram conversation change or restore its messages?','No. The PDF is a separate copy of supported exported data. It does not modify the chat, recover deleted content or independently authenticate messages.']
  ]
});


const imessageExportGuide=guides.find(g=>g.slug==='export-imessage-messages-for-pdf');
Object.assign(imessageExportGuide,{
  updated:'2026-12-14',
  title:'How to Export iMessage Messages for PDF: Find chat.db on Mac',
  description:'Find your Apple Messages chat.db on a Mac, check whether iPhone-only export is possible, and save supported conversation text as a private PDF.',
  answer:'The converter needs a supported Apple Messages database copy, usually chat.db from a Mac or sms.db from an available backup. It cannot read your live iPhone inbox, screenshots or an entire iCloud backup directly. If you already have a compatible database, select it in your browser, choose the conversation, review the preview and save a free PDF.',
  export:'On your Mac, open Messages and check that the conversation and dates you need are available. If you use Messages in iCloud, syncing may take time and a local database may not contain every cloud-stored message. Quit Messages, then in Finder choose Go → Go to Folder (Shift-Command-G), enter ~/Library/Messages and copy chat.db to a private folder. Leave the original library untouched. If macOS denies access, do not change system protections just to use the converter. Select an existing supported database copy instead.',
  media:'The Apple Messages importer reads supported text, sender labels and timestamps, including some rich-text message bodies. It does not import Apple Messages photos, videos or other attachments. Keep the original library or backup separately and check the preview for skipped or missing messages.',
  limitation:'The converter reads one standalone SQLite database file under 300 MB and at most 20,000 readable messages in a selected conversation. It does not combine SQLite write-ahead log files with the database. If recent messages are missing, verify that the source copy is complete rather than assuming the PDF contains all your history. If you only need a readable printout and have a Mac, Messages also offers Command-P and the macOS Save as PDF option.',
  faq:[
    ['Can I export iMessages to PDF directly from my iPhone without a Mac?','Not directly with this converter unless you already have a supported Apple Messages database file available to select. For a short exchange, screenshots saved as a PDF are an alternative, but they are not a structured export of the conversation.'],
    ['Where is chat.db on my Mac?','In Finder choose Go → Go to Folder and enter ~/Library/Messages. Copy chat.db to a private folder and keep the original intact. Apple Messages history available locally can differ from the history stored in iCloud.'],
    ['Can I select an iCloud backup, screenshots or chat.db-wal?','No. The Apple Messages importer needs one supported SQLite database such as chat.db or sms.db. It cannot extract an entire iCloud backup, interpret screenshots or merge a separate write-ahead log.'],
    ['Why are some recent messages missing from my PDF?','The selected database may not include all synced messages, or some rich-text bodies may not decode. Compare the first and last messages with the original conversation and review the warnings before relying on the PDF.'],
    ['Can I include iMessage photos and attachments?','Not in the current Apple Messages importer. Preserve the original library or backup and attachments separately.'],
    ['Does the converter upload the Messages database?','No. The selected database is read locally in your browser. The resulting PDF is a separate copy of the supported data.']
  ]
});

const smsExportGuide=guides.find(g=>g.slug==='export-sms-messages-for-pdf');
Object.assign(smsExportGuide,{
  updated:'2026-12-14',
  title:'How to Export Android SMS Messages to PDF From an XML Backup',
  description:'Save Android text messages as PDF from an SMS Backup & Restore XML file. Check the file size, contact, UTC dates and MMS limitations before converting.',
  answer:'Create an SMS Backup & Restore-compatible XML backup on Android, select one XML file no larger than 100 MB in the converter, choose the contact thread, and review the messages before downloading a free PDF. For iPhone texts, use a supported Apple Messages database copy instead of Android XML.',
  export:'In an Android backup app that produces SMS Backup & Restore XML, choose messages and save a backup you can access in your file picker. Keep the original file unchanged. Select a single XML file, not a screenshot, a PDF or an entire device backup. If the XML is over 100 MB, use the backup app to create a smaller export when that option is available.',
  media:'The Android XML importer reads text from SMS records, not MMS records or embedded attachments. RCS messages are not guaranteed to be present as supported SMS records. Keep the original backup and compare the result with the conversation on your phone.',
  limitation:'Android SMS records are grouped by phone address. Sent messages are labelled You, and received messages use the exported contact name or number. Dates and times are displayed in UTC. For example, a fictional message sent at 8:00 PM EST on December 7 appears at 01:00 UTC on December 8. Check both dates before filtering. A PDF cannot restore messages to your phone.',
  faq:[
    ['Which Android SMS backup file can I convert to PDF?','Choose one SMS Backup & Restore-compatible XML file no larger than 100 MB. A supported backup contains SMS records with message text, addresses and timestamps.'],
    ['Can I export just one contact from an SMS backup?','Yes. If the file contains multiple phone addresses, choose the relevant conversation in the converter, then review the first and last messages before creating the PDF.'],
    ['Why does the PDF show a phone number instead of a name?','The importer uses the contact name stored in the XML when available. Otherwise it uses the phone address. Sent messages are labelled You.'],
    ['Why are my SMS dates or times different from the phone?','The XML timestamps are displayed in UTC. Check your local time offset, especially near midnight, before selecting a date range.'],
    ['Will my MMS photos or RCS chat history be included?','The current Android XML reader imports SMS text records only, not MMS records or attachments. RCS content is not guaranteed. Verify the original backup and the PDF separately.'],
    ['Can I convert iPhone text messages using the same XML method?','The Apple Messages workflow requires a supported chat.db or sms.db database copy, not an Android XML backup. Neither method accesses a live phone inbox directly.']
  ]
});


const telegramDatesGuide=guides.find(g=>g.slug==='telegram-messages-pdf-dates-times');
Object.assign(telegramDatesGuide,{
  updated:'2026-12-18',
  description:'Save Telegram messages to PDF with dates, times and sender names. Check exported local dates, UTC fallback, date filters and missing timestamps before printing.',
  answer:'Export your chat as JSON from Telegram Desktop, open result.json or a ZIP containing it, select the conversation and leave Show timestamps enabled. The importer uses the date and time written in the exported date field when readable; otherwise it can use the Unix timestamp in UTC. Check several known messages before saving.',
  export:'In Telegram Desktop, open one chat and choose Export chat history from its three-dot menu, or use Settings → Advanced → Export Telegram data for multiple chats. Choose JSON rather than HTML. Keep the original result.json unchanged, with any exported media folders if you need photos. Select the relevant thread and compare its earliest and latest messages with the preview.',
  limitation:'The importer reads the calendar date and hour/minute from a readable date field without converting it to your current device timezone. If that field is absent or unreadable, a usable date_unixtime value is displayed in UTC. For a fictional example, a date of 2026-12-17T20:30:00 is displayed as December 17 at 20:30, even if date_unixtime is 1797557400. With only that Unix timestamp, the expected display is December 18 at 01:30 UTC. These examples describe the source-field rules, not a verified real conversation. Check neighboring dates before using Choose your dates; undated entries can remain in the document because a date filter cannot safely place them. HTML exports are not supported for structured import.',
  faq:[
    ['How do I keep dates, times and sender names in a Telegram PDF?','Select a supported Telegram JSON export, choose the chat if prompted, keep Show timestamps enabled and review the preview before creating the PDF. Sender labels and calendar dates come from the supported export fields.'],
    ['Does a Telegram PDF use local time or UTC?','The importer prefers the readable date field and preserves its written calendar date and hour/minute. When that field cannot be read, it falls back to a usable date_unixtime value in UTC. It does not automatically translate either display to your current device timezone.'],
    ['Why is a message shown on a different day from my phone?','Compare the original exported date with the preview. A UTC fallback can move a late-evening local message into the next calendar day. Check both dates before narrowing your range, rather than changing the original JSON.'],
    ['Can I print only messages between two dates?','Yes. Use Choose your dates and verify the first and last dated messages. Entries without a usable date can remain visible because they cannot safely be assigned to a date range.'],
    ['Can I include photos and timestamps together?','Yes, when supported photo files referenced by result.json are included in the ZIP. Review the photo matches and date labels before downloading.'],
    ['Does the PDF recover or authenticate missing Telegram messages?','No. It presents supported data from the chosen export. Keep the original JSON and media separately; the PDF cannot recover deleted messages or independently verify their authenticity.']
  ]
});


const messengerExportDiagnosticsGuide=guides.find(g=>g.slug==='messenger-export-wont-convert-pdf');
Object.assign(messengerExportDiagnosticsGuide,{
  updated:'2026-12-19',
  description:'Fix a Messenger export with missing chats, incomplete dates or unsupported JSON. Check secure storage, numbered message files and archive size before converting.',
  answer:'If a Messenger export will not convert, check whether the missing messages are actually in the downloaded archive. Request Messages in JSON format from Meta Accounts Center, and check Messenger secure storage separately if encrypted history is missing. Select one supported ZIP or JSON file, preserve its original folder structure, and compare the preview with the conversation before saving.',
  export:'For a regular account export, select the Facebook profile, Messages, the required date range and JSON in Meta Accounts Center. If the archive stops around the switch to end-to-end encryption, check the message storage settings under Privacy & safety in Facebook Messages on a computer. Meta explains that encrypted history is kept separately in secure storage when enabled. If a secure-storage download option is available, keep that download separately. Its file structure can differ from the regular account export, so compatibility is not guaranteed. Do not reset your PIN, delete the original chat or clear the app to troubleshoot a PDF.',
  official:'https://about.fb.com/news/2024/03/end-to-end-encryption-on-messenger-explained/',
  limitation:'Inspect the ZIP locally before retrying. The supported regular archive contains numbered JSON files such as messages/inbox/family_123/message_1.json and message_2.json, with messages and participants arrays. Archived and filtered thread folders are also recognized. Keep the numbered files inside their original thread folder; selecting one standalone JSON imports only that part. Use one ZIP under 300 MB or one supported JSON no larger than 20 MB. Individual message JSON entries above the importer limit are not read from a ZIP. If the original export omits recent history, the PDF cannot restore it. For example, if a fictional thread has 12 messages in part one and 8 distinct messages in part two, the intact supported archive should present 20 message records before date filtering, whereas opening only part one cannot include the other eight.',
  faq:[
    ['Why are messages missing after Messenger enabled encryption?','The regular account download may not contain all encrypted history. Check the secure storage and download options in Facebook Messages, preserve any available export separately, and verify its actual contents. Secure-storage export compatibility is not guaranteed.'],
    ['Why does the converter not find my Messenger chat in a ZIP?','Check that the archive contains supported numbered message JSON files inside the messages/inbox, archived_threads or filtered_threads conversation folders. HTML-only downloads and unfamiliar JSON structures may not import.'],
    ['Can I select message_1.json and message_2.json together?','Use the original supported ZIP to group parts of the same thread. A standalone JSON import reads only one file; do not select multiple JSON files or multiple ZIPs at once.'],
    ['How large can a Messenger export be?','Choose one ZIP under 300 MB or a supported standalone JSON no larger than 20 MB. Individual JSON entries over 20 MB are not read from a ZIP. If necessary, request a smaller date range from Meta.'],
    ['Why are some Messenger dates different from my phone?','Supported Meta message timestamps are displayed in UTC. Check the date offset around midnight and verify the first and last messages before using the date filter.'],
    ['Can this converter recover missing encrypted or deleted messages?','No. It reads supported data already present in the selected file, not your live account or encrypted backups. Keep the original exports and verify the preview before relying on the PDF.']
  ]
});

module.exports={UPDATED,platforms,intents,guides};
