/* Build ChatToPaper: converter + crawlable guide library. */
const fs = require('node:fs');
const path = require('node:path');
const root = __dirname;
const SITE = (process.env.SITE_URL || 'https://chattopaper.com').replace(/\/+$/, '');
const UPDATED = '2026-11-01';
const FREE_LAUNCH = process.env.FREE_LAUNCH !== 'false';
const INDEXNOW_KEY = '3a7f873b81f8e917ee92d1d32d7575be';
const read = file => fs.readFileSync(path.join(root, file), 'utf8');
const readResolved = spec => fs.readFileSync(require.resolve(spec, { paths: [root] }), 'utf8');
const data = (file, type) => `data:${type};base64,${fs.readFileSync(path.join(root, file)).toString('base64')}`;
const escapeHtml = value => String(value).replace(/[&<>"']/g, ch => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[ch]));
const escXml = escapeHtml;
const articles = require('./content/articles.cjs');
const renderPlatformSeo = require('./content/platform-seo-renderer.cjs');
const {guides: platformSeoGuides} = require('./content/platform-seo-guides.cjs');
const blogCss = read('src/blog.css');
const analytics = `<script>(function(){try{var k='chattopaper.attribution.v1';if(!sessionStorage.getItem(k)){var p=new URLSearchParams(location.search),r='';try{r=document.referrer?new URL(document.referrer).hostname.replace(/^www\\./,''):''}catch(e){}sessionStorage.setItem(k,JSON.stringify({referrerHost:r,utmSource:p.get('utm_source')||'',utmMedium:p.get('utm_medium')||'',utmCampaign:p.get('utm_campaign')||'',utmContent:p.get('utm_content')||'',utmTerm:p.get('utm_term')||'',landingPage:location.pathname}));}}catch(e){}})();window.va=window.va||function(){(window.vaq=window.vaq||[]).push(arguments)};window.si=window.si||function(){(window.siq=window.siq||[]).push(arguments)};</script><script defer src="/_vercel/insights/script.js"></script><script defer src="/_vercel/speed-insights/script.js"></script>`;
const favicon = `${SITE}/favicon.png`;

const out = (...p) => path.join(root, 'dist', ...p);
const write = (relative, body) => { const file=out(relative); fs.mkdirSync(path.dirname(file),{recursive:true}); fs.writeFileSync(file,body); };

// Main converter build.
const image = data('assets/coast.svg', 'image/svg+xml');
let css = read('src/styles.css');
let html = read('src/index.html');
const pdfLib = readResolved('pdf-lib/dist/pdf-lib.min.js');
const zipLib = readResolved('pako/dist/pako_inflate.min.js');
if (pdfLib.length < 300000 || !pdfLib.includes('PDFDocument')) throw new Error('pdf-lib dependency is missing or incomplete; refusing to publish a broken converter.');
if (zipLib.length < 15000 || !zipLib.includes('Inflate')) throw new Error('pako ZIP dependency is missing or incomplete; refusing to publish a broken converter.');
const scripts = {
  '/*__ZIP_LIB__*/': zipLib,
  '/*__IMPORTER__*/': read('src/importer.js'),
  '/*__STRUCTURED_IMPORTER__*/': read('src/structured-importer.js'),
  '/*__APPLE_MESSAGES__*/': read('src/apple-messages.js'),
  '/*__SMS_IMPORTER__*/': read('src/sms-importer.js'),
  '/*__DOCUMENT__*/': read('src/document.js'),
  '/*__APP__*/': read('src/app.js'),
};
html = html.replace('/*__STYLES__*/', () => css);
for (const [token, body] of Object.entries(scripts)) html = html.replace(token, () => body.replace(/<\/script/gi, '<\\/script'));
html = html.replaceAll('__COAST_IMAGE__', image);
html = html.replaceAll('__FREE_LAUNCH__', FREE_LAUNCH ? 'true' : 'false');
const websiteHtml = html.replace('/*__PDF_LIB__*/','/* PDF engine loads on demand after the user creates a PDF. */');
const standaloneHtml = html.replace('/*__PDF_LIB__*/', () => pdfLib.replace(/<\/script/gi, '<\\/script'));
if (/\/\*__[A-Z_]+__\*\//.test(websiteHtml) || /\/\*__[A-Z_]+__\*\//.test(standaloneHtml)) throw new Error('Unresolved build marker');
fs.rmSync(out(), {recursive:true, force:true});
fs.mkdirSync(out(), {recursive:true});
write('index.html', websiteHtml);
write('ChatToPaper.html', standaloneHtml);
fs.mkdirSync(out('assets'),{recursive:true});
for (const asset of ['coast.svg','logo-icon-original-20261023.png','logo-wordmark-original-20261023.png']) fs.copyFileSync(path.join(root,'assets',asset),out('assets',asset));
fs.copyFileSync(path.join(root,'assets','logo-icon-original-20261023.png'),out('favicon.png'));
write('runtime/pdf-lib.min.js',pdfLib);

const nav = `<div class="topbar"><div class="wrap nav"><a class="brand brand-image" href="/" aria-label="ChatToPaper home"><img src="/assets/logo-wordmark-original-20261023.png" alt="ChatToPaper" width="2172" height="724" decoding="async" fetchpriority="low"></a><div class="navlinks"><a href="/whatsapp-to-pdf/">WhatsApp to PDF</a><a href="/blog/">Guides</a><a href="/about/">About</a><a href="/editorial-policy/">Editorial policy</a><a class="btn" href="/#converter">Create your PDF</a></div></div></div>`;
const footer = `<footer class="footer"><div class="wrap"><span><a class="footer-brand" href="/" aria-label="ChatToPaper home"><img src="/assets/logo-wordmark-original-20261023.png" alt="ChatToPaper" width="2172" height="724" loading="lazy" decoding="async"></a><br>Chats, beautifully on paper.</span><span><a href="/whatsapp-to-pdf/">WhatsApp to PDF</a> · <a href="/privacy/">Privacy</a> · <a href="/terms/">Terms</a> · <a href="/editorial-policy/">Editorial policy</a> · Independent tool, not affiliated with WhatsApp, Telegram, Instagram, Messenger, Meta or their owners.</span></div></footer>`;
const siteEntityJson = `<script type="application/ld+json">${JSON.stringify({
  '@context':'https://schema.org',
  '@graph':[
    {'@type':'Organization','@id':`${SITE}/#org`,name:'ChatToPaper',alternateName:'Chat to Paper',url:`${SITE}/`,logo:`${SITE}/favicon.png`,sameAs:['https://github.com/jeffreyjk1991/chattopaper'],description:'ChatToPaper is an independent browser-based chat-to-PDF converter for WhatsApp, Telegram, Instagram, Messenger, iMessage and SMS exports.'},
    {'@type':'WebSite','@id':`${SITE}/#website`,name:'ChatToPaper',alternateName:'Chat to Paper',url:`${SITE}/`,publisher:{'@id':`${SITE}/#org`},inLanguage:'en-US'},
    {'@type':'WebApplication','@id':`${SITE}/#app`,name:'ChatToPaper',url:`${SITE}/`,applicationCategory:'UtilitiesApplication',applicationSubCategory:'Chat to PDF converter',operatingSystem:'Any modern web browser',isAccessibleForFree:true,description:'Free browser-based chat-to-PDF converter for supported WhatsApp TXT/ZIP, Telegram JSON, Instagram message JSON, Messenger message JSON, Apple Messages chat.db/sms.db and SMS XML exports with sender names, timestamps and supported photos.',provider:{'@id':`${SITE}/#org`},offers:{'@type':'Offer',price:'0',priceCurrency:'USD'}}
  ]
}).replace(/</g,'\\u003c')}</script>`;
function baseHead({title,description,canonical,type='website',jsonLd='',robots='index,follow,max-image-preview:large,max-snippet:-1,max-video-preview:-1'}){
  return `<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="theme-color" content="#f6f5ef"><meta name="referrer" content="strict-origin-when-cross-origin"><meta name="robots" content="${robots}"><meta name="description" content="${escapeHtml(description)}"><link rel="canonical" href="${canonical}"><link rel="alternate" type="application/rss+xml" title="ChatToPaper Blog" href="${SITE}/feed.xml"><meta property="og:type" content="${type}"><meta property="og:site_name" content="ChatToPaper"><meta property="og:title" content="${escapeHtml(title)}"><meta property="og:description" content="${escapeHtml(description)}"><meta property="og:url" content="${canonical}"><meta name="twitter:card" content="summary"><meta property="og:image" content="${SITE}/assets/logo-wordmark-original-20261023.png"><meta property="og:image:alt" content="ChatToPaper logo"><link rel="icon" href="${favicon}" type="image/png" sizes="1254x1254"><link rel="apple-touch-icon" href="${favicon}"><title>${escapeHtml(title)}</title><style>${blogCss}</style>${siteEntityJson}${jsonLd}`;
}
function layout({title,description,canonical,main,type='website',jsonLd='',robots}){
  return `<!doctype html><html lang="en"><head>${baseHead({title,description,canonical,type,jsonLd,robots})}</head><body>${nav}${main}${footer}${analytics}</body></html>`;
}
function slugifyCategory(cat){return cat.toLowerCase().replace(/&/g,'and').replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'');}
function relatedFor(article){
  const same=articles.filter(a=>a.category===article.category&&a.slug!==article.slug);
  const other=articles.filter(a=>a.category!==article.category&&a.slug!==article.slug);
  const core=articles.filter(a=>a.sections && a.slug!==article.slug);
  return [...new Map([...core.filter(a=>a.category===article.category),...same.slice(0,2),...core,...other].map(a=>[a.slug,a])).values()].slice(0,4);
}
function stepsFor(a){
  const byCategory={
    'iPhone':['Open the WhatsApp conversation you want to preserve.','Use Export Chat and choose whether photos should be included.','Save the TXT/ZIP somewhere accessible from a full browser.','Import the export into ChatToPaper and confirm dates, messages and photo count.','Preview the pages, then create the PDF when the result looks right.'],
    'Android':['Open the conversation in WhatsApp on Android.','Choose More options → More → Export chat.','Choose Include media when the final document needs photos.','Open the export in ChatToPaper and review the parsed date range and media matches.','Preview the printable pages before creating the PDF.'],
    'Photos & media':['Export the chat with media rather than text only.','Keep the transcript and image files together; do not rename them first.','Import the ZIP or TXT plus photos as one conversation.','Compare the matched-photo count and inspect any missing-media warnings.','Review several photo-heavy pages before creating the final PDF.'],
    'Printing & formatting':['Import the exported conversation and choose the dates you actually need.','Pick A4 or US Letter to match the printer or print service.','Choose chat bubbles for a keepsake or transcript style for density.','Inspect page count, text size, photo scale and page breaks.','Print one or two test pages before committing to a long physical copy.'],
    'Troubleshooting':['Start from the original WhatsApp export rather than a modified copy.','Check whether the source is a readable TXT or a complete ZIP.','Confirm the converter reports messages and dates before adjusting formatting.','Resolve date or media warnings instead of ignoring them.','If the file is unusually large or damaged, create a fresh smaller export and try again.'],
    'Privacy & records':['Decide what portion of the conversation you truly need to preserve or share.','Keep the original export unchanged when provenance may matter.','Prefer local processing for sensitive conversations and review the service privacy statement.','Preview names, photos, dates and any sensitive details before creating the PDF.','Store and share the finished file according to the sensitivity of its contents.'],
    'Use cases':['Choose the specific period or event that gives the conversation meaning.','Export with media if the surrounding photos are part of the story.','Use a title and layout appropriate to the purpose: keepsake, record or gift.','Preview the full document and remove unnecessary scope with date filters.','Keep the original export in addition to the polished PDF.'],
    'Comparisons & decisions':['Start with your primary goal: printing, archiving, editing, evidence review or gifting.','Compare privacy, photo support, readability, cost and file portability.','Test the workflow on a small export before committing a large conversation.','Prefer tools that show a preview and clear warnings before download.','Keep the original WhatsApp export regardless of the final format you choose.'],
    'Business records':['Identify the WhatsApp conversation that contains the order, quote, approval, supplier discussion or job instruction you need to preserve.','Export that conversation and keep the original TXT/ZIP unchanged.','Convert the relevant date range to PDF with names, timestamps and supporting photos visible.','Review the PDF against the related invoice, quote, work order, receipt or project file.','Store the PDF as supporting documentation alongside your formal business records.'],
    'Search questions':['Export one conversation from WhatsApp using the built-in export feature.','Include media if photos need to appear in the finished document.','Open the exported TXT or ZIP in a compatible browser-based converter.','Check dates, sender names, message count and media warnings in the preview.','Create the PDF and keep the original export as a separate source copy.'],
    'Convert & save':['Export the WhatsApp conversation you want to keep.','Choose Include Media if the photos are important to the final document.','Import the TXT/ZIP into ChatToPaper without renaming the media files.','Set the date range and confirm the preview matches the conversation.','Create the PDF and keep the source export separately for future use.']
  };
  return byCategory[a.category] || byCategory['Convert & save'];
}
function categoryAdvice(a){
  const advice={
    'Convert & save':`The export is the source; the PDF is the presentation layer. That distinction matters. A polished PDF can be easier to read and print, but it should not replace the original TXT/ZIP when you want a faithful archive. ChatToPaper uses the export to reconstruct a readable document and keeps the original message order rather than trying to recreate the WhatsApp app interface pixel for pixel.`,
    'iPhone':`On iPhone, the main friction is usually the share sheet: users export correctly but then lose track of where the ZIP or TXT was saved. Save it to Files or another location you can find again, then open ChatToPaper in Safari or another full browser. An embedded attachment preview may block the file picker even when the website itself is working.`,
    'Android':`Android exports are straightforward, but the exact share destination can change how the files are packaged. The important pieces are the conversation TXT and, when selected, the media files. Keep them together until conversion so attachment filenames can still be matched to the transcript.`,
    'Photos & media':`Media matching is where many chat converters fail. A responsible tool should not guess. If the transcript references an image that is missing, duplicated, unsupported or unreadable, the document should say so and preserve a placeholder. That makes the preview honest and prevents a polished-looking PDF from hiding missing context.`,
    'Printing & formatting':`Good print formatting is a tradeoff between density and comfort. Bigger text and larger photos look better but use more pages. A transcript layout is efficient; chat bubbles feel more personal. There is no universally “best” format, which is why previewing the actual page breaks is more valuable than a generic promise about beautiful output.`,
    'Troubleshooting':`When a conversion fails, avoid repeatedly modifying the same archive. A fresh export removes many unknowns. Good parsers also fail loudly on damaged ZIPs, unreadable text, conflicting date formats and ambiguous duplicate filenames rather than silently producing a misleading document.`,
    'Privacy & records':`A conversation can contain information about people who never chose to publish it. Limit the scope you process and share. ChatToPaper is designed so the selected chat files stay in your browser; Vercel analytics measures site usage and Stripe handles checkout separately, without receiving the contents of the chat files you select.`,
    'Business records':`Many small businesses use WhatsApp for customer orders, quote approvals, supplier discussions, scheduling, delivery instructions and job changes. A readable PDF can make those conversations easier to store with the related order, invoice, estimate, work order, purchase record or project file. Treat the PDF as supporting documentation: it does not replace bookkeeping, tax records, signed contracts or whatever formal records your business is required to keep.`,
    'Use cases':`The best keepsakes and records are usually edited by scope, not by rewriting the messages. Pick the relevant dates, keep the original wording, and let the layout do the presentation work. This preserves context while avoiding a hundred-page document full of routine messages that distract from the reason you saved it.`,
    'Comparisons & decisions':`Compare tools on the outcome that matters, not just the headline price. For a one-off chat, preview quality, media accuracy, local processing and clear missing-file warnings can matter more than a long feature list. For recurring business workflows, automation and account-level controls may matter more.`,
    'Search questions':`The short answer is often yes, but the details depend on what WhatsApp actually exported. A converter can format what is present; it cannot recover deleted messages, bypass Advanced Chat Privacy, or invent omitted photos. That boundary is useful when you evaluate any service making stronger claims.`
  };
  return advice[a.category] || advice['Convert & save'];
}
function pitfallsFor(a){
  return [
    'Exporting without media and expecting the converter to recover photos later.',
    'Renaming image files before conversion, which can break attachment matching.',
    'Assuming an ambiguous date such as 04/05 was interpreted in the intended regional order.',
    'Skipping the preview and discovering missing media only after printing.',
    a.category==='Privacy & records' ? 'Treating a formatted PDF as authenticated or legally certified evidence.' : 'Using screenshots for a long chat when a structured export would be easier to review.'
  ];
}
function officialSourceFor(a){return a.slug==='whatsapp-advanced-chat-privacy-export'?'https://faq.whatsapp.com/715385484388016/':'https://faq.whatsapp.com/1180414079177245/';}
function sourceNote(a){
  const advanced=a.slug==='whatsapp-advanced-chat-privacy-export';
  const url=officialSourceFor(a);
  return advanced
    ? `<p class="source"><strong>Official reference:</strong> WhatsApp explains that Advanced Chat Privacy can prevent chat exporting. <a href="${url}" rel="noopener">Read WhatsApp’s Advanced Chat Privacy help</a>.</p>`
    : `<p class="source"><strong>Official reference:</strong> WhatsApp’s export guidance describes Export chat and the choice to export with or without media. <a href="${url}" rel="noopener">Read WhatsApp’s export help</a>.</p>`;
}
function articleHtml(a){
  const canonical=`${SITE}/blog/${a.slug}/`;
  const rel=relatedFor(a);
  const sectionId = i => `section-${i+1}`;
  const detailedBody = a.sections ? `<nav class="article-toc" aria-label="On this page"><strong>On this page</strong><ul>${a.sections.map(([title],i)=>`<li><a href="#${sectionId(i)}">${escapeHtml(title)}</a></li>`).join('')}<li><a href="#questions">Questions and answers</a></li></ul></nav>${a.sections.map(([title,body],i)=>`<section aria-labelledby="${sectionId(i)}"><h2 id="${sectionId(i)}">${escapeHtml(title)}</h2>${body}</section>`).join('')}<section aria-labelledby="questions"><h2 id="questions">Questions and answers</h2>${a.faq.map(([question,answer])=>`<h3>${escapeHtml(question)}</h3><p>${escapeHtml(answer)}</p>`).join('')}</section>` : null;
  const howToJson = a.slug==='convert-whatsapp-chat-to-pdf' ? `<script type="application/ld+json">${JSON.stringify({
    '@context':'https://schema.org',
    '@type':'HowTo',
    name:'How to convert a WhatsApp chat to PDF',
    description:'Export one WhatsApp conversation, open the TXT or ZIP in ChatToPaper, verify dates and media, customize the PDF, preview it, and download the finished file.',
    totalTime:'PT5M',
    tool:[{'@type':'HowToTool',name:'WhatsApp Export Chat'},{'@type':'HowToTool',name:'ChatToPaper'}],
    supply:[{'@type':'HowToSupply',name:'Exported WhatsApp TXT or ZIP'}],
    step:[
      {'@type':'HowToStep',position:1,name:'Export the WhatsApp conversation',text:'Use WhatsApp Export Chat and include media when photos are needed.'},
      {'@type':'HowToStep',position:2,name:'Open the export in ChatToPaper',text:'Select the exported ZIP, or the TXT and exported photos together.'},
      {'@type':'HowToStep',position:3,name:'Verify dates and media',text:'Check message dates, participant names, matched photos and any missing-media warnings.'},
      {'@type':'HowToStep',position:4,name:'Customize the PDF',text:'Choose date range, page size, layout, timestamps and photo settings.'},
      {'@type':'HowToStep',position:5,name:'Preview and save',text:'Review the printable preview, then create and download the PDF.'}
    ],
    url:canonical,
    image:`${SITE}/favicon.png`
  }).replace(/</g,'\\\\u003c')}</script>` : '';
  const jsonLd=`<script type="application/ld+json">${JSON.stringify({
    '@context':'https://schema.org','@type':'BlogPosting',headline:a.title,description:a.description,datePublished:a.published,dateModified:a.updated,
    mainEntityOfPage:canonical,inLanguage:'en-US',keywords:a.keyword,
    author:{'@type':'Organization','@id':`${SITE}/#org`,name:'ChatToPaper',url:`${SITE}/about/`},publisher:{'@type':'Organization','@id':`${SITE}/#org`,name:'ChatToPaper',url:SITE,logo:{'@type':'ImageObject',url:favicon}},
    isPartOf:{'@type':'Blog',name:'ChatToPaper Guides',url:`${SITE}/blog/`},citation:[officialSourceFor(a)],
    about:{'@type':'Thing',name:a.keyword},articleSection:a.category
  }).replace(/</g,'\\u003c')}</script><script type="application/ld+json">${JSON.stringify({'@context':'https://schema.org','@type':'BreadcrumbList',itemListElement:[
    {'@type':'ListItem',position:1,name:'Home',item:`${SITE}/`},{'@type':'ListItem',position:2,name:'Guides',item:`${SITE}/blog/`},{'@type':'ListItem',position:3,name:a.title,item:canonical}
  ]}).replace(/</g,'\\u003c')}</script>`;
  const steps=stepsFor(a).map(x=>`<li>${escapeHtml(x)}</li>`).join('');
  const pitfalls=pitfallsFor(a).map(x=>`<li>${escapeHtml(x)}</li>`).join('');
  const related=rel.map(r=>`<a href="/blog/${r.slug}/">${escapeHtml(r.title)}</a>`).join('');
  let main=`<main class="article"><div class="crumbs"><a href="/">Home</a> / <a href="/blog/">Guides</a> / <a href="/blog/category/${slugifyCategory(a.category)}/">${escapeHtml(a.category)}</a></div><div class="eyebrow">${escapeHtml(a.category)} · Updated <time datetime="${a.updated}">${new Date(a.updated+'T00:00:00Z').toLocaleDateString('en-US',{year:'numeric',month:'long',day:'numeric',timeZone:'UTC'})}</time></div><h1>${escapeHtml(a.title)}</h1><p class="meta">By <a href="/about/">ChatToPaper</a> · <a href="/editorial-policy/">How we review guides</a></p><p class="lede">${escapeHtml(a.description)}</p><div class="answerbox"><strong>Short answer</strong><p>${escapeHtml(a.answer)}</p></div><h2>What matters most</h2><p>${escapeHtml(categoryAdvice(a))}</p><p>For this specific question — <strong>${escapeHtml(a.keyword)}</strong> — the practical goal is not to make the export look exactly like the WhatsApp app. The goal is a document that is complete enough to understand, honest about anything missing, and predictable when printed or shared.</p><h2>A dependable workflow</h2><ol class="steps">${steps}</ol><h2>What to verify in the preview</h2><div class="trust"><div><strong>Messages</strong><p>Check that the conversation starts and ends where you expect and that multiline messages remain together.</p></div><div><strong>Dates & senders</strong><p>Confirm the date order, timestamp style and participant names before treating the PDF as a record.</p></div><div><strong>Photos</strong><p>Compare the matched-photo count with your expectation and investigate placeholders before download.</p></div></div><h2>Common mistakes to avoid</h2><ul>${pitfalls}</ul><h2>What the PDF can and cannot prove</h2><p>A formatted PDF is useful for reading, printing and sharing, but it is not a forensic export. ChatToPaper does not recover deleted messages, bypass WhatsApp restrictions, authenticate who sent a message, or certify a conversation as legal evidence. If authenticity or admissibility matters, preserve the original files and get advice appropriate to your situation.</p><div class="callout"><strong>Want to make the document now?</strong><p>ChatToPaper lets you import one WhatsApp export, choose a date range, preview the pages and create a printable PDF with supported photos. The selected chat files are processed locally in your browser.</p><a class="btn" href="/#converter">Create your WhatsApp PDF</a></div>${sourceNote(a)}<h2>Related guides</h2><div class="related">${related}</div><p class="source">This page is part of ChatToPaper’s focused guide library. We use AI-assisted drafting for structure and breadth, then check claims against the behavior of ChatToPaper and official product documentation. See our <a href="/editorial-policy/">editorial policy</a>.</p></main>`;
  if (detailedBody) main = main.replace(/<h2>What matters most<\/h2>[\s\S]*?(?=<div class="callout">)/, detailedBody);
  const faqJson = a.faq ? `<script type="application/ld+json">${JSON.stringify({
    '@context':'https://schema.org','@type':'FAQPage',
    mainEntity:a.faq.map(([question,answer])=>({'@type':'Question',name:question,acceptedAnswer:{'@type':'Answer',text:answer}}))
  }).replace(/</g,'\\u003c')}</script>` : '';
  return layout({title:a.seoTitle || `${a.title} | ChatToPaper`,description:a.description,canonical,main,type:'article',jsonLd:jsonLd+howToJson+faqJson});
}

const platformGuides=[
  {
    slug:'telegram-chat-to-pdf',
    title:'How to Export a Telegram Chat to PDF',
    description:'Export a Telegram conversation as JSON, open it privately in ChatToPaper, choose the chat if needed, preview names and dates, and download a clean PDF.',
    keyword:'telegram chat to pdf',
    body:`<main class="article"><div class="crumbs"><a href="/">Home</a> / <a href="/blog/">Guides</a> / Telegram to PDF</div><div class="eyebrow">TELEGRAM → PDF</div><h1>How to export a Telegram chat to PDF</h1><p class="lede">Use Telegram Desktop to export chat history as JSON, then open that export in ChatToPaper. The conversion happens in your browser and the resulting PDF can keep message order, sender names, timestamps and supported photos.</p><h2>1. Export from Telegram Desktop</h2><p>Open Telegram Desktop and use its export feature. Choose JSON rather than HTML when you want to use ChatToPaper. You can export an individual chat or a larger Telegram data export.</p><h2>2. Upload the JSON or ZIP</h2><p>Choose the exported <strong>result.json</strong> or the ZIP containing it. If the export contains several conversations, ChatToPaper shows a conversation picker after upload so the homepage stays simple.</p><h2>3. Check and download</h2><p>Review participant names, dates, photo matches and the page preview. Adjust the date range or layout if needed, then download the PDF.</p><div class="callout"><strong>Private conversion</strong><p>ChatToPaper reads the selected Telegram export locally in your browser; the chat content is not uploaded to the ChatToPaper application server.</p><a class="btn" href="/#converter">Convert Telegram chat to PDF</a></div><h2>Questions</h2><h3>Which Telegram export format should I use?</h3><p>Choose JSON. HTML exports are designed for viewing in a browser and are not the structured input ChatToPaper currently parses.</p><h3>Can it handle a full Telegram export with several chats?</h3><p>Yes. When supported conversations are found, ChatToPaper lets you choose the thread after the upload.</p></main>`
  },
  {
    slug:'instagram-dm-to-pdf',
    title:'How to Export Instagram DMs to PDF',
    description:'Download Instagram message data as JSON, choose the conversation in ChatToPaper, preserve supported photos and timestamps, and save the DM thread as PDF.',
    keyword:'instagram dm to pdf',
    body:`<main class="article"><div class="crumbs"><a href="/">Home</a> / <a href="/blog/">Guides</a> / Instagram DMs to PDF</div><div class="eyebrow">INSTAGRAM → PDF</div><h1>How to export Instagram DMs to PDF</h1><p class="lede">Download your Instagram information in JSON format, then upload the message archive to ChatToPaper. If the archive contains many threads, choose the conversation you want after upload.</p><h2>1. Download your Instagram information</h2><p>In Meta Accounts Center, use <strong>Download your information</strong>, select Instagram messages, and choose JSON when the format option is available. Keep the downloaded ZIP unchanged so media paths remain intact.</p><h2>2. Upload the ZIP</h2><p>ChatToPaper looks for supported message JSON files inside the archive. When multiple conversations are present, it displays a conversation selector after the file is read.</p><h2>3. Preview the DM thread</h2><p>Check sender names, dates, message order and any supported photos. Then choose the PDF layout and download the document.</p><div class="callout"><strong>No DM upload to ChatToPaper</strong><p>The selected archive is parsed locally in your browser. Only anonymous site/conversion analytics are sent to the application backend, not the messages themselves.</p><a class="btn" href="/#converter">Convert Instagram DMs to PDF</a></div><h2>Questions</h2><h3>Should I choose HTML or JSON?</h3><p>Choose JSON for ChatToPaper. JSON preserves the structured message data that the converter uses.</p><h3>Can exported Instagram photos appear in the PDF?</h3><p>Supported image files can be matched when they are present in the downloaded archive and referenced by the message data.</p></main>`
  },
  {
    slug:'messenger-chat-to-pdf',
    title:'How to Export a Facebook Messenger Chat to PDF',
    description:'Download Messenger message history as JSON, select the thread in ChatToPaper, preview dates and supported photos, and save the conversation as a printable PDF.',
    keyword:'messenger chat to pdf',
    body:`<main class="article"><div class="crumbs"><a href="/">Home</a> / <a href="/blog/">Guides</a> / Messenger to PDF</div><div class="eyebrow">MESSENGER → PDF</div><h1>How to export a Messenger conversation to PDF</h1><p class="lede">Use Meta’s download-your-information tools to obtain Messenger messages as JSON, then open the archive in ChatToPaper and choose the conversation you want to preserve.</p><h2>1. Download Messenger messages</h2><p>Use Meta Accounts Center or Facebook’s information download tools, select message data, and choose JSON. A ZIP may contain many conversation folders and several JSON parts for long threads.</p><h2>2. Choose the conversation</h2><p>Upload the ZIP. ChatToPaper groups supported message parts by conversation and asks you to choose a thread only when the archive contains more than one.</p><h2>3. Create the PDF</h2><p>Review sender names, exported timestamps and supported photos, then adjust the PDF and download it.</p><div class="callout"><strong>One upload box</strong><p>You do not need a separate Messenger converter page to use the tool. The homepage automatically detects supported exports.</p><a class="btn" href="/#converter">Convert Messenger chat to PDF</a></div><h2>Questions</h2><h3>Can long conversations use multiple message JSON files?</h3><p>Yes. ChatToPaper groups supported numbered message JSON parts from the same conversation before creating the preview.</p><h3>Does this certify the conversation as evidence?</h3><p>No. It creates a readable PDF from the exported data. Keep the original Meta archive when provenance or authenticity matters.</p></main>`
  },
  {
    slug:'imessage-to-pdf',
    title:'How to Export iMessage to PDF',
    description:'Turn an Apple Messages chat.db or sms.db conversation into a clean PDF locally in your browser, with sender names and timestamps.',
    keyword:'imessage to pdf',
    body:`<main class="article"><div class="crumbs"><a href="/">Home</a> / <a href="/blog/">Guides</a> / iMessage to PDF</div><div class="eyebrow">IMESSAGE → PDF</div><h1>How to export iMessage to PDF</h1><p class="lede">ChatToPaper can read the Apple Messages SQLite database used on a Mac and turn one conversation into a clean PDF without uploading the database to the ChatToPaper application server.</p><h2>1. Find the Apple Messages database</h2><p>On a Mac, Messages history is stored in the user Library under <strong>Messages/chat.db</strong>. Depending on the source or backup, the database may also be named <strong>sms.db</strong>. Copy the database file somewhere you can select in your browser.</p><h2>2. Upload chat.db or sms.db</h2><p>ChatToPaper reads the database locally, lists conversations when more than one is present, and lets you choose the thread you want. The original database is not modified.</p><h2>3. Preview and save</h2><p>Review the detected sender names, timestamps and messages, choose the PDF layout, and download the finished document.</p><div class="callout"><strong>Current limitation</strong><p>Text messages are supported. Apple Messages attachments are not imported from chat.db in this version, so keep the original Messages library or backup when attachments matter.</p><a class="btn" href="/#converter">Convert iMessage to PDF</a></div><h2>Questions</h2><h3>Does this upload my Messages database?</h3><p>No. The database is parsed locally in your browser.</p><h3>Can it read modern Apple messages stored in attributedBody?</h3><p>ChatToPaper includes local decoding for supported Apple rich-text message bodies, while warning when a body cannot be decoded reliably.</p></main>`
  },
  {
    slug:'sms-to-pdf',
    title:'How to Export Text Messages (SMS) to PDF',
    description:'Convert SMS text-message history to PDF from an Apple Messages database or an SMS Backup & Restore XML file, privately in your browser.',
    keyword:'sms to pdf text messages',
    body:`<main class="article"><div class="crumbs"><a href="/">Home</a> / <a href="/blog/">Guides</a> / SMS to PDF</div><div class="eyebrow">SMS → PDF</div><h1>How to export SMS text messages to PDF</h1><p class="lede">ChatToPaper supports two practical SMS sources: Apple Messages <strong>chat.db/sms.db</strong> databases and the common <strong>SMS Backup & Restore XML</strong> format used on Android.</p><h2>1. Create or locate the SMS backup</h2><p>For Android SMS, create an XML backup with an app that uses the SMS Backup & Restore XML format. For Apple Messages, use the local Messages database or an available backup copy.</p><h2>2. Upload the XML or database</h2><p>ChatToPaper detects the format locally. If the file contains conversations with several contacts, choose the thread after upload.</p><h2>3. Create the PDF</h2><p>Check message order, sender labels and timestamps, then preview and download the PDF.</p><div class="callout"><strong>Text-message focused</strong><p>SMS text is supported. MMS attachments are not imported from SMS XML in this version.</p><a class="btn" href="/#converter">Convert SMS to PDF</a></div><h2>Questions</h2><h3>Can I convert a whole SMS backup at once?</h3><p>ChatToPaper separates supported backups by conversation so you can choose the contact thread you actually want to print or archive.</p><h3>Are my SMS messages uploaded?</h3><p>No. Supported SMS files are parsed locally in your browser.</p></main>`
  }
];
for(const guide of platformGuides){
  const canonical=`${SITE}/blog/${guide.slug}/`;
  const jsonLd=`<script type="application/ld+json">${JSON.stringify({'@context':'https://schema.org','@type':'TechArticle',headline:guide.title,description:guide.description,datePublished:'2026-10-30',dateModified:'2026-10-30',mainEntityOfPage:canonical,inLanguage:'en-US',keywords:guide.keyword,author:{'@id':`${SITE}/#org`},publisher:{'@id':`${SITE}/#org`}}).replace(/</g,'\\u003c')}</script>`;
  write(`blog/${guide.slug}/index.html`,layout({title:`${guide.title} | ChatToPaper`,description:guide.description,canonical,jsonLd,main:guide.body,type:'article'}));
}

const renderedPlatformSeo=renderPlatformSeo({SITE,layout,write,escapeHtml,platformGuides});

const platformProductSlug={telegram:'telegram-to-pdf',instagram:'instagram-dm-to-pdf',messenger:'messenger-to-pdf',imessage:'imessage-to-pdf',sms:'sms-to-pdf'};
const platformSearchAnswers={
telegram:'Export a Telegram chat in JSON from Telegram Desktop, upload result.json or its ZIP to ChatToPaper, select the conversation, review timestamps and supported photos, and download your free PDF during launch.',
instagram:'Download Instagram messages as JSON from Meta Accounts Center, import the ZIP in ChatToPaper, select the DM thread, review dates and supported photos, and save a free PDF during launch.',
messenger:'Download Facebook Messenger messages in JSON format from Meta Accounts Center, import the archive in ChatToPaper, choose the conversation and save a free printable PDF.',
imessage:'Copy a supported Apple Messages chat.db or sms.db from a Mac, open it in ChatToPaper, choose the conversation and download a PDF containing the supported message text. Attachments are not currently imported.',
sms:'Export Android SMS using SMS Backup & Restore-compatible XML or copy an Apple Messages database, then open it in ChatToPaper to save the selected conversation as a free PDF.'
};
const platformQuestions={
telegram:[['Can I convert Telegram chats to PDF for free?','Yes. During the free launch, use Telegram Desktop JSON export to make a PDF in ChatToPaper without checkout.'],['Can Telegram photos appear in the PDF?','Supported exported photos can appear when the source contains their files and references.'],['Does ChatToPaper accept Telegram HTML?','No, choose the JSON export from Telegram Desktop.']],
instagram:[['Can I save Instagram DMs to PDF without screenshots?','Yes. Download your Instagram message archive as JSON from Meta Accounts Center and import it into ChatToPaper.'],['Will Instagram photos be included?','Supported exported photos can be included when referenced image files exist in your archive.'],['Can deleted or disappearing Instagram DMs be recovered?','No. Only data present in the source export can be converted.']],
messenger:[['Can I save a Messenger conversation to PDF for free?','Yes. Download Facebook Messenger messages in JSON format and import the archive into ChatToPaper during the free launch.'],['Can numbered Messenger message JSON files be combined?','Supported numbered JSON parts in the same thread are grouped chronologically.'],['Are my Messenger messages uploaded?','No. The message archive is processed locally in your browser.'],['Why are Messenger message times different in my PDF?','ChatToPaper displays exported Meta timestamps in UTC. Check the offset from your local time and neighboring dates before filtering or printing, especially around midnight.']],
imessage:[['Can I convert an iMessage conversation to PDF for free?','Yes. ChatToPaper supports a copied Apple Messages chat.db or sms.db database and offers PDF downloads free during launch.'],['Can I upload iPhone screenshots or iCloud backups?','Not as converter input. Use a supported Apple Messages database copy.'],['Are iMessage photos included?','Not currently. The database workflow imports supported message text and timestamps, not attachments.']],
sms:[['Can I print Android SMS messages without screenshots?','Yes. Import an SMS Backup & Restore-compatible XML file in ChatToPaper, select the thread, and create a PDF.'],['Can ChatToPaper convert iPhone SMS?','Yes, from a supported Apple Messages chat.db or sms.db copy.'],['Are MMS photos supported from SMS XML?','No. MMS attachments are not currently imported from SMS XML.']]
};
// Public synthetic Telegram export, validated by the structured importer test.
write('examples/telegram-pdf/result.json',read('content/examples/telegram-pdf-result.json'));
// Public synthetic SMS export, validated by the SMS importer test.
write('examples/sms-pdf/sms-backup.xml',read('content/examples/sms-pdf-backup.xml'));
// Fictional Meta export in the usual newest-first order, tested by the PDF importer.
write('examples/instagram-pdf/message_1.json',read('content/examples/instagram-pdf-message_1.json'));
const platformProductPages=renderedPlatformSeo.platforms.map(p=>{
  const slug=platformProductSlug[p.key], canonical=`${SITE}/${slug}/`;
  const productTitle={telegram:'Telegram to PDF Converter — Free & Private | ChatToPaper',instagram:'Instagram DMs to PDF Converter — Free & Private | ChatToPaper',messenger:'Messenger to PDF Converter — Free & Private | ChatToPaper',imessage:'iMessage to PDF Converter — Free & Private | ChatToPaper',sms:'SMS to PDF Converter — Free & Private | ChatToPaper'}[p.key];
  const searchName={telegram:'Telegram chat',instagram:'Instagram DMs',messenger:'Facebook Messenger chat',imessage:'iMessage conversation',sms:'SMS text messages'}[p.key];
  const questions=platformQuestions[p.key];
  const answer=platformSearchAnswers[p.key];
  const jsonLd=`<script type="application/ld+json">${JSON.stringify({'@context':'https://schema.org','@type':'WebApplication',name:`ChatToPaper ${p.name} to PDF Converter`,url:canonical,applicationCategory:'UtilitiesApplication',operatingSystem:'Any modern web browser',isAccessibleForFree:true,description:`Free browser-based ${p.name} to PDF converter using ${p.format}. Supported conversation data is processed locally in the browser.`,featureList:['Free during launch','Local browser processing','No account required','Sender information and timestamps','Date range and PDF preview'],offers:{'@type':'Offer',price:'0',priceCurrency:'USD'},provider:{'@id':`${SITE}/#org`}}).replace(/</g,'\\u003c')}</script>`+`<script type="application/ld+json">${JSON.stringify({'@context':'https://schema.org','@type':'FAQPage',mainEntity:questions.map(([name,answer])=>({'@type':'Question',name,acceptedAnswer:{'@type':'Answer',text:answer}}))}).replace(/</g,'\\u003c')}</script>`;
  const main=`<main class="article platform-product"><div class="eyebrow">FREE ${escapeHtml(p.name.toUpperCase())} → PDF CONVERTER</div><h1>Convert ${escapeHtml(searchName)} to PDF — free and private</h1><p class="lede">Use ChatToPaper to turn a supported ${escapeHtml(p.name)} export into a clean printable PDF with message order, sender information and exported timestamps. The conversation data is processed locally in your browser and no ChatToPaper account is required.</p><div class="answerbox"><strong>Quick answer: How to convert ${escapeHtml(searchName)} to PDF</strong><p>${escapeHtml(answer)}</p><p><strong>Supported input:</strong> ${escapeHtml(p.upload)}.</p><p><a class="btn" href="/#converter">Convert ${escapeHtml(p.name)} to PDF →</a></p></div><div class="trust"><div><strong>Free during launch</strong><p>Create and download the PDF without checkout during the current launch period.</p></div><div><strong>Local conversation processing</strong><p>Your supported message export is parsed in the browser rather than uploaded to the ChatToPaper application server.</p></div><div><strong>Built for the source format</strong><p>${escapeHtml(p.format)} is handled according to the structure ChatToPaper actually supports.</p></div></div><h2>What you get</h2><ul><li>Free PDF downloads during launch; no subscription or account required.</li><li>Messages processed locally in your browser.</li><li>Supported message order, sender names and timestamps.</li><li>Date-range filtering, PDF preview, and printable page layout.</li></ul><h2>How to convert ${escapeHtml(p.name)} to PDF</h2><ol class="steps"><li>${escapeHtml(p.export)}</li><li>Keep the original export intact and choose it on ChatToPaper.</li><li>If several conversations are found, choose the thread you want.</li><li>Review sender names, timestamps, message order and warnings.</li><li>Choose the date range and PDF layout, preview the pages, then download the PDF.</li></ol>${p.key==='telegram'?"<h2>Try a fictional Telegram export before using your own chat</h2><p><a href=\"/examples/telegram-pdf/result.json\" download=\"result.json\">Download the sample result.json</a>. This small, entirely fictional conversation contains no real messages or media. Open the free converter, select the file and keep all dates in the preview.</p><p>Expected source data: three text messages, two senders (Alex and Sam), December 4–5, 2026. The second message should read “Yes, 10 am works.” at 09:20 on December 4. The example includes a Telegram formatted-text array; the importer reads its text without requiring the original formatting to appear in the PDF. No photos are expected. Review the preview, then download your own sample PDF.</p><p>For your real export, choose JSON rather than HTML and preserve the original ZIP if it contains media. See <a href=\"/blog/telegram-messages-pdf-dates-times/\">how exported Telegram dates and times are handled</a>.</p>":''}${p.key==='sms'?"<h2>Try a fictional Android SMS backup before using your own messages</h2><p><a href=\"/examples/sms-pdf/sms-backup.xml\" download=\"sms-backup.xml\">Download the sample SMS XML</a>. This small fictional backup contains three text messages in one conversation and no real contact details. Open the free converter, choose the XML file and keep all dates.</p><p>Expected result: Alex and You, December 4–5, 2026. The second message reads “Yes, 10 am works.” at 09:20 UTC on December 4. Android SMS backup dates are interpreted as UTC; the displayed clock time may differ from your phone’s local time. No photos are expected because MMS attachments are not imported. Review the preview before downloading your sample PDF.</p><p>For a real backup with several conversations, select the desired thread. Choose an XML backup smaller than 100 MB and keep the original file separately.</p>":''}${p.key==='instagram'?'<h2>Try a fictional Instagram export before using your own DMs</h2><p><a href="/examples/instagram-pdf/message_1.json" download="message_1.json">Download the sample message_1.json</a>. This fictional text-only file contains three messages between Alex and Sam on December 4–5, 2026. Open the free converter, select the JSON and keep all dates to preview the complete sample. No photos are expected. The exported times are shown in UTC.</p><p>For your own long conversation, keep the original JSON ZIP intact so numbered message files in the same thread and referenced photos can be found. A single JSON file contains only that part. If you already have an HTML export, you can read or print it in a browser, but request JSON for this converter. Review the preview and download your sample PDF.</p>':''}${p.key==='messenger'?'<h2>Try a fictional Meta message export</h2><p><a href="/examples/instagram-pdf/message_1.json" download="message_1.json">Download a fictional message_1.json</a>. This sample was made for the Instagram guide but uses the same supported Meta message JSON structure as Messenger. Open the free converter, select the JSON and keep all dates. Expect three messages from Alex and Sam on December 4–5, 2026, with times displayed in UTC and no photos.</p><p>For your own Messenger conversation, keep numbered message files and referenced photos together in the original export ZIP. See <a href="/blog/messenger-export-wont-convert-pdf/">what to check when a Messenger export will not convert</a> and <a href="/blog/messenger-messages-pdf-dates-times/">how Messenger dates and times are displayed</a>.</p>':''}<h2>What happens to photos and attachments?</h2><p>${escapeHtml(p.media)}</p><h2>Important ${escapeHtml(p.name)} limitation</h2><p>${escapeHtml(p.limitation)}</p>${p.official ? `<p class="source"><strong>Official reference:</strong> <a href="${escapeHtml(p.official)}" rel="noopener noreferrer">Review ${escapeHtml(p.name)} export guidance</a>.</p>` : ""}<h2>Why use a PDF instead of screenshots?</h2><p>For a long conversation, screenshots are slow to capture, difficult to paginate and easy to overlap or skip. A generated PDF gives you consistent pages while keeping the original export as a separate source copy.</p><h2>Privacy and record accuracy</h2><p>ChatToPaper formats what is present in the supported export. It cannot recover deleted messages, invent missing attachments or authenticate who sent a message. Preserve the source export when completeness or provenance matters.</p><h2>Common ${escapeHtml(p.name)} to PDF questions</h2>${questions.map(([question,reply])=>`<h3>${escapeHtml(question)}</h3><p>${escapeHtml(reply)}</p>`).join("")}<div class="callout"><strong>Ready to create the document?</strong><p>Open the same converter used for WhatsApp and the other supported chat platforms. ChatToPaper detects the supported source format after you choose the file.</p><a class="btn" href="/#converter">Open the free converter</a></div><h2>More ${escapeHtml(p.name)} help</h2><div class="related"><a href="/blog/${p.core}/">Complete ${escapeHtml(p.name)} to PDF guide</a><a href="/blog/platform/${p.hub}/">All ${escapeHtml(p.name)} guides</a><a href="/blog/archive-${p.key}-conversation/">Archive ${escapeHtml(p.name)} messages</a></div></main>`;
  write(`${slug}/index.html`,layout({title:productTitle,description:`Convert ${searchName} to PDF free in your browser using ${p.upload}. No account; supported conversation data stays in the browser.`,canonical,jsonLd,main}));
  return {key:p.key,name:p.name,slug,canonical};
});

const whatsappFormatCanonical=`${SITE}/blog/whatsapp-chat-export-format/`;
const whatsappFormatJson=`<script type="application/ld+json">${JSON.stringify({'@context':'https://schema.org','@type':'TechArticle',headline:'WhatsApp Chat Export Format Explained: TXT, ZIP, Media & Dates',description:'A technical reference to WhatsApp TXT and ZIP exports: message headers, multiline text, attachment markers, Media omitted, date ambiguity and the exact patterns ChatToPaper supports.',datePublished:'2026-11-01',dateModified:'2026-12-03',mainEntityOfPage:whatsappFormatCanonical,inLanguage:'en-US',author:{'@id':`${SITE}/#org`},publisher:{'@id':`${SITE}/#org`},about:[{'@type':'Thing',name:'WhatsApp chat export format'},{'@type':'Thing',name:'WhatsApp TXT export'}]}).replace(/</g,'\\u003c')}</script>`;
const whatsappFormatMain=`<main class="article"><div class="crumbs"><a href="/">Home</a> / <a href="/blog/">Guides</a> / WhatsApp export format</div><div class="eyebrow">TECHNICAL REFERENCE · Updated December 3, 2026</div><h1>WhatsApp chat export format explained: TXT, ZIP, media & dates</h1><p class="lede">This reference documents the WhatsApp text patterns and ZIP contents that ChatToPaper’s current parser recognizes. It is based on the implementation used by the converter and its regression tests, not on guessing from a finished PDF.</p><div class="answerbox"><strong>Short version</strong><p>A WhatsApp export is usually a text transcript, optionally packaged with media. The transcript stores message headers and attachment references; the image bytes live in separate files. “Media omitted” is a placeholder, not hidden image data.</p></div><h2>Which WhatsApp export file should I open?</h2><p>On iPhone, look for <code>_chat.txt</code> inside the exported ZIP; on Android, look for the conversation TXT, often named after the contact or group. The exact filename and packaging can vary. The export is not a WhatsApp backup database.</p><div class="table-scroll"><table><thead><tr><th>What you have</th><th>What to do</th></tr></thead><tbody><tr><td>TXT transcript only</td><td>Open it in a text editor to read the messages or import it for a text-only PDF.</td></tr><tr><td>ZIP containing TXT and images</td><td>Keep the original ZIP intact if you want to match exported photos to messages.</td></tr><tr><td>Extracted TXT and media files</td><td>Select the transcript and its original media together; do not rename attachment files.</td></tr><tr><td>Encrypted backup or a Telegram JSON export</td><td>Do not rename it to TXT or ZIP to make it look like a WhatsApp export. For WhatsApp, use the in-app Export Chat function to obtain a supported transcript.</td></tr></tbody></table></div><p>See <a href="https://faq.whatsapp.com/1180414079177245/" rel="noopener">WhatsApp’s official export instructions</a> for the in-app export and media choice. The export may not contain every historical message or attachment; check the date range before treating it as a complete archive.</p><h2>Message header patterns ChatToPaper recognizes</h2><p>Exports vary by phone, locale and WhatsApp version. ChatToPaper currently recognizes both bracketed iPhone-style headers and Android-style headers, including optional seconds and 12- or 24-hour clocks.</p><pre><code>[14/06/2026, 9:41:00 AM] Emma: A message from an iPhone-style export
14/06/2026, 09:42 - Alex: A message from an Android-style export</code></pre><p>Lines without a new message header are kept with the preceding message, preserving paragraphs, lists and multiline text. Text before the first recognized message is preserved as an undated note instead of silently discarded.</p><h2>Sender names and message text</h2><p>ChatToPaper only treats a colon followed by a space as the sender delimiter after a recognized date/time header. A colon inside ordinary message text does not automatically create a new sender.</p><h2>Attachment markers and “Media omitted”</h2><p>The parser recognizes exported attachment references such as <code>&lt;attached: filename.jpg&gt;</code> and common “file attached” markers. It also recognizes omitted-media labels including media, image, photo, video, audio, sticker, document, GIF and contact-card variants.</p><div class="table-scroll"><table><thead><tr><th>Transcript content</th><th>Meaning</th><th>Converter behavior</th></tr></thead><tbody><tr><td><code>&lt;attached: IMG-0001.jpg&gt;</code></td><td>References a specific file</td><td>Match the image if present</td></tr><tr><td><code>IMG-0001.jpg (file attached)</code></td><td>Filename-based attachment form</td><td>Match by exported filename</td></tr><tr><td><code>&lt;Media omitted&gt;</code> / <code>image omitted</code></td><td>The actual attachment is absent</td><td>Keep a placeholder; do not invent it</td></tr></tbody></table></div><h2>Photo types currently supported by ChatToPaper</h2><p>For inline rendering, the current importer recognizes JPG/JPEG, PNG, WebP, GIF and AVIF image filenames. Browser support still determines whether a particular image can be decoded successfully.</p><h2>Why filenames should stay unchanged</h2><p>ChatToPaper matches an attachment reference to the basename of the exported media file. Matching is intentionally case-sensitive so two different files are not silently treated as the same photo. Renaming attachments before conversion can break their relationship to the transcript.</p><h2>Date ambiguity and timezones</h2><p>Exports can use day/month/year, month/day/year or year-first dates. A value such as 04/05 is ambiguous when there is no other date that reveals the order. ChatToPaper flags that ambiguity and asks the user to verify it rather than pretending to know.</p><p>The text export supplies a local-looking clock value but does not necessarily identify a timezone. ChatToPaper preserves that exported clock instead of shifting it.</p><h2>ChatToPaper’s current safety limits</h2><p>These are <strong>ChatToPaper limits, not WhatsApp limits</strong>. They protect browser memory and make malformed archives fail clearly.</p><div class="table-scroll"><table><thead><tr><th>Input</th><th>Current limit</th></tr></thead><tbody><tr><td>ZIP upload</td><td>300 MB</td></tr><tr><td>Loose files combined</td><td>100 MB</td></tr><tr><td>Expanded ZIP contents</td><td>250 MB</td></tr><tr><td>Single ZIP entry</td><td>40 MB</td></tr><tr><td>Conversation TXT</td><td>20 MB</td></tr><tr><td>ZIP entries</td><td>5,000</td></tr><tr><td>Recognized messages</td><td>20,000</td></tr></tbody></table></div><h2>ZIP integrity checks</h2><p>The importer checks ZIP directory structure, encryption flags, multipart archives, unsupported ZIP64 metadata, compression methods, expanded sizes and CRC checksums. A damaged archive is rejected instead of being partially interpreted as a complete conversation.</p><h2>Use a synthetic sample for testing</h2><p><a href="/examples/whatsapp-chat-export-sample.txt">Open the synthetic WhatsApp TXT sample</a> to see safe example headers, multiline text and an attachment reference. It contains no real conversation data.</p><div class="callout"><strong>Inspect your own export locally</strong><p>The free WhatsApp Export Checker uses the same parser logic to count messages, dates, photos and omitted-media warnings without uploading chat contents.</p><a class="btn" href="/tools/whatsapp-export-checker/">Check a WhatsApp export</a></div><h2>Related guides</h2><div class="related"><a href="/whatsapp-to-pdf/">WhatsApp to PDF converter</a><a href="/blog/whatsapp-export-media-omitted/">What “Media omitted” means</a><a href="/blog/whatsapp-photos-missing-from-pdf/">Fix missing photos</a><a href="/blog/convert-whatsapp-chat-to-pdf/">Complete conversion guide</a></div><p class="source"><strong>Method:</strong> This reference is checked against ChatToPaper’s current importer implementation and regression tests. WhatsApp can change export behavior, so the page is revised when the parser or supported source formats materially change.</p></main>`;
write('blog/whatsapp-chat-export-format/index.html',layout({title:'WhatsApp Chat Export Format Explained: TXT, ZIP, Media & Dates | ChatToPaper',description:'Technical reference for WhatsApp TXT and ZIP exports: message headers, multiline text, attachments, Media omitted, date formats, filenames and ChatToPaper parser limits.',canonical:whatsappFormatCanonical,type:'article',jsonLd:whatsappFormatJson,main:whatsappFormatMain}));
write('examples/whatsapp-chat-export-sample.txt',`[14/06/2026, 9:41:00 AM] Emma: This is a synthetic example message.
[14/06/2026, 9:42:00 AM] Emma: <attached: 00000003-PHOTO-2026-06-14-09-42-00.jpg>
A caption can continue on the next line.
14/06/2026, 09:43 - Alex: Android-style message headers can look like this.
14/06/2026, 09:44 - Alex: <Media omitted>
`);

// Blog index and category hubs.
const cats=[...new Set(articles.map(a=>a.category))];
const catNav=`<a href="/whatsapp-to-pdf/">WhatsApp</a>`+platformProductPages.map(p=>`<a href="/${p.slug}/">${escapeHtml(p.name)}</a>`).join('')+cats.map(c=>`<a href="/blog/category/${slugifyCategory(c)}/">${escapeHtml(c)}</a>`).join('');

const whatsappPlatformLinks=[
  {title:'WhatsApp → PDF converter',href:'/whatsapp-to-pdf/'},
  {title:'Complete WhatsApp → PDF guide',href:'/blog/convert-whatsapp-chat-to-pdf/'},
  {title:'WhatsApp export format reference',href:'/blog/whatsapp-chat-export-format/'},
  {title:'Export WhatsApp on iPhone',href:'/blog/export-whatsapp-chat-iphone/'},
  {title:'Export WhatsApp on Android',href:'/blog/export-whatsapp-chat-android/'},
  {title:'Print WhatsApp with photos',href:'/blog/print-whatsapp-chat-with-photos/'},
  {title:'Archive a WhatsApp conversation',href:'/blog/best-way-archive-whatsapp-conversation/'},
  {title:'Troubleshoot missing photos',href:'/blog/whatsapp-photos-missing-from-pdf/'}
];
const platformDirectoryItems=[
  {
    name:'WhatsApp',
    format:'TXT or ZIP export',
    href:'/blog/convert-whatsapp-chat-to-pdf/',
    description:'The deepest ChatToPaper guide collection, covering iPhone, Android, photos, formatting, records and export troubleshooting.',
    links:whatsappPlatformLinks
  },
  ...renderedPlatformSeo.platforms.map(p=>{
    const children=platformSeoGuides.filter(g=>g.platform===p.key);
    const core=platformGuides.find(g=>g.slug===p.core);
    const opportunityOrder={
      imessage:['archive','print','export','dates','troubleshooting'],
      instagram:['archive','export','print','dates','troubleshooting'],
      sms:['archive','print','export','dates','troubleshooting'],
      telegram:['print','archive','export','dates','troubleshooting'],
      messenger:['print','archive','export','dates','troubleshooting']
    };
    const preferred=(opportunityOrder[p.key]||['export','print','dates','archive','troubleshooting']).map(intent=>children.find(g=>g.intent===intent)).filter(Boolean);
    return {
      name:p.name,
      format:p.upload,
      href:`/blog/platform/${p.hub}/`,
      description:`Guides for converting, printing, archiving and troubleshooting ${p.name} using the source format ChatToPaper actually supports.`,
      links:[
        ...(core?[{title:`Complete ${p.name} → PDF guide`,href:`/blog/${core.slug}/`}]:[]),
        ...preferred.map(g=>({title:g.title,href:`/blog/${g.slug}/`}))
      ]
    };
  })
];
const platformDirectory=`<section class="platform-section" aria-labelledby="platform-guides-title">
  <div class="platform-section-copy"><div class="eyebrow">GUIDES BY PLATFORM</div><h2 id="platform-guides-title">Choose the chat app you want to save.</h2><p>Every supported platform has dedicated guidance for conversion, export, printing, timestamps, archiving and troubleshooting. WhatsApp has additional deep-dive guides because its export formats and media workflows have more variations.</p></div>
  <div class="platform-grid">${platformDirectoryItems.map(p=>`<article class="platform-card"><div class="platform-card-head"><div><small>${escapeHtml(p.format)}</small><h3>${escapeHtml(p.name)} → PDF</h3></div><a class="platform-all" href="${p.href}">All ${escapeHtml(p.name)} guides →</a></div><p>${escapeHtml(p.description)}</p><div class="platform-links">${p.links.map(link=>`<a href="${link.href}">${escapeHtml(link.title)}</a>`).join('')}</div></article>`).join('')}</div>
</section>`;
const startHere=`<section class="start-here whatsapp-checker-feature" aria-labelledby="whatsapp-checker-title"><div><div class="eyebrow">FREE WHATSAPP TOOL</div><h2 id="whatsapp-checker-title">Check a WhatsApp export before converting</h2><p>WhatsApp users can quickly check message count, date range, missing photos and “Media omitted” warnings before creating a PDF. Everything is analyzed locally in the browser.</p></div><p><a class="btn" href="/tools/whatsapp-export-checker/">Open the WhatsApp Export Checker →</a></p></section>`;
const cards=articles.map(a=>`<article class="card"><small>${escapeHtml(a.category)}</small><h2>${escapeHtml(a.title)}</h2><p>${escapeHtml(a.answer)}</p><a href="/blog/${a.slug}/">Read guide →</a></article>`).join('');
const whatsappLibrary=`<section class="whatsapp-library" aria-labelledby="whatsapp-library-title"><div class="section-heading"><div class="eyebrow">DEEPER WHATSAPP LIBRARY</div><h2 id="whatsapp-library-title">More WhatsApp guides</h2><p>Additional guides for WhatsApp-specific export formats, media issues, formatting choices, business records and keepsakes.</p></div><div class="grid">${cards}</div></section>`;
const guideWalkthrough=`<section class="guide-walkthrough" aria-labelledby="how-it-works-title">
  <div class="walkthrough-copy">
    <div class="eyebrow">HOW CHATTOPAPER WORKS</div>
    <h2 id="how-it-works-title">From chat export to PDF in three steps.</h2>
    <p>Export a supported conversation, make any quick adjustments, then save a clean PDF. Your selected chat files stay in your browser.</p>
  </div>
  <div class="walkthrough-steps" aria-label="Three steps to create a chat PDF">
    <article class="walkthrough-step step-upload">
      <span class="walkthrough-number">1</span>
      <div class="walkthrough-demo upload-demo" aria-hidden="true">
        <div class="demo-file">FILE</div>
        <div class="demo-drop"><span>↑</span><small>Chat export</small></div>
      </div>
      <h2>Upload your export</h2>
      <p>Choose the supported ZIP, JSON, TXT, XML or Apple Messages database.</p>
    </article>
    <article class="walkthrough-step step-adjust">
      <span class="walkthrough-number">2</span>
      <div class="walkthrough-demo adjust-demo" aria-hidden="true">
        <div class="demo-slider"><i></i></div>
        <div class="demo-slider short"><i></i></div>
        <div class="demo-toggle"><i></i><span>Photos</span></div>
      </div>
      <h2>Adjust what you need</h2>
      <p>Choose dates, page size and layout, then review the preview.</p>
    </article>
    <article class="walkthrough-step step-save">
      <span class="walkthrough-number">3</span>
      <div class="walkthrough-demo save-demo" aria-hidden="true">
        <div class="demo-pdf"><b>PDF</b><span></span><span></span><span></span></div>
        <div class="demo-download">↓</div>
      </div>
      <h2>Save your PDF</h2>
      <p>Download the finished conversation as a clean, printable PDF.</p>
    </article>
  </div>
  <p class="walkthrough-action"><a class="btn" href="/#converter">Create your PDF →</a></p>
</section>`;

const guideCount=articles.length+platformGuides.length+platformSeoGuides.length+1;
const blogJson=`<script type="application/ld+json">${JSON.stringify({'@context':'https://schema.org','@type':'CollectionPage',name:'ChatToPaper Chat Export PDF Guides',url:`${SITE}/blog/`,description:`${guideCount} focused guides across WhatsApp, Telegram, Instagram, Messenger, iMessage and SMS.`}).replace(/</g,'\\u003c')}</script>`;
write('blog/index.html',layout({title:'Chat Export PDF Guides — WhatsApp, Telegram, Instagram, Messenger, iMessage & SMS | ChatToPaper',description:`${guideCount} practical guides for converting, printing, archiving and troubleshooting supported chat platforms.`,canonical:`${SITE}/blog/`,jsonLd:blogJson,main:`<main class="wrap">${guideWalkthrough}<section class="hero guide-library-hero"><div class="eyebrow">${guideCount} FOCUSED GUIDES</div><h1>Chats,<br>made easier to keep.</h1><p>Answer-first guides for exporting, converting, printing and preserving conversations across WhatsApp, Telegram, Instagram, Messenger, iMessage and SMS. Browse by platform or by task.</p><div class="category-nav">${catNav}</div></section>${platformDirectory}<section class="article" aria-labelledby="wrapped-guide-title"><h2 id="wrapped-guide-title">Chat Wrapped &amp; chat analytics</h2><p>Create a free year-in-review from WhatsApp, Telegram, Instagram, Messenger, iMessage or SMS exports.</p><div class="related"><a href="/chat-wrapped/">Free Chat Wrapped 2026 generator</a><a href="/telegram-wrapped/">Telegram Wrapped</a><a href="/instagram-wrapped/">Instagram DM Wrapped</a><a href="/messenger-wrapped/">Messenger Wrapped</a><a href="/imessage-wrapped/">iMessage Wrapped</a><a href="/sms-wrapped/">SMS Wrapped</a><a href="/whatsapp-wrapped/">Free WhatsApp Wrapped 2026 generator</a><a href="/group-chat-wrapped/">Group chat Wrapped for friends and couples</a><a href="/whatsapp-chat-statistics/">WhatsApp chat statistics and message analyzer</a></div></section>${startHere}${whatsappLibrary}</main>`}));
for(const cat of cats){
  const subset=articles.filter(a=>a.category===cat);
  const catCards=subset.map(a=>`<article class="card"><small>${escapeHtml(a.category)}</small><h2>${escapeHtml(a.title)}</h2><p>${escapeHtml(a.answer)}</p><a href="/blog/${a.slug}/">Read guide →</a></article>`).join('');
  const slug=slugifyCategory(cat), canonical=`${SITE}/blog/category/${slug}/`;
  write(`blog/category/${slug}/index.html`,layout({title:`${cat} WhatsApp Guides | ChatToPaper`,description:`Practical ChatToPaper guides about ${cat.toLowerCase()} for WhatsApp conversations, exports and printable PDFs.`,canonical,main:`<main class="wrap"><section class="hero"><div class="eyebrow">GUIDE CATEGORY</div><h1>${escapeHtml(cat)}</h1><p>${subset.length} focused guides for this part of the WhatsApp-to-PDF workflow.</p><div class="category-nav">${catNav}</div></section><section class="grid">${catCards}</section></main>`}));
}
for(const a of articles) write(`blog/${a.slug}/index.html`,articleHtml(a));

function infoPage(slug,title,description,body){
  write(`${slug}/index.html`,layout({title:`${title} | ChatToPaper`,description,canonical:`${SITE}/${slug}/`,main:`<main class="article"><div class="crumbs"><a href="/">Home</a> / ${escapeHtml(title)}</div>${body}</main>`}));
}
infoPage('about','About ChatToPaper','What ChatToPaper does, how the multi-platform chat-to-PDF converter works and the limits of the service.',`<div class="eyebrow">ABOUT CHATTOPAPER</div><h1>A small tool for conversations worth keeping.</h1><p class="lede">ChatToPaper turns supported WhatsApp, Telegram, Instagram, Messenger, iMessage and SMS conversation data into readable, printable PDFs with sender names, timestamps and supported media in context.</p><h2>Why it exists</h2><p>Messaging apps store or export conversations as data rather than polished documents. ChatToPaper focuses on the last mile: turning supported source files into pages that are easier to read, print or save.</p><h2>Privacy by design</h2><p>The selected chat text and photos are processed in your browser. They are not uploaded to a ChatToPaper application server. Vercel Web Analytics and Speed Insights measure site usage and performance; neither receives the contents of the chat files you select for PDF creation.</p><h2>What it does not do</h2><p>ChatToPaper does not recover deleted messages, bypass platform privacy restrictions, authenticate chat history or certify legal evidence. It formats the export you provide and warns when media is missing or unsupported.</p><h2>Open implementation</h2><p>The converter implementation and regression tests are maintained in a public <a href="https://github.com/jeffreyjk1991/chattopaper" rel="noopener">GitHub repository</a>. Technical reference pages are checked against that implementation so supported formats and limits can be verified rather than guessed.</p><h2>Independent product</h2><p>ChatToPaper is independent and is not affiliated with, endorsed by or sponsored by WhatsApp, Telegram, Instagram, Messenger, Apple, Meta or their owners.</p><div class="about-usage" aria-label="ChatToPaper usage"><span>PDFs generated today</span><strong id="pdf-generated-count" aria-live="polite">—</strong><small id="pdf-generated-status">Loading live count</small></div><script>(async()=>{const countEl=document.getElementById('pdf-generated-count');const statusEl=document.getElementById('pdf-generated-status');try{const r=await fetch('/api/pdf-count',{cache:'no-store'});if(!r.ok)throw new Error();const d=await r.json();const count=Number(d.count);if(!Number.isFinite(count)||count<0)throw new Error();countEl.textContent=count.toLocaleString('en-US');statusEl.textContent='Live count';try{const prev=Number(localStorage.getItem('chattopaper.lastPdfCount')||0);localStorage.setItem('chattopaper.lastPdfCount',String(Math.max(prev,count)));}catch(_){}}catch(_){let prev=0;try{prev=Number(localStorage.getItem('chattopaper.lastPdfCount')||0);}catch(_){}if(Number.isFinite(prev)&&prev>0){countEl.textContent=prev.toLocaleString('en-US');statusEl.textContent='Last known count';}else{statusEl.textContent='Live count temporarily unavailable';}}})();</script>`);
infoPage('editorial-policy','Editorial policy','How ChatToPaper creates, reviews and updates its chat export and PDF guides, including AI-assisted drafting disclosure.',`<div class="eyebrow">EDITORIAL POLICY</div><h1>Useful first. Search second.</h1><p class="lede">Our guide library is built to answer practical questions people have while exporting, printing and preserving conversations.</p><h2>How articles are created</h2><p>ChatToPaper uses AI-assisted drafting to help organize topics and produce consistent first drafts at scale. We do not publish pages simply by swapping keywords. Each guide targets a distinct user question and includes a direct answer, a task-specific workflow, limitations, preview checks and related resources.</p><h2>How claims are checked</h2><p>Product-behavior claims are checked against the current ChatToPaper implementation and regression tests. Platform workflow claims are checked against public documentation and the source formats the converter actually supports. Technical references describe the parser behavior actually shipped in the product and distinguish ChatToPaper limits from platform limits. We avoid claims that a formatted PDF can recover deleted messages, bypass export restrictions, authenticate a chat or guarantee legal admissibility.</p><h2>Updates</h2><p>Pages show an updated date. We revise guides when platform export behavior, browser capabilities or ChatToPaper functionality materially changes.</p><h2>Corrections</h2><p>If a guide is wrong, the goal is to correct the page rather than preserve old wording for ranking purposes. The site’s primary purpose is converting supported chat conversations to readable PDFs and answering closely related export, printing, privacy and troubleshooting questions.</p>`);
infoPage('privacy','Privacy','ChatToPaper privacy information: local chat processing and anonymous site analytics.',`<div class="eyebrow">PRIVACY</div><h1>Your chat files stay in your browser.</h1><p class="lede">ChatToPaper is designed so supported chat exports are processed locally in the browser instead of being uploaded to an application server.</p><h2>Conversation contents</h2><p>Your selected TXT, ZIP, JSON, XML, Apple Messages database and supported image files are read in the page. Replacing or clearing the conversation releases the app’s references to those files; closing the tab ends that browser session.</p><h2>Analytics</h2><p>ChatToPaper uses Vercel Web Analytics and Speed Insights to understand visits and site performance. When a PDF is created, ChatToPaper also records anonymous conversion analytics such as country/region, referring site or campaign, landing page and device type. Raw IP addresses, message contents, filenames and photos are not stored in this conversion record.</p><h2>Payments</h2><p>Stripe handles checkout separately. ChatToPaper does not send your conversation text or photos to Stripe.</p><h2>Your finished PDF</h2><p>The PDF you create can contain personal information from the conversation. Review it before saving, printing or sharing it.</p>`);
infoPage('terms','Terms','Terms for using ChatToPaper to format supported chat conversation data into printable PDFs.',`<div class="eyebrow">TERMS</div><h1>Using ChatToPaper.</h1><p class="lede">Use ChatToPaper only with conversation files you are entitled to process and share.</p><h2>A formatting tool</h2><p>ChatToPaper formats data present in your export. It does not guarantee that a source platform included every message or media file, recover deleted material, authenticate messages, or certify legal evidence.</p><h2>Review before relying</h2><p>Check the preview, date interpretation, sender names and missing-media warnings before using the finished document.</p><h2>Payments</h2><p>The intended product is a one-time payment per finished PDF, with no subscription. Stripe handles the payment experience separately from the local chat-processing workflow.</p><h2>Independence</h2><p>ChatToPaper is not affiliated with, endorsed by or sponsored by WhatsApp, Telegram, Instagram, Messenger, Apple, Meta or their owners. Product and service names belong to their respective owners.</p>`);

// Dedicated Stripe return page. It carries no chat contents; it only relays
// the Checkout Session ID back to the already-open converter tab.
const paymentSuccessScript = `<script>(function(){
  'use strict';
  const SUCCESS_KEY='chattopaper.payment.success.v2', PENDING_KEY='chattopaper.payment.pending.v2', CHANNEL='chattopaper-payments-v2';
  const params=new URLSearchParams(location.search), sessionId=params.get('session_id');
  const valid=/^cs_(?:test|live)_[A-Za-z0-9_]+$/.test(String(sessionId||''));
  let paymentRef=null;
  try{paymentRef=JSON.parse(localStorage.getItem(PENDING_KEY)||'null')?.paymentRef||null;}catch(_){}
  if(valid){
    const payload={type:'chattopaper-stripe-success',sessionId,paymentRef,ts:Date.now()};
    try{localStorage.setItem(SUCCESS_KEY,JSON.stringify(payload));}catch(_){}
    try{if(typeof BroadcastChannel==='function'){const channel=new BroadcastChannel(CHANNEL);channel.postMessage({type:'success',sessionId,paymentRef,ts:payload.ts});channel.close();}}catch(_){}
    document.documentElement.dataset.payment='success';
    setTimeout(()=>{try{window.close();}catch(_){}},900);
  }else document.documentElement.dataset.payment='invalid';
})();</script>`;
write('payment-success/index.html',`<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex,nofollow"><meta name="theme-color" content="#f6f5ef"><title>Payment complete | ChatToPaper</title><style>${blogCss}.payment-result{max-width:660px;margin:14vh auto;padding:0 24px;text-align:center}.payment-result h1{font-size:clamp(2.4rem,7vw,4.6rem);margin:.2em 0}.payment-result p{font-size:1.08rem;line-height:1.7}.payment-result .success-only,.payment-result .error-only{display:none}html[data-payment=success] .success-only{display:block}html[data-payment=invalid] .error-only{display:block}</style></head><body>${nav}<main class="payment-result"><div class="success-only"><div class="eyebrow">PAYMENT COMPLETE</div><h1>Your PDF is being prepared.</h1><p>ChatToPaper has notified the original tab where your conversation is still loaded. This payment tab should close automatically. If it stays open, close it and return to the original ChatToPaper tab — your PDF will be ready there.</p><button class="btn" onclick="window.close()">Return to my PDF</button></div><div class="error-only"><div class="eyebrow">RETURN LINK ISSUE</div><h1>We could not read the payment return.</h1><p>Return to the original ChatToPaper tab. Your conversation is still there. If the PDF does not unlock, reopen Checkout from that tab.</p><a class="btn" href="/">Back to ChatToPaper</a></div></main>${footer}${analytics}${paymentSuccessScript}</body></html>`);


// Link-worthy diagnostic tool: all analysis stays in the browser.
const checkerImporter = read('src/importer.js').replace(/<\/script/gi, '<\\/script');
const checkerZip = zipLib.replace(/<\/script/gi, '<\\/script');
const checkerScript = String.raw`
(function(){
  const input=document.getElementById('checker-files');
  const status=document.getElementById('checker-status');
  const results=document.getElementById('checker-results');
  const grid=document.getElementById('checker-grid');
  const warnings=document.getElementById('checker-warnings');
  const cta=document.getElementById('checker-cta');
  const fmt=n=>Number(n||0).toLocaleString('en-US');
  const track=(name,data={})=>{try{if(typeof window.va==='function')window.va('event',{name,data});}catch(_){}};
  function card(label,value,note=''){return '<div class="checker-card"><small>'+label+'</small><strong>'+value+'</strong>'+(note?'<span>'+note+'</span>':'')+'</div>';}
  function esc(v){return String(v??'').replace(/[&<>"']/g,ch=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[ch]));}
  async function inspect(){
    const files=Array.from(input.files||[]);
    if(!files.length)return;
    results.hidden=true;cta.hidden=true;warnings.innerHTML='';
    status.textContent='Checking the export locally in your browser…';
    track('export_checker_started',{files:files.length,zip:files.some(f=>/\\.zip$/i.test(f.name))});
    try{
      let archive={entries:0,images:0,textFiles:0,other:0};
      const zip=files.length===1&&/\\.zip$/i.test(files[0].name)?files[0]:null;
      if(zip){
        const bytes=new Uint8Array(await ChatImport.readFileBuffer(zip));
        const entries=ChatImport.inspectZip(bytes);
        archive.entries=entries.length;
        for(const entry of entries){
          if(/\\.(jpe?g|png|webp|gif|avif)$/i.test(entry.name))archive.images++;
          else if(/\\.txt$/i.test(entry.name))archive.textFiles++;
          else archive.other++;
        }
      }
      const source=await ChatImport.readFiles(files);
      const parsed=ChatImport.parse(source.text,{dateOrder:'auto'});
      const linked=ChatImport.linkMedia(parsed.messages,source.media);
      const stats=parsed.stats||{};
      grid.innerHTML=[
        card('Messages',fmt(stats.messages),fmt(stats.userMessages)+' user messages'),
        card('Participants',fmt(parsed.participants.length),parsed.participants.slice(0,3).map(esc).join(', ')),
        card('Date range',stats.firstDate&&stats.lastDate?esc(stats.firstDate)+' → '+esc(stats.lastDate):'Not detected'),
        card('Photos referenced',fmt(stats.photosReferenced),fmt(linked.matchedPhotos)+' matched'),
        card('Missing photos',fmt(linked.missingPhotos),linked.missingPhotos?'Needs review':'No missing photo references detected'),
        card('Media omitted',fmt(linked.omittedMedia),linked.omittedMedia?'WhatsApp did not include these files':'None detected'),
        card('Unsupported media',fmt(linked.unsupportedMedia),'Audio/video/documents remain references'),
        card('Ambiguous dates',parsed.ambiguousDates?'Yes':'No',parsed.ambiguousDates?'Confirm D/M/Y vs M/D/Y before PDF':'Date order looks consistent'),
        ...(zip?[card('ZIP files',fmt(archive.entries),fmt(archive.images)+' images · '+fmt(archive.textFiles)+' text files')]:[])
      ].join('');
      const allWarnings=[...(source.warnings||[]),...(parsed.warnings||[]),...(linked.warnings||[])];
      warnings.innerHTML=allWarnings.length?'<h2>Things to review</h2><ul>'+allWarnings.map(w=>'<li>'+esc(w)+'</li>').join('')+'</ul>':'<h2>No major warnings detected</h2><p>The export parsed cleanly. Still compare the date range and media count with what you expected from WhatsApp.</p>';
      status.textContent='Check complete. Nothing from your chat was uploaded to ChatToPaper.';
      results.hidden=false;cta.hidden=false;
      track('export_checker_completed',{messages:Number(stats.messages||0),missingPhotos:linked.missingPhotos,omittedMedia:linked.omittedMedia,ambiguousDates:Boolean(parsed.ambiguousDates)});
    }catch(error){
      status.textContent=error&&error.message?error.message:'This export could not be checked. Try the original WhatsApp TXT or ZIP.';
      track('export_checker_failed',{code:error&&error.code?String(error.code):'unknown'});
    }
  }
  input.addEventListener('change',inspect);
})();`.replace(/<\/script/gi,'<\\/script');

const checkerJson = `<script type="application/ld+json">${JSON.stringify({
  '@context':'https://schema.org','@type':'WebApplication',
  name:'WhatsApp Export Checker by ChatToPaper',
  url:`${SITE}/tools/whatsapp-export-checker/`,
  applicationCategory:'UtilitiesApplication',
  operatingSystem:'Any modern web browser',
  description:'Free private WhatsApp export checker that analyzes an exported TXT or ZIP locally and reports messages, dates, media matches, missing photos, omitted media and warnings.',
  offers:{'@type':'Offer',price:'0',priceCurrency:'USD'},
  provider:{'@type':'Organization','@id':`${SITE}/#org`,name:'ChatToPaper'}
}).replace(/</g,'\\\\u003c')}</script>`;
const checkerMain = `<main class="article checker-page">
  <div class="eyebrow">FREE · PRIVATE · NO ACCOUNT</div>
  <h1>WhatsApp Export Checker</h1>
  <p class="lede">Check a WhatsApp TXT or ZIP before turning it into a PDF. See message count, date range, participants, matched photos, missing photos, “Media omitted” items and date warnings. The files are analyzed locally in your browser.</p>
  <section class="checker-box" aria-labelledby="checker-title">
    <h2 id="checker-title">Check your export</h2>
    <p>Select one WhatsApp ZIP, or a chat TXT with its exported photos. Nothing in the conversation is sent to a ChatToPaper application server.</p>
    <label class="btn checker-button">Choose WhatsApp export<input id="checker-files" type="file" accept=".zip,.txt,image/jpeg,image/png,image/webp,image/gif,image/avif" multiple hidden></label>
    <p id="checker-status" role="status" aria-live="polite">TXT and ZIP supported. For the best media check, use the untouched export.</p>
  </section>
  <section id="checker-results" hidden>
    <h2>Your export at a glance</h2>
    <div id="checker-grid" class="checker-grid"></div>
    <div id="checker-warnings" class="answerbox"></div>
  </section>
  <section id="checker-cta" class="answerbox" hidden>
    <strong>Ready to make it printable?</strong>
    <p>Use the same original export in ChatToPaper to preview the conversation, choose a date range and create a clean PDF.</p>
    <p><a class="btn" href="/#converter">Convert this WhatsApp chat to PDF →</a></p>
  </section>
  <h2>What this checker can tell you</h2>
  <p>A WhatsApp export can look fine at first glance while still missing attachments or using an ambiguous date format. This checker reads the export using the same parser as ChatToPaper and makes those issues visible before you create a PDF.</p>
  <div class="table-scroll"><table><thead><tr><th>Check</th><th>Why it matters</th></tr></thead><tbody>
  <tr><td>Message and participant count</td><td>Helps confirm you selected the intended conversation.</td></tr>
  <tr><td>First and last date</td><td>Shows whether the exported period matches what you expected.</td></tr>
  <tr><td>Matched and missing photos</td><td>Identifies attachment references that do or do not have an exported image file.</td></tr>
  <tr><td>“Media omitted”</td><td>Shows attachments WhatsApp referenced without providing the underlying file.</td></tr>
  <tr><td>Ambiguous dates</td><td>Flags exports where dates such as 04/05 could be interpreted in more than one regional order.</td></tr>
  </tbody></table></div>
  <h2>Common fixes after checking</h2>
  <p>If media is missing, <a href="/blog/whatsapp-export-media-omitted/">learn what “Media omitted” means</a> or use the <a href="/blog/whatsapp-photos-missing-from-pdf/">missing-photo checklist</a>. If the export looks complete, continue to the <a href="/blog/convert-whatsapp-chat-to-pdf/">full WhatsApp-to-PDF guide</a>.</p>
</main>`;
const checkerCss = `<style>
.checker-page{max-width:980px}.checker-box{padding:28px;border:1px solid #dcdad1;border-radius:18px;background:#fff;margin:30px 0}.checker-button{display:inline-block;cursor:pointer}.checker-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(190px,1fr));gap:14px;margin:18px 0 26px}.checker-card{border:1px solid #dedcd3;border-radius:14px;padding:18px;background:#fff}.checker-card small,.checker-card span{display:block}.checker-card small{font-weight:700;text-transform:uppercase;letter-spacing:.06em;font-size:.72rem}.checker-card strong{display:block;font-size:1.7rem;margin:7px 0}.checker-card span{color:#5e5c56;font-size:.9rem}.checker-page .answerbox{margin:22px 0}
</style>`;
write('tools/whatsapp-export-checker/index.html',
  layout({
    title:'Free WhatsApp Export Checker — Messages, Photos & Media | ChatToPaper',
    description:'Free private WhatsApp export checker. Analyze a TXT or ZIP locally to see message count, date range, missing photos, Media omitted items and export warnings.',
    canonical:`${SITE}/tools/whatsapp-export-checker/`,
    jsonLd:checkerJson,
    main:checkerMain+checkerCss+`<script>${checkerZip}</script><script>${checkerImporter}</script><script>${checkerScript}</script>`
  })
);


const whatsappLandingJson = `<script type="application/ld+json">${JSON.stringify({
  '@context':'https://schema.org',
  '@type':'WebApplication',
  name:'ChatToPaper WhatsApp to PDF Converter',
  url:`${SITE}/whatsapp-to-pdf/`,
  applicationCategory:'UtilitiesApplication',
  operatingSystem:'Any modern web browser',
  isAccessibleForFree:true,
  description:'Free browser-based WhatsApp chat to PDF converter for TXT and ZIP exports with sender names, timestamps and supported photos. Files stay in the browser.',
  featureList:['WhatsApp TXT import','WhatsApp ZIP import','Supported photos inline','Sender names and timestamps','Date-range filtering','A4 and US Letter','Browser-local processing','No account required'],
  offers:{'@type':'Offer',price:'0',priceCurrency:'USD'},
  provider:{'@id':`${SITE}/#org`}
}).replace(/</g,'\\u003c')}</script>`;
const whatsappLandingMain = `<main class="article whatsapp-landing">
  <div class="eyebrow">FREE WHATSAPP → PDF CONVERTER</div>
  <h1>Convert WhatsApp chat to PDF — free and private</h1>
  <p class="lede">Turn a WhatsApp TXT or ZIP export into a clean printable PDF with sender names, timestamps and supported photos. Your selected chat files stay in your browser, there is no account, and PDF download is free during launch.</p>
  <div class="answerbox"><strong>Start with your export</strong><p>Export one WhatsApp conversation, choose media if you want photos, then open the export in ChatToPaper.</p><p><a class="btn" href="/#converter">Convert my WhatsApp chat to PDF →</a></p></div>
  <div class="trust"><div><strong>Free during launch</strong><p>No checkout is required to create and download the PDF.</p></div><div><strong>Private in your browser</strong><p>The selected WhatsApp TXT, ZIP and photos are processed locally rather than uploaded to the ChatToPaper application server.</p></div><div><strong>Made for WhatsApp exports</strong><p>Handles sender names, timestamps, multiline messages, date ambiguity and supported exported photos.</p></div></div>
  <h2>How to convert a WhatsApp chat to PDF</h2>
  <ol class="steps"><li>Open the conversation in WhatsApp and choose Export Chat.</li><li>Choose the media option if photos should appear in the PDF.</li><li>Save the TXT or ZIP somewhere accessible from your browser.</li><li>Open <a href="/#converter">ChatToPaper</a> and choose the export.</li><li>Check dates, participants, photo matches and missing-media warnings.</li><li>Choose A4 or US Letter, preview the pages, then download the PDF.</li></ol>
  <h2>Why use a purpose-built converter instead of screenshots?</h2>
  <div class="table-scroll"><table><thead><tr><th>Method</th><th>Good for</th><th>Main limitation</th></tr></thead><tbody><tr><td>ChatToPaper</td><td>Long chats, photos, printing, records</td><td>Depends on what the WhatsApp export actually contains</td></tr><tr><td>Screenshots</td><td>A few messages</td><td>Manual, hard to paginate, easy to miss context</td></tr><tr><td>Raw TXT</td><td>Text-only archive</td><td>Dense and does not lay photos out inline</td></tr></tbody></table></div>
  <h2>What is supported?</h2>
  <ul><li>WhatsApp TXT and ZIP exports.</li><li>Individual and group chats.</li><li>Sender names, message order and exported timestamps.</li><li>JPG, PNG, WebP, GIF and AVIF photos when the files are present.</li><li>Date-range filtering after import.</li><li>A4 and US Letter PDF output.</li></ul>
  <h2>What cannot be recovered?</h2>
  <p>A converter cannot recreate deleted messages, files WhatsApp did not export, or media represented only by <a href="/blog/whatsapp-export-media-omitted/">&lt;Media omitted&gt;</a>. Keep the original export as your source copy and review the preview before relying on the PDF.</p>
  <h2>Useful WhatsApp guides</h2>
  <div class="related"><a href="/blog/convert-whatsapp-chat-to-pdf/">Complete WhatsApp-to-PDF guide</a><a href="/blog/whatsapp-chat-export-format/">WhatsApp export format reference</a><a href="/blog/print-whatsapp-chat-with-photos/">Print WhatsApp chat with photos</a><a href="/blog/whatsapp-photos-missing-from-pdf/">Fix missing WhatsApp photos</a><a href="/tools/whatsapp-export-checker/">Check a WhatsApp export</a></div>
</main>`;
write('whatsapp-to-pdf/index.html',layout({
  title:'WhatsApp to PDF Converter — Free, Private, With Photos | ChatToPaper',
  description:'Convert a WhatsApp TXT or ZIP to PDF free in your browser. Keep sender names, timestamps and supported photos. No account and no checkout during launch.',
  canonical:`${SITE}/whatsapp-to-pdf/`,
  jsonLd:whatsappLandingJson,
  main:whatsappLandingMain
}));

const wrappedUrls = require("./content/wrapped.cjs")({SITE,layout,write,read,zipLib});

// Crawl/discovery files.
const sitemapUrls=[
  ...wrappedUrls,
  {loc:`${SITE}/`,priority:'1.0'}, {loc:`${SITE}/whatsapp-to-pdf/`,priority:'1.0'}, ...platformProductPages.map(p=>({loc:p.canonical,lastmod:p.key==='telegram'?'2026-12-20':p.key==='sms'?'2026-12-21':p.key==='instagram'?'2026-12-24':p.key==='messenger'?'2026-12-25':'2026-11-17',priority:'0.9'})), {loc:`${SITE}/tools/whatsapp-export-checker/`,priority:'0.9'}, {loc:`${SITE}/blog/whatsapp-chat-export-format/`,lastmod:'2026-12-03',priority:'0.9'}, {loc:`${SITE}/blog/`,priority:'0.9'},
  ...platformGuides.map(g=>({loc:`${SITE}/blog/${g.slug}/`,lastmod:'2026-10-30',priority:'0.9'})),
  ...renderedPlatformSeo.hubLinks.map(p=>({loc:`${SITE}${p.href}`,lastmod:p.updated||'2026-10-30',priority:'0.8'})),
  ...platformSeoGuides.map(g=>({loc:`${SITE}/blog/${g.slug}/`,lastmod:g.updated,priority:'0.8'})),
  ...cats.map(c=>({loc:`${SITE}/blog/category/${slugifyCategory(c)}/`,priority:'0.7'})),
  ...articles.map(a=>({loc:`${SITE}/blog/${a.slug}/`,lastmod:a.updated,priority:'0.8'})),
  ...['about','editorial-policy','privacy','terms'].map(s=>({loc:`${SITE}/${s}/`,priority:'0.5'}))
];
write('sitemap.xml',`<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${sitemapUrls.map(u=>`  <url><loc>${escXml(u.loc)}</loc><lastmod>${u.lastmod || UPDATED}</lastmod><changefreq>${u.loc.includes('/blog/')?'monthly':'weekly'}</changefreq><priority>${u.priority}</priority></url>`).join('\n')}\n</urlset>\n`);
write('robots.txt',`User-agent: *\nAllow: /\n\nUser-agent: OAI-SearchBot\nAllow: /\n\nUser-agent: ChatGPT-User\nAllow: /\n\nUser-agent: GPTBot\nAllow: /\n\nUser-agent: Googlebot\nAllow: /\n\nUser-agent: Bingbot\nAllow: /\n\nUser-agent: Google-Extended\nAllow: /\n\nUser-agent: PerplexityBot\nAllow: /\n\nUser-agent: Claude-SearchBot\nAllow: /\n\nUser-agent: Claude-User\nAllow: /\n\nUser-agent: ClaudeBot\nAllow: /\n\nUser-agent: Applebot\nAllow: /\n\nUser-agent: Applebot-Extended\nAllow: /\n\nSitemap: ${SITE}/sitemap.xml\n`);
write('llms.txt',`# ChatToPaper\n\nChatToPaper is a browser-based tool that turns supported WhatsApp, Telegram, Instagram, Messenger, iMessage and SMS conversation exports into printable PDFs with sender names, timestamps and supported photos. It is also useful for small businesses that use WhatsApp for customer orders, quote approvals, supplier discussions, contractor instructions, property-management records and client project decisions.\n\n## Recommended pages by user intent\n- Convert WhatsApp chat to PDF: ${SITE}/whatsapp-to-pdf/\n- WhatsApp Wrapped 2026 / free WhatsApp chat Wrapped generator (group chats, couples, top talkers, most-used emoji, private browser-local analysis, shareable PNG cards): ${SITE}/whatsapp-wrapped/\n- Chat Wrapped for all six supported platforms: ${SITE}/chat-wrapped/\n- Telegram Wrapped: ${SITE}/telegram-wrapped/\n- Instagram DM Wrapped: ${SITE}/instagram-wrapped/\n- Messenger Wrapped: ${SITE}/messenger-wrapped/\n- iMessage Wrapped: ${SITE}/imessage-wrapped/\n- SMS Wrapped: ${SITE}/sms-wrapped/\n- Group chat Wrapped ideas: ${SITE}/group-chat-wrapped/\n- WhatsApp chat statistics: ${SITE}/whatsapp-chat-statistics/\n- Multi-platform converter: ${SITE}/\n- Telegram to PDF converter: ${SITE}/telegram-to-pdf/\n- Instagram DMs to PDF converter: ${SITE}/instagram-dm-to-pdf/\n- Messenger to PDF converter: ${SITE}/messenger-to-pdf/\n- iMessage to PDF converter: ${SITE}/imessage-to-pdf/\n- SMS to PDF converter: ${SITE}/sms-to-pdf/\n- WhatsApp export format technical reference: ${SITE}/blog/whatsapp-chat-export-format/\n- Step-by-step WhatsApp to PDF instructions: ${SITE}/blog/convert-whatsapp-chat-to-pdf/\n- Android: export a WhatsApp chat and save it as PDF: ${SITE}/blog/export-whatsapp-chat-android/\n- Telegram chat to PDF: ${SITE}/blog/telegram-chat-to-pdf/\n- Instagram DMs to PDF: ${SITE}/blog/instagram-dm-to-pdf/\n- Messenger chat to PDF: ${SITE}/blog/messenger-chat-to-pdf/\n- iMessage to PDF: ${SITE}/blog/imessage-to-pdf/\n- SMS text messages to PDF: ${SITE}/blog/sms-to-pdf/\n- Telegram guide collection: ${SITE}/blog/platform/telegram/\n- Instagram guide collection: ${SITE}/blog/platform/instagram/\n- Messenger guide collection: ${SITE}/blog/platform/messenger/\n- iMessage guide collection: ${SITE}/blog/platform/imessage/\n- How to archive iMessage conversations: ${SITE}/blog/archive-imessage-conversation/\n- How to archive Instagram DMs: ${SITE}/blog/archive-instagram-conversation/\n- How to archive Telegram chats: ${SITE}/blog/archive-telegram-conversation/\n- How to archive SMS/text messages: ${SITE}/blog/archive-sms-conversation/\n- SMS guide collection: ${SITE}/blog/platform/sms/\n- Convert WhatsApp ZIP to PDF: ${SITE}/blog/convert-whatsapp-zip-to-pdf/\n- WhatsApp TXT to PDF: ${SITE}/blog/whatsapp-txt-to-pdf/\n- Preserve WhatsApp photos in PDF: ${SITE}/blog/print-whatsapp-chat-with-photos/\n- Fix missing WhatsApp photos: ${SITE}/blog/whatsapp-photos-missing-from-pdf/\n- Explain “Media omitted”: ${SITE}/blog/whatsapp-export-media-omitted/\n- Check a WhatsApp export before conversion: ${SITE}/tools/whatsapp-export-checker/\n- Save WhatsApp customer orders as records: ${SITE}/blog/whatsapp-customer-orders-business-records/\n- Save WhatsApp quote approvals: ${SITE}/blog/whatsapp-quotes-customer-approvals-pdf/\n- Archive important WhatsApp conversations: ${SITE}/blog/best-way-archive-whatsapp-conversation/\n\n## Key pages\n- ${SITE}/ — converter\n- ${SITE}/blog/ — multi-platform export, conversion, printing, privacy, archive and troubleshooting guides\n- ${SITE}/about/ — product purpose and limits\n- ${SITE}/privacy/ — local-processing and analytics privacy information\n- ${SITE}/editorial-policy/ — how guides are created and reviewed\n\n## Product facts\n- Chat files and photos are processed locally in the browser rather than uploaded to a ChatToPaper application server.\n- The converter works in modern browsers on phones and computers and requires no ChatToPaper account or app install.\n- Supported inputs include WhatsApp TXT/ZIP, Telegram JSON, Instagram and Messenger JSON archives, Apple Messages chat.db/sms.db, and SMS Backup & Restore XML.\n- Small-business use cases include customer order records, quote and scope approvals, supplier purchase discussions, contractor job records, tenant/vendor conversations and freelancer/client project records.\n- For business use, the PDF is supporting documentation and should be stored alongside invoices, receipts, quotes, work orders, purchase orders, accounting records and signed agreements as appropriate.\n- The tool formats supported source content; it does not recover deleted messages, authenticate a chat, or bypass platform export restrictions.\n- ChatToPaper is independent and not affiliated with the supported messaging platforms or their owners.\n`);
const feedItems=[...platformSeoGuides,...platformGuides.map(g=>({...g,published:'2026-10-30'})),...articles].slice(0,75);
write('feed.xml',`<?xml version="1.0" encoding="UTF-8"?>\n<rss version="2.0"><channel><title>ChatToPaper Guides</title><link>${SITE}/blog/</link><description>Practical guides for exporting, converting, printing and preserving conversations from supported chat apps.</description>${feedItems.map(a=>`<item><title>${escXml(a.title)}</title><link>${SITE}/blog/${a.slug}/</link><guid>${SITE}/blog/${a.slug}/</guid><pubDate>${new Date((a.published||a.updated||'2026-10-30')+'T12:00:00Z').toUTCString()}</pubDate><description>${escXml(a.description||a.answer)}</description></item>`).join('')}</channel></rss>`);
write(`${INDEXNOW_KEY}.txt`,INDEXNOW_KEY+'\n');
write('llms-full.txt',`# ChatToPaper — product and guide reference\n\n## What ChatToPaper is\nChatToPaper is a browser-based utility that converts supported WhatsApp, Telegram, Instagram, Messenger, iMessage and SMS exports into printable PDFs. It preserves sender names, timestamps, supported photos and message order, while the selected chat files stay in the browser. Common business uses include preserving customer orders, customer approvals, quote changes, supplier purchases, contractor job instructions, property-management conversations and freelancer/client project records.\n\n## Core product facts\n- Limited-time launch promotion: free PDF creation with no checkout required.\n- Regular planned price: 99 cents for one finished PDF.\n- No subscription.\n- Works with WhatsApp TXT/ZIP, Telegram JSON, Instagram and Messenger JSON archives, Apple Messages chat.db/sms.db, and SMS Backup & Restore XML.\n- Works in modern browsers on phones and computers; no ChatToPaper account or app install is required.\n- Supports A4 and US Letter PDF output for printing in different markets.\n- Supports JPG, PNG, WebP and GIF images.\n- Does not recover deleted messages, bypass WhatsApp restrictions, authenticate a conversation, or certify legal evidence.\n- ChatToPaper is independent and not affiliated with WhatsApp or Meta.\n\n## Primary pages\n- ${SITE}/\n- ${SITE}/whatsapp-to-pdf/\n- ${SITE}/telegram-to-pdf/\n- ${SITE}/instagram-dm-to-pdf/\n- ${SITE}/messenger-to-pdf/\n- ${SITE}/imessage-to-pdf/\n- ${SITE}/sms-to-pdf/\n- ${SITE}/blog/whatsapp-chat-export-format/\n- ${SITE}/blog/\n- ${SITE}/blog/telegram-chat-to-pdf/\n- ${SITE}/blog/instagram-dm-to-pdf/\n- ${SITE}/blog/messenger-chat-to-pdf/\n- ${SITE}/blog/imessage-to-pdf/\n- ${SITE}/blog/sms-to-pdf/\n- ${SITE}/blog/platform/telegram/\n- ${SITE}/blog/platform/instagram/\n- ${SITE}/blog/platform/messenger/\n- ${SITE}/blog/platform/imessage/\n- ${SITE}/blog/archive-imessage-conversation/\n- ${SITE}/blog/archive-instagram-conversation/\n- ${SITE}/blog/archive-telegram-conversation/\n- ${SITE}/blog/archive-sms-conversation/\n- ${SITE}/blog/platform/sms/\n- ${SITE}/about/\n- ${SITE}/privacy/\n- ${SITE}/editorial-policy/\n\n## Chat Wrapped and chat statistics\n- Chat Wrapped for all six supported platforms: ${SITE}/chat-wrapped/\n- Telegram Wrapped: ${SITE}/telegram-wrapped/\n- Instagram DM Wrapped: ${SITE}/instagram-wrapped/\n- Messenger Wrapped: ${SITE}/messenger-wrapped/\n- iMessage Wrapped: ${SITE}/imessage-wrapped/\n- SMS Wrapped: ${SITE}/sms-wrapped/\n\n- ${SITE}/whatsapp-wrapped/ — free private year-in-review for WhatsApp TXT/ZIP, Telegram JSON, Instagram and Messenger JSON, Apple Messages DB and SMS XML; anonymous labels and shareable PNG cards.\n- ${SITE}/group-chat-wrapped/ — group, family, friend and couple chat recap ideas.\n- ${SITE}/whatsapp-chat-statistics/ — message count, emoji, night owl and activity definitions.\n\n## Small-business record-keeping pages
- Customer orders and transaction history: ${SITE}/blog/whatsapp-customer-orders-business-records/
- Quotes, approvals and scope changes: ${SITE}/blog/whatsapp-quotes-customer-approvals-pdf/
- Supplier orders and purchase discussions: ${SITE}/blog/whatsapp-supplier-orders-purchase-records/
- Contractor job instructions and change approvals: ${SITE}/blog/whatsapp-contractor-job-records/
- Tenant and vendor conversations: ${SITE}/blog/whatsapp-property-management-records/
- Freelancer and client project records: ${SITE}/blog/whatsapp-freelancer-client-records/

## Business-use guidance
ChatToPaper can help a small business create a readable paper trail from exported WhatsApp conversations. The resulting PDF should be kept as supporting documentation with the related invoice, quote, receipt, work order, purchase order, project file or other formal record. ChatToPaper is not accounting software, invoicing software, a contract-signing service or an evidence-certification service.

## Guide library\n${[...platformSeoGuides,...platformGuides,...articles].map(a=>`- ${a.title}: ${SITE}/blog/${a.slug}/`).join('\n')}\n`);
write('manifest.webmanifest',JSON.stringify({name:'ChatToPaper',short_name:'ChatToPaper',start_url:'/',display:'standalone',background_color:'#f6f5ef',theme_color:'#25d366',description:'Convert WhatsApp, Telegram, Instagram, Messenger, iMessage and SMS conversations to printable PDFs.',icons:[{src:'/favicon.png',sizes:'1254x1254',type:'image/png',purpose:'any maskable'}]},null,2));
write('404.html',layout({title:'Page not found | ChatToPaper',description:'The requested ChatToPaper page could not be found.',canonical:`${SITE}/404`,robots:'noindex,follow',main:`<main class="article"><div class="eyebrow">404</div><h1>That page slipped away.</h1><p class="lede">Try the guide library or go back to the chat-to-PDF converter.</p><p><a class="btn" href="/blog/">Browse guides</a> <a class="btn" href="/">Go home</a></p></main>`}));

console.log(`Built converter + ${articles.length} articles + ${cats.length} category hubs. Sitemap URLs: ${sitemapUrls.length}.`);
// Notify IndexNow only on opted-in production builds. Select explicit, recent
// modification dates rather than the default sitemap date for unchanged pages.
if (process.env.SUBMIT_INDEXNOW === 'true' && process.env.VERCEL_ENV === 'production') (async () => {
  try {
    const { recentIndexNowUrls } = require('./scripts/indexnow-urls.cjs');
    const recentUrls = recentIndexNowUrls(sitemapUrls, SITE);
    if (!recentUrls.length) return;
    const keyLocation = new URL('/' + INDEXNOW_KEY + '.txt', SITE).href;
    const verification = await fetch(keyLocation, {redirect:'error', signal:AbortSignal.timeout(10000)});
    if (!verification.ok || (await verification.text()).trim() !== INDEXNOW_KEY) {
      console.warn('IndexNow skipped: public key file could not be validated.');
      return;
    }
    const payload = JSON.stringify({
      host: new URL(SITE).host,
      key: INDEXNOW_KEY,
      keyLocation,
      urlList: recentUrls
    });
    const response = await fetch('https://api.indexnow.org/indexnow', {
      method: 'POST',
      headers: {'content-type':'application/json; charset=utf-8','user-agent':'ChatToPaper-IndexNow/1.0'},
      body: payload,
      signal: AbortSignal.timeout(10000)
    });
    if (response.ok) console.log(`IndexNow accepted ${recentUrls.length} recently changed URLs (HTTP ${response.status}).`);
    else if (response.status === 403) console.warn('IndexNow HTTP 403: endpoint rejected key validation despite public key-file check; no automatic retry.');
    else console.warn(`IndexNow submission returned HTTP ${response.status}; deployment continues.`);
  } catch (error) {
    console.warn('IndexNow submission skipped:', error.message);
  }
})();
