/**
 * Translation audit — scans all data-i18n references across the site's
 * HTML files and compares them against the keys defined in the
 * translation JS files. Reports:
 *
 *   - keys used in HTML but missing from every language
 *   - keys present in some languages but missing in others
 *   - keys defined in translation files but never referenced anywhere
 *
 * "Referenced anywhere" is deliberately broader than the data-i18n scan
 * used for the missing/incomplete checks: a large share of the site's
 * keys never appear in markup at all, because they are passed to `t()`
 * from JS (navbar.js, script.js, search.js, certifications-data.js,
 * inline page scripts) or built dynamically from a prefix
 * (`certifications.level.${...}`). The UNUSED list therefore also
 * considers:
 *
 *   - data-i18n / data-i18n-title / data-i18n-placeholder attributes
 *     in every HTML file, including private variants like
 *     index-school.html
 *   - every quoted string literal in assets/js (outside translations/)
 *   - every quoted string literal inside inline <script> blocks in HTML
 *   - template-literal / concatenation prefixes such as
 *     `projects.category.${...}` or 'skills.' + name
 *   - key bases passed in through markup and completed in JS, such as
 *     <body data-meta-prefix="project.rds.meta"> + t(prefix + '.title')
 *
 * It doesn't evaluate the JS files (so no sandboxing concerns) — it
 * parses them as text. That's fine because all the translation files
 * follow the same "const extra = { 'key': { en:..., pt:..., ... } }"
 * shape.
 *
 * Exit code is 0 when there are no missing keys, 1 otherwise, so this
 * can be used in pre-deploy checks. Pass --quiet to only print summary.
 *
 * Usage: node scripts/audit-translations.js [--quiet]
 */

const fs = require('fs');
const path = require('path');

const ROOT = path.resolve(__dirname, '..');
const LANGS = ['en', 'pt', 'de', 'fr', 'lu'];

const args = new Set(process.argv.slice(2));
const QUIET = args.has('--quiet') || args.has('-q');

function walk(dir, filterFn, out = []) {
    for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
        if (entry.name.startsWith('.') || entry.name === 'node_modules' || entry.name === 'dist') continue;
        const full = path.join(dir, entry.name);
        if (entry.isDirectory()) walk(full, filterFn, out);
        else if (filterFn(full)) out.push(full);
    }
    return out;
}

function rel(file) {
    return path.relative(ROOT, file).replace(/\\/g, '/');
}

// Files that use their own translation system (not the main translations pipeline).
// They are still scanned for the UNUSED check — a key they reference is alive —
// but not for the MISSING/INCOMPLETE checks.
const EXCLUDED_HTML = new Set(['index-school.html']);

// Check every text and accessibility attribute supported by i18n.js.
// data-i18n-html="true" is a boolean rendering flag, not a key.
const ATTR_PATTERN = /data-i18n(?:-(?:title|placeholder|alt|aria-label))?\s*=\s*["']([^"']+)["']/g;
const ATTR_FLAGS = new Set(['true', 'false']);

function collectAttrKeys(text, into, file) {
    for (const m of text.matchAll(ATTR_PATTERN)) {
        const key = m[1].trim();
        if (!key || ATTR_FLAGS.has(key)) continue;
        if (!into.has(key)) into.set(key, new Set());
        into.get(key).add(rel(file));
    }
}

/** HTML data-i18n* keys, excluding private variants — drives MISSING/INCOMPLETE. */
function findUsedKeys() {
    const htmlFiles = walk(ROOT, p => p.endsWith('.html') && !EXCLUDED_HTML.has(path.basename(p)));
    const keys = new Map();
    for (const file of htmlFiles) {
        collectAttrKeys(fs.readFileSync(file, 'utf8'), keys, file);
    }
    return keys;
}

// A key-shaped token wrapped in quotes. Deliberately not a full string
// tokenizer: keys are routinely nested inside another string literal —
// navbar.js does `html += '<a data-i18n="nav.skills">Skills</a>'` — and a
// tokenizer would swallow the inner key along with the outer string.
const QUOTED_TOKEN = /["'`]([A-Za-z][\w.-]*)["'`]/g;

// A key prefix built dynamically: `foo.bar.${x}` / 'foo.bar.' + x / "foo.bar." +
const TEMPLATE_PREFIX = /`([A-Za-z][\w.-]*\.)\$\{/g;
const CONCAT_PREFIX = /["']([A-Za-z][\w.-]*\.)["']\s*\+/g;

// A key *base* handed to JS through markup and completed at runtime, e.g.
//   <body data-meta-prefix="project.rds.meta">
//   ... project-page-init.js: t(prefix + '.title') / t(prefix + '.desc')
// Neither half is a whole key, so without this the completed keys look
// unused. Any dotted, key-shaped data-* value (data-i18n* excluded — those
// are complete keys, already collected by ATTR_PATTERN) is treated as a
// dynamic prefix. Deliberately permissive: over-keeping a key is far
// cheaper than reporting a live key as dead.
const DATA_PREFIX_ATTR = /\bdata-(?!i18n)[\w-]+\s*=\s*["']([A-Za-z][\w-]*(?:\.[\w-]+)+)["']/g;

function collectLiterals(text, literals, prefixes) {
    for (const m of text.matchAll(QUOTED_TOKEN)) {
        literals.add(m[1]);
    }
    for (const m of text.matchAll(TEMPLATE_PREFIX)) prefixes.add(m[1]);
    for (const m of text.matchAll(CONCAT_PREFIX)) prefixes.add(m[1]);
}

const INLINE_SCRIPT = /<script\b(?![^>]*\bsrc\s*=)[^>]*>([\s\S]*?)<\/script>/gi;

/**
 * Everything that could resolve to a translation key at runtime:
 * markup attributes (all HTML, private variants included), JS string
 * literals outside the translations folder, inline <script> literals,
 * and dynamically-built key prefixes.
 */
function findReferencedKeys() {
    const htmlFiles = walk(ROOT, p => p.endsWith('.html'));
    const jsFiles = walk(path.join(ROOT, 'assets/js'), p => {
        if (!p.endsWith('.js')) return false;
        return !p.replace(/\\/g, '/').includes('/assets/js/translations/');
    });

    const attrKeys = new Map();
    const literals = new Set();
    const prefixes = new Set();

    for (const file of htmlFiles) {
        const text = fs.readFileSync(file, 'utf8');
        collectAttrKeys(text, attrKeys, file);
        for (const m of text.matchAll(DATA_PREFIX_ATTR)) prefixes.add(m[1] + '.');
        for (const m of text.matchAll(INLINE_SCRIPT)) {
            collectLiterals(m[1], literals, prefixes);
        }
    }
    for (const file of jsFiles) {
        collectLiterals(fs.readFileSync(file, 'utf8'), literals, prefixes);
    }

    for (const key of attrKeys.keys()) literals.add(key);
    return { literals, prefixes };
}

/**
 * Parse a translations JS file and return { key -> Set<lang> }.
 * Looks for string keys followed by a { lang: "..." } object. The
 * regex intentionally tolerates both ordering variations (en first
 * or lu first, etc.) and quoted or unquoted keys where possible.
 */
function parseTranslationFile(filePath) {
    const text = fs.readFileSync(filePath, 'utf8');
    const result = new Map();
    // Match `"key": { ...lang entries... }`. The body tolerates braces that
    // appear inside quoted string values (e.g. "{year}" placeholders) by
    // consuming complete string literals as atomic units, so they don't
    // prematurely terminate the object body.
    const entryPattern = /["']([\w.\-]+)["']\s*:\s*\{((?:[^{}"'`]|"(?:[^"\\]|\\.)*"|'(?:[^'\\]|\\.)*'|`(?:[^`\\]|\\.)*`)*)\}/g;

    for (const m of text.matchAll(entryPattern)) {
        const key = m[1];
        const body = m[2];
        const langs = new Set();
        for (const lang of LANGS) {
            const langPat = new RegExp(`\\b${lang}\\s*:\\s*["'\`]`, 'i');
            if (langPat.test(body)) langs.add(lang);
        }
        if (langs.size === 0) continue;
        if (!result.has(key)) result.set(key, new Set());
        for (const lang of langs) result.get(key).add(lang);
    }
    return result;
}

function findDefinedKeys() {
    const translationFiles = walk(path.join(ROOT, 'assets/js'), p => p.endsWith('.js') && /translations?/.test(p));
    const defined = new Map();
    for (const file of translationFiles) {
        const parsed = parseTranslationFile(file);
        for (const [key, langs] of parsed) {
            if (!defined.has(key)) defined.set(key, new Set());
            for (const lang of langs) defined.get(key).add(lang);
        }
    }
    return { defined, files: translationFiles };
}

function printSection(title, lines) {
    if (lines.length === 0) return;
    console.log(`\n${title} (${lines.length})`);
    if (!QUIET) {
        for (const line of lines) console.log(`  ${line}`);
    }
}

function main() {
    const used = findUsedKeys();
    const { literals, prefixes } = findReferencedKeys();
    const { defined, files } = findDefinedKeys();

    console.log(`audit-translations: ${used.size} unique data-i18n keys in HTML, ${defined.size} keys in ${files.length} translation files`);

    const totallyMissing = [];
    const partiallyMissing = [];

    for (const [key, locations] of used) {
        const entry = defined.get(key);
        if (!entry || entry.size === 0) {
            const where = [...locations].slice(0, 3).join(', ') + (locations.size > 3 ? '…' : '');
            totallyMissing.push(`${key}  (used in ${where})`);
            continue;
        }
        const missing = LANGS.filter(l => !entry.has(l));
        if (missing.length > 0) {
            partiallyMissing.push(`${key}  missing: ${missing.join(', ')}`);
        }
    }

    const isReferenced = key => {
        if (literals.has(key)) return true;
        for (const prefix of prefixes) {
            if (key.startsWith(prefix)) return true;
        }
        return false;
    };

    const unused = [];
    for (const key of defined.keys()) {
        if (key === '_meta') continue;
        if (!isReferenced(key)) unused.push(key);
    }

    printSection('MISSING (no translation in any language)', totallyMissing);
    printSection('INCOMPLETE (missing in some languages)', partiallyMissing);
    if (!QUIET) printSection('UNUSED (defined but never referenced)', unused);

    console.log(`\nsummary: ${totallyMissing.length} missing, ${partiallyMissing.length} incomplete, ${unused.length} unused`);

    if (totallyMissing.length > 0 || partiallyMissing.length > 0) {
        process.exit(1);
    }
}

try {
    main();
} catch (err) {
    console.error('audit-translations failed:', err);
    process.exit(2);
}
