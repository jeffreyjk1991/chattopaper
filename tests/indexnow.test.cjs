'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const {recentIndexNowUrls} = require('../scripts/indexnow-urls.cjs');
const site = 'https://chattopaper.com';
const now = new Date('2026-12-01T08:00:00Z');
test('IndexNow selects explicit recent dates across a month boundary', () => {
  const entries = [
    {loc:site+'/old/',lastmod:'2026-11-26'},
    {loc:site+'/recent/',lastmod:'2026-11-29'},
    {loc:site+'/yesterday/',lastmod:'2026-11-30'},
    {loc:site+'/today/',lastmod:'2026-12-01'},
    {loc:site+'/future/',lastmod:'2026-12-02'},
    {loc:site+'/default/'},
    {loc:site+'/bad/',lastmod:'2026-11-31'}
  ];
  assert.deepEqual(recentIndexNowUrls(entries,site,now),[site+'/recent/',site+'/yesterday/',site+'/today/']);
});
test('IndexNow filters other origins, query strings, fragments and duplicate URLs', () => {
  const urls=[site+'/a/',site+'/a/','https://www.chattopaper.com/a/','http://chattopaper.com/a/',site+'/a/?x=1',site+'/a/#x','not a URL'];
  assert.deepEqual(recentIndexNowUrls(urls.map(loc=>({loc,lastmod:'2026-12-01'})),site,now),[site+'/a/']);
});
