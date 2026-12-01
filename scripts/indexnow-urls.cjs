'use strict';
// Only explicit, valid lastmod values from today or the previous two UTC
// calendar days are eligible. Never notify for an unrelated origin.
function recentIndexNowUrls(entries, site, now = new Date()) {
  const today = now.toISOString().slice(0, 10);
  const cutoff = new Date(Date.parse(today + 'T00:00:00Z') - 2 * 86400000).toISOString().slice(0, 10);
  const origin = new URL(site).origin;
  const urls = new Set();
  for (const entry of entries) {
    const date = entry.lastmod;
    if (typeof date !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(date) || date < cutoff || date > today) continue;
    const parsed = new Date(date + 'T00:00:00Z');
    if (!Number.isFinite(parsed.getTime()) || parsed.toISOString().slice(0, 10) !== date) continue;
    let url;
    try { url = new URL(entry.loc); } catch { continue; }
    if (url.origin === origin && !url.username && !url.password && !url.search && !url.hash) urls.add(url.href);
  }
  return [...urls];
}
module.exports = { recentIndexNowUrls };
