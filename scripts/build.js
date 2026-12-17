// npm run build produces a static site in dist/.
const fs = require('fs');
const path = require('path');

const ROOT = path.resolve(__dirname, '..');
const DIST = path.join(ROOT, 'dist');
const { syncProjectDates, origin: SITE_ORIGIN } = require('./project-dates.js');

const { publicFiles } = require('./public-files.js');

function cleanDist() {
    if (fs.existsSync(DIST)) {
        if (fs.lstatSync(DIST).isSymbolicLink()) throw new Error('Refusing to clean linked dist/');
        fs.rmSync(DIST, { recursive: true, force: true });
    }
    fs.mkdirSync(DIST, { recursive: true });
}

function generateRobots() {
    const robots = `User-agent: *\nAllow: /\nDisallow: /index-school.html\n\nSitemap: ${SITE_ORIGIN}/sitemap.xml\n`;
    fs.writeFileSync(path.join(DIST, 'robots.txt'), robots);
}

function main() {
    const started = Date.now();
    console.log('Build: cleaning dist/');
    cleanDist();

    console.log('Build: copying site files');
    for (const file of publicFiles()) {
        const dest = path.join(DIST, file);
        fs.mkdirSync(path.dirname(dest), { recursive: true });
        fs.copyFileSync(path.join(ROOT, file), dest);
    }

    console.log('Build: generating sitemap.xml and robots.txt');
    syncProjectDates(DIST, { write: true });
    generateRobots();

    console.log(`Build: done in ${Date.now() - started}ms -> ${path.relative(ROOT, DIST)}`);
}

try {
    main();
} catch (err) {
    console.error('Build failed:', err);
    process.exit(1);
}
