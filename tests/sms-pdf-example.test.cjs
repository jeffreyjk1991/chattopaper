'use strict';
const test=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const path=require('node:path');
const importer=require('../src/sms-importer.js');

test('Public SMS XML example preserves documented text, UTC dates and senders',async()=>{
  const bytes=fs.readFileSync(path.join(__dirname,'../content/examples/sms-pdf-backup.xml'));
  const file={name:'sms-backup.xml',size:bytes.length,arrayBuffer:async()=>bytes.buffer.slice(bytes.byteOffset,bytes.byteOffset+bytes.byteLength)};
  const result=await importer.readFiles([file],{});
  assert.equal(result.platform,'sms');
  assert.equal(result.conversationTitle,'Alex');
  assert.equal(result.parsed.stats.messages,3);
  assert.deepEqual(result.parsed.participants,['Alex','You']);
  assert.equal(result.parsed.stats.firstDate,'2026-12-04');
  assert.equal(result.parsed.stats.lastDate,'2026-12-05');
  assert.equal(result.parsed.stats.photosReferenced,0);
  assert.deepEqual(result.parsed.messages.map(m=>[m.sender,m.dateKey,m.timeLabel,m.text]),[
    ['Alex','2026-12-04','09:15','Meet at the cafe?'],
    ['You','2026-12-04','09:20','Yes, 10 am works.'],
    ['Alex','2026-12-05','10:05','Thanks for meeting!']
  ]);
  assert.ok(result.warnings.some(w=>w.includes('MMS attachments are not imported')));
});
