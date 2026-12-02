import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const DIST_DIR = path.join(__dirname, 'dist');
const PORT = Number(process.env.PORT || 1818);
const UMAMI_INTERNAL_URL = process.env.UMAMI_INTERNAL_URL || 'http://127.0.0.1:3000';

const MIME_TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.webp': 'image/webp',
  '.ico': 'image/x-icon',
  '.json': 'application/json; charset=utf-8',
  '.pdf': 'application/pdf',
  '.woff2': 'font/woff2',
};

function proxyToUmami(req, res, targetPath) {
  const upstream = new URL(targetPath, UMAMI_INTERNAL_URL);

  const headers = {
    'user-agent': req.headers['user-agent'] || '',
    'content-type': req.headers['content-type'] || 'application/json',
    'accept-language': req.headers['accept-language'] || '',
    'x-forwarded-for':
      req.headers['cf-connecting-ip'] ||
      req.headers['x-forwarded-for'] ||
      req.socket.remoteAddress ||
      '',
  };

  if (req.headers['content-length']) {
    headers['content-length'] = req.headers['content-length'];
  }

  const proxyReq = http.request(
    {
      hostname: upstream.hostname,
      port: upstream.port || 80,
      path: upstream.pathname + upstream.search,
      method: req.method,
      headers,
      timeout: 5000,
    },
    (proxyRes) => {
      res.writeHead(proxyRes.statusCode || 502, {
        'content-type': proxyRes.headers['content-type'] || 'application/octet-stream',
        'cache-control':
          targetPath === '/script.js' ? 'public, max-age=3600' : 'no-store',
      });
      proxyRes.pipe(res);
    }
  );

  proxyReq.on('error', () => {
    if (!res.headersSent) {
      res.writeHead(502);
      res.end('Analytics upstream unavailable');
    }
  });

  req.pipe(proxyReq);
}

const server = http.createServer((req, res) => {
  const urlPath = (req.url || '/').split('?')[0];

  // Proxy estricto: SOLO script.js y /api/send (panel admin de Umami nunca expuesto)
  if (req.method === 'GET' && urlPath === '/stats/script.js') {
    return proxyToUmami(req, res, '/script.js');
  }
  if (req.method === 'POST' && urlPath === '/stats/api/send') {
    return proxyToUmami(req, res, '/api/send');
  }

  // Archivos estáticos de dist/ con protección Path Traversal
  const safePath = path.normalize(urlPath).replace(/^(\.\.[/\\])+/, '');
  let filePath = path.join(DIST_DIR, safePath === '/' ? 'index.html' : safePath);

  if (!filePath.startsWith(DIST_DIR)) {
    res.writeHead(403);
    res.end('Forbidden');
    return;
  }

  if (!fs.existsSync(filePath) || fs.statSync(filePath).isDirectory()) {
    filePath = path.join(DIST_DIR, 'index.html');
  }

  const ext = path.extname(filePath).toLowerCase();
  const isAsset = urlPath.startsWith('/assets/');
  res.writeHead(200, {
    'content-type': MIME_TYPES[ext] || 'application/octet-stream',
    'cache-control': isAsset ? 'public, max-age=31536000, immutable' : 'no-cache',
  });
  fs.createReadStream(filePath).pipe(res);
});

server.listen(PORT, '0.0.0.0', () => {
  console.log(`[Portafolio] Sirviendo dist/ en http://0.0.0.0:${PORT} (proxy Umami -> ${UMAMI_INTERNAL_URL})`);
});
