// Edit lastUpdated on the project record when the published facts change.
// npm run sync-project-dates refreshes the English fallback and sitemap.
// No filesystem timestamp or build date is used.
const fs = require('node:fs');
const path = require('node:path');
const { PROJECTS } = require('../assets/js/projects-data.js');
const origin = 'https://vidguicode.github.io';
const display = new Intl.DateTimeFormat('en-GB', {
    day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC'
});

function syncProjectDates(root, { write = false, projects = PROJECTS } = {}) {
    const changes = new Map();
    const mapPath = path.join(root, 'sitemap.xml');
    const original = fs.readFileSync(mapPath, 'utf8');
    let map = original;
    for (const { id, link, lastUpdated } of projects) {
        const date = new Date(lastUpdated);
        if (!/^\d{4}-\d{2}-\d{2}$/.test(lastUpdated) || !Number.isFinite(date.valueOf()) ||
            date.toISOString().slice(0, 10) !== lastUpdated) {
            throw new Error('Invalid lastUpdated for ' + id);
        }
        if (!link || link === '/') continue;
        if (!/^projects\/project-[a-z0-9-]+$/.test(link)) throw new Error('Invalid project path for ' + id);
        const file = path.join(root, link + '.html');
        const page = fs.readFileSync(file, 'utf8');
        const pattern = /(<p class="project-updated")(?: hidden)?(>(?:(?!<\/p>)[\s\S])*?)<time[^>]*>[^<]*<\/time>/;
        const stamp = '<time datetime="' + lastUpdated + '">' + display.format(date) + '</time>';
        if (!pattern.test(page)) throw new Error('Missing update line for ' + id);
        const updated = page.replace(pattern, (_, open, contents) => open + contents + stamp);
        if (updated !== page) changes.set(file, updated);

        const loc = '<loc>' + origin + '/' + link + '</loc>';
        const lastmod = '<lastmod>' + lastUpdated + '</lastmod>';
        const start = map.indexOf(loc);
        if (start === -1) {
            if (!map.includes('</urlset>')) throw new Error('Invalid sitemap');
            const row = '  <url>\n    ' + loc + '\n    ' + lastmod + '\n    <priority>0.6</priority>\n  </url>\n';
            map = map.replace('</urlset>', row + '</urlset>');
        } else {
            const end = map.indexOf('</url>', start);
            if (end === -1) throw new Error('Incomplete sitemap entry for ' + id);
            const entry = map.slice(start, end);
            const revised = entry.includes('<lastmod>')
                ? entry.replace(/<lastmod>[^<]*<\/lastmod>/, lastmod)
                : entry.replace(loc, loc + '\n    ' + lastmod);
            map = map.slice(0, start) + revised + map.slice(end);
        }
    }
    if (map !== original) changes.set(mapPath, map);
    if (write) for (const [file, contents] of changes) fs.writeFileSync(file, contents);
    return [...changes.keys()].map(file => path.relative(root, file));
}

module.exports = { syncProjectDates, origin };

if (require.main === module) {
    const files = syncProjectDates(path.resolve(__dirname, '..'), { write: true });
    console.log(files.length ? 'Updated ' + files.join(', ') : 'All project dates agree.');
}
