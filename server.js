'use strict';

/**
 * Local preview:
 *   /                    -> index.html with HTTP 200
 *   /index.html          -> index.html with HTTP 200
 *   /assets/<file>       -> local SVG artwork with HTTP 200
 *   every other path     -> 404.html with a real HTTP 404
 */
const http = require('http');
const fs = require('fs');
const path = require('path');

const PORT = Number(process.env.PORT) || 4173;
const HOST = process.env.HOST || '127.0.0.1';
const ASSETS = path.join(__dirname, 'assets');

const types = {
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.webp': 'image/webp',
  '.gif': 'image/gif'
};

function assetFile(pathname) {
  if (!pathname.startsWith('/assets/')) return null;
  const relative = pathname.slice('/assets/'.length);
  if (!relative || relative.includes('..') || relative.includes('\\') || relative.includes('/')) return null;
  const type = types[path.extname(relative).toLowerCase()];
  if (!type) return null;
  const file = path.join(ASSETS, relative);
  try {
    if (!fs.statSync(file).isFile()) return null;
  } catch (error) {
    return null;
  }
  return { file, status: 200, type };
}

function routeFor(rawUrl) {
  let pathname = '/';
  try {
    pathname = new URL(rawUrl, 'http://localhost').pathname;
  } catch (error) {
    return { file: path.join(__dirname, '404.html'), status: 404, type: 'text/html; charset=utf-8' };
  }

  if (pathname === '/' || pathname === '/index.html') {
    return { file: path.join(__dirname, 'index.html'), status: 200, type: 'text/html; charset=utf-8' };
  }

  const asset = assetFile(pathname);
  if (asset) return asset;

  return { file: path.join(__dirname, '404.html'), status: 404, type: 'text/html; charset=utf-8' };
}

const server = http.createServer((req, res) => {
  if (req.method !== 'GET' && req.method !== 'HEAD') {
    res.writeHead(405, { Allow: 'GET, HEAD', 'Content-Type': 'text/plain; charset=utf-8' });
    res.end('Method not allowed');
    return;
  }

  const route = routeFor(req.url);

  fs.stat(route.file, (error, stat) => {
    if (error || !stat.isFile()) {
      res.writeHead(500, { 'Content-Type': 'text/plain; charset=utf-8' });
      res.end(`${path.basename(route.file)} is missing.`);
      return;
    }

    res.writeHead(route.status, {
      'Content-Type': route.type,
      'Content-Length': stat.size,
      'Cache-Control': 'no-store',
      'X-Content-Type-Options': 'nosniff',
      'Referrer-Policy': 'strict-origin-when-cross-origin'
    });
    console.log(`${req.method} ${req.url} -> ${route.status} (${path.relative(__dirname, route.file)})`);

    if (req.method === 'HEAD') {
      res.end();
      return;
    }

    const stream = fs.createReadStream(route.file);
    stream.on('error', () => res.destroy());
    stream.pipe(res);
  });
});

server.listen(PORT, HOST, () => {
  console.log(`Preview on http://${HOST}:${PORT}/`);
  console.log('/ is 200; /assets/* is 200; every missing path is 404.');
});
