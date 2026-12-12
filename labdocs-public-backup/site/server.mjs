import fs from 'node:fs';
import http from 'node:http';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.dirname(fileURLToPath(import.meta.url));
const PORT = Number(process.env.PORT || 3000);
const HOST = process.env.HOST || '127.0.0.1';

const MIME_TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.mjs': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.gif': 'image/gif',
  '.webp': 'image/webp',
  '.svg': 'image/svg+xml',
  '.ico': 'image/x-icon',
  '.avif': 'image/avif',
  '.bmp': 'image/bmp',
  '.pdf': 'application/pdf',
  '.txt': 'text/plain; charset=utf-8',
  '.md': 'text/markdown; charset=utf-8',
  '.csv': 'text/csv; charset=utf-8',
  '.zip': 'application/zip',
  '.woff': 'font/woff',
  '.woff2': 'font/woff2',
  '.ttf': 'font/ttf',
  '.otf': 'font/otf',
};

function send(response, status, body, contentType = 'text/plain; charset=utf-8', headers = {}) {
  response.writeHead(status, { 'Content-Type': contentType, 'Cache-Control': 'no-cache', ...headers });
  response.end(body);
}

function safeDecode(value) { try { return decodeURIComponent(value); } catch { return ''; } }

function serveFile(request, response) {
  let pathname = safeDecode(new URL(request.url || '/', `http://${HOST}:${PORT}`).pathname);
  if (pathname === '/') pathname = '/index.html';

  const candidate = path.resolve(ROOT, `.${pathname}`);
  const rootWithSeparator = ROOT.endsWith(path.sep) ? ROOT : ROOT + path.sep;
  if (candidate !== ROOT && !candidate.startsWith(rootWithSeparator)) return send(response, 403, 'Forbidden');

  let file = candidate;
  if (fs.existsSync(file) && fs.statSync(file).isDirectory()) file = path.join(file, 'index.html');
  if (!fs.existsSync(file) || !fs.statSync(file).isFile()) {
    // Client-side routes can fall back to the app; missing static assets still return 404.
    if (!path.extname(pathname)) file = path.join(ROOT, 'index.html'); else return send(response, 404, 'Not found');
  }

  const extension = path.extname(file).toLowerCase();
  const contentType = MIME_TYPES[extension] || 'application/octet-stream';
  const stream = fs.createReadStream(file);
  response.writeHead(200, {
    'Content-Type': contentType,
    'Content-Length': fs.statSync(file).size,
    'Cache-Control': extension === '.html' ? 'no-cache' : 'public, max-age=300',
  });
  stream.pipe(response);
  stream.on('error', () => { if (!response.headersSent) send(response, 500, 'Read error'); else response.destroy(); });
}

const server = http.createServer((request, response) => {
  if (request.method !== 'GET' && request.method !== 'HEAD') return send(response, 405, 'Method not allowed', 'text/plain; charset=utf-8', { Allow: 'GET, HEAD' });
  if (request.method === 'HEAD') {
    // Reuse GET path resolution but discard body.
    const originalEnd = response.end;
    response.end = function (chunk, encoding, callback) { return originalEnd.call(this, null, encoding, callback); };
  }
  serveFile(request, response);
});

server.listen(PORT, HOST, () => {
  console.log(`Atom LabDocs local server running at http://${HOST}:${PORT}`);
  console.log(`Serving ${ROOT}`);
});
