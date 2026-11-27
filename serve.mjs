import http from 'node:http';
import fs from 'node:fs/promises';
import { createReadStream } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT_DIR = path.resolve(path.dirname(fileURLToPath(import.meta.url)));
const HOST = '127.0.0.1';
const DEFAULT_PORT = 4180;
const MAX_PORT_OFFSET = 20;

const MIME_TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.mjs': 'text/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.gif': 'image/gif',
  '.webp': 'image/webp',
  '.svg': 'image/svg+xml',
  '.ico': 'image/x-icon',
  '.woff2': 'font/woff2',
  '.woff': 'font/woff',
  '.ttf': 'font/ttf',
  '.txt': 'text/plain; charset=utf-8',
};

const NO_CACHE_HEADERS = {
  'Cache-Control': 'no-store, no-cache, must-revalidate, proxy-revalidate',
  Pragma: 'no-cache',
  Expires: '0',
  'X-Content-Type-Options': 'nosniff',
};

function parseBasePort() {
  const raw = process.env.PORT;
  if (!raw) return DEFAULT_PORT;
  const parsed = Number.parseInt(raw, 10);
  if (!Number.isInteger(parsed) || parsed < 1 || parsed > 65535) {
    return DEFAULT_PORT;
  }
  return parsed;
}

function sendText(res, statusCode, message, method = 'GET') {
  const body = Buffer.from(message, 'utf8');
  res.writeHead(statusCode, {
    ...NO_CACHE_HEADERS,
    'Content-Type': 'text/plain; charset=utf-8',
    'Content-Length': body.length,
  });
  if (method === 'HEAD') {
    res.end();
    return;
  }
  res.end(body);
}

function resolveSafePath(rawPathname) {
  let decoded;
  try {
    decoded = decodeURIComponent(rawPathname);
  } catch {
    return { error: 400, message: '400 Bad Request: Malformed URL encoding' };
  }

  if (decoded.includes('\0')) {
    return { error: 400, message: '400 Bad Request: Invalid path character' };
  }

  const normalizedSlashes = decoded.replace(/\\/g, '/');
  const trimmed = normalizedSlashes.replace(/^\/+/, '');
  const candidate = path.resolve(ROOT_DIR, trimmed);

  const relative = path.relative(ROOT_DIR, candidate);
  if (relative.startsWith('..') || path.isAbsolute(relative)) {
    return { error: 403, message: '403 Forbidden: Path traversal blocked' };
  }

  return { filePath: candidate };
}

async function handleRequest(req, res) {
  const method = req.method || 'GET';
  if (method !== 'GET' && method !== 'HEAD') {
    sendText(res, 405, '405 Method Not Allowed', method);
    return;
  }

  const rawUrl = req.url || '/';
  const rawPath = rawUrl.split('?')[0];
  let parsedUrl;
  try {
    parsedUrl = new URL(rawUrl, `http://${HOST}`);
  } catch {
    sendText(res, 400, '400 Bad Request', method);
    return;
  }

  const rawResolved = resolveSafePath(rawPath);
  if (rawResolved.error) {
    sendText(res, rawResolved.error, rawResolved.message, method);
    return;
  }

  const resolved = resolveSafePath(parsedUrl.pathname);
  if (resolved.error) {
    sendText(res, resolved.error, resolved.message, method);
    return;
  }

  let targetPath = resolved.filePath;
  let stat;
  try {
    stat = await fs.stat(targetPath);
    if (stat.isDirectory()) {
      targetPath = path.join(targetPath, 'index.html');
      stat = await fs.stat(targetPath);
    }
  } catch {
    if (parsedUrl.pathname === '/favicon.ico') {
      const fallbacks = [
        path.join(ROOT_DIR, 'assets', 'sticker.png'),
        path.join(ROOT_DIR, 'assets', 'logo.png'),
      ];
      let foundFallback = false;
      for (const fallbackPath of fallbacks) {
        try {
          const fbStat = await fs.stat(fallbackPath);
          if (fbStat.isFile()) {
            targetPath = fallbackPath;
            stat = fbStat;
            foundFallback = true;
            break;
          }
        } catch {
          // Try next fallback asset
        }
      }
      if (!foundFallback) {
        res.writeHead(204, NO_CACHE_HEADERS);
        res.end();
        return;
      }
    } else {
      sendText(res, 404, '404 Not Found', method);
      return;
    }
  }

  if (!stat.isFile()) {
    sendText(res, 404, '404 Not Found', method);
    return;
  }

  try {
    const [realRoot, realTarget] = await Promise.all([
      fs.realpath(ROOT_DIR),
      fs.realpath(targetPath),
    ]);
    const realRel = path.relative(realRoot, realTarget);
    if (realRel.startsWith('..') || path.isAbsolute(realRel)) {
      sendText(res, 403, '403 Forbidden', method);
      return;
    }
  } catch {
    sendText(res, 404, '404 Not Found', method);
    return;
  }

  const ext = path.extname(targetPath).toLowerCase();
  const contentType = MIME_TYPES[ext] || 'application/octet-stream';

  res.writeHead(200, {
    ...NO_CACHE_HEADERS,
    'Content-Type': contentType,
    'Content-Length': stat.size,
  });

  if (method === 'HEAD') {
    res.end();
    return;
  }

  const stream = createReadStream(targetPath);
  stream.on('error', () => {
    if (!res.headersSent) {
      sendText(res, 500, '500 Internal Server Error', method);
    } else {
      res.destroy();
    }
  });
  stream.pipe(res);
}

function listenOnPort(server, port) {
  return new Promise((resolve, reject) => {
    const onError = (err) => {
      server.off('listening', onListening);
      reject(err);
    };
    const onListening = () => {
      server.off('error', onError);
      resolve(port);
    };
    server.once('error', onError);
    server.once('listening', onListening);
    server.listen(port, HOST);
  });
}

async function startServer() {
  const basePort = parseBasePort();
  const server = http.createServer((req, res) => {
    handleRequest(req, res).catch(() => {
      if (!res.headersSent) {
        sendText(res, 500, '500 Internal Server Error', req.method);
      } else {
        res.destroy();
      }
    });
  });

  let boundPort = null;
  for (let offset = 0; offset <= MAX_PORT_OFFSET; offset += 1) {
    const candidatePort = basePort + offset;
    if (candidatePort > 65535) break;
    try {
      boundPort = await listenOnPort(server, candidatePort);
      break;
    } catch (err) {
      if (err && err.code === 'EADDRINUSE') {
        continue;
      }
      throw err;
    }
  }

  if (boundPort === null) {
    console.error(
      `Failed to bind a port between ${basePort} and ${Math.min(basePort + MAX_PORT_OFFSET, 65535)}.`
    );
    process.exit(1);
  }

  console.log(`Ms. Peet's Treats website server running at http://${HOST}:${boundPort}/`);
  console.log(`Serving directory: ${ROOT_DIR}`);

  const shutdown = () => {
    server.close(() => {
      process.exit(0);
    });
    setTimeout(() => process.exit(0), 2000).unref();
  };

  process.on('SIGINT', shutdown);
  process.on('SIGTERM', shutdown);
}

startServer().catch((err) => {
  console.error('Server startup error:', err);
  process.exit(1);
});
