// The site search and both directories share one index. Build it on demand.
// Match complete technical terms before trying spelling corrections.
const portfolioSearch = (() => {
    const aliases = {
        ai: ['ia', 'ki', 'artificial intelligence', 'intelligence artificielle', 'inteligencia artificial', 'kunstliche intelligenz'],
        kubernetes: ['k8s', 'kube', 'k3s'],
        database: ['db', 'databases', 'datenbank', 'base de donnees', 'base de dados'],
        postgresql: ['postgres', 'pgsql'],
        'raspberry pi': ['raspi', 'rpi'],
        'node js': ['nodejs'],
        'web development': ['web dev', 'webdev', 'webentwicklung', 'desenvolvimento web', 'developpement web'],
        'object storage': ['s3'],
        iot: ['ido', 'internet of things', 'internet dos objetos', 'internet der dinge'],
        transcription: ['speech to text', 'transcricao', 'transkription', 'whisper'],
        cloud: ['nuvem', 'nuage', 'wolke'],
        python: ['py'],
        javascript: ['js'],
        typescript: ['ts'],
        'command line': ['cli', 'terminal'],
        docker: ['container', 'conteneur', 'containers'],
        'home lab': ['homelab'],
        'open source': ['opensource'],
        'single sign on': ['sso'],
        'model context protocol': ['mcp'],
        'remote desktop': ['rds', 'rdp', 'bureau a distance', 'remotedesktop'],
        'network storage': ['nas', 'network attached storage'],
        'vpn': ['wireguard', 'netbird'],
        'full stack': ['fullstack'],
        'virtual machine': ['vm', 'virtual machines'],
        'microsoft teams': ['teams'],
        'access control': ['permissions'],
        'backups': ['backup', 'sauvegarde', 'datensicherung', 'copia de seguranca']
    };
    const related = {
        javascript: ['node js', 'nuxt', 'vue', 'sveltekit', 'react'],
        python: ['django', 'fastapi', 'flask'],
        database: ['postgresql', 'mysql', 'mariadb', 'sqlite', 'redis', 'pgvector', 'dataverse'],
        sql: ['postgresql', 'mysql', 'mariadb', 'sqlite'],
        cloud: ['azure', 'aws'],
        iot: ['esp8266', 'sensor'],
        ai: ['whisper', 'mistral']
    };
    const normalize = value => String(value || '').toLowerCase().normalize('NFD')
        .replace(/\p{M}/gu, '').replaceAll('ß', 'ss').replaceAll('œ', 'oe')
        .replace(/[^\p{L}\d]+/gu, ' ').trim()
        .replace(/\b(az|pl|mo) ?(\d{3})\b/g, '$1 $2');
    const synonyms = new Map();
    for (const [key, variants] of Object.entries(aliases)) {
        for (const term of [key, ...variants]) {
            if (term === 'k3s') continue; // k3s is more specific than Kubernetes.
            synonyms.set(term, [key, ...variants, ...(related[key] || [])]);
        }
    }
    const terms = value => synonyms.get(value) || [value, ...(related[value] || [])];
    const localized = keys => keys.flatMap(key => Object.values(translations[key] || {}));
    const unique = values => [...new Set(values.filter(Boolean).map(normalize))];
    const whole = (text, term) => (' ' + text + ' ').includes(' ' + term + ' ');
    let entries;
    let fuzzy;

    function index(item, type) {
        const names = unique([item.name, item.id, ...localized([item.nameKey, item.indexTitleKey])]);
        const tags = [...new Set([...(item.tags || []), ...projectTools(item), ...(item.skills || []), ...(item.searchTerms || [])])];
        if (item.githubUrl) tags.push('GitHub');
        const fields = unique([...tags, item.provider, item.level?.label, item.category, ...(item.categories || []),
            ...localized([...(item.categoryKeys || []), ...(item.skillsKeys || []), item.statusKey])]);
        const descriptions = unique([item.description, ...localized([item.descriptionKey])]);
        const words = new Set([...names, ...fields].join(' ').split(' '));
        return { item, type, names, fields, words, tags, descriptions };
    }

    function build() {
        entries = [
            ...getAllProjects().map(item => index(item, 'project')),
            ...getCertificationsSortedByRank().map(item => index(item, 'certification')),
            ...getFormationsSortedByDate().map(item => index(item, 'formation'))
        ];
    }

    function score(entry, query) {
        if (entry.names.includes(query)) return 120;
        if (entry.fields.includes(query)) return 108;
        if (entry.names.some(name => whole(name, query))) return 100;
        if (entry.fields.some(field => whole(field, query))) return 90;
        // Codes belong to titles, tools and topics. In translated prose,
        // “ai” in French and “nas” in Portuguese are common words.
        if (query.length < 3 || query === 'nas' || query === 'java') return 0;
        if (entry.descriptions.some(text => whole(text, query))) return 70;
        if (entry.names.some(name => name.startsWith(query))) return 84;
        if (entry.fields.some(field => field.startsWith(query))) return 65;
        if (query.length > 3 && entry.names.some(name => name.includes(query))) return 55;
        if (query.length > 3 && entry.descriptions.some(text => (' ' + text).includes(' ' + query))) return 35;
        return 0;
    }

    function rate(entry, query) {
        const direct = score(entry, query);
        if (direct >= 90) return direct;
        const alternatives = terms(query).filter(term => term !== query);
        const alias = alternatives.some(term => term.includes(' ')
            ? [...entry.names, ...entry.fields].some(field => whole(field, term))
            : entry.words.has(term));
        if (direct || alias) return Math.max(direct, alias ? 75 : 0);
        const tokens = query.split(' ');
        if (tokens.length === 1 || tokens.length > 10) return 0;
        // Multiple words can be in separate fields, e.g. "azure kubernetes".
        return tokens.every(token => terms(token).some(term => entry.words.has(term) || score(entry, term)))
            ? 50 : 0;
    }

    function find(value, scope = 'all') {
        if (!entries) build();
        const query = normalize(value).slice(0, 100);
        if (!query) return [];
        const eligible = entry => scope === 'all' || (scope === 'project') === (entry.type === 'project');
        const ranked = [];
        for (const entry of entries) {
            if (!eligible(entry)) continue;
            const weight = rate(entry, query);
            if (weight) ranked.push({ ...entry, weight });
        }
        if (ranked.length || query.length < 5 || typeof Fuse === 'undefined') {
            return ranked.sort((a, b) => b.weight - a.weight);
        }
        // Limit fuzzy matching to names and technical terms. Translated prose
        // otherwise overwhelms the short catalogue with unrelated results.
        fuzzy ??= new Fuse(entries, {
            keys: ['names', 'fields'], threshold: .24, ignoreLocation: true, minMatchCharLength: 3
        });
        return fuzzy.search(query).map(result => result.item).filter(eligible);
    }

    function matchingTags(entry, value, limit = 2) {
        const query = normalize(value);
        if (!query) return [];
        const needles = [...terms(query), ...query.split(' ')];
        return entry.tags.filter(tag => {
            const field = normalize(tag);
            return needles.some(term => whole(field, term) || (term.length > 3 && field.startsWith(term)));
        }).slice(0, limit);
    }
    return { find, matchingTags, normalize };
})();

document.addEventListener('DOMContentLoaded', () => {
    const host = document.getElementById('search-container');
    const toggle = document.getElementById('search-toggle');
    if (!host || !toggle) return;
    host.innerHTML = `
        <dialog class="panel search-modal" id="search-modal" aria-labelledby="search-title">
            <h2 class="sr-only" id="search-title" data-i18n="nav.search"></h2>
            <div class="search-bar">
                ${createIcon('search')}
                <input id="search-input" type="search" autocomplete="off" maxlength="100" autofocus
                    data-i18n-placeholder="search.placeholder" data-i18n-aria-label="nav.search" aria-controls="search-results">
                <button class="icon-btn" type="button" data-close data-i18n-aria-label="action.close">${createIcon('x')}</button>
            </div>
            <div id="search-results"></div>
            <div class="sr-only" id="search-status" role="status"></div>
            <p class="search-hint" data-i18n="search.hint.keyboard"></p>
        </dialog>`;

    const modal = host.querySelector('dialog');
    const input = host.querySelector('input');
    const results = document.getElementById('search-results');
    const status = document.getElementById('search-status');
    const shortcuts = [
        ['search.quicklink.allProjects', 'layers', '/projects', 'projects project portfolio projetos projekte projeten projets'],
        ['search.quicklink.allCertifications', 'award', '/certifications', 'certifications certs certificat certificados certificacoes zertifikate zertifikater training formations'],
        ['nav.skills', 'code-2', '/#skills', 'skills competences competencias fahigkeiten'],
        ['nav.experience', 'users', '/#experience', 'experience education ausbildung berufserfahrung experiencia'],
        ['nav.contact', 'mail', '/#contact', 'contact contacto kontakt email linkedin github'],
        ['contact.cv', 'file-text', '', 'cv resume curriculo lebenslauf liewenslaf'],
        ['nav.about', 'user', '/#about', 'about propos sobre'],
        ['search.action.goHome', 'home', '/', 'home main index inicio startsait startseite accueil']
    ];

    function recent() {
        try {
            const saved = JSON.parse(preferences.get('recentSearches') || '[]');
            return saved.filter(value => typeof value === 'string' && value.trim() && value.length <= 100).slice(0, 5);
        } catch { return []; }
    }

    function remember(value) {
        if (value.length < 2) return;
        const previous = recent().filter(text => text.toLowerCase() !== value.toLowerCase());
        preferences.set('recentSearches', JSON.stringify([value, ...previous].slice(0, 5)));
    }

    function element(tag, text, className) {
        const node = document.createElement(tag);
        if (text) node.textContent = text;
        if (className) node.className = className;
        return node;
    }

    function heading(key) {
        const title = element('h3', t(key));
        results.append(title);
        return title;
    }

    function suggestion(value, parent) {
        const button = element('button', value, 'suggestion');
        button.type = 'button';
        button.dataset.query = value;
        parent.append(button);
    }

    function result({ title, icon, project, href, detail, action, query }) {
        const node = element(href ? 'a' : 'button', '', 'search-result-item');
        if (href) node.href = href;
        if (href?.startsWith('/certifications#')) {
            node.dataset.credential = href.split('#')[1];
            node.setAttribute('aria-haspopup', 'dialog');
        }
        if (action) node.dataset.action = action;
        node.innerHTML = project?.iconImage ? projectMark(project) : createIcon(icon);
        const copy = element('span');
        // Keep typed and saved text out of HTML, including highlighted results.
        // Mark the match in the title, or else in the tool names below it.
        const highlight = (node, text) => {
            const match = query ? text.toLowerCase().indexOf(query.toLowerCase()) : -1;
            if (match < 0) return false;
            const end = match + query.length;
            node.replaceChildren(text.slice(0, match), element('mark', text.slice(match, end)), text.slice(end));
            return true;
        };
        const strong = element('strong', title);
        const marked = highlight(strong, title);
        copy.append(strong);
        if (detail) {
            const small = element('small', detail);
            if (!marked) highlight(small, detail);
            copy.append(small);
        }
        node.append(copy);
        node.insertAdjacentHTML('beforeend', createIcon('arrow-up-right'));
        results.append(node);
    }

    function render() {
        const query = input.value.trim();
        const normalized = portfolioSearch.normalize(query);
        results.replaceChildren();
        results.scrollTop = 0;
        status.textContent = '';
        const links = !query ? shortcuts.slice(0, 6) : !normalized ? [] : shortcuts.filter(([key, , , words]) =>
            words.split(' ').includes(normalized) || portfolioSearch.normalize(t(key)).startsWith(normalized)
        );
        if (links.length) {
            heading('search.section.quickLinks');
            for (const [key, icon, href] of links) result({ title: t(key), icon, href, action: href ? null : 'cv', query });
        }
        if (!query) {
            const history = recent();
            if (history.length) {
                const clear = element('button', t('action.clear'), 'clear-history');
                clear.dataset.action = 'clear';
                heading('search.section.recent').append(clear);
                const row = element('div', '', 'suggestions');
                history.forEach(value => suggestion(value, row));
                results.append(row);
            }
            popular();
            return;
        }

        const matches = portfolioSearch.find(query);
        const labels = {
            project: 'search.section.projects',
            certification: 'search.section.certifications',
            formation: 'search.section.formations'
        };
        // Rank groups by their strongest match, so an exact exam wins over a project tag.
        for (const type of new Set(matches.map(match => match.type))) {
            heading(labels[type]);
            for (const entry of matches.filter(match => match.type === type)) {
                const { item } = entry;
                const tags = portfolioSearch.matchingTags(entry, query);
                const href = type === 'project'
                    ? (item.link ? '/' + item.link.replace(/^\//, '') : '/projects#' + item.id)
                    : '/certifications#' + item.id;
                result({
                    title: t(item.nameKey, item.name),
                    detail: tags.length ? tags.join(' · ') : item.provider || t(item.descriptionKey, item.description),
                    icon: item.icon || (type === 'certification' ? 'award' : 'book-open'),
                    project: type === 'project' ? item : null,
                    href, query
                });
            }
        }
        const count = matches.length + links.length;
        status.textContent = t('search.count').replace('{count}', count);
        if (!count) {
            results.append(element('p', t('search.empty.noResults') + ' “' + query + '”.', 'search-empty'));
            popular(); // Give a next step instead of a dead end.
        }
    }

    function popular() {
        heading('search.section.popularTech');
        const row = element('div', '', 'suggestions');
        ['Docker', 'Kubernetes', 'Azure', 'AI', 'Python', 'JavaScript'].forEach(tag => suggestion(tag, row));
        results.append(row);
    }

    function open() {
        if (document.querySelector('dialog[open]')) return;
        input.value = '';
        render();
        openDialog(modal);
        input.focus();
    }

    toggle.addEventListener('click', open);
    document.addEventListener('keydown', event => {
        if (event.defaultPrevented || event.isComposing || event.altKey || event.repeat) return;
        const typing = event.target.isContentEditable || event.target.matches('input, textarea, select');
        const modifier = event.metaKey || event.ctrlKey;
        if ((modifier && event.key.toLowerCase() === 'k') || (!typing && !modifier && event.key === '/')) {
            event.preventDefault();
            open();
        }
    });
    input.addEventListener('input', render);
    results.addEventListener('click', event => {
        const node = event.target.closest('button, a');
        if (!node) return;
        if (node.dataset.query || node.dataset.action === 'clear') {
            if (node.dataset.action === 'clear') preferences.set('recentSearches', '[]');
            input.value = node.dataset.query || '';
            render();
            input.focus();
            return;
        }
        remember(input.value.trim());
        if (node.dataset.credential) return; // Keep search results behind the detail dialog.
        modal.close();
        if (node.dataset.action === 'cv') openCvDownload(toggle);
    });
    modal.addEventListener('keydown', event => {
        if (event.isComposing || event.altKey || event.ctrlKey || event.metaKey) return;
        if (event.key === 'Escape') {
            event.preventDefault();
            modal.close();
            return;
        }
        if (event.key === 'Enter' && event.target === input && input.value.trim()) {
            event.preventDefault();
            results.querySelector('.search-result-item')?.click();
            return;
        }
        if (event.key !== 'ArrowDown' && event.key !== 'ArrowUp') return;
        event.preventDefault();
        const items = [input, ...results.querySelectorAll('a, button')];
        const from = Math.max(0, items.indexOf(document.activeElement));
        const step = event.key === 'ArrowDown' ? 1 : -1;
        items[(from + step + items.length) % items.length].focus();
    });
});
