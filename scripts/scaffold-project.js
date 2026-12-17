/**
 * Create a project page and its translation bundle on the shared case-study base.
 * Usage: npm run scaffold-project -- <slug> [--title "Name"] [--icon code-2] [--downloads]
 */

const fs = require('fs');
const path = require('path');

const ROOT = path.resolve(__dirname, '..');
const LANGS = ['en', 'pt', 'lu', 'de', 'fr'];
const USAGE = 'usage: npm run scaffold-project -- <slug> [--title "Name"] [--icon code-2] [--downloads]';

function parseArgs(args) {
    if (args.includes('--help') || args.includes('-h')) {
        console.log(USAGE);
        process.exit(0);
    }

    const options = {
        slug: '',
        title: '',
        icon: 'code-2',
        downloads: false
    };
    while (args.length) {
        const flag = args.shift();
        if (flag === '--downloads') {
            options.downloads = true;
        } else if (['--title', '-t', '--icon', '-i'].includes(flag)) {
            const value = args.shift();
            if (!value || value.startsWith('--')) throw new Error('Expected a value for ' + flag);
            options[flag === '--title' || flag === '-t' ? 'title' : 'icon'] = value;
        } else if (!options.slug && !flag.startsWith('-')) {
            options.slug = flag;
        } else {
            throw new Error('Unknown argument: ' + flag);
        }
    }
    if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(options.slug)) {
        throw new Error('A kebab-case slug is required.');
    }
    if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(options.icon)) {
        throw new Error('The Lucide icon name must be kebab-case.');
    }
    options.title ||= options.slug.replace(/-/g, ' ').replace(/\b\w/g, letter => letter.toUpperCase());
    return options;
}

function escapeHtml(text) {
    return text.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
}

function projectCopy({ title }) {
    return {
        title: LANGS.map(() => title),
        subtitle: ['TODO: describe the project in one or two short sentences.'],
        problem: ['TODO: who needed this and why?'],
        role: ['TODO: what did you build or test yourself?'],
        result: ['TODO: what changed for the people who used it?'],
        'technical.title': ['How it works', 'Como funciona', 'Wéi et funktionéiert', 'So funktioniert es', 'Fonctionnement'],
        'technical.body': ['TODO: explain a design choice and how you tested it.']
    };
}

function main() {
    const options = parseArgs(process.argv.slice(2));
    const { slug, title, icon, downloads } = options;
    const htmlPath = path.join(ROOT, 'projects', `project-${slug}.html`);
    const jsPath = path.join(ROOT, 'assets/js/translations', `project-${slug}.js`);
    const existing = [htmlPath, jsPath].filter(file => fs.existsSync(file));
    if (existing.length) {
        throw new Error('Project files already exist: ' + existing.map(file => path.relative(ROOT, file)).join(', '));
    }

    const copy = projectCopy(options);
    const prefix = `project.${slug}.`;
    const copyAsHtml = key => `data-i18n="${prefix}${key}">${escapeHtml(copy[key][0])}`;
    const downloadCards = downloads ? `
                <section class="project-files">
                    <h2 data-i18n="case.files">Project files</h2>
                    <div class="asset-card" data-asset-icon="file-text">
                        <h3 data-i18n="case.report">Report (PDF)</h3>
                        <span data-i18n="case.available">File unavailable</span>
                    </div>
                    <div class="asset-card" data-asset-icon="presentation">
                        <h3 data-i18n="case.slides">Presentation (PDF)</h3>
                        <span data-i18n="case.available">File unavailable</span>
                    </div>
                </section>` : '';
    const template = fs.readFileSync(path.join(__dirname, 'templates', 'project-page.html'), 'utf8');
    const replacements = {
        slug,
        title: escapeHtml(title),
        icon,
        year: new Date().getFullYear(),
        downloads: downloadCards,
        ...Object.fromEntries(Object.keys(copy).map(key => [key + '-copy', copyAsHtml(key)]))
    };
    const html = template.replace(/\{\{([\w.-]+)\}\}/g, (_, key) => {
        if (!Object.hasOwn(replacements, key)) throw new Error('Unknown template field: ' + key);
        return replacements[key];
    });
    const translations = Object.entries(copy).map(([key, values]) => {
        const fields = LANGS.map((lang, index) => `        ${lang}: ${JSON.stringify(values[index] || `TODO (${lang})`)}`);
        return `    ${JSON.stringify(prefix + key)}: {\n${fields.join(',\n')}\n    }`;
    }).join(',\n');
    const bundle = `Object.assign(translations, {\n${translations}\n});\n`;

    fs.writeFileSync(htmlPath, html, { flag: 'wx' });
    try {
        fs.writeFileSync(jsPath, bundle, { flag: 'wx' });
    } catch (error) {
        fs.unlinkSync(htmlPath);
        throw error;
    }

    console.log('Created ' + path.relative(ROOT, htmlPath) + ' and ' + path.relative(ROOT, jsPath));
    console.log('Fill in the case study and all five translations, then add the record with lastUpdated to projects-data.js.');
    console.log('Use stack groups to link tools to section IDs.');
    console.log('Run npm run sync-project-dates and npm run preflight.');
}

try {
    main();
} catch (error) {
    console.error('scaffold-project: ' + error.message);
    console.error(USAGE);
    process.exitCode = 1;
}
