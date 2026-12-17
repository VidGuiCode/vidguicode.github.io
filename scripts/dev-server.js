/**
 * Local dev server — serves the site from the project root on
 * http://127.0.0.1:3000 (override with PORT). Intended only for local
 * preview; do not expose this publicly.
 *
 * Security note: paths are resolved against the project root and any
 * resolved path that escapes the root (via ../, symlinks, etc.) is
 * rejected with a 404. Dotfiles and files that the build excludes
 * (.env, .git, .claude, etc.) are also blocked so local previews
 * match what production would serve.
 *
 * Usage: node scripts/dev-server.js   (or: npm run dev)
 */

const http = require('http');
const fs = require('fs');
const path = require('path');
const url = require('url');

const PORT = parseInt(process.env.PORT, 10) || 3000;
const ROOT = fs.realpathSync(path.resolve(__dirname, '..'));
const { isPublic, isWithdrawn } = require('./public-files.js');

const MIME_TYPES = {
    '.html': 'text/html; charset=utf-8',
    '.css':  'text/css; charset=utf-8',
    '.js':   'application/javascript; charset=utf-8',
    '.mjs':  'application/javascript; charset=utf-8',
    '.json': 'application/json; charset=utf-8',
    '.svg':  'image/svg+xml',
    '.png':  'image/png',
    '.jpg':  'image/jpeg',
    '.jpeg': 'image/jpeg',
    '.gif':  'image/gif',
    '.webp': 'image/webp',
    '.avif': 'image/avif',
    '.ico':  'image/x-icon',
    '.woff': 'font/woff',
    '.woff2':'font/woff2',
    '.ttf':  'font/ttf',
    '.eot':  'application/vnd.ms-fontobject',
    '.map':  'application/json; charset=utf-8',
    '.pdf': 'application/pdf',
    '.txt':  'text/plain; charset=utf-8',
    '.xml':  'application/xml; charset=utf-8'
};

function pathIsBlocked(absPath) {
    const file = path.relative(ROOT, absPath).split(path.sep).join('/');
    if (!isPublic(file)) return true;
    try {
        return fs.realpathSync(absPath) !== absPath || isWithdrawn(absPath);
    } catch {
        return true;
    }
}

function send(res, status, body, headers = {}) {
    res.writeHead(status, { 'Cache-Control': 'no-cache', ...headers });
    res.end(body);
}

const server = http.createServer((req, res) => {
    let pathname;
    try {
        pathname = decodeURIComponent(url.parse(req.url).pathname || '/');
    } catch {
        return send(res, 400, 'Bad Request');
    }
    if (pathname === '/') pathname = '/index.html';

    const requested = path.resolve(ROOT, '.' + pathname);
    const resolved = path.extname(requested) ? requested : requested + '.html';
    const found = !pathIsBlocked(resolved);
    const file = found ? resolved : path.join(ROOT, '404.html');
    if (!found && pathIsBlocked(file)) return send(res, 404, 'Not Found');
    fs.readFile(file, (err, body) => {
        if (err) return send(res, 404, 'Not Found');
        const type = MIME_TYPES[path.extname(file).toLowerCase()] || 'application/octet-stream';
        send(res, found ? 200 : 404, body, { 'Content-Type': type });
    });
});

server.listen(PORT, '127.0.0.1', () => {
    console.log(`Dev server running at http://127.0.0.1:${PORT}`);
    console.log('Serving from:', ROOT);
    console.log('Press Ctrl+C to stop');
});
