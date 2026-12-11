// Zero-dependency static server for Render.
// Build command: echo "no build needed"
// Start command: node claude/server.js
const http = require('http');
const fs = require('fs');
const path = require('path');

const ROOT = __dirname; // serves the claude/ folder
const PORT = process.env.PORT || 3000;
const TYPES = {
  '.html': 'text/html; charset=utf-8', '.js': 'text/javascript', '.css': 'text/css',
  '.json': 'application/json', '.png': 'image/png', '.jpg': 'image/jpeg', '.svg': 'image/svg+xml',
  '.ico': 'image/x-icon', '.md': 'text/plain; charset=utf-8'
};

http.createServer((req, res) => {
  let urlPath;
  try { urlPath = decodeURIComponent(new URL(req.url, 'http://x').pathname); }
  catch (e) { res.writeHead(400); return res.end('Bad request'); }

  if (urlPath === '/' || urlPath === '') {
    res.writeHead(302, { Location: '/orbit-hopper/' });
    return res.end();
  }
  if (urlPath === '/healthz') { res.writeHead(200); return res.end('ok'); }

  let file = path.normalize(path.join(ROOT, urlPath));
  if (!file.startsWith(ROOT) || path.basename(file) === 'server.js') { res.writeHead(403); return res.end('Forbidden'); }

  fs.stat(file, (err, st) => {
    if (!err && st.isDirectory()) {
      if (!urlPath.endsWith('/')) { res.writeHead(301, { Location: urlPath + '/' }); return res.end(); }
      file = path.join(file, 'index.html');
    }
    fs.readFile(file, (err2, data) => {
      if (err2) { res.writeHead(404, { 'Content-Type': 'text/plain' }); return res.end('Not found'); }
      res.writeHead(200, { 'Content-Type': TYPES[path.extname(file)] || 'application/octet-stream' });
      res.end(data);
    });
  });
}).listen(PORT, () => console.log('Listening on ' + PORT));
