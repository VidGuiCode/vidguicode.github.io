/**
 * Pre-deploy preflight: runs a battery of cheap checks and prints a
 * pass/fail summary.
 *
 * Checks:
 *   1. Translations audit — every data-i18n key has all 5 languages
 *   2. Shared project components — page shell, viewer, and download cards
 *   3. Image hygiene — no raw originals under assets/img/ over a size
 *      threshold that should have been optimized first
 *   4. Sitemap coverage and editorial project dates
 *   5. Gitignored files not accidentally staged (index-school.html etc.)
 *
 * Exit code is 0 when everything passes, 1 when at least one check
 * fails, 2 when the script itself crashes. Pass --fix to auto-apply
 * the few safe fixes (currently: none; reserved for future).
 *
 * Usage: node scripts/preflight.js
 */

const fs = require('fs');
const path = require('path');
const { spawnSync } = require('child_process');

const ROOT = path.resolve(__dirname, '..');
const IMG_SIZE_WARN_BYTES = 500 * 1024;       // 500 KB
const IMG_SIZE_FAIL_BYTES = 2 * 1024 * 1024;  // 2 MB

function header(title) {
    console.log(`\n== ${title} ==`);
}

function walk(dir, filterFn, out = []) {
    if (!fs.existsSync(dir)) return out;
    for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
        if (entry.name.startsWith('.') || entry.name === 'node_modules' || entry.name === 'dist') continue;
        const full = path.join(dir, entry.name);
        if (entry.isDirectory()) walk(full, filterFn, out);
        else if (filterFn(full)) out.push(full);
    }
    return out;
}

function check(label, fn) {
    try {
        const { pass, details } = fn();
        const tag = pass ? 'OK  ' : 'FAIL';
        console.log(`[${tag}] ${label}`);
        if (details && details.length) {
            for (const d of details) console.log(`      - ${d}`);
        }
        return pass;
    } catch (err) {
        console.log(`[ERR ] ${label}: ${err.message}`);
        return false;
    }
}

function runTranslationsAudit() {
    header('Translations audit');
    const result = spawnSync(process.execPath, [path.join(__dirname, 'audit-translations.js'), '--quiet'], {
        cwd: ROOT,
        stdio: 'inherit'
    });
    return result.status === 0;
}

function checkImageSizes() {
    header('Image hygiene');
    return check('no oversize images under assets/img/', () => {
        const imgs = walk(path.join(ROOT, 'assets/img'), p => /\.(png|jpe?g|webp|avif|gif)$/i.test(p));
        const warn = [];
        const fail = [];
        for (const img of imgs) {
            const size = fs.statSync(img).size;
            const rel = path.relative(ROOT, img).replace(/\\/g, '/');
            if (size >= IMG_SIZE_FAIL_BYTES) fail.push(`${rel} (${(size / 1024 / 1024).toFixed(2)} MB) — run clean-image + optimize-images`);
            else if (size >= IMG_SIZE_WARN_BYTES) warn.push(`${rel} (${(size / 1024).toFixed(0)} KB) — consider optimizing`);
        }
        return {
            pass: fail.length === 0,
            details: [...fail, ...warn]
        };
    });
}

function checkSitemapCoverage() {
    header('Sitemap coverage');
    return check('sitemap coverage and project update dates', () => {
        const { syncProjectDates, origin: siteOrigin } = require('./project-dates.js');
        const xml = fs.readFileSync(path.join(ROOT, 'sitemap.xml'), 'utf8');
        const routes = new Set();
        const details = [];
        for (const [, entry] of xml.matchAll(/<url>([\s\S]*?)<\/url>/g)) {
            const loc = entry.match(/<loc>([^<]+)<\/loc>/)?.[1];
            if (!loc) {
                details.push('missing <loc> in sitemap entry');
                continue;
            }
            const { origin, pathname } = new URL(loc);
            if (origin !== siteOrigin) details.push('unexpected origin: ' + origin);
            if (routes.has(pathname)) details.push('duplicate sitemap route: ' + pathname);
            routes.add(pathname);
        }

        // Root-level pages, minus the 404 page and the school-only variant.
        const rootExcluded = new Set(['404.html', 'index-school.html']);
        const rootRoutes = fs.readdirSync(ROOT, { withFileTypes: true })
            .filter(e => e.isFile() && e.name.endsWith('.html') && !rootExcluded.has(e.name))
            .map(e => (e.name === 'index.html' ? '/' : '/' + path.basename(e.name, '.html')));

        const projectRoutes = walk(path.join(ROOT, 'projects'), p => p.endsWith('.html'))
            .map(p => '/projects/' + path.basename(p, '.html'));

        const expected = new Set([...rootRoutes, ...projectRoutes]);
        for (const route of expected) if (!routes.has(route)) details.push('missing from sitemap: ' + route);
        for (const route of routes) if (!expected.has(route)) details.push('unknown sitemap route: ' + route);

        for (const file of syncProjectDates(ROOT)) {
            details.push(file + ' needs updated dates. Run npm run sync-project-dates.');
        }
        return { pass: details.length === 0, details };
    });
}

function checkPrivateFilesNotStaged() {
    header('Private files not staged');
    return check('school-only files are gitignored and absent from staging', () => {
        const files = ['index-school.html', 'assets/js/school-translations.js'];
        const git = spawnSync('git', ['ls-files', '--', ...files], { cwd: ROOT, encoding: 'utf8' });
        if (git.status !== 0) throw new Error('Cannot inspect the Git index. Run preflight in a checkout.');
        const tracked = git.stdout.trim();
        const ignored = spawnSync('git', ['check-ignore', '--no-index', ...files], { cwd: ROOT, encoding: 'utf8' });
        const details = files.filter(file => !ignored.stdout.trim().split(/\r?\n/).includes(file))
            .map(file => file + ' is not ignored');
        if (tracked) details.push('Private files in the index: ' + tracked);
        return { pass: !details.length, details };
    });
}

function main() {
    console.log('preflight: running pre-deploy checks');

    const results = [];
    results.push(runTranslationsAudit());
    header('Shared project components');
    results.push(spawnSync(process.execPath, [path.join(__dirname, 'audit-project-components.js')], {
        cwd: ROOT,
        stdio: 'inherit'
    }).status === 0);
    results.push(checkImageSizes());
    results.push(checkSitemapCoverage());
    results.push(checkPrivateFilesNotStaged());
    results.push(check('public files and local links', () => {
        require('./public-files.js').publicFiles();
        return { pass: true };
    }));

    const failed = results.filter(r => !r).length;
    console.log('');
    if (failed === 0) {
        console.log('preflight: all checks passed');
        process.exit(0);
    } else {
        console.log(`preflight: ${failed} check(s) failed`);
        process.exit(1);
    }
}

try {
    main();
} catch (err) {
    console.error('preflight crashed:', err);
    process.exit(2);
}
