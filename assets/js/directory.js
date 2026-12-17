// Projects and credentials share the same controls, URL state and search ranking.
(() => {
    const scope = document.body.dataset.directory;
    const projects = scope === 'project';
    const items = projects ? getAllProjects() : getAllItemsSorted();
    const byId = new Map(items.map(item => [item.id, item]));
    const topics = projects ? getCategories() : getAllCategories();
    const bySlug = new Map(topics.map(topic => [categorySlug(topic), topic]));
    const query = document.getElementById('query');
    const sort = document.getElementById('sort');
    const layouts = document.querySelectorAll('button[data-layout]');
    const grouping = document.querySelector('.credential-types');
    const groups = [...document.querySelectorAll('button[data-type]')];
    const results = document.getElementById('results');
    const count = document.getElementById('result-count');
    const filters = document.getElementById('active-filters');
    const filterButton = document.getElementById('filter-topics');
    const chooser = document.getElementById('topic-dialog');
    const form = document.getElementById('topic-form');
    const options = document.getElementById('topic-options');
    const quick = document.getElementById('quick-view');
    const quickTitle = document.getElementById('quick-title');
    const quickContent = document.getElementById('quick-content');
    const narrow = matchMedia('(max-width: 680px)');
    const defaultLayout = () => projects && !narrow.matches ? 'grid' : 'list';
    const preference = scope + 'Layout';
    const label = item => t(item.nameKey, item.name);
    const description = item => t(item.descriptionKey, item.description);
    const brief = item => t('projects.brief.' + item.id, t('projects.' + item.id + '.home.desc', description(item)));
    const categories = item => item.categories || [item.category];
    const group = item => item.type === 'certification' ? 'certifications' : item.group || 'formations';
    const groupName = type => t('certifications.filter.' + type);
    const date = item => item.dateCompleted || item.dateStarted || item.dateEarned;
    const month = item => item.id === 'cylro' ? date(item).slice(0, 4) : formatMonth(date(item));
    const topicName = topic => {
        if (projects) return t(PROJECT_CATEGORIES[topic].key, topic);
        const key = topic === 'Cloud Computing' ? 'cloud' : categorySlug(topic);
        return t('certifications.filter.' + key, topic);
    };

    let selected, layout, type, tool;
    function loadState() {
        const params = new URLSearchParams(location.search);
        const requested = params.get('tool');
        tool = projects && items.some(item => projectTools(item).includes(requested)) ? requested : '';
        query.value = (tool || params.get('q') || '').slice(0, query.maxLength);
        selected = new Set(params.getAll('category').map(key => bySlug.get(categorySlug(key))).filter(Boolean));
        type = groups.some(button => button.dataset.type === params.get('type')) ? params.get('type') : 'all';
        const choice = params.get('layout') || preferences.get(preference);
        layout = ['grid', 'list'].includes(choice) ? choice : defaultLayout();
        if (sort) sort.value = ['recent', 'updated', 'name'].includes(params.get('sort')) ? params.get('sort') : 'curated';
    }

    function paramsFor(projectId) {
        const params = new URLSearchParams();
        if (query.value.trim()) params.set(tool ? 'tool' : 'q', query.value.trim());
        for (const topic of selected) params.append('category', categorySlug(topic));
        if (sort && sort.value !== 'curated') params.set('sort', sort.value);
        if (type !== 'all') params.set('type', type);
        if (projectId || layout !== defaultLayout() || preferences.get(preference)) params.set('layout', layout);
        if (projectId) params.set('project', projectId);
        return params;
    }

    function projectUrl(item, view) {
        if (item.link === '/') return '/';
        const url = new URL('/' + item.link, location.origin);
        if (projects) url.search = paramsFor(item.id);
        if (view) url.searchParams.set('view', view);
        return url.href;
    }

    // Only include catalogue values in generated markup. A visitor's search
    // stays in the input and encoded URL parameters.
    const mark = item => projects ? projectMark(item) : credentialImage(item);

    function updated(item, compact = false) {
        if (!item.lastUpdated) return '';
        const caption = t(compact ? 'directory.updateLabel' : 'project.lastUpdated');
        return `<span class="project-updated">${createIcon('calendar')}
            <span>${caption}</span> <time datetime="${item.lastUpdated}">${formatUpdate(item.lastUpdated, compact)}</time></span>`;
    }

    function workDate(item) {
        const value = date(item);
        if (!value) return '';
        const caption = item.status === 'released' ? t(item.statusKey) : t(item.dateCompleted ? 'directory.completed' : 'directory.started');
        const precision = item.id === 'cylro' ? value.slice(0, 4) : value;
        return `<span class="work-period">${caption} <time datetime="${precision}">${month(item)}</time></span>`;
    }

    function card({ item, tags }) {
        const name = label(item);
        const detail = projects ? brief(item) : description(item);
        const related = portfolioSearch.matchingTags({ tags }, query.value, 3);
        const highlights = projects && !query.value.trim() ? projectHighlights(item) : related;
        const tools = highlights.length ? '<span class="entry-tools">' + highlights.join(' · ') + '</span>' : '';
        const linked = projects && item.link;
        const main = linked
            ? `<a class="entry-link project-card-case-link" data-case-study-link href="${projectUrl(item)}">${name}</a>`
            : `<button type="button" class="entry-link" aria-haspopup="dialog" data-detail="${item.id}">${name}</button>`;
        // Show one date, and only when it explains the chosen order.
        // The quick view keeps both dates.
        const metadata = projects
            ? `${tools}${sort.value === 'recent' ? workDate(item) : ''}${sort.value === 'updated' ? updated(item, true) : ''}`
            : [item.provider, month(item)].filter(Boolean).join(' · ');
        const title = t('directory.preview').replace('{name}', name);
        const quickLink = linked ? `<button type="button" class="icon-btn quick-link" data-detail="${item.id}" aria-haspopup="dialog"
            title="${title}" aria-label="${title}">${createIcon('info')}</button>` : '';
        return `<article class="entry" data-item="${item.id}" ${projects ? `data-project-id="${item.id}"` : ''}>
            <span class="entry-mark" aria-hidden="true">${mark(item)}</span>
            <h${projects ? '2' : '3'}>${main}</h${projects ? '2' : '3'}>
            ${projects ? `<p>${detail}</p>` : ''}
            <div class="entry-meta${related.length ? ' matched-tools' : ''}">${metadata}</div>
            ${quickLink}
            <span class="entry-arrow" aria-hidden="true">${createIcon(linked ? 'arrow-up-right' : 'arrow-right')}</span>
        </article>`;
    }

    function matchedItems() {
        // A link from a stack promises the exact tool. Typing restores broad search.
        if (tool) return items.filter(item => projectTools(item).includes(tool))
            .map(item => ({ item, tags: [tool] }));
        const matches = portfolioSearch.normalize(query.value)
            ? portfolioSearch.find(query.value, scope)
            : items.map(item => ({ item, tags: [] }));
        return type === 'all' ? matches : matches.filter(entry => group(entry.item) === type);
    }

    const include = (item, choices) => !choices.size || categories(item).some(topic => choices.has(topic));

    function render() {
        const matched = matchedItems().filter(entry => include(entry.item, selected));
        if (sort) {
            const searching = Boolean(portfolioSearch.normalize(query.value));
            sort.options[0].textContent = t(searching ? 'directory.relevance' : 'directory.recommended');
            if (sort.value === 'name') {
                const order = new Intl.Collator(siteLanguages[getCurrentLang()], { numeric: true, sensitivity: 'base' });
                matched.sort((a, b) => order.compare(label(a.item), label(b.item)));
            } else if (sort.value === 'updated') {
                matched.sort((a, b) => (b.item.lastUpdated || '').localeCompare(a.item.lastUpdated || ''));
            } else if (sort.value === 'recent') {
                matched.sort((a, b) => (date(b.item) || '').localeCompare(date(a.item) || ''));
            } else if (!searching) {
                matched.sort((a, b) => (a.item.priority ?? Infinity) - (b.item.priority ?? Infinity));
            }
        }
        groups.forEach(button => button.setAttribute('aria-pressed', String(type === button.dataset.type)));
        layouts.forEach(button => button.setAttribute('aria-pressed', String(layout === button.dataset.layout)));
        count.textContent = t('directory.count').replace('{count}', matched.length).replace('{total}', items.length);
        // Show on the button how many topics are active, also when the chips wrap out of view.
        let badge = filterButton.querySelector('.filter-count');
        if (!badge) {
            badge = document.createElement('span');
            badge.className = 'filter-count';
            filterButton.append(badge);
        }
        badge.textContent = selected.size || '';
        badge.hidden = !selected.size;
        filters.innerHTML = [...selected].map(topic => `<button type="button" data-remove="${categorySlug(topic)}"
            aria-label="${t('directory.remove').replace('{name}', topicName(topic))}">${topicName(topic)}${createIcon('x')}</button>`).join('');
        if (selected.size > 1 || query.value.trim() || type !== 'all') {
            filters.insertAdjacentHTML('beforeend', `<button type="button" data-reset>${t('directory.reset')}</button>`);
        }
        document.getElementById('no-results').hidden = matched.length !== 0;
        results.dataset.layout = layout;
        if (projects) {
            results.innerHTML = `<div class="entries">${matched.map(card).join('')}</div>`;
        } else {
            // Search puts the most relevant group first. Otherwise start with qualifications.
            const types = query.value.trim() ? new Set(matched.map(entry => group(entry.item))) : ['certifications', 'formations', 'outreach'];
            results.innerHTML = [...types].map(key => {
                const subset = matched.filter(entry => group(entry.item) === key);
                if (!subset.length) return '';
                return `<section class="credential-group"><h2 class="directory-title">${groupName(key)}</h2>
                    <div class="entries">${subset.map(card).join('')}</div></section>`;
            }).join('');
        }
    }

    let addressTimer;
    function syncAddress() {
        clearTimeout(addressTimer);
        const url = new URL(location.href);
        url.search = paramsFor();
        url.hash = '';
        if (url.href !== location.href) history.replaceState(null, '', url);
    }

    function update() {
        render();
        syncAddress();
    }

    function checked() {
        return new Set(new FormData(form).getAll('topic'));
    }

    function updatePreview() {
        const draft = checked();
        const total = matchedItems().filter(entry => include(entry.item, draft)).length;
        document.getElementById('topic-count').value = String(total);
    }

    filterButton.addEventListener('click', () => {
        const matches = matchedItems();
        options.innerHTML = topics.map(topic => {
            const amount = matches.filter(entry => categories(entry.item).includes(topic)).length;
            // A topic without results would only lead to an empty page.
            const empty = !amount && !selected.has(topic);
            return `<label${empty ? ' class="is-empty"' : ''}>
                <input type="checkbox" name="topic" value="${topic}" ${selected.has(topic) ? 'checked' : ''}${empty ? ' disabled' : ''}>
                <span>${topicName(topic)}</span><small>${amount}</small>
            </label>`;
        }).join('');
        updatePreview();
        openDialog(chooser);
    });
    form.addEventListener('change', updatePreview);
    document.getElementById('clear-topics').addEventListener('click', () => {
        options.querySelectorAll('input').forEach(box => { box.checked = false; });
        updatePreview();
    });
    form.addEventListener('submit', event => {
        event.preventDefault();
        selected = checked();
        chooser.close();
        update();
    });
    filters.addEventListener('click', event => {
        const button = event.target.closest('[data-remove]');
        if (!button) return;
        selected.delete(bySlug.get(button.dataset.remove));
        update();
        (filters.querySelector('button') || filterButton).focus();
    });
    document.querySelector('.directory').addEventListener('click', event => {
        if (!event.target.closest('[data-reset]')) return;
        tool = '';
        query.value = '';
        type = 'all';
        selected.clear();
        update();
        query.focus();
    });
    layouts.forEach(button => button.addEventListener('click', () => {
        layout = button.dataset.layout;
        preferences.set(preference, layout);
        update();
    }));
    groups.forEach(button => button.addEventListener('click', () => {
        type = button.dataset.type;
        update();
    }));
    narrow.addEventListener('change', () => {
        if (preferences.get(preference) || new URLSearchParams(location.search).has('layout')) return;
        layout = defaultLayout();
        render();
    });
    // Keep results instant, but avoid the browser's History API rate limit
    // when someone types quickly. Commit the query before opening a result.
    query.addEventListener('input', () => {
        tool = '';
        render();
        clearTimeout(addressTimer);
        addressTimer = setTimeout(syncAddress, 200);
    });
    query.addEventListener('change', syncAddress);
    sort?.addEventListener('change', update);

    function projectDetail(item) {
        const more = t('projects.detail.' + item.id);
        let period = month(item);
        if (!item.dateCompleted) period = workDate(item);
        else if (item.dateStarted && item.dateStarted !== item.dateCompleted) {
            period = formatMonth(item.dateStarted) + ' – ' + formatMonth(item.dateCompleted);
        }
        const info = [period, item.score].filter(Boolean).join(' · ');
        const primary = item.link === '/' ? 'directory.home' : 'directory.open';
        return `
            <div class="detail-meta">
                <div class="project-period"><span>${info}</span><span>${t(item.statusKey, item.status)}</span></div>
                ${updated(item)}
            </div>
            <p>${description(item)}</p>
            ${more ? `<p>${more}</p>` : ''}
            <div class="detail-actions">
                ${item.link ? `<a class="btn primary" href="${projectUrl(item)}">${t(primary)}${createIcon('arrow-right')}</a>` : ''}
                ${item.stack?.length ? `<a class="btn" href="${projectUrl(item, 'technical')}">${t('project.view.technical')}${createIcon('arrow-right')}</a>` : ''}
                ${item.githubUrl ? `<a class="btn" href="${item.githubUrl}" target="_blank" rel="noopener noreferrer">${createIcon('github')}${t('directory.code')}</a>` : ''}
            </div>
            ${item.stack?.length || item.tags.length ? `<details class="quick-tools">
                <summary>${t('directory.tools')}</summary>
                <p class="detail-tags">${(item.stack ? projectTools(item) : item.tags).map(projectToolLink).join(' · ')}</p>
            </details>` : ''}`;
    }

    function showDetail(item, trigger) {
        if (!projects) return showCredential(item, trigger);
        quick.dataset.projectId = item.id;
        quick.querySelector('.quick-mark').innerHTML = mark(item);
        quickTitle.textContent = label(item);
        quickContent.innerHTML = projectDetail(item);
        if (!quick.open) openDialog(quick, trigger);
        quick.scrollTop = 0;
        quickTitle.focus({ preventScroll: true });
    }

    // Hash links also open details from the homepage, a case study or search.
    function handleLocation() {
        const item = byId.get(location.hash.slice(1));
        if (!item) {
            if (quick.open) quick.close();
            return;
        }
        showDetail(item, results.querySelector(`[data-item="${item.id}"] .entry-link`) || query);
    }

    document.addEventListener('click', event => {
        const button = event.target.closest('button[data-detail]');
        if (!button) return;
        const item = byId.get(button.dataset.detail);
        if (!item) return;
        const url = new URL(location.href);
        url.hash = item.id;
        if (quick.open) history.replaceState(history.state, '', url);
        else history.pushState({ quickView: true }, '', url);
        showDetail(item, button);
    });
    quick.addEventListener('close', () => {
        if (!byId.has(location.hash.slice(1))) return;
        if (history.state?.quickView) history.back();
        else {
            const url = new URL(location.href);
            url.hash = '';
            history.replaceState(null, '', url);
        }
    });
    function restoreProject() {
        const id = new URLSearchParams(location.search).get('project');
        if (!projects || !byId.has(id) || location.hash) return;
        const card = results.querySelector(`[data-item="${id}"] .entry-link`);
        if (card) {
            card.focus({ preventScroll: true });
            card.scrollIntoView({ block: 'center' });
        }
    }

    window.addEventListener('hashchange', handleLocation);
    document.addEventListener('portfolio:language', () => {
        render();
        handleLocation();
    });
    if (!projects) document.addEventListener('portfolio:theme', () => {
        results.querySelectorAll('[data-item]').forEach(card => {
            const item = byId.get(card.dataset.item);
            if (item.logoDark || item.logoLight) card.querySelector('.entry-mark').innerHTML = mark(item);
        });
    });

    loadState();
    document.querySelector('.directory-toolbar').hidden = false;
    document.querySelector('.result-summary').hidden = false;
    if (grouping) grouping.hidden = false;
    document.addEventListener('DOMContentLoaded', restoreProject);
})();
