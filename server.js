const http = require('node:http');
const fs = require('node:fs');
const path = require('node:path');

const configuredRoot = process.env.STATIC_DIR || path.join(__dirname, 'dist');
const root = fs.existsSync(configuredRoot) ? path.resolve(configuredRoot) : path.resolve(__dirname);
const port = Number(process.env.PORT || 3000);
const contentTypes = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.css': 'text/css; charset=utf-8', '.json': 'application/json; charset=utf-8', '.svg': 'image/svg+xml' };

http.createServer((request, response) => {
  const pathname = decodeURIComponent(new URL(request.url, `http://${request.headers.host || 'localhost'}`).pathname);
  const requested = pathname === '/' ? '/index.html' : pathname;
  const filename = path.resolve(root, `.${requested}`);
  if (!filename.startsWith(root + path.sep) || !fs.existsSync(filename) || !fs.statSync(filename).isFile()) {
    response.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' });
    response.end('Not found');
    return;
  }
  response.writeHead(200, { 'Content-Type': contentTypes[path.extname(filename)] || 'application/octet-stream', 'X-Content-Type-Options': 'nosniff', 'Referrer-Policy': 'no-referrer' });
  fs.createReadStream(filename).pipe(response);
}).listen(port, '0.0.0.0', () => process.stdout.write(`Douala Road Test running on http://localhost:${port}\n`));
