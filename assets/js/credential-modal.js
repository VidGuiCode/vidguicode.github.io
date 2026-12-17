// The catalogue owns its hash history. Elsewhere, keep the current page and scroll position.
const showCredential = (() => {
    const catalogue = document.body.dataset.directory === 'credential';
    const items = new Map(getAllItemsSorted().map(item => [item.id, item]));
    const title = item => t(item.nameKey, item.name);
    let dialog, current;

    function related(ids, key, projects = false) {
        const links = (ids || []).map(id => projects ? getProjectById(id) : items.get(id))
            .filter(Boolean).map(item => projects
                ? `<a href="/${item.link.replace(/^\//, '')}">${title(item)}${createIcon('arrow-up-right')}</a>`
                : `<button type="button" data-detail="${item.id}">${title(item)}${createIcon('arrow-right')}</button>`);
        return links.length ? `<section><h3>${t(key)}</h3>${links.join('')}</section>` : '';
    }

    function viewPhoto(trigger) {
        const images = current.descriptionImages;
        let index = Number(trigger.dataset.photo);
        const viewer = document.createElement('dialog');
        viewer.className = 'panel credential-viewer';
        viewer.setAttribute('aria-labelledby', 'credential-caption');
        viewer.innerHTML = `
            <div class="panel-head">
                <button class="icon-btn" type="button" data-step="-1" aria-label="${t('case.previous')}">${createIcon('arrow-left')}</button>
                <span></span>
                <button class="icon-btn" type="button" data-step="1" aria-label="${t('case.next')}">${createIcon('arrow-right')}</button>
                <button class="icon-btn" type="button" data-close autofocus aria-label="${t('action.close')}">${createIcon('x')}</button>
            </div>
            <img alt=""><p id="credential-caption" aria-live="polite"></p>`;
        document.body.append(viewer);
        const render = step => {
            index = (index + step + images.length) % images.length;
            const image = images[index];
            viewer.querySelector('img').src = '/' + image.src;
            viewer.querySelector('span').textContent = (index + 1) + ' / ' + images.length;
            viewer.querySelector('p').textContent = t(image.altKey, image.alt);
        };
        for (const button of viewer.querySelectorAll('[data-step]')) {
            button.hidden = images.length < 2;
            button.onclick = () => render(Number(button.dataset.step));
        }
        viewer.onkeydown = event => {
            if (event.key === 'ArrowLeft') render(-1);
            if (event.key === 'ArrowRight') render(1);
        };
        viewer.onclose = () => viewer.remove();
        render(0);
        openDialog(viewer, trigger);
    }

    function show(item, trigger) {
        if (!dialog) {
            dialog = catalogue ? document.getElementById('quick-view') : document.createElement('dialog');
            dialog.className = 'panel credential-panel';
            dialog.setAttribute('aria-labelledby', 'credential-title');
            if (!catalogue) document.body.append(dialog);
            dialog.addEventListener('click', event => {
                const photo = event.target.closest('[data-photo]');
                if (photo) viewPhoto(photo);
                const next = event.target.closest('[data-detail]');
                if (next && !catalogue) show(items.get(next.dataset.detail), next);
            });
        }
        current = item;
        const date = calendarDate(item.dateCompleted || item.dateStarted || item.dateEarned, 'short', true);
        const meta = [date, item.level && t(item.level.nameKey, item.level.label),
            item.duration && t(item.durationKey, item.duration), item.location].filter(Boolean);
        const skills = (item.skills || []).map((skill, i) => t(item.skillsKeys?.[i], skill));
        const photos = (item.descriptionImages || []).map((image, i) => `
            <button type="button" data-photo="${i}" aria-haspopup="dialog">
                <img src="/${image.src}" alt="${t(image.altKey, image.alt)}">
                ${createIcon('arrow-up-right')}
            </button>`);
        dialog.innerHTML = `
            <header class="panel-head">
                ${credentialImage(item)}
                <div><h2 id="credential-title" tabindex="-1">${title(item)}</h2>
                <p>${[item.provider, ...meta].filter(Boolean).join(' · ')}</p></div>
                <button type="button" class="icon-btn" data-close aria-label="${t('action.close')}">${createIcon('x')}</button>
            </header>
            <div class="credential-body">
                <p>${t(item.descriptionKey, item.description)}</p>
                ${item.examScore ? `<p>${t('directory.score')} <strong>${item.examScore}</strong></p>` : ''}
                ${item.externalUrl || item.credlyUrl ? `<div class="credential-actions">
                    ${item.credlyUrl ? `<a class="btn primary" href="${item.credlyUrl}" target="_blank" rel="noopener noreferrer">${t('directory.proof')}${createIcon('external-link')}</a>` : ''}
                    ${item.externalUrl ? `<a class="btn" href="${item.externalUrl}" target="_blank" rel="noopener noreferrer">${t('directory.official')}${createIcon('external-link')}</a>` : ''}
                </div>` : ''}
                ${photos.length ? `<div class="credential-photos">${photos.join('')}</div>` : ''}
                ${skills.length ? `<section><h3>${t('directory.learned')}</h3><p>${skills.join(' · ')}</p></section>` : ''}
                ${related(item.relatedFormations, 'directory.prep')}
                ${related(item.relatedCertifications, 'directory.exams')}
                ${related(item.relatedProjects, 'directory.related', true)}
            </div>`;
        if (!dialog.open) openDialog(dialog, trigger);
        dialog.scrollTop = 0;
        dialog.querySelector('h2').focus({ preventScroll: true });
    }

    document.addEventListener('click', event => {
        const link = event.target.closest('a[data-credential]');
        if (!link || event.defaultPrevented || event.ctrlKey || event.metaKey || event.altKey || event.shiftKey) return;
        const item = items.get(link.dataset.credential);
        if (!item) return;
        event.preventDefault();
        show(item, link);
    });
    return show;
})();
