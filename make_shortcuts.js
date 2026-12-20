// Writes a small redirect page for every short address (/russian, /ru, /chinese…), so they work as real
// pages. Run after changing languages.js:   node make_shortcuts.js
const fs = require('fs');
global.window = {};
require('./languages.js');
const made = [];
for (const l of window.LANGUAGES) {
  // A course taught in another language has a name in that language ("Inglés para hispanohablantes"),
  // so its short addresses come from its code and also only.
  const own = l.from && l.from !== 'en' ? [] : [l.name];
  const names = new Set([l.code, ...own, ...(l.also || [])].map(n => n.toLowerCase().replace(/\s+/g, '-')));
  for (const n of own) if (n.includes(' ')) for (const w of n.toLowerCase().split(' ')) names.add(w);
  for (const n of names) {
    if (!/^[a-z-]+$/.test(n)) continue;
    const to = `/${l.path}/`;
    const title = l.title || `Learn ${l.name} by Ear`;
    fs.mkdirSync(n, { recursive: true });
    fs.writeFileSync(`${n}/index.html`, `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <title>${title}</title>
  <meta http-equiv="refresh" content="0; url=${to}">
  <link rel="canonical" href="${to}">
  <script>location.replace(${JSON.stringify(to)} + location.search + location.hash);</script>
</head>
<body><p>Taking you to <a href="${to}">${title}</a>…</p></body>
</html>
`);
    made.push(n);
  }
}
fs.writeFileSync('shortcuts.txt', made.sort().join('\n') + '\n');
console.log(made.length, 'short addresses:', made.join(' '));
