'use strict';
const test=require('node:test'),assert=require('node:assert/strict');
const ChatImport=require('../src/importer.js'),ChatStructuredImport=require('../src/structured-importer.js'),ChatSmsImport=require('../src/sms-importer.js'),ChatAppleMessages=require('../src/apple-messages.js'),WrappedImport=require('../src/wrapped-import.js'),Wrapped=require('../src/wrapped-core.js');
const deps={ChatImport,ChatStructuredImport,ChatSmsImport,ChatAppleMessages};
const file=(name,content)=>{const bytes=Buffer.from(content);return {name,size:bytes.length,arrayBuffer:async()=>bytes.buffer.slice(bytes.byteOffset,bytes.byteOffset+bytes.byteLength)}};
const stats=s=>Wrapped.analyze(s.parsed.messages,'2026');
test('Wrapped accepts WhatsApp TXT via shared importer',async()=>{const s=await WrappedImport.readFiles([file('chat.txt','[1/1/2026, 10:00 AM] Alex: hello\n[1/1/2026, 11:00 AM] Sam: hi')],{},deps);assert.equal(s.platform,'whatsapp');assert.equal(Wrapped.analyze(ChatImport.parse(s.text).messages,'2026').total,2)});
test('Wrapped accepts Telegram JSON and selects the requested thread',async()=>{const row=(name,id)=>({id,name,messages:[{id:1,type:'message',date:'2026-01-01T01:00:00',from:name,text:'Hi 💀'}]});const f=file('result.json',JSON.stringify({chats:{list:[row('Alex',1),row('Sam',2)]}}));const a=await WrappedImport.readFiles([f],{},deps);assert.equal(a.needsConversation,true);assert.equal(a.choices.length,2);const s=await WrappedImport.readFiles([f],{conversationId:a.choices[1].id},deps);assert.equal(s.platform,'telegram');assert.equal(stats(s).total,1);assert.equal(stats(s).participants[0][0],'Sam')});
test('Wrapped accepts Meta JSON for Instagram and Messenger, counting multi-photo messages once',async()=>{const f=file('message_1.json',JSON.stringify({title:'Friends',participants:[{name:'Alex'},{name:'Sam'}],messages:[{sender_name:'Alex',timestamp_ms:Date.UTC(2026,0,1),content:'Hi 💀',photos:[{uri:'a.jpg'},{uri:'b.jpg'}]},{sender_name:'Sam',timestamp_ms:Date.UTC(2026,0,2),content:'Hi'}]}));const s=await WrappedImport.readFiles([f],{},deps);assert.equal(s.platform,'meta');assert.equal(stats(s).total,2);assert.equal(WrappedImport.label(s.platform,'instagram'),'Instagram');assert.equal(WrappedImport.label(s.platform,'messenger'),'Messenger');assert.equal(WrappedImport.clock(s.platform),'UTC')});
test('Wrapped accepts SMS XML and isolates selected contact',async()=>{const f=file('sms.xml','<smses count="2"><sms address="123" contact_name="Alex" type="1" date="'+Date.UTC(2026,0,1)+'" body="Hello"/><sms address="456" contact_name="Sam" type="2" date="'+Date.UTC(2026,0,2)+'" body="Hi"/></smses>');const a=await WrappedImport.readFiles([f],{},deps);assert.equal(a.choices.length,2);const s=await WrappedImport.readFiles([f],{conversationId:a.choices[0].id},deps);assert.equal(s.platform,'sms');assert.equal(stats(s).total,1)});
test('Wrapped dispatches Apple Messages database to existing tested reader',async()=>{const row={sender:'You',timestamp:Date.UTC(2026,0,1),dateKey:'2026-01-01',text:'Hello'};let calls=0;const d={...deps,ChatAppleMessages:{readFiles:async(files,opts)=>{calls++;assert.equal(files[0].name,'chat.db');return opts.conversationId?{platform:'imessage',parsed:{messages:[row]}}:{needsConversation:true,choices:[{id:'apple:1'}]}}}};const f=file('chat.db','stub for dispatcher test');assert.equal((await WrappedImport.readFiles([f],{},d)).needsConversation,true);const s=await WrappedImport.readFiles([f],{conversationId:'apple:1'},d);assert.equal(stats(s).total,1);assert.equal(calls,2)});
test('Wrapped rejects unsupported formats',async()=>{await assert.rejects(WrappedImport.readFiles([file('image.png','bad')],{},deps),/Unsupported file/)});

// Validate the exact downloadable synthetic example, not a separate hand-written fixture.
test('Public Instagram Wrapped example produces the documented year and all-time results',async()=>{
 const raw=require('node:fs').readFileSync(require('node:path').join(__dirname,'../content/examples/instagram-wrapped-message_1.json'),'utf8');
 const s=await WrappedImport.readFiles([file('message_1.json',raw)],{},deps);
 assert.equal(s.platform,'meta');
 const recap=stats(s);
 assert.equal(recap.total,5);
 assert.deepEqual(recap.participants,[['Alex',3],['Sam',2]]);
 assert.deepEqual(recap.day,['2026-12-04',3]);
 assert.equal(recap.activeDays,3);
 assert.equal(recap.streak,3);
 assert.equal(Wrapped.analyze(s.parsed.messages,'all').total,6);
 assert.deepEqual(Wrapped.years(s.parsed.messages),['2026','2025']);
});
