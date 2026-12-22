import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const PORT = Number(process.env.PORT) || 3000;

const MIME_TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.png': 'image/png',
  '.webp': 'image/webp',
  '.svg': 'image/svg+xml',
  '.ico': 'image/x-icon',
  '.mp4': 'video/mp4',
  '.woff2': 'font/woff2',
};

const ALLOWED_STATIC = new Set(['/index.html', '/style.css', '/script.js']);

function resolveSafePath(urlPath) {
  let cleanPath;
  try {
    cleanPath = decodeURIComponent(urlPath.split('?')[0]);
  } catch {
    return null;
  }

  if (cleanPath === '/' || cleanPath === '') {
    return path.join(__dirname, 'index.html');
  }

  if (ALLOWED_STATIC.has(cleanPath)) {
    return path.join(__dirname, cleanPath.slice(1));
  }

  if (cleanPath.startsWith('/assets/') || cleanPath.startsWith('/images/')) {
    const resolved = path.resolve(__dirname, '.' + cleanPath);
    if (
      resolved.startsWith(path.join(__dirname, 'assets') + path.sep) ||
      resolved.startsWith(path.join(__dirname, 'images') + path.sep)
    ) {
      return resolved;
    }
  }

  return null;
}

const server = http.createServer((req, res) => {
  const filePath = resolveSafePath(req.url || '/');

  if (!filePath || !fs.existsSync(filePath) || fs.statSync(filePath).isDirectory()) {
    const fallback = path.join(__dirname, 'index.html');
    res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' });
    fs.createReadStream(fallback).pipe(res);
    return;
  }

  const ext = path.extname(filePath).toLowerCase();
  const contentType = MIME_TYPES[ext] || 'application/octet-stream';
  res.writeHead(200, { 'Content-Type': contentType });
  fs.createReadStream(filePath).pipe(res);
});

server.listen(PORT, '0.0.0.0', () => {
  console.log(`Sunshine Ayurveda static server running on http://localhost:${PORT}`);
});
