/**
 * Strip metadata and convert images to WebP.
 *
 * Intended workflow: you drop a photo or screenshot into a subfolder
 * under context/ (e.g. context/certs/new-cert.png). Running this
 * script walks that folder, produces a clean .webp next to each
 * non-webp image with all EXIF/IPTC/XMP/ICC metadata removed, and
 * leaves the original in place so you can double-check before
 * deleting it.
 *
 * EXIF orientation is applied before stripping so phone photos don't
 * end up sideways after metadata goes away.
 *
 * Usage:
 *   node scripts/clean-image.js                       # scan ./context recursively
 *   node scripts/clean-image.js path/to/file.jpg      # single file
 *   node scripts/clean-image.js path/to/folder        # custom folder
 *   node scripts/clean-image.js --delete ...          # remove originals after success
 *   node scripts/clean-image.js --quality 85 ...      # override quality (default 90)
 *   node scripts/clean-image.js --overwrite ...       # re-encode even if .webp exists
 *
 * Requires sharp: npm install
 */

const fs = require('fs');
const path = require('path');

let sharp;
try {
    sharp = require('sharp');
} catch {
    console.error('sharp is not installed. Run: npm install');
    process.exit(1);
}

const ROOT = path.resolve(__dirname, '..');
const SUPPORTED = new Set(['.jpg', '.jpeg', '.png', '.tif', '.tiff', '.gif', '.bmp', '.heic', '.heif', '.avif']);

function parseArgs(argv) {
    const opts = {
        target: null,
        deleteOriginal: false,
        overwrite: false,
        quality: 90
    };
    const positional = [];
    for (let i = 0; i < argv.length; i++) {
        const arg = argv[i];
        if (arg === '--delete' || arg === '-d') {
            opts.deleteOriginal = true;
        } else if (arg === '--overwrite' || arg === '-f') {
            opts.overwrite = true;
        } else if (arg === '--quality' || arg === '-q') {
            const val = parseInt(argv[++i], 10);
            if (!Number.isFinite(val) || val < 1 || val > 100) {
                console.error('--quality must be between 1 and 100');
                process.exit(2);
            }
            opts.quality = val;
        } else if (arg === '--help' || arg === '-h') {
            console.log('See the header comment in scripts/clean-image.js for usage.');
            process.exit(0);
        } else {
            positional.push(arg);
        }
    }
    opts.target = positional[0] ? path.resolve(positional[0]) : path.join(ROOT, 'context');
    return opts;
}

function humanSize(bytes) {
    if (bytes < 1024) return `${bytes}B`;
    if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)}KB`;
    return `${(bytes / 1024 / 1024).toFixed(2)}MB`;
}

function collectImages(target) {
    const stat = fs.statSync(target);
    if (stat.isFile()) {
        return SUPPORTED.has(path.extname(target).toLowerCase()) ? [target] : [];
    }
    const results = [];
    (function walk(dir) {
        for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
            if (entry.name.startsWith('.')) continue;
            const full = path.join(dir, entry.name);
            if (entry.isDirectory()) {
                walk(full);
            } else if (entry.isFile() && SUPPORTED.has(path.extname(entry.name).toLowerCase())) {
                results.push(full);
            }
        }
    })(target);
    return results;
}

async function cleanOne(inputPath, opts) {
    const dir = path.dirname(inputPath);
    const base = path.basename(inputPath, path.extname(inputPath));
    const outputPath = path.join(dir, `${base}.webp`);

    if (fs.existsSync(outputPath) && !opts.overwrite) {
        console.log(`  skip (exists): ${path.relative(ROOT, outputPath)}`);
        return { skipped: true };
    }

    const inputSize = fs.statSync(inputPath).size;

    // sharp drops metadata by default. .rotate() with no args bakes in
    // the EXIF orientation so the pixels stay right-side-up after the
    // orientation tag is discarded.
    await sharp(inputPath)
        .rotate()
        .webp({ quality: opts.quality, effort: 6 })
        .toFile(outputPath);

    const outputSize = fs.statSync(outputPath).size;
    const pct = ((1 - outputSize / inputSize) * 100).toFixed(1);
    console.log(`  ${path.relative(ROOT, inputPath)} -> ${path.basename(outputPath)}  ${humanSize(inputSize)} -> ${humanSize(outputSize)} (-${pct}%)`);

    if (opts.deleteOriginal && path.resolve(inputPath) !== path.resolve(outputPath)) {
        fs.unlinkSync(inputPath);
        console.log(`  removed original: ${path.relative(ROOT, inputPath)}`);
    }

    return { skipped: false };
}

async function main() {
    const opts = parseArgs(process.argv.slice(2));

    if (!fs.existsSync(opts.target)) {
        console.error(`Target does not exist: ${opts.target}`);
        process.exit(1);
    }

    const images = collectImages(opts.target).filter(
        p => path.extname(p).toLowerCase() !== '.webp'
    );

    console.log(`clean-image: ${images.length} image(s) under ${path.relative(ROOT, opts.target) || '.'}`);
    if (images.length === 0) return;

    let ok = 0;
    let failed = 0;
    let skipped = 0;
    for (const img of images) {
        try {
            const { skipped: wasSkipped } = await cleanOne(img, opts);
            if (wasSkipped) skipped++; else ok++;
        } catch (err) {
            failed++;
            console.error(`  FAILED ${path.relative(ROOT, img)}: ${err.message}`);
        }
    }

    console.log(`\nclean-image: ${ok} converted, ${skipped} skipped, ${failed} failed`);
    if (failed > 0) process.exit(1);
}

main().catch(err => {
    console.error(err);
    process.exit(1);
});
