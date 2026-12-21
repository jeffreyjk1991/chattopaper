'use strict';
const test=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const path=require('node:path');
const importer=require('../src/structured-importer.js');

test('Public Telegram PDF example preserves the documented senders, dates and text',async()=>{
  const bytes=fs.readFileSync(path.join(__dirname,'../content/examples/telegram-pdf-result.json'));
  const source={name:'result.json',size:bytes.length,arrayBuffer:async()=>bytes.buffer.slice(bytes.byteOffset,bytes.byteOffset+bytes.byteLength)};
  const result=await importer.readFiles([source],{});
  assert.equal(result.platform,'telegram');
  assert.equal(result.conversationTitle,'Fictional cafe plans');
  assert.equal(result.parsed.stats.messages,3);
  assert.deepEqual(result.parsed.participants,['Alex','Sam']);
  assert.equal(result.parsed.stats.firstDate,'2026-12-04');
  assert.equal(result.parsed.stats.lastDate,'2026-12-05');
  assert.equal(result.parsed.stats.photosReferenced,0);
  assert.deepEqual(result.parsed.messages.map(m=>[m.sender,m.dateKey,m.timeLabel,m.text]),[
    ['Alex','2026-12-04','09:15','Meet at the cafe?'],
    ['Sam','2026-12-04','09:20','Yes, 10 am works.'],
    ['Alex','2026-12-05','10:05','Thanks for meeting!']
  ]);
});
