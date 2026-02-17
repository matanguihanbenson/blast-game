// Minimal static server for local development (no dependencies).
// Usage: node server.js

import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const PORT = Number(process.env.PORT) || 5173;
const ROOT = path.dirname(fileURLToPath(import.meta.url));

const MIME = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.gif': 'image/gif',
  '.svg': 'image/svg+xml; charset=utf-8',
  '.webp': 'image/webp',
  '.mp3': 'audio/mpeg',
  '.wav': 'audio/wav',
  '.ogg': 'audio/ogg',
  '.txt': 'text/plain; charset=utf-8',
  '.woff': 'font/woff',
  '.woff2': 'font/woff2',
  '.otf': 'font/otf',
};

function safeJoin(root, urlPath) {
  // Normalize & prevent path traversal
  const normalized = path
    .normalize(urlPath)
    .replace(/^([/\\])+/, '')
    .replace(/\0/g, '');
  return path.join(root, normalized);
}

function sendFile(res, filePath) {
  const ext = path.extname(filePath).toLowerCase();
  res.statusCode = 200;
  res.setHeader('Content-Type', MIME[ext] || 'application/octet-stream');
  res.setHeader('Cache-Control', 'no-cache');

  const stream = fs.createReadStream(filePath);
  stream.on('error', () => {
    res.statusCode = 500;
    res.end('Server error');
  });
  stream.pipe(res);
}

const server = http.createServer((req, res) => {
  try {
    const rawUrl = req.url || '/';
    const urlObj = new URL(rawUrl, `http://${req.headers.host || 'localhost'}`);
    let pathname = decodeURIComponent(urlObj.pathname);

    if (pathname === '/') pathname = '/index.html';

    const filePath = safeJoin(ROOT, pathname);

    fs.stat(filePath, (err, stat) => {
      if (!err && stat.isFile()) {
        return sendFile(res, filePath);
      }

      // SPA fallback for non-file routes
      const indexPath = path.join(ROOT, 'index.html');
      fs.stat(indexPath, (idxErr, idxStat) => {
        if (!idxErr && idxStat.isFile()) {
          res.statusCode = 200;
          res.setHeader('Content-Type', MIME['.html']);
          res.setHeader('Cache-Control', 'no-cache');
          fs.createReadStream(indexPath).pipe(res);
        } else {
          res.statusCode = 404;
          res.setHeader('Content-Type', 'text/plain; charset=utf-8');
          res.end('Not found');
        }
      });
    });
  } catch {
    res.statusCode = 400;
    res.setHeader('Content-Type', 'text/plain; charset=utf-8');
    res.end('Bad request');
  }
});

server.listen(PORT, '0.0.0.0', () => {
  console.log(`Blast dev server running:`);
  console.log(`- http://localhost:${PORT}`);
});
