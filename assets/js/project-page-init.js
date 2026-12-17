// Keep tool searches separate from the reading mode. The text of
// the article, image links and downloads work without JavaScript.
(() => {
    const project = getProjectById(document.querySelector('main[data-project-id]').dataset.projectId);
    if (!project) return; // Local preview of a page before catalogue registration.

    const updated = document.querySelector('.project-updated time');
    const tools = document.querySelector('.tool-names');
    const more = document.querySelector('.tools-toggle');
    more?.addEventListener('click', () => {
        const extra = document.getElementById(more.getAttribute('aria-controls'));
        extra.hidden = !extra.hidden;
        more.setAttribute('aria-expanded', String(!extra.hidden));
        const target = extra.hidden ? more : extra;
        extra.tabIndex = -1;
        target.focus({ preventScroll: true });
        target.scrollIntoView({ block: 'nearest' });
    });
    const training = document.getElementById('training');
    const credentials = getAllItemsSorted().filter(item => item.relatedProjects?.includes(project.id));
    const groups = {
        app: 'layout', editor: 'palette', access: 'key', storage: 'hard-drive', network: 'network',
        data: 'database', server: 'server', deploy: 'git-branch', monitor: 'activity', engine: 'code-2',
        tests: 'check', voice: 'audio-waveform', hardware: 'cpu', automation: 'timer', security: 'shield',
        backup: 'archive', chat: 'message-square', cloud: 'cloud', publish: 'globe', services: 'boxes',
        graphics: 'image', files: 'folder-open', audio: 'audio-waveform', ai: 'brain', cluster: 'server-cog'
    };

    function toolGroup({ group, section, tools: names }) {
        const name = t('case.stack.' + group);
        const label = `${createIcon(groups[group])}<span>${name}</span>`;
        return `<div class="stack-row">
            ${document.documentElement.dataset.view === 'technical'
                ? `<a class="stack-target" href="#${section}">${label}${createIcon('arrow-right')}</a>`
                : `<div class="stack-target">${label}</div>`}
            <div class="stack-names">${names.map(projectToolLink).join(' · ')}</div>
        </div>`;
    }

    function renderCredentials() {
        if (!training || !credentials.length) return;
        training.querySelector('.credential-links').innerHTML = credentials.map(item => `
            <a class="sidebar-link" aria-haspopup="dialog" data-credential="${item.id}" href="../certifications#${item.id}">
                ${credentialImage(item)}
                <span>${t(item.indexTitleKey || item.nameKey, item.name)}</span>
                ${createIcon('arrow-up-right')}
            </a>`).join('');
        training.hidden = false;
    }

    function renderProject() {
        if (updated && project.lastUpdated) {
            updated.dateTime = project.lastUpdated;
            updated.textContent = formatUpdate(project.lastUpdated);
            updated.parentElement.hidden = false;
        }
        document.querySelector('meta[name="description"]').content = t(project.descriptionKey, project.description);
        renderTools();
        renderCredentials();
    }

    function renderTools() {
        if (project.stack?.length) {
            const rows = project.stack.map(toolGroup);
            const open = more.getAttribute('aria-expanded') === 'true';
            more.hidden = rows.length <= 3;
            more.setAttribute('aria-controls', 'extra-tools');
            tools.innerHTML = rows.slice(0, 3).join('') +
                `<div id="extra-tools"${open ? '' : ' hidden'}>${rows.slice(3).join('')}</div>`;
        }
    }

    document.addEventListener('portfolio:view', renderTools);
    document.addEventListener('portfolio:language', renderProject);
    document.addEventListener('portfolio:theme', renderCredentials);
})();

// The full-size viewer can browse the entire project. Closing it returns
// to the same inline image, even after looking through other figures.
(() => {
    const article = document.querySelector('main[data-project-id]');
    const pictures = [...article.querySelectorAll('.project-image-wrapper')];
    if (!pictures.length) return;
    const viewer = document.createElement('dialog');
    viewer.id = 'image-modal';
    viewer.className = 'image-modal';
    viewer.setAttribute('aria-labelledby', 'image-caption');
    const controls = `
        <button type="button" class="icon-btn" data-step="-1" data-i18n-aria-label="case.previous">${createIcon('arrow-left')}</button>
        <span class="counter" aria-live="polite"></span>
        <button type="button" class="icon-btn" data-step="1" data-i18n-aria-label="case.next">${createIcon('arrow-up-right')}</button>`;
    viewer.innerHTML = `
        <div class="image-toolbar">
            ${pictures.length > 1 ? controls : ''}
            <a class="icon-btn" target="_blank" rel="noopener noreferrer" data-i18n-aria-label="case.open">${createIcon('external-link')}</a>
            <button type="button" class="icon-btn" data-close data-i18n-aria-label="action.close" autofocus>${createIcon('x')}</button>
        </div>
        <img id="modal-image" alt="">
        <p id="image-caption"></p>`;
    document.body.append(viewer);

    const fullSize = viewer.querySelector('img');
    const counter = viewer.querySelector('.counter');
    const caption = viewer.querySelector('#image-caption');
    let index = 0;
    let order = pictures;
    fullSize.addEventListener('error', () => { fullSize.alt = t('case.imageError'); });
    function update(next) {
        index = (next + order.length) % order.length;
        const link = order[index];
        const description = link.closest('figure').querySelector('figcaption').textContent;
        if (counter) counter.textContent = (index + 1) + ' / ' + order.length;
        fullSize.src = link.href;
        fullSize.alt = description;
        viewer.querySelector('a').href = link.href;
        caption.textContent = description;
    }

    viewer.addEventListener('click', event => {
        const button = event.target.closest('[data-step]');
        if (button) update(index + Number(button.dataset.step));
    });
    viewer.addEventListener('keydown', event => {
        if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return;
        event.preventDefault();
        update(index + (event.key === 'ArrowRight' ? 1 : -1));
    });
    for (const link of pictures) {
        link.setAttribute('aria-haspopup', 'dialog');
        link.setAttribute('data-i18n-title', 'case.preview');
        link.addEventListener('click', event => {
            if (event.button !== 0 || event.ctrlKey || event.metaKey || event.altKey || event.shiftKey) return;
            event.preventDefault();
            order = [...article.querySelectorAll('.project-image-wrapper')];
            update(order.indexOf(link));
            openDialog(viewer, link);
        });
    }
})();
