/* serves the app and the check page, and prints what the phone reports */
const http = require('http'), fs = require('fs'), path = require('path'), T = { html: 'text/html', js: 'text/javascript', css: 'text/css', json: 'application/json', webp: 'image/webp', svg: 'image/svg+xml', woff2: 'font/woff2' };
http.createServer((q, r) => { const u = new URL(q.url, 'http://x'); if (u.pathname === '/log') { let b = ''; q.on('data', d => b += d).on('end', () => { fs.appendFileSync('ios.log', b + '\n'); console.log('PHONE', b); r.end(); }); return; }
  if (u.pathname === '/ack') { r.end(fs.existsSync('shots/' + u.searchParams.get('n') + '.png') ? '1' : '0'); return; }
  let f = decodeURIComponent(u.pathname); f = f.startsWith('/_t/') ? '.github/ios/' + f.slice(4) : 'web' + (f.endsWith('/') ? f + 'index.html' : f); fs.readFile(path.normalize(f), (e, b) => { r.writeHead(e ? 404 : 200, { 'content-type': T[f.split('.').pop()] || 'application/octet-stream' }); r.end(b); }); }).listen(8812);
