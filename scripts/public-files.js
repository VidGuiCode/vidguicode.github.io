// Shared publication policy for the build, preview server and release checks.
const fs = require('node:fs');
const path = require('node:path');
const { createHash } = require('node:crypto');
const { PROJECTS } = require('../assets/js/projects-data.js');

const root = path.resolve(__dirname, '..');
const pages = new Set([
    'index.html', 'projects.html', 'certifications.html', 'links.html', '404.html',
    ...PROJECTS.filter(item => item.link && item.link !== '/').map(item => item.link + '.html')
]);

// Review documents before adding their paths here.
const documents = new Set([
    'assets/docs/cv-guilherme-videira-marques-en.pdf',
    'assets/docs/cv-guilherme-videira-marques-fr.pdf',
    'assets/docs/projects/gradingdino/gradingdino-research-document.pdf',
    'assets/docs/projects/rds-documentation/rds-documentation.pdf',
    'assets/docs/projects/rds-documentation/rds-presentation.pdf',
    'assets/docs/projects/teams-broadcast/teams-broadcast-presentation.pdf',
    'assets/docs/projects/unraid-nas/unraid-documentation.pdf',
    'assets/docs/projects/unraid-nas/unraid-presentation.pdf',
    'assets/docs/projects/vircl-virtualization/vircl-documentation.pdf',
    'assets/docs/projects/vircl-virtualization/vircl-presentation.pdf',
]);

// Reject the exact copies containing personal or login data, even if renamed.
const withdrawn = new Set([
    '57ec5b3ab1042b33a7c5a43f60f569dd0efd01e025c606cc553bf3d0036bd507',
    '28fdee85addcd625f9dd2653464528ccf725aee8e002baa309ba03ae8e0e119d',
    '654f1b81b2013ca58b7651511c194e50c509a1c7d7be9c26138db9a35a4b5c10',
    'ca68c5a4c26798efefb5ccd37ea3c6b571b0393d592f81fde71cbdb84b0eaeb6',
    '8d5accb02f1db1b6371c3d8f0227a49a08981e64ba56312ba58fb788aeca7c67',
    'b3acf005bf57ef2fbc1e18145f5142821a8c9c166c22f28a90b3b14172483280',
]);

function isPublic(file) {
    if (file.split('/').some(part => !part || part.startsWith('.'))) return false;
    return pages.has(file) || documents.has(file) ||
        ['robots.txt', 'sitemap.xml', 'LICENSE'].includes(file) ||
        /^assets\/css\/[\w.-]+\.css$/.test(file) ||
        (file !== 'assets/js/school-translations.js' && /^assets\/js\/(translations\/)?[\w.-]+\.js$/.test(file)) ||
        /^assets\/(img|flags)\/.+\.(png|jpe?g|webp|svg|avif|gif|ico)$/i.test(file) ||
        /^assets\/fonts\/[\w.-]+(\.woff2|-OFL\.txt)$/.test(file);
}

function isWithdrawn(file) {
    return withdrawn.has(createHash('sha256').update(fs.readFileSync(file)).digest('hex'));
}

function publicFiles() {
    const files = [];
    function visit(dir) {
        for (const entry of fs.readdirSync(path.join(root, dir), { withFileTypes: true })) {
            if (entry.name.startsWith('.')) continue;
            const file = dir ? dir + '/' + entry.name : entry.name;
            if (entry.isDirectory() && (dir || ['assets', 'projects'].includes(entry.name))) visit(file);
            if (entry.isFile() && isPublic(file)) files.push(file);
        }
    }
    visit('');
    const unsafe = files.filter(file => isWithdrawn(path.join(root, file)));
    if (unsafe.length) throw new Error('Replace withdrawn public files: ' + unsafe.join(', '));
    for (const page of pages) {
        if (!files.includes(page)) throw new Error('Missing public page: ' + page);
        const html = fs.readFileSync(path.join(root, page), 'utf8');
        for (const [, ref] of html.matchAll(/\b(?:src|href)="([^"]+)"/g)) {
            const url = new URL(ref, 'https://local/' + page);
            if (url.origin !== 'https://local') continue;
            const target = decodeURIComponent(url.pathname.slice(1)) || 'index.html';
            if (!files.includes(target) && !files.includes(target + '.html')) {
                throw new Error(page + ' references a missing or excluded file: ' + target);
            }
        }
    }
    return files;
}

module.exports = { isPublic, publicFiles, isWithdrawn };
