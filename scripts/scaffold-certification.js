/**
 * Scaffold a new certification entry in assets/js/certifications-data.js.
 *
 * Appends a new object to the CERTIFICATIONS array with all the fields
 * populated as TODO / sensible defaults. Also drops a placeholder image
 * reference — drop the real badge image into context/images/dump/ and
 * run `npm run clean-image`, then move the .webp under
 * assets/img/certifications/ to match the referenced path.
 *
 * This script **does not** rewrite the file with an AST — it finds
 * the CERTIFICATIONS array and inserts a new entry just before its
 * closing bracket, preserving everything else verbatim. If the file's
 * shape ever diverges from the current one, the script will refuse to
 * edit and print what it expected.
 *
 * Usage:
 *   node scripts/scaffold-certification.js <id> --name "Pretty Name" \
 *     [--level beginner|intermediate|advanced] [--provider "Name"] \
 *     [--category "Cloud Computing"]
 */

const fs = require('fs');
const path = require('path');

const ROOT = path.resolve(__dirname, '..');
const DATA_FILE = path.join(ROOT, 'assets/js/certifications-data.js');

function parseArgs(argv) {
    const opts = {
        id: null,
        name: null,
        level: 'BEGINNER',
        provider: 'TODO provider',
        category: 'TODO category'
    };
    const positional = [];
    for (let i = 0; i < argv.length; i++) {
        const arg = argv[i];
        if (arg === '--name' || arg === '-n') opts.name = argv[++i];
        else if (arg === '--level' || arg === '-l') opts.level = String(argv[++i]).toUpperCase();
        else if (arg === '--provider' || arg === '-p') opts.provider = argv[++i];
        else if (arg === '--category' || arg === '-c') opts.category = argv[++i];
        else if (arg === '--help' || arg === '-h') {
            console.log('usage: node scripts/scaffold-certification.js <id> --name "Name" [--level beginner|intermediate|advanced]');
            process.exit(0);
        } else positional.push(arg);
    }
    opts.id = positional[0];
    if (!opts.id || !opts.name) {
        console.error('error: <id> and --name are required');
        process.exit(2);
    }
    if (!/^[a-z0-9][a-z0-9-]*$/.test(opts.id)) {
        console.error(`error: id "${opts.id}" must be kebab-case`);
        process.exit(2);
    }
    if (!['BEGINNER', 'INTERMEDIATE', 'ADVANCED'].includes(opts.level)) {
        console.error(`error: --level must be beginner, intermediate, or advanced`);
        process.exit(2);
    }
    return opts;
}

function slugForImage(id) {
    return id.toLowerCase().replace(/[^a-z0-9]+/g, '-');
}

function buildEntry({ id, name, level, provider, category }) {
    const img = `assets/img/certifications/badge-${slugForImage(id)}.webp`;
    const keyBase = id.replace(/-/g, '.');
    const today = new Date().toISOString().slice(0, 10);
    return `    {
        id: '${id}',
        shortCode: 'badge-${id}',
        name: '${name.replace(/'/g, "\\'")}',
        nameKey: 'cert.${keyBase}.name',
        indexTitleKey: 'cert.${keyBase}.title',
        statusKey: 'cert.${keyBase}.status',
        provider: '${provider.replace(/'/g, "\\'")}',
        category: '${category.replace(/'/g, "\\'")}',
        level: CERT_LEVELS.${level},
        image: '${img}',
        externalUrl: '', // TODO: link to the certification's official page
        credlyUrl: '',   // TODO: Credly public badge URL if available
        description: 'TODO: short description.',
        descriptionKey: 'cert.${keyBase}.description',
        examScore: null, // TODO: numeric score or null
        skills: ['TODO skill 1', 'TODO skill 2'],
        skillsKeys: ['cert.${keyBase}.skills.1', 'cert.${keyBase}.skills.2'],
        relatedProjects: [],
        relatedFormations: [],
        dateEarned: '${today}',
        expiryDate: null,
        isFree: false,
        status: 'completed',
    },
`;
}

function main() {
    const opts = parseArgs(process.argv.slice(2));
    if (!fs.existsSync(DATA_FILE)) {
        console.error(`error: cannot find ${path.relative(ROOT, DATA_FILE)}`);
        process.exit(1);
    }
    const text = fs.readFileSync(DATA_FILE, 'utf8');

    if (text.includes(`id: '${opts.id}'`)) {
        console.error(`error: a certification with id "${opts.id}" already exists`);
        process.exit(1);
    }

    const anchor = /const\s+CERTIFICATIONS\s*=\s*\[[\s\S]*?\n\]\s*;?/;
    const match = text.match(anchor);
    if (!match) {
        console.error('error: could not locate "const CERTIFICATIONS = [ ... ];" in the data file');
        console.error('       the file shape may have changed — insert manually.');
        process.exit(1);
    }

    const block = match[0];
    const closeIdx = block.lastIndexOf(']');
    const lastEntryEnd = block.lastIndexOf('},', closeIdx);
    if (lastEntryEnd === -1) {
        console.error('error: could not find the last entry inside CERTIFICATIONS — insert manually.');
        process.exit(1);
    }
    const insertion = '\n' + buildEntry(opts);
    const newBlock = block.slice(0, lastEntryEnd + 2) + insertion + block.slice(lastEntryEnd + 2);
    const updated = text.replace(anchor, newBlock);

    fs.writeFileSync(DATA_FILE, updated);
    console.log(`scaffold-certification: appended "${opts.id}" to ${path.relative(ROOT, DATA_FILE)}`);
    console.log('');
    console.log('next steps:');
    console.log(`  1. Drop the badge image into context/images/dump/ and run: npm run clean-image`);
    console.log(`  2. Move the resulting .webp to assets/img/certifications/badge-${slugForImage(opts.id)}.webp`);
    console.log(`  3. Fill in the TODO fields (externalUrl, credlyUrl, description, skills, examScore)`);
    console.log(`  4. Add translations for cert.${opts.id.replace(/-/g, '.')}.* across all 5 languages`);
    console.log(`  5. Run: npm run translations-audit`);
}

main();
