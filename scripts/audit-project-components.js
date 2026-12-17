/**
 * Check the HTML contracts for the portfolio's shared case-study components.
 * Project copy, layout within the article, and scoped styling stay page-owned.
 */
const fs = require('fs');
const path = require('path');

const projectsDir = path.resolve(__dirname, '../projects');
const required = [
    [/\bclass="[^"]*\bproject-case-study\b/, 'shared case-study shell'],
    [/\bclass="[^"]*\bproject-hero\b/, 'project hero'],
    [/\bclass="[^"]*\bproject-meta-grid\b/, 'article and sidebar grid'],
    [/\bclass="[^"]*\bproject-sidebar\b/, 'project sidebar'],
    [/\bdata-project-list-back\b/, 'projects back link'],
    [/<main\b[^>]*\bdata-project-id=/, 'project binding'],
    [/\bid="tools"/, 'tools section'],
    [/href="\.\.\/assets\/css\/styles\.css"/, 'shared stylesheet'],
    [/src="\.\.\/assets\/js\/project-page-init\.js"/, 'shared project initializer'],
    [/src="\.\.\/assets\/js\/project-view\.js"/, 'section links'],
    [/data-view-btn="overview"/, 'overview button'],
    [/data-view-btn="technical"/, 'technical button'],
    [/data-reading="overview"/, 'overview content'],
    [/data-reading="technical"/, 'technical content'],
    [/id="case-article"/, 'article']
];

function hasFileLink(tag) {
    const target = tag.match(/\bhref="([^"]*)"/)?.[1].trim();
    return target && !/^(?:#|javascript:)/i.test(target);
}

const { getProjectById } = require('../assets/js/projects-data.js');
let errors = 0;
let images = 0;
let cards = 0;
const files = fs.readdirSync(projectsDir).filter(file => /^project-.+\.html$/.test(file)).sort();

for (const file of files) {
    const page = fs.readFileSync(path.join(projectsDir, file), 'utf8').replace(/<!--[\s\S]*?-->/g, '');
    const report = message => {
        console.error(file + ': ' + message);
        errors++;
    };

    // The technical index and tool group links use the same article targets.
    const project = getProjectById(file.slice('project-'.length, -'.html'.length));
    if (!project?.stack?.length) report('missing catalogue technology stack');
    const article = page.match(/<article\b[^>]*id="case-article"[^>]*>([\s\S]*?)<\/article>/)?.[1] || '';
    const targets = new Set();
    for (const [, attrs, body] of article.matchAll(/<section\b([^>]*)>([\s\S]*?)<\/section>/g)) {
        if (!attrs.includes('data-reading="technical"')) continue;
        const id = attrs.match(/\bid="([^"]+)"/)?.[1];
        if (!id || targets.has(id) || !/<h2\b/.test(body)) report('technical sections need unique ids and headings');
        targets.add(id);
    }
    for (const { group, section, tools } of project?.stack || []) {
        if (!targets.has(section)) report(group + ' links to missing technical section ' + section);
        if (!tools?.length || new Set(tools).size !== tools.length) report(group + ' has missing or repeated tools');
    }

    for (const [pattern, name] of required) {
        if (!pattern.test(page)) report('missing ' + name);
    }

    if (/id="(?:image-modal|modal-image)"|\bonclick="[^"]*(?:open|close)ImageModal\(/.test(page)) {
        report('use the shared image viewer instead of page-local modal markup or handlers');
    }
    for (const [style] of page.matchAll(/<style\b[^>]*>[\s\S]*?<\/style>/gi)) {
        if (/\.image-modal[\w-]*\b|\.project-image-wrapper\s*(?:::|:hover)|\.asset-(?:card|download-button)\b/.test(style)) {
            report('keep viewer and download-card design in the shared stylesheet');
        }
    }

    for (const [opening] of page.matchAll(/<[a-z]+\b[^>]*\bclass="[^"]*\bproject-image-wrapper\b[^"]*"[^>]*>/g)) {
        images++;
        if (!/^<a\b/.test(opening) || !hasFileLink(opening)) {
            report('an image viewer trigger must be a project-image-wrapper link to its image');
        }
    }

    for (const [, opening, body] of page.matchAll(/(<div\b[^>]*\bclass="[^"]*\basset-card\b[^"]*"[^>]*>)([\s\S]*?)<\/div>/g)) {
        cards++;
        const action = body.replace(/<h3\b[^>]*>[\s\S]*?<\/h3>|<p\b[^>]*>[\s\S]*?<\/p>/g, '').trim();
        const link = action.match(/^<a\b[^>]*>/)?.[0];
        const validAction = link ? hasFileLink(link) : /^<span\b[^>]*>[\s\S]*<\/span>$/.test(action);
        if (!/\bdata-asset-icon="[^"]+"/.test(opening) || !/<h3\b/.test(body) ||
            !validAction) {
            report('use the shared asset card with a heading and either a real link or a pending span');
        }
    }
}

console.log(`Project components: ${files.length} pages, ${images} image links, ${cards} download cards, ${errors} issues.`);
process.exitCode = errors ? 1 : 0;
